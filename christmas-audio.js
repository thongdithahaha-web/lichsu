/**
 * Procedural Web Audio Christmas Music Box
 * Ported directly from Lê Kim Lâm DEV's 3D Christmas Tree source code
 */
(function (global) {
  "use strict";

  const NOTE = {
    R: 0,
    C4: 261.63,
    D4: 293.66,
    E4: 329.63,
    F4: 349.23,
    Fs4: 369.99,
    G4: 392.0,
    A4: 440.0,
    Bb4: 466.16,
    B4: 493.88,
    C5: 523.25,
    D5: 587.33,
    E5: 659.25,
    F5: 698.46,
    G5: 783.99,
    A5: 880.0
  };

  const TRACK_LIST = [
    { id: "jingle-bells", label: "Jingle Bells" },
    { id: "we-wish", label: "We Wish You a Merry Christmas" },
    { id: "silent-night", label: "Silent Night" },
    { id: "starlight-waltz", label: "Starlight Waltz" }
  ];

  const MELODIES = {
    "jingle-bells": {
      bpm: 148,
      notes: [
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 2 },
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 2 },
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.G5, beats: 1 }, { freq: NOTE.C5, beats: 1.5 },
        { freq: NOTE.D5, beats: 0.5 }, { freq: NOTE.E5, beats: 4 }, { freq: NOTE.F5, beats: 1 },
        { freq: NOTE.F5, beats: 1 }, { freq: NOTE.F5, beats: 1.5 }, { freq: NOTE.F5, beats: 0.5 },
        { freq: NOTE.F5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 },
        { freq: NOTE.E5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.D5, beats: 1 },
        { freq: NOTE.D5, beats: 1 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.D5, beats: 2 },
        { freq: NOTE.G5, beats: 2 }
      ]
    },
    "we-wish": {
      bpm: 132,
      notes: [
        { freq: NOTE.D4, beats: 1 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.G4, beats: 0.5 },
        { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 0.5 }, { freq: NOTE.Fs4, beats: 0.5 },
        { freq: NOTE.E4, beats: 1 }, { freq: NOTE.E4, beats: 1 }, { freq: NOTE.E4, beats: 1 },
        { freq: NOTE.A4, beats: 1 }, { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.B4, beats: 0.5 },
        { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 0.5 }, { freq: NOTE.Fs4, beats: 1 },
        { freq: NOTE.D4, beats: 1 }, { freq: NOTE.D4, beats: 1 }, { freq: NOTE.B4, beats: 1 },
        { freq: NOTE.B4, beats: 0.5 }, { freq: NOTE.C5, beats: 0.5 }, { freq: NOTE.B4, beats: 0.5 },
        { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.E4, beats: 1 },
        { freq: NOTE.D4, beats: 1 }, { freq: NOTE.E4, beats: 1 }, { freq: NOTE.A4, beats: 1 },
        { freq: NOTE.Fs4, beats: 1 }, { freq: NOTE.G4, beats: 2 }
      ]
    },
    "silent-night": {
      bpm: 92,
      notes: [
        { freq: NOTE.G4, beats: 1.5 }, { freq: NOTE.A4, beats: 0.5 }, { freq: NOTE.G4, beats: 1 },
        { freq: NOTE.E4, beats: 3 }, { freq: NOTE.G4, beats: 1.5 }, { freq: NOTE.A4, beats: 0.5 },
        { freq: NOTE.G4, beats: 1 }, { freq: NOTE.E4, beats: 3 }, { freq: NOTE.D5, beats: 2 },
        { freq: NOTE.D5, beats: 1 }, { freq: NOTE.B4, beats: 3 }, { freq: NOTE.C5, beats: 2 },
        { freq: NOTE.C5, beats: 1 }, { freq: NOTE.G4, beats: 3 }, { freq: NOTE.A4, beats: 2 },
        { freq: NOTE.A4, beats: 1 }, { freq: NOTE.C5, beats: 1.5 }, { freq: NOTE.B4, beats: 0.5 },
        { freq: NOTE.A4, beats: 1 }, { freq: NOTE.G4, beats: 1.5 }, { freq: NOTE.A4, beats: 0.5 },
        { freq: NOTE.G4, beats: 1 }, { freq: NOTE.E4, beats: 3 }
      ]
    },
    "starlight-waltz": {
      bpm: 108,
      notes: [
        { freq: NOTE.E5, beats: 1.5 }, { freq: NOTE.D5, beats: 0.5 }, { freq: NOTE.C5, beats: 1 },
        { freq: NOTE.B4, beats: 2 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.A4, beats: 1.5 },
        { freq: NOTE.C5, beats: 0.5 }, { freq: NOTE.E5, beats: 1 }, { freq: NOTE.D5, beats: 3 },
        { freq: NOTE.F5, beats: 1.5 }, { freq: NOTE.E5, beats: 0.5 }, { freq: NOTE.D5, beats: 1 },
        { freq: NOTE.C5, beats: 2 }, { freq: NOTE.A4, beats: 1 }, { freq: NOTE.B4, beats: 1.5 },
        { freq: NOTE.D5, beats: 0.5 }, { freq: NOTE.G4, beats: 1 }, { freq: NOTE.C5, beats: 3 }
      ]
    }
  };

  class ChristmasMusicBox {
    constructor() {
      this.ctx = null;
      this.isPlaying = false;
      this.trackId = "jingle-bells";
      this.stepIndex = 0;
      this.timerId = null;
      this.scheduleNext = this.scheduleNext.bind(this);
    }

    ensureContext() {
      if (typeof window === "undefined") return null;
      if (!this.ctx) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    }

    playBellNote(freq, durationSec, gainPeak = 0.12) {
      if (freq <= 0) return;
      const ctx = this.ensureContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const gain = ctx.createGain();
      const overGain = ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = "triangle";
      overtone.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.35, durationSec * 1.15));

      overGain.gain.setValueAtTime(0.0001, now);
      overGain.gain.exponentialRampToValueAtTime(gainPeak * 0.28, now + 0.01);
      overGain.gain.exponentialRampToValueAtTime(0.0001, now + Math.max(0.18, durationSec * 0.55));

      osc.connect(gain);
      overtone.connect(overGain);
      gain.connect(ctx.destination);
      overGain.connect(ctx.destination);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + Math.max(0.4, durationSec * 1.25));
      overtone.stop(now + Math.max(0.25, durationSec * 0.65));
    }

    scheduleNext() {
      if (!this.isPlaying) return;
      const melody = MELODIES[this.trackId] || MELODIES["jingle-bells"];
      const step = melody.notes[this.stepIndex % melody.notes.length];
      const beatMs = (60 / melody.bpm) * 1000;
      const durationMs = step.beats * beatMs;

      this.playBellNote(step.freq, durationMs / 1000, 0.1);
      this.stepIndex = (this.stepIndex + 1) % melody.notes.length;
      this.timerId = window.setTimeout(this.scheduleNext, durationMs);
    }

    start(trackId) {
      this.stop();
      this.trackId = trackId || this.trackId;
      this.stepIndex = 0;
      this.isPlaying = true;
      this.ensureContext();
      this.scheduleNext();
    }

    setTrack(trackId) {
      this.trackId = trackId;
      if (this.isPlaying) {
        this.start(trackId);
      }
    }

    stop() {
      this.isPlaying = false;
      if (this.timerId !== null) {
        window.clearTimeout(this.timerId);
        this.timerId = null;
      }
    }

    playGiftChime() {
      const notes = [NOTE.C5, NOTE.E5, NOTE.G5, NOTE.A5];
      notes.forEach((f, idx) => {
        window.setTimeout(() => this.playBellNote(f, 0.45, 0.09), idx * 75);
      });
    }
  }

  global.CHRISTMAS_TRACKS = TRACK_LIST;
  global.christmasAudio = new ChristmasMusicBox();
})(window);
