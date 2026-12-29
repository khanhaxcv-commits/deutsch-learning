import './sch.css'
const base=import.meta.env.BASE_URL+'sch/'
const menu=['Tổng quan','Khẩu hình','Các bước đọc','Lỗi dễ mắc','Phân biệt âm','Luyện từ','Luyện câu','Kiểm tra']
const vocab=[
 ['schnell','schnell','ʃnɛl','nhanh',1],
 ['schule','die Schule','ˈʃuːlə','trường học',1],
 ['kirsche','die Kirsche','ˈkɪʁʃə','quả anh đào',2],
 ['fisch','der Fisch','fɪʃ','con cá',3]
] as const
const quiz=[
 ['kirche','die Kirche','die Kirsche','Trong Kirche, ch là [ç].'],
 ['fisch','die Schule','der Fisch','Fisch kết thúc bằng [ʃ].'],
 ['kirsche','die Kirche','die Kirsche','Kirsche có [ʃ] sau r.'],
 ['schnell','schnell','die Schule','Trong schnell, [n] đứng ngay sau [ʃ].'],
 ['go','Er läuft schnell.','Ich gehe zur Schule.','Bạn nghe thấy Schule ở cuối câu.']
]
const play=(id:string,label:string,txt='▶')=>`<button data-clip="${id}" aria-label="Nghe ${label}" class="listen">${txt}</button>`
const wave='<span class="signal" aria-hidden="true">'+Array.from({length:32},(_,i)=>'<i style="height:'+Math.round(15+72*Math.abs(Math.sin(i*.4)*Math.sin(i*1.74)))+'%"></i>').join('')+'</span>'
const mark=(s:string)=>s.replace(/sch/i,'<strong>$&</strong>')
const mic='<button class="mic">🎙 Ghi âm</button><span class="take"></span>'
type Model={saved:string[],done:string[],notes:Record<string,string>,scores:Record<string,string>}
export function mountSch(root:HTMLElement,side:HTMLElement,state:Model,save:()=>void,close:()=>void,notify:(s:string)=>void){
 const controller=new AbortController()
 const {signal}=controller
 const q=<T extends HTMLElement=HTMLElement>(s:string)=>document.querySelector<T>(s)!
 document.body.classList.add('studying')
 side.innerHTML='<h3>Trong bài này</h3>'+menu.map((m,i)=>`<button data-jump="${i}"><b>0${i+1}</b>${m}</button>`).join('')+
 '<hr><button data-star="sch">Lưu bài</button><button data-jump="8">✎ Ghi chú</button><button data-search>Tìm kiếm</button>'
 root.innerHTML=`
 <section><div class="trail"><a href="#sounds">Phát âm</a>　/　Tổ hợp chữ　/　SCH</div>
 <h1>Cách phát âm SCH <em>[ʃ]</em></h1>
 <div class="sub">Âm xát sau lợi vô thanh</div>
 <div class="panel soundbar">${play('sch','âm SCH')}<b>Nghe âm [ʃ]</b>${wave}
 <button data-rate="1" aria-pressed="true">1×</button><button data-rate="0.6" aria-pressed="false">0.6×</button>
 <button id="repeat" aria-pressed="false">↻ Lặp lại</button>${mic}</div></section>
 <section><h2>Khẩu hình và luồng hơi</h2>
 <video class="articulation-video" controls playsinline preload="none" aria-label="Video hướng dẫn phát âm SCH" src="${base}SCH.mp4">
 Trình duyệt của bạn không hỗ trợ phát video.
 </video>
 <div class="panel">
 <div class="film" role="img" aria-label="Môi tròn dần. Phần trước lưỡi nâng gần sau gờ lợi, hơi đi qua khe hẹp ra miệng."></div>
 <div class="transport"><button id="motion">▶ Xem chuyển động</button><input type="range" min="0" max="39" value="16" aria-label="Khung hình"><label><input type="checkbox" id="slow"> Chậm</label><a href="${base}sch.gif" download>Tải GIF</a></div></div>
 <div class="tips"><div>Môi · Hơi tròn, đưa ra trước</div><div>Răng · Hơi hé, không cắn</div><div>Cổ họng · Không rung</div></div>
 <p>Nâng phần trước lưỡi về phía sau gờ lợi trên. Giữ khe hẹp để hơi thoát đều. Đặt nhẹ tay lên cổ để kiểm tra độ rung khi đọc riêng [ʃ].</p></section>
 <section><h2>Đọc schnell trong 4 bước <em>[ʃnɛl]</em></h2>
 <div class="panel">${[
 ['sch','ʃ','Hơi tròn môi, thổi đều qua khe hẹp.'],
 ['schn','ʃn','Chạm đầu lưỡi vào gờ lợi, chuyển hơi qua mũi và bắt đầu rung dây thanh.'],
 ['schne','ʃnɛ','Hạ lưỡi, mở hàm và đọc [ɛ] ngắn.'],
 ['schnell','ʃnɛl','Chạm gờ lợi lần nữa, để hơi thoát hai bên lưỡi.']
 ].map(([id,ipa,desc],i)=>`<div class="step"><b>${i+1}</b><em>[${ipa}]</em><span>${desc}</span>${play(id,'bước '+(i+1))}</div>`).join('')}</div>
 <div class="hint"><b>Mẹo cho người Việt</b> · Nối thẳng [ʃ] sang [n], đừng chèn âm ơ.</div></section>
 <section><h2>Lỗi dễ mắc</h2>
 <div class="panel errors"><div><b>✕　Lỗi thường gặp</b><b>✓　Cách đọc đúng</b></div>
 <div><span>Đọc tách s – c – h</span><span>Gộp sch thành một âm [ʃ].</span></div>
 <div><span>Chặn hơi rồi bật ra</span><span>Giữ tiếng xát đều, kéo dài được.</span></div></div></section>
 <section><h2>Phân biệt âm</h2><div class="pairs">
 <div class="panel">${play('kirche','Kirche')}<div><b>die Kirche　[ç]</b><br>Nhà thờ · Nâng giữa lưỡi</div><i>⛪</i></div>
 <div class="panel">${play('kirsche','Kirsche')}<div><b>die Kirsche　[ʃ]</b><br>Quả anh đào · Hơi tròn môi</div><i>🍒</i></div></div></section>
 <section><div class="filter"><h2>Luyện từ</h2>${['Tất cả','Đầu từ','Giữa từ','Cuối từ'].map((v,i)=>`<button data-filter="${i}" aria-pressed="${!i}">${v}</button>`).join('')}</div>
 <div class="panel">${vocab.map(([id,name,ipa,meaning,pos])=>`<div class="word" data-pos="${pos}">${play(id,name)}<b lang="de">${mark(name)}</b><span>[${ipa}]</span><span>${meaning}</span><button data-star="w-${name.split(' ').at(-1)}" aria-label="Lưu ${name}"></button></div>`).join('')}</div></section>
 <section><h2>Luyện câu</h2><div class="panel">${[['run','Er läuft schnell.','Anh ấy chạy nhanh.'],['go','Ich gehe zur Schule.','Tôi đi đến trường.']].map(([id,de,vi])=>`<div class="sentence">${play(id,de)}<div><b lang="de">${mark(de)}</b><br>${vi}</div>${mic}</div>`).join('')}</div>
 <small>Bản thu của bạn chỉ ở trong tab này và sẽ mất khi bạn rời bài.</small></section>
 <section><h2>Kiểm tra</h2><div class="panel test" aria-live="polite"></div></section>
 <section><h2>Ghi chú cá nhân</h2><textarea name="schNotes" aria-label="Ghi chú SCH" placeholder="Tự động lưu trên thiết bị này"></textarea>
 <div class="transport"><button id="finish"></button><a href="#ch">Bài tiếp theo · CH →</a></div>
 <small>Giọng đọc tổng hợp · Hình mô phỏng giản lược · <a href="https://www.angl.hu-berlin.de/department/staff-faculty/academic/mcintyre/unterrichtsmaterialien/intro.pho.new.pdf/%40%40download/file/intro.pho.new.pdf#page=2">Tham khảo khẩu hình</a></small></section>`
 q<HTMLTextAreaElement>('article textarea').value=state.notes.sch||''
 const parts=Array.from(root.querySelectorAll('section'))
 const jumps=side.querySelectorAll<HTMLButtonElement>('[data-jump]')
 function highlight(){
   let i=parts.filter(s=>s.getBoundingClientRect().top<innerHeight*.32).length-1
   if(scrollY+innerHeight>=document.documentElement.scrollHeight-2)i=7
   jumps.forEach((b,k)=>b.classList.toggle('current',k===Math.max(0,i)))
 }
 window.addEventListener('scroll',highlight,{signal})
 highlight()
 const stars=()=>document.querySelectorAll<HTMLButtonElement>('[data-star]').forEach(b=>{
   const id=b.dataset.star!,on=state.saved.includes(id)
   b.textContent=(on?'★':'☆')+(id==='sch'?on?' Đã lưu':' Lưu bài':'')
   b.setAttribute('aria-pressed',String(on))
 })
 stars()
 const finish=()=>q('#finish').textContent=state.done.includes('sch')?'✓ Đã học':'Đánh dấu đã học'
 finish()
 const film=q('.film'),range=q<HTMLInputElement>('article input[type=range]')
 film.insertAdjacentHTML('afterend','<div class="mobileFrame"></div><div class="mobileFrame side"></div>')
 const front=q('.mobileFrame'),sideView=q('.mobileFrame.side')
 front.style.backgroundImage=sideView.style.backgroundImage=film.style.backgroundImage='url("'+base+'frames.webp")'
 let tick=0
 function frame(){
  const n=Number(range.value)
  front.style.backgroundPosition=(n%4)*100/3.64+'% '+Math.floor(n/4)*100/9+'%'
  sideView.style.backgroundPosition=((n%4)+.36)*100/3.36+'% '+Math.floor(n/4)*100/9+'%'
  film.style.backgroundPosition=(n%4)*100/3+'% '+Math.floor(n/4)*100/9+'%'
 }
 function motion(on:boolean){
  clearInterval(tick)
  q('#motion').textContent=on?'Ⅱ Tạm dừng':'▶ Xem chuyển động'
  tick=on?window.setInterval(()=>{range.value=String((+range.value+1)%40);frame()},q<HTMLInputElement>('#slow').checked?180:90):0
 }
 range.oninput=()=>{motion(false);frame()}
 q('#slow').onchange=()=>motion(!!tick)
 frame()
 let rate=1,loop=false,active:HTMLButtonElement|undefined
 const sound=new Audio()
 function stop(){
   sound.pause()
   active?.classList.remove('playing')
   active=undefined
   root.querySelectorAll('audio').forEach(el=>el.pause())
 }
 sound.onended=stop
 function playClip(b:HTMLButtonElement){
   const same=active===b
   stop()
   if(same)return
   active=b;b.classList.add('playing')
   sound.src=base+b.dataset.clip+'.wav'
   sound.playbackRate=rate
   sound.loop=loop
   sound.play().catch(err=>{if(err.name!=='AbortError'&&!signal.aborted){stop();notify('Không tải được mẫu. Hãy kiểm tra kết nối.')}})
 }

 let recorder:MediaRecorder|undefined,waiting=false,timeout=0
 const urls=new Set<string>()
 async function record(b:HTMLButtonElement){
   if(waiting)return
   if(recorder){if(recorder.state==='recording')recorder.stop();return}
   stop();waiting=true
   const slot=b.nextElementSibling as HTMLElement
   let stream:MediaStream|undefined
   try{
     stream=await navigator.mediaDevices.getUserMedia({audio:true})
     const release=()=>stream?.getTracks().forEach(t=>t.stop())
     if(signal.aborted){release();return}
     stop()
     const rec=new MediaRecorder(stream)
     const chunks:Blob[]=[]
     rec.ondataavailable=e=>chunks.push(e.data)
     rec.onstop=()=>{
       clearTimeout(timeout);release();recorder=undefined
       if(signal.aborted)return
       b.textContent='🎙 Ghi lại'
       if(!chunks.length){notify('Chưa ghi được âm thanh.');return}
       const old=slot.querySelector('audio')
       if(old){URL.revokeObjectURL(old.src);urls.delete(old.src)}
       const url=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}))
       urls.add(url)
       const take=new Audio(url)
       take.controls=true
       take.onplay=()=>{sound.pause();active?.classList.remove('playing');active=undefined;root.querySelectorAll('audio').forEach(a=>{if(a!==take)a.pause()})}
       slot.replaceChildren(take)
     }
     rec.start();recorder=rec;b.textContent='■ Dừng ghi'
     timeout=window.setTimeout(()=>{if(rec.state==='recording')rec.stop()},20000)
   }catch{stream?.getTracks().forEach(t=>t.stop());notify('Không mở được micro. Hãy kiểm tra quyền của trang.')}
   finally{waiting=false}
 }
 const box=q('.test')
 let index=0,score=0
 const correct=[0,1,1,0,1]
 function question(){
   const [id,a,b]=quiz[index]
   box.innerHTML=`<div class="question"><b>Bạn nghe thấy ${index===4?'câu':'từ'} nào?</b> Câu ${index+1} / 5 <progress max="5" value="${index+1}"></progress></div>
   <div class="question">${play(id,'câu hỏi')}${wave}${play(id,'lại','↻ Nghe lại')}</div>
   <div class="pairs">${[a,b].map((v,i)=>`<label><input type="radio" name="answer" value="${i}"> ${i?'B':'A'}　${v}</label>`).join('')}</div>
   <p></p><button id="check">Kiểm tra đáp án</button>`
 }
 question()
 function check(){
   const selected=box.querySelector<HTMLInputElement>('input:checked')
   if(!selected){notify('Chọn một đáp án trước nhé.');return}
   stop()
   const ok=+selected.value===correct[index]
   if(ok)score++
   box.querySelectorAll('input').forEach(v=>v.disabled=true)
   box.querySelector('p')!.textContent=(ok?'✓ Chính xác. ':'Đáp án đúng là '+quiz[index][correct[index]+1]+'. ')+quiz[index][3]
   const btn=q('#check')
   btn.id='advance';btn.textContent=index===4?'Xem kết quả':'Câu tiếp theo'
   if(index===4){state.scores.sch=score+'/5';result.textContent='Kết quả vừa lưu · '+state.scores.sch;save()}
 }
 const result=document.createElement('small')
 box.after(result)
 if(state.scores.sch)result.textContent='Kết quả lần trước · '+state.scores.sch
 document.addEventListener('click',e=>{
   const b=(e.target as HTMLElement).closest('button')
   if(!b)return
   const d=b.dataset
   if(d.jump){close();parts[+d.jump].scrollIntoView();if(d.jump==="8")q("article textarea").focus({preventScroll:true})}
   if(d.star){
     const id=d.star
     state.saved=state.saved.includes(id)?state.saved.filter(v=>v!==id):[id,...state.saved]
     stars();save()
   }
   if(d.clip){if(recorder||waiting)notify('Dừng ghi trước khi nghe mẫu.');else playClip(b)}
   if(b.matches('.mic'))void record(b)
   if(d.rate){
     rate=+d.rate;sound.playbackRate=rate
     root.querySelectorAll('[data-rate]').forEach(v=>v.setAttribute('aria-pressed',String(b===v)))
   }
   if(d.filter){
     root.querySelectorAll('[data-filter]').forEach(v=>v.setAttribute('aria-pressed',String(b===v)))
     root.querySelectorAll<HTMLElement>('[data-pos]').forEach(v=>v.hidden=d.filter!=='0'&&d.filter!==v.dataset.pos)
   }
   switch(b.id){
    case 'motion':motion(!tick);break
    case 'repeat':sound.loop=loop=!loop;b.setAttribute('aria-pressed',String(loop));break
    case 'finish':state.done=state.done.includes('sch')?state.done.filter(i=>i!=='sch'):['sch',...state.done];save();finish();break
    case 'check':check();break
    case 'advance':
     stop()
     if(++index<5)question()
     else box.innerHTML='<h3>Kết quả · '+score+'/5</h3><button id="restart">Luyện lại</button>'
     break
    case 'restart':index=score=0;question();break
   }
 },{signal})
 return ()=>{
   controller.abort();clearInterval(tick);clearTimeout(timeout);stop()
   if(recorder?.state==='recording')recorder.stop()
   urls.forEach(url=>URL.revokeObjectURL(url))
   document.body.classList.remove('studying')
   root.innerHTML=''
 }
}

