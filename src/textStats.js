export function analyseText(text = '') {
  const trimmed = text.trim();
  const words = trimmed ? trimmed.split(/\s+/) : [];
  const sentences = trimmed ? (trimmed.match(/[^.!?]+[.!?]+/g) || [trimmed]).length : 0;
  const paragraphs = trimmed ? trimmed.split(/\n\s*\n/).filter(Boolean).length : 0;
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const readingMinutes = words.length / 200;
  const speakingMinutes = words.length / 130;
  const freq = new Map();
  for (const raw of words) {
    const word = raw.toLowerCase().replace(/[^a-z0-9']/g, '');
    if (word.length > 2) freq.set(word, (freq.get(word) || 0) + 1);
  }
  const topWords = [...freq.entries()].sort((a,b)=>b[1]-a[1] || a[0].localeCompare(b[0])).slice(0,8).map(([word,count])=>({word,count}));
  const avgWordLength = words.length ? charactersNoSpaces / words.length : 0;
  return { words: words.length, characters, charactersNoSpaces, sentences, paragraphs, readingMinutes, speakingMinutes, avgWordLength, topWords };
}
export function formatMinutes(minutes) {
  if (minutes <= 0) return '0 sec';
  if (minutes < 1) return `${Math.max(1, Math.round(minutes*60))} sec`;
  return `${minutes.toFixed(1)} min`;
}
