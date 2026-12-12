export class VolumeMeter {
private readonly context = new AudioContext();
private readonly analyser = this.context.createAnalyser();
private readonly samples: Uint8Array<ArrayBuffer>;

constructor(private readonly stream: MediaStream) {
this.analyser.fftSize = 512;
this.samples = new Uint8Array(this.analyser.fftSize);
this.context.createMediaStreamSource(stream).connect(this.analyser);
}
    /** Root-mean-square loudness of the latest audio frame: 0 (silent) .. 1 (max). */
    read(): number {
        this.analyser.getByteTimeDomainData(this.samples);
        let sum = 0;
        for (const sample of this.samples) {
            const centred = (sample - 128) / 128;
            sum += centred * centred; 
        }
        return Math.sqrt(sum / this.samples.length); 
    }
    /** Stops the microphone and releases the audio context. */ 
    dispose(): void {
        this.stream.getTracks().forEach((track) => track.stop());
        void this.context.close(); 
    }

}