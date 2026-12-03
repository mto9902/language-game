let audioContext;

export function playClickTone(kind = 'tap') {
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;
    audioContext ??= new AudioContext();
    if (audioContext.state === 'suspended') audioContext.resume().catch(() => {});

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    const now = audioContext.currentTime;
    oscillator.type = 'square';

    let duration;
    let volume;
    switch (kind) {
      case 'type':
        oscillator.frequency.setValueAtTime(740, now);
        duration = 0.018;
        volume = 0.018;
        break;
      case 'flip':
        oscillator.frequency.setValueAtTime(520, now);
        oscillator.frequency.setValueAtTime(740, now + 0.035);
        duration = 0.08;
        volume = 0.03;
        break;
      case 'oops':
        oscillator.frequency.setValueAtTime(300, now);
        oscillator.frequency.setValueAtTime(210, now + 0.06);
        duration = 0.14;
        volume = 0.035;
        break;
      case 'clear':
        oscillator.frequency.setValueAtTime(523.25, now);
        oscillator.frequency.setValueAtTime(659.25, now + 0.055);
        oscillator.frequency.setValueAtTime(783.99, now + 0.11);
        duration = 0.2;
        volume = 0.035;
        break;
      default:
        oscillator.frequency.setValueAtTime(620, now);
        duration = 0.035;
        volume = 0.02;
    }

    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.onended = () => {
      oscillator.disconnect();
      gain.disconnect();
    };
    oscillator.start(now);
    oscillator.stop(now + duration + 0.005);
  } catch {
    // The game remains playable on devices with no audio output.
  }
}
