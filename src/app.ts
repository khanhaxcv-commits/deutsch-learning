import {mountSch} from './sch'
let unmountSch:(()=>void)|undefined
import {words, lessons, labels, units, sounds, endingEnExamples} from './data'
import {practice} from './practice'
const all:Entry[] = [...lessons,...words]
type Entry = typeof lessons[number] | typeof words[number]
const get = (id:string) => all.find(x=>x.id===id)
const $ = (s:string) => document.querySelector<HTMLElement>(s)!
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const key='deutsch-v1'
const initial={saved:[] as string[],done:[] as string[],recent:[] as string[],notes:{} as Record<string,string>,dark:false,rate:0.85,scores:{} as Record<string,string>}
let state=initial
let timer:number
function notify(msg:string){
  $('#notice').textContent=msg
  clearTimeout(timer)
  timer=window.setTimeout(()=>$('#notice').textContent='',4500)
}
try {state={...initial,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{notify('Không thể đọc dữ liệu đã lưu.')}
function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}
  catch{notify('Không lưu được trên thiết bị này. Hãy kiểm tra quyền lưu trữ.')}
}
function say(text:string){
  const fail=()=>notify('Không phát được âm thanh. Hãy cài giọng tiếng Đức trong thiết bị và thử lại.')
  if(!window.speechSynthesis)return fail()
  const synth=window.speechSynthesis
  synth.cancel()
  const voice=synth.getVoices().find(v=>/^de[-_]DE/i.test(v.lang))||synth.getVoices().find(v=>v.lang.startsWith('de'))
  if(!voice && synth.getVoices().length)return fail()
  const speech=new SpeechSynthesisUtterance(text)
  speech.lang='de-DE'
  if(voice)speech.voice=voice
  speech.rate=state.rate
  speech.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))fail()}
  synth.speak(speech)
}
window.speechSynthesis?.getVoices()
const link=(id:string,title=labels[id])=>'<a href="#'+id+'">'+esc(title)+'</a>'
const bar=(ids:string[])=>'<div class="bar">'+ids.map(id=>link(id)).join('')+'</div>'
const audio=(text:string)=>'<button data-say="'+esc(text)+'">▷ Nghe</button>'
const empty=(msg:string)=>'<p class="muted">'+msg+'</p>'
function row(item:Entry,detail=''){
  const {group,id,title}=item
  const [tone,icon]=({sounds:['blue','♪'],grammar:['purple','Aa'],talk:['orange','…'],words:['green','W']} as Record<string,string[]>)[group]
  return `<a class="row" href="#${id}"><span class="${tone}">${icon}</span>${esc(title)}<small>${esc(detail||('ipa' in item?item.body:labels[group]))}</small>${state.done.includes(id)?'✓':'›'}</a>`
}
function list(items:Entry[]){
  return items.length?items.map(x=>row(x)).join(''):empty('Chưa có nội dung.')
}
const from=(ids:string[])=>ids.map(get).filter((x):x is Entry=>!!x)
const feeds=()=>({recent:from(state.recent),saved:from(state.saved),new:from(['ipa','sch','ch',...lessons.map(l=>l.id).filter(id=>!['ipa','sch','ch'].includes(id))])})
const modes=['cards','quiz','listen','speak','read','write']
const groups=['sounds','words','grammar','talk']
const article=$('article')
const dialog=document.querySelector('dialog')!
const input=dialog.querySelector('input')!
const normal=(s:string)=>s.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d').replaceAll('ß','ss')
function search(){
  const q=normal(input.value.trim())
  const rank=(x:Entry)=>normal(x.title).split(' ').includes(q)?0:normal(x.title).includes(q)?1:2
  const hits=all.filter(x=>q.split(/\s+/).every(part=>normal(Object.values(x).join(' ')).includes(part))).sort((a,b)=>rank(a)-rank(b))
  $('#results').innerHTML=q?(hits.length?list(hits):empty('Không tìm thấy. Thử “schnell”, “đại từ” hoặc “sách”.')):list([...from(state.recent),...lessons].slice(0,6))
}
function openSearch(){input.value='';search();dialog.showModal();input.focus()}
input.oninput=search
dialog.querySelector('form')!.onsubmit=e=>{e.preventDefault();$('#results a')?.click()}
function endingEnGuide(){
  return `<section class="card lesson">
    <h2>Ví dụ IPA</h2>
    <p>Mỗi cặp đi từ cách đọc có [ə] nhẹ đến cách đọc lược [ə]. Nút Nghe dùng giọng tiếng Đức của thiết bị. Cách đọc đuôi có thể khác tùy giọng.</p>
    <ul>${endingEnExamples.map(([term,full,reduced])=>`
      <li><strong lang="de">${term}</strong> [${full}] → [${reduced}] ${audio(term)}</li>`).join('')}</ul>
    <p>Sau âm môi [p, b], đuôi có thể thành [m̩]. Sau âm ngạc mềm [k, ɡ], đuôi có thể thành [ŋ̩], gần với âm “ng” tiếng Việt. Đây là hiện tượng đồng hóa vị trí cấu âm.</p>
    <p>Hãy luyện [ən] nhẹ với <span lang="de">kommen, wohnen, spielen</span> và <span lang="de">lernen</span>. Khi nói tự nhiên, mức độ lược [ə] còn tùy từ, người nói và tốc độ nói.</p>
    <h2>Luyện đọc A1</h2>
    <ol>
      <li>Đọc <span lang="de">sitzen</span> [ˈzɪt͡sən] chậm hai lần. Nhấn âm đầu và giữ [ə] thật ngắn.</li>
      <li>Thử [ˈzɪt͡sn̩]. Sau [t͡s], chạm đầu lưỡi vào gờ lợi trên và cho hơi qua mũi để tạo [n̩]. Chuyển thẳng sang [n̩] để tránh chèn thêm tiếng “ờ”.</li>
      <li>Lặp lại với <span lang="de">guten</span> [ˈɡuːtn̩], rồi đọc cả cụm <span lang="de">Guten Tag!</span> Giữ đuôi nhẹ khi nối vào từ tiếp theo.</li>
    </ol>
    <p><a href="https://langsci-press.org/catalog/view/101/186/492-1#page=112">Tài liệu ngữ âm tiếng Đức</a> · <a href="https://www.ipds.uni-kiel.de/kjk/pub_exx/aipuk35/kkjr.pdf#page=14">Nghiên cứu về lược âm schwa</a></p>
  </section>`
}
function entry(x:Entry){
  const {id,title,group,body,example,tip,refs}=x
  const word='term' in x && 'ipa' in x
  const related=word?lessons.filter(l=>l.refs.includes(x.term)):words.filter(w=>refs.includes(w.term))
  const spoken=example.replace(/\[[^\]]+\]/g,'').replace(/[→+•]/g,'. ').replace(/([.]\s*)+$/,'').trim()
  const sequence=units.flatMap(u=>u.slice(1))
  const next=sequence[sequence.indexOf(id)+1]
  return `<div class="bar">
    <button data-toggle="saved">${state.saved.includes(id)?'★ Đã lưu':'☆ Lưu bài'}</button>
    <button data-toggle="done">${state.done.includes(id)?'✓ Đã học':'Đánh dấu đã học'}</button>
    ${word?audio(title):''}</div>
    <section class="card lesson">
    ${word?'<p class="ipa">['+x.ipa+'] · '+x.term+' '+audio(x.term)+'</p>':''}
    <p>${body}</p>
    ${id==='am-ts'?`<video class="articulation-video" controls playsinline preload="none" aria-label="Video tập phát âm [t͡s]" src="${import.meta.env.BASE_URL}pronunciation/Tap-am-ts.mp4">
      Trình duyệt của bạn không hỗ trợ phát video.
    </video>`:''}
    <blockquote lang="de">${example} ${audio(spoken||related.map(w=>w.title).join('. '))}</blockquote>
    <p>${tip}</p></section>
    ${id==='ipa'?`<section class="card lesson">
      <h2>Tra nhanh các ký hiệu IPA</h2>
      <ul>
        <li><strong>[ː] — trường âm.</strong> Đặt sau nguyên âm để chỉ âm dài, như [aː], [iː], [eː], [oː], [uː]. Trong các cặp ở trên, nguyên âm ngắn được ghi không có [ː].</li>
        <li><strong>[ˈ] — trọng âm chính.</strong> Nhấn âm tiết ngay sau dấu này, như âm đầu của <span lang="de">Lehrer</span> [ˈleːʁɐ].</li>
        <li><strong>[ʔ] — âm tắc thanh môn.</strong> Khép rồi mở nhẹ thanh môn khi bắt đầu nguyên âm. Có thể gặp ở đầu từ, như <span lang="de">Apfel</span> [ˈʔapfl̩].</li>
        <li><strong>[ɪ̯], [ʊ̯], [ɐ̯] — âm không tạo âm tiết riêng.</strong> Đọc lướt cùng nguyên âm đứng trước, như <span lang="de">dein</span> [daɪ̯n], <span lang="de">Haus</span> [haʊ̯s] và <span lang="de">Uhr</span> [uːɐ̯]. Ở <span lang="de">Uhr</span>, [ɐ̯] là cách đọc nguyên âm hóa của r.</li>
        <li><strong>[n̩], [l̩], [m̩] — phụ âm tạo âm tiết.</strong> Dấu gạch dọc dưới cho biết phụ âm tự làm hạt nhân âm tiết. Một trường hợp thường gặp là khi lược [ə] ở đuôi không nhấn, như <span lang="de">sitzen</span> [ˈzɪt͡sən] → [ˈzɪt͡sn̩]. Từ này vẫn có hai âm tiết. ${link('ending-en','Xem thêm về đuôi -en')}</li>
      </ul>
      <h2>Khi tra bảng chữ cái</h2>
      <p>${link('abc','Bảng chữ cái tiếng Đức')} ghi tên gọi để luyện đánh vần. Khi phiên âm các tên đó, dấu IPA vẫn có thể xuất hiện. Chẳng hạn, tên A có nguyên âm dài [aː], V có nguyên âm đôi [faʊ̯], và <span lang="de">Eszett</span> có trọng âm chính ở âm cuối [ɛsˈt͡sɛt]. Phiên âm chi tiết có thể ghi [ʔ] khi đọc A riêng lẻ là [ʔaː].</p>
    </section>`:''}
    ${id==='ipa'?$('#ipa-symbols').innerHTML:''}
    ${id==='abc'?`<section class="card lesson">
      <h2>Phiên âm tên chữ A, Y và V</h2>
      <ul>
        <li><strong>A</strong> [aː]</li>
        <li><strong>Y</strong> [ˈʏpsilɔn]</li>
        <li><strong>V</strong> [faʊ̯]</li>
      </ul>
      <p>${link('vo-long','Xem giải thích ở Vỡ lòng')} · ${link('ipa','Tra nhanh các ký hiệu IPA')}</p>
    </section>
    <section class="card lesson">
      <h2>Luyện cách đọc chữ C</h2>
      <p>Tên chữ C đọc là <strong>[t͡seː]</strong>. Bắt đầu bằng [t͡s], rồi nối ngay sang [eː] và giữ âm [eː] dài. Quan sát khẩu hình trong clip và đọc theo. Clip không có tiếng.</p>
      <video class="articulation-video" controls playsinline preload="metadata" aria-label="Video tập chậm cách đọc tên chữ C" src="${import.meta.env.BASE_URL}pronunciation/10-C-tap-cham.mp4">
        Trình duyệt của bạn không hỗ trợ phát video.
      </video>
      <details>
        <summary>Xem GIF khẩu hình chữ C</summary>
        <img class="articulation-video" src="${import.meta.env.BASE_URL}pronunciation/10-C-khau-hinh.gif" width="960" height="858" loading="lazy" alt="Khẩu hình khi nối âm [t͡s] với nguyên âm dài [eː] để đọc tên chữ C">
      </details>
      <p>${link('am-ts','Luyện riêng âm [t͡s]')}</p>
    </section>`:''}
    ${id==='ending-en'?endingEnGuide():''}
    ${id==='ipa'?'<h2>Chọn từ mẫu để nghe</h2><div class="phonemes">'+sounds.map(pair=>{
      const [symbol,sample]=pair.split(' ')
      return '<button data-say="'+sample+'"><b>['+symbol+']</b>'+sample+'</button>'
    }).join('')+'</div>':''}
    <label>Ghi chú cá nhân<textarea placeholder="Tự động lưu trên trình duyệt này…">${esc(state.notes[id]||'')}</textarea></label>
    <h2>${word?'Bài liên quan':'Từ trong bài'}</h2>${list(related)}
    <div class="bar">${link(group,'← '+labels[group])}${word?link('cards'):link('course')}${!word&&next?link(next,'Tiếp theo · '+get(next)!.title):''}</div>`
}
function course(){
  return units.map(([name,...ids],i)=>`<details class="card" ${ids.some(id=>!state.done.includes(id))?'open':''}><summary>${i+1}. ${name} · ${ids.filter(id=>state.done.includes(id)).length}/${ids.length}</summary>${list(from(ids))}</details>`).join('')
}
function section(id:string){
  if(id==='vo-long')return $('#beginner-guide').innerHTML
  if(id==='sounds')return $('#vowel-articulation').innerHTML+$('#pronunciation-guide').innerHTML+list(all.filter(x=>x.group===id))
  if(groups.includes(id))return list(all.filter(x=>x.group===id))
  if(id==='course')return course()
  if(id==='practice')return modes.map((m,i)=>`<a class="row" href="#${m}">${labels[m]}<small>${['Ôn từ hai mặt','Kiểm tra kiến thức','Nghe và chọn từ','Đọc theo mẫu','Đọc hiểu đoạn ngắn','Điền từ còn thiếu'][i]}</small>›</a>`).join('')
  if(id==='settings')return `<button data-theme>Chế độ ${state.dark?'sáng':'tối'}</button>
    <label>Tốc độ đọc tiếng Đức <select>${[0.6,0.85,1].map(r=>'<option '+(r===state.rate?'selected':'')+'>'+r+'</option>').join('')}</select></label>
    ${audio('Hallo! Ich lerne Deutsch.')}<p>Giọng tổng hợp phụ thuộc vào thiết bị. Dữ liệu học được lưu riêng trong trình duyệt này. Xóa dữ liệu trang sẽ xóa tiến độ.</p>`
  if(id==='progress')return groups.map(g=>{
    const items=all.filter(x=>x.group===g)
    const n=items.filter(x=>state.done.includes(x.id)).length
    return `<p>${link(g)} · ${n}/${items.length}</p><progress value="${n}" max="${items.length}"></progress>`
  }).join('')+'<h2>Lần luyện gần nhất</h2>'+modes.map(m=>'<p>'+link(m)+' · '+(state.scores[m]||'Chưa luyện')+'</p>').join('')
  if(id==='notes')return from(Object.keys(state.notes)).map(x=>row(x)+'<p class="note">'+esc(state.notes[x.id])+'</p>').join('')||empty('Mở bài học hoặc từ để viết ghi chú.')
  return list(Object.hasOwn(feeds(),id)?feeds()[id as keyof ReturnType<typeof feeds>]:[])
}
let route=''
function draw(){
  unmountSch?.();unmountSch=undefined
  dialog.close()
  drawer(false)
  window.speechSynthesis?.cancel()
  const id=location.hash.slice(1)||'home'
  const x=get(id)
  if(x&&id!==route){
    state.recent=[id,...state.recent.filter(i=>i!==id)]
    save()
  }
  route=id
  const title=x?.title||(Object.hasOwn(labels,id)?labels[id]:'Không tìm thấy bài')
  const group=x?.group||(modes.includes(id)?'practice':id)
  document.title=title+' · Deutsch Learning'
  document.body.classList.toggle('dark',state.dark)
  $('#home').hidden=id!=='home'
  article.hidden=id==='home'
  $('#context').innerHTML=groups.includes(group)||group==='practice'?'<section>'+link(group)+'<button data-search>Tìm kiếm</button>'+
   (group==='practice'?modes.map(m=>link(m)).join(''):all.filter(y=>y.group===group).map(y=>link(y.id,y.title)).join(''))+'</section>':''
  document.querySelectorAll('nav a,aside a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')==='#'+(a.closest('nav')?group:id)))
  $('aside').scrollTop=0
  $('#context .active')?.scrollIntoView({block:'nearest'})
  if(id==='sch'){
    unmountSch=mountSch(article,document.getElementById('context')!,state,save,()=>drawer(false),notify)
    return
  }
  if(id==='home'){
    const hints=['Mở '+link('hello','bài đầu tiên trong A1.1')+' để bắt đầu.','Chọn “Lưu bài” để xem lại tại đây.','']
    document.querySelectorAll('.feed').forEach((f,i)=>{
      const items=Object.values(feeds())[i].slice(0,3)
      f.innerHTML=items.length?list(items):empty(hints[i])
    })
  }else{
    article.innerHTML='<div class="crumb">'+link('home')+(x||modes.includes(id)?' / '+link(group):'')+'<button data-search>Tìm kiếm</button></div><h1>'+esc(title)+'</h1>'
    if(modes.includes(id))practice(article,id,say,score=>{state.scores[id]=score;save()})
    else article.insertAdjacentHTML('beforeend',x?entry(x):section(id))
  }
}
function drawer(open:boolean){
  document.body.classList.toggle('open',open)
  $('.drawer').setAttribute('aria-expanded',String(open))
}
document.addEventListener('click',e=>{
  const a=(e.target as Element).closest<HTMLElement>('a,button')
  if(!a)return
  const d=a.dataset
  if(a.matches('a')){dialog.close();drawer(false)}
  if(a.matches('.drawer,#shade'))drawer(!document.body.classList.contains('open'))
  if(a.matches('.fold'))a.setAttribute('aria-expanded',String(a.getAttribute('aria-expanded')!=='true'))
  if('search' in d)openSearch()
  if('close' in d)dialog.close()
  if('theme' in d){
    state.dark=!state.dark;save();document.body.classList.toggle('dark',state.dark)
    if(route==='settings')draw()
  }
  if(d.say)say(d.say)
  if(d.toggle==='saved'||d.toggle==='done'){
    const k=d.toggle
    state[k]=state[k].includes(route)?state[k].filter(i=>i!==route):[route,...state[k]]
    save();draw()
  }
})
article.oninput=e=>{
  const t=e.target
  if(t instanceof HTMLTextAreaElement){
    if(t.value.trim())state.notes[route]=t.value
    else delete state.notes[route]
    save()
  }
  if(t instanceof HTMLSelectElement){state.rate=Number(t.value);save()}
}
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
  if(e.key==='Escape')drawer(false)
})
window.onhashchange=()=>{draw();window.scrollTo(0,0)}
draw()


