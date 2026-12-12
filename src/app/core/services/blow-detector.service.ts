import { DestroyRef, inject, Service, signal } from '@angular/core';
import { VolumeMeter } from '../classes';
import { DEFAULT_BLOW_OPTIONS } from '../constants/cake.constant';
import { MicStatus } from '../enums';

@Service()
export class BlowDetectorService {
    private meter: VolumeMeter | null = null;
    private frameId = 0;
    private loudSince : number | null = null;
    private puffSince : number | null = null;
    private destroyed = false;
    private onBlow:() => void = () => {};
    private options = DEFAULT_BLOW_OPTIONS;

    readonly status = signal(MicStatus.Idle);
    readonly level = signal(0);
    readonly attempts = signal(0);

    constructor() {
        inject(DestroyRef).onDestroy(() => {
            this.destroyed = true;
            this.stop();
        });
    }

    async listen(onBlow: () => void, options = DEFAULT_BLOW_OPTIONS) {
      
        this.onBlow = onBlow;
        this.options = options;

        if(!navigator.mediaDevices?.getUserMedia) {
            this.status.set(MicStatus.Unsupported);
            this.registerAttempt();
            return;
        }
        this.status.set(MicStatus.Requesting);
        try {
            const stream = await navigator.mediaDevices.getUserMedia({
                // Browsers treat a blow as wind noise and filter it out by default.
                audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false },
            });
            if(this.destroyed) {
                stream.getTracks().forEach(track => track.stop());
                return;
            }
            this.meter = new VolumeMeter(stream);
            this.status.set(MicStatus.Listening);
            this.tick();
        } catch (err) {
            console.error(err);
            this.status.set(MicStatus.Denied);
            this.registerAttempt();
        }
    }

    stop() {
        this.meter?.dispose();
        this.meter = null;
        this.loudSince = null;
        this.puffSince = null;
        this.level.set(0);
        if(this.status() == MicStatus.Listening)  {
            this.status.set(MicStatus.Idle);
        }
    }

    private tick() {
        if(!this.meter) return;

        const { threshold, sustainMs } = this.options;
        const now = performance.now();
        const level = this.meter.read();
        this.level.set(level);
        
        if(level < threshold) {
            this.loudSince = null;
        } else if(now - (this.loudSince ??= now) >= sustainMs) {
            this.succeed();
            return;
        }
        if(this.trackPuff(level, now)) {
            return;
        }
        this.frameId = requestAnimationFrame(() => this.tick());
        
    }

    private trackPuff(level: number, now: number) {
        const { puffThreshold, minPuffMs } = this.options;
        if(level >= puffThreshold) {
            this.puffSince ??= now;
            return false;
        }
        const lasted = this.puffSince == null ? 0 : now - this.puffSince;
        this.puffSince = null;
        return lasted >= minPuffMs && this.registerAttempt();
    }

    private registerAttempt() : boolean{
        this.attempts.update(n => n + 1);
        if((this.attempts() < this.options.maxAttempts)) return false;
        this.succeed();
        return true;
        return false;
    }

    private succeed() {
        
        this.stop();
        this.onBlow();
    }

}
