// Multi-voice dialogue TTS player for TOEFL & IELTS Listening
// Strips speaker labels ("Woman:", "Man:", "Student:", etc.) before speaking
// and alternates voice / pitch between speakers for natural dialogue playback.

export interface DialogueTurn {
  speaker: string;
  genderHint: 'female' | 'male' | 'neutral';
  text: string;
}

const SPEAKER_REGEX =
  /\b(Woman|Man|Female Student|Male Student|Student|Advisor|Librarian|Lecturer|Professor|Receptionist|Caller|Officer|Host|Guest|Narrator)\s*:/gi;

function inferGenderHint(speaker: string, turnIndex: number): 'female' | 'male' | 'neutral' {
  const s = speaker.toLowerCase();
  if (s === 'woman' || s === 'female student' || s === 'librarian' || s === 'receptionist') {
    return 'female';
  }
  if (s === 'man' || s === 'male student' || s === 'advisor' || s === 'professor' || s === 'officer') {
    return 'male';
  }
  if (s === 'lecturer' || s === 'narrator') {
    return 'neutral';
  }
  return turnIndex % 2 === 0 ? 'female' : 'male';
}

export function parseDialogueTurns(script: string): DialogueTurn[] {
  const cleaned = script.trim();
  if (!cleaned) return [];

  const matches = [...cleaned.matchAll(SPEAKER_REGEX)];
  if (matches.length === 0) {
    return [{ speaker: 'Speaker', genderHint: 'neutral', text: cleaned }];
  }

  const turns: DialogueTurn[] = [];
  const speakerGenderMap = new Map<string, 'female' | 'male' | 'neutral'>();

  for (let i = 0; i < matches.length; i++) {
    const match = matches[i];
    const speaker = match[1].trim();
    const startIdx = (match.index ?? 0) + match[0].length;
    const endIdx = i + 1 < matches.length ? (matches[i + 1].index ?? cleaned.length) : cleaned.length;
    const text = cleaned.slice(startIdx, endIdx).trim();
    if (!text) continue;

    const normalizedSpeaker = speaker.toLowerCase();
    if (!speakerGenderMap.has(normalizedSpeaker)) {
      speakerGenderMap.set(normalizedSpeaker, inferGenderHint(speaker, speakerGenderMap.size));
    }

    turns.push({
      speaker,
      genderHint: speakerGenderMap.get(normalizedSpeaker) ?? 'neutral',
      text
    });
  }

  return turns;
}

let activePlaybackId = 0;

export function stopDialogueAudio(): void {
  activePlaybackId += 1;
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}

function pickVoiceForGender(
  voices: SpeechSynthesisVoice[],
  gender: 'female' | 'male' | 'neutral'
): SpeechSynthesisVoice | null {
  const enVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (enVoices.length === 0) return null;

  const femaleHints = ['zira', 'jenny', 'aria', 'samantha', 'victoria', 'karen', 'susan', 'hazel', 'female', 'libby', 'sonia'];
  const maleHints = ['david', 'mark', 'guy', 'alex', 'daniel', 'george', 'ryan', 'male', 'christopher', 'eric'];

  const findByHints = (hints: string[]) =>
    enVoices.find((v) => hints.some((h) => v.name.toLowerCase().includes(h))) || null;

  if (gender === 'female') {
    return findByHints(femaleHints) || enVoices[0];
  }
  if (gender === 'male') {
    return findByHints(maleHints) || (enVoices.length > 1 ? enVoices[1] : enVoices[0]);
  }
  return enVoices.find((v) => v.lang.toLowerCase() === 'en-us') || enVoices[0];
}

export interface PlayDialogueOptions {
  script: string;
  trailingQuestion?: string;
  rate?: number;
  onTurnChange?: (speakerLabel: string | null) => void;
  onEnd?: () => void;
  onError?: () => void;
}

export function playDialogueScript({
  script,
  trailingQuestion,
  rate = 1.0,
  onTurnChange,
  onEnd,
  onError
}: PlayDialogueOptions): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }

  stopDialogueAudio();
  const playbackId = activePlaybackId;

  const turns = parseDialogueTurns(script);
  const queue: Array<{ label: string; text: string; gender: 'female' | 'male' | 'neutral'; pitch: number }> =
    turns.map((turn) => ({
      label: turn.speaker,
      text: turn.text,
      gender: turn.genderHint,
      pitch: turn.genderHint === 'female' ? 1.08 : turn.genderHint === 'male' ? 0.88 : 1.0
    }));

  if (trailingQuestion && trailingQuestion.trim()) {
    queue.push({
      label: 'Narrator (Pertanyaan)',
      text: trailingQuestion.trim(),
      gender: 'neutral',
      pitch: 1.0
    });
  }

  if (queue.length === 0) {
    onEnd?.();
    return false;
  }

  const voices = window.speechSynthesis.getVoices();

  const speakAt = (idx: number) => {
    if (playbackId !== activePlaybackId) return;
    if (idx >= queue.length) {
      onTurnChange?.(null);
      onEnd?.();
      return;
    }

    const item = queue[idx];
    const utterance = new SpeechSynthesisUtterance(item.text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    utterance.pitch = item.pitch;

    const chosenVoice = pickVoiceForGender(voices, item.gender);
    if (chosenVoice) {
      utterance.voice = chosenVoice;
    }

    onTurnChange?.(item.label);

    utterance.onend = () => {
      if (playbackId !== activePlaybackId) return;
      speakAt(idx + 1);
    };

    utterance.onerror = () => {
      if (playbackId !== activePlaybackId) return;
      onTurnChange?.(null);
      onError?.();
    };

    window.speechSynthesis.speak(utterance);
  };

  speakAt(0);
  return true;
}
