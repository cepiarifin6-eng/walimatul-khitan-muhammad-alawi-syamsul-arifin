// Direct HTML5 Audio player for the uploaded Sundanese Village MP3.
// Invokes audio.play() synchronously within the user gesture handler so iOS Safari
// and Android Chrome permit playback immediately when "Buka Undangan" is clicked.

const AUDIO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Sundanese_Village_mp3_17b61e1a.mp3`;

class BackgroundMusicPlayer {
  private audio: HTMLAudioElement | null = null;
  private playing = false;

  private ensureAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') return null;
    if (!this.audio) {
      this.audio = new Audio(AUDIO_SRC);
      this.audio.loop = true;
      this.audio.preload = 'auto';
      this.audio.volume = 0.85;
      this.audio.addEventListener('ended', () => {
        if (this.audio && !this.audio.loop) {
          this.playing = false;
        }
      });
    }
    return this.audio;
  }

  public async play(): Promise<boolean> {
    const audio = this.ensureAudio();
    if (!audio) return false;

    try {
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        await playPromise;
      }
      this.playing = true;
      return true;
    } catch {
      this.playing = false;
      return false;
    }
  }

  public pause(): void {
    this.playing = false;
    if (this.audio) {
      this.audio.pause();
    }
  }

  public isPlaying(): boolean {
    return this.playing;
  }
}

export const serenityAudio = new BackgroundMusicPlayer();
