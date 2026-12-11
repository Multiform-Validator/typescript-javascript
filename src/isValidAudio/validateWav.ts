export default function validateWav(fileBuffer: Buffer): boolean {
  // "RIFF" (0-3) + tamanho (4-7) + "WAVE" (8-11).
  // Checar so "RIFF" aceitaria WebP e AVI, que usam o mesmo container.
  const isWav: boolean =
    fileBuffer[0] === 0x52 && // 'R'
    fileBuffer[1] === 0x49 && // 'I'
    fileBuffer[2] === 0x46 && // 'F'
    fileBuffer[3] === 0x46 && // 'F'
    fileBuffer[8] === 0x57 && // 'W'
    fileBuffer[9] === 0x41 && // 'A'
    fileBuffer[10] === 0x56 && // 'V'
    fileBuffer[11] === 0x45; // 'E'

  return isWav;
}
