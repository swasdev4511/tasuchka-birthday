import { Service, signal } from '@angular/core';
import { APPLAUSE_SECONDS, MELODY_TEMPO } from '../constants';
import { IMelodyNote } from '../interfaces';

@Service()
export class SoundService {

    private context: AudioContext | null = null;
    private scheduled: OscillatorNode[] = [];
    private endTimer: ReturnType<typeof setTimeout> | undefined;

    /** True from the moment a melody starts until its last note has finished (or it is stopped). */
    readonly melodyPlaying = signal(false);

    pop() {
        const ctx = this.audio();
        if(!ctx) return;

        const length = Math.floor(ctx.sampleRate * 0.12);
        const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for(let i = 0; i < length; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i/length, 4);
        }
        const source = ctx.createBufferSource();
        source.buffer = buffer;
        source.connect(ctx.destination);
        source.start();
    }

    /** Plays the melody `repeats` times back to back, replacing any melody still playing. */
    playMelody(notes: readonly IMelodyNote[], tempo: number = MELODY_TEMPO, repeats = 1) {
        const ctx = this.audio();
        if(!ctx) return;

        this.stopMelody();
        const beat = 60 / tempo;
        let start = ctx.currentTime + 0.05;
        for(let round = 0; round < repeats; round++) {
            for(const { note, beats } of notes) {
                const duration = beats * beat;
                const osc = ctx.createOscillator();
                const gain = ctx.createGain();
                osc.type = 'triangle';
                osc.frequency.value = note;
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.exponentialRampToValueAtTime(0.3, start + 0.02);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + duration * 0.95);
                osc.connect(gain).connect(ctx.destination);
                osc.start(start);
                osc.stop(start + duration);
                this.scheduled.push(osc);
                start += duration;
            }
            // Short breath between repeats.
            start += beat;
        }

        this.melodyPlaying.set(true);
        this.endTimer = setTimeout(() => this.melodyPlaying.set(false), (start - ctx.currentTime) * 1000);
    }

    /**
     * A burst of applause: lots of short, bright noise "claps" at random moments that swell quickly,
     * hold, and die away. Synthesised, so there is nothing to download.
     */
    applause(seconds = APPLAUSE_SECONDS) {
        const ctx = this.audio();
        if(!ctx) return;

        // One short burst of white noise, reused (at different offsets) for every clap.
        const noise = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.5), ctx.sampleRate);
        const samples = noise.getChannelData(0);
        for(let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;

        const master = ctx.createGain();
        master.gain.value = 0.55;
        const limiter = ctx.createDynamicsCompressor();
        master.connect(limiter).connect(ctx.destination);

        const now = ctx.currentTime + 0.02;
        const claps = Math.round(seconds * 38);
        for(let i = 0; i < claps; i++) {
            const at = Math.random() * seconds;
            // Swell in over the first 0.25s and fade over the last 0.5s.
            const envelope = Math.min(1, at / 0.25) * Math.min(1, (seconds - at) / 0.5);
            const peak = (0.25 + Math.random() * 0.75) * envelope;

            const source = ctx.createBufferSource();
            source.buffer = noise;
            source.playbackRate.value = 0.8 + Math.random() * 0.6;

            const band = ctx.createBiquadFilter();
            band.type = 'bandpass';
            band.frequency.value = 1100 + Math.random() * 2400;
            band.Q.value = 0.7 + Math.random() * 0.9;

            const gain = ctx.createGain();
            const start = now + at;
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), start + 0.004);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.05 + Math.random() * 0.04);

            source.connect(band).connect(gain).connect(master);
            source.start(start, Math.random() * 0.4, 0.12);
        }
    }

    /** Silences the melody immediately, e.g. when leaving the page. */
    stopMelody() {
        clearTimeout(this.endTimer);
        this.melodyPlaying.set(false);
        for(const osc of this.scheduled) {
            try { osc.stop(); } catch { /* already finished */ }
            osc.disconnect();
        }
        this.scheduled = [];
    }

    private audio() : AudioContext | null {
        if(typeof AudioContext === 'undefined') return null;
        this.context ??= new AudioContext();
        if(this.context.state === 'suspended') 
            void this.context.resume();
            return this.context;
    }
}
