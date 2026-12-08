const phrases = [
  {zh:"你好",sixian:"ngiˇ hoˋ",hailu:"ngiˇ hoˊ",mandarin:"nǐ hǎo",english:"hello",japanese:"こんにちは",korean:"안녕하세요"},
  {zh:"謝謝",sixian:"ˊ siaˋ",hailu:"ˋ siaˇ",mandarin:"xiè xie",english:"thank you",japanese:"ありがとう",korean:"고마워요"},
  {zh:"食飯（吃飯）",sixian:"siid fanˋ",hailu:"shidˋ fanˇ",mandarin:"chī fàn",english:"eat a meal",japanese:"ごはんを食べる",korean:"밥 먹다"},
  {zh:"日頭（太陽）",sixian:"ngidˋ teuˇ",hailu:"ngidˋ teuˇ",mandarin:"tài yáng",english:"sun",japanese:"太陽（たいよう）",korean:"해"},
  {zh:"屋下（家）",sixian:"vugˋ haˊ",hailu:"vugˋ haˊ",mandarin:"jiā",english:"home",japanese:"家（いえ）",korean:"집"},
  {zh:"唱歌",sixian:"chongˋ goˊ",hailu:"chongˇ goˋ",mandarin:"chàng gē",english:"sing a song",japanese:"歌を歌う",korean:"노래하다"},
  {zh:"月光",sixian:"ngiedˋ gongˊ",hailu:"ngiedˋ gongˋ",mandarin:"yuè guāng",english:"moonlight",japanese:"月明かり",korean:"달빛"},
  {zh:"𠊎（我）",sixian:"ngaiˇ",hailu:"ngaiˇ",mandarin:"wǒ",english:"I / me",japanese:"私（わたし）",korean:"나"}
];
const rows = document.querySelector('#phraseRows'), searchInput = document.querySelector('#searchInput'), dialectSelect = document.querySelector('#dialectSelect');
function renderPhrases(){
  const term=searchInput.value.trim().toLowerCase(), dialect=dialectSelect.value;
  const matches=phrases.filter(p=>Object.values(p).join(' ').toLowerCase().includes(term));
  rows.innerHTML=matches.map(p=>`<tr><td>${p.zh}</td><td>${dialect==='海陸腔'?p.hailu:p.sixian} <span class="dialect-tag">${dialect==='全部'?'四縣':dialect.replace('腔','')}</span></td><td>${p.mandarin}</td><td>${p.english}</td><td>${p.japanese}</td><td>${p.korean}</td></tr>`).join('');
  document.querySelector('#emptyState').hidden=matches.length>0;
  document.querySelector('#resultCount').textContent=`顯示 ${matches.length} 筆常用短語`;
}
searchInput.addEventListener('input',renderPhrases);dialectSelect.addEventListener('change',renderPhrases);renderPhrases();
document.addEventListener('keydown',e=>{if(e.key==='/'&&!['INPUT','TEXTAREA'].includes(document.activeElement.tagName)){e.preventDefault();searchInput.focus()}});
const lyricSeeds=[
  {label:'主歌靈感',lines:['灶跤个煙，慢慢行過窗仔邊','你講个故事，還在耳公脣轉','風輕輕吹過老屋个門前','𠊎想摎（和）你，再唱一擺（次）']},
  {label:'副歌靈感',lines:['行過幾多山，還係想轉屋下','日頭落山个時節，心肝就知影','一句熟識个話，陪𠊎行遠遠','這條路有你，哪位都係屋下']},
  {label:'橋段靈感',lines:['若係有一日，記憶變到細細','請你唱這條歌，分（給）𠊎聽著','月光照著老街，照著轉屋个人','一句慢慢講，聽到心肚肚']},
  {label:'主歌靈感',lines:['落雨个下晝，窗仔打開一縫','田脣个禾仔，摎風共下搖動','你留个紙條，夾在舊書裡肚','𠊎輕輕讀過，像你還在隔壁']}
];
let generated=false,currentPrompt='';
const customTheme=document.querySelector('#customTheme'),themeSelect=document.querySelector('#themeSelect');
themeSelect.addEventListener('change',()=>{customTheme.hidden=themeSelect.value!=='custom';if(!customTheme.hidden)customTheme.focus()});
function getTheme(){return themeSelect.value==='custom'?(customTheme.value.trim()||'一個還沒命名的小小故事'):themeSelect.value}
function generate(){const seed=lyricSeeds[Math.floor(Math.random()*lyricSeeds.length)],theme=getTheme(),genre=document.querySelector('#genreSelect').value,mood=document.querySelector('#moodSelect').value;
 document.querySelector('#ideaContent').innerHTML=`<div class="idea-copy"><div class="idea-tags"><span>${themeSelect.options[themeSelect.selectedIndex].text==='自己寫一個主題…'?'自由主題':themeSelect.options[themeSelect.selectedIndex].text}</span><span>${seed.label}</span></div><p class="lyric-label">${seed.label.toUpperCase()} / HAKKA LYRIC SEED</p><blockquote>${seed.lines.join('\n')}</blockquote></div>`;
 currentPrompt=`請創作一首以「${theme}」為主題的客語歌曲。曲風：${genre}。情緒：${mood}。歌曲以四縣腔客語為主，保留客語語感與文化脈絡，避免逐字翻譯；請安排主歌、易記的副歌與簡短橋段，旋律自然好唱，並以真實樂器質地呈現。可參考以下歌詞意象，但請重新創作，不需照抄：${seed.lines.join('／')}。`;
 document.querySelector('#promptText').textContent=currentPrompt;document.querySelector('#statusText').textContent='靈感已更新';generated=true;
}
document.querySelector('#generateBtn').addEventListener('click',generate);
const toast=document.querySelector('#toast');let toastTimer;
async function copyPrompt(){if(!generated){generate()}try{await navigator.clipboard.writeText(currentPrompt);showToast('音樂提示詞已複製！')}catch{const area=document.createElement('textarea');area.value=currentPrompt;document.body.appendChild(area);area.select();document.execCommand('copy');area.remove();showToast('音樂提示詞已複製！')}}
function showToast(msg){toast.textContent=msg;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2100)}
document.querySelector('#copyBtn').addEventListener('click',copyPrompt);
