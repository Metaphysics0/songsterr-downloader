export interface InstrumentMapping {
  program: number;
  isPercussion: boolean;
  primaryChannel?: number;
  secondaryChannel?: number;
}

export function mapSongsterrInstrumentToPlayback(
  instrumentId: number | undefined
): InstrumentMapping {
  if (instrumentId === 1024) {
    return {
      program: 0,
      isPercussion: true,
      primaryChannel: 9,
      secondaryChannel: 9
    };
  }

  const normalizedProgram =
    typeof instrumentId === 'number'
      ? Math.min(Math.max(instrumentId, 0), 127)
      : 24;

  return {
    program: normalizedProgram,
    isPercussion: false
  };
}

/**
 * Whether a General MIDI program is a guitar (24-31). Guitars are written in
 * the treble clef, an octave above where they sound.
 */
export function isGuitarProgram(program: number): boolean {
  return program >= 24 && program <= 31;
}

/**
 * Whether a General MIDI program is a bass: the bass family (32-39) or the
 * contrabass (43). These are written in the bass clef, an octave above where
 * they sound.
 */
export function isBassProgram(program: number): boolean {
  return (program >= 32 && program <= 39) || program === 43;
}
