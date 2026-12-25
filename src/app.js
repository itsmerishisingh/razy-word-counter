import { analyseText, formatMinutes } from './textStats.js';
const $ = id => document.getElementById(id);
function render() {
  const s = analyseText($('text').value);
  $('words').textContent = s.words; $('chars').textContent = s.characters;
  $('sentences').textContent = s.sentences; $('paragraphs').textContent = s.paragraphs;
  $('reading').textContent = formatMinutes(s.readingMinutes);
  $('speaking').textContent = formatMinutes(s.speakingMinutes);
  $('top').innerHTML = s.topWords.length ? s.topWords.map(w=>`<tr><td>${w.word}</td><td>${w.count}</td></tr>`).join('') : '<tr><td colspan="2">Text likho, top words yahan aayenge.</td></tr>';
}
$('text').addEventListener('input', render); render();
