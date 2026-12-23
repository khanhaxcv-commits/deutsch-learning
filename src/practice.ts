import {words} from './data'
const quizzes=[
 ['Đại từ nào đi với machst?','du','wir','ich','Du đi với đuôi -st.'],
 ['CH trong Buch đọc thế nào?','[x]','[ç]','[ʃ]','Sau u, ch đọc [x].'],
 ['Đâu là nhà thờ?','Kirche','Kirsche','Schule','Kirche có âm [ç].'],
 ['Ich kaufe ___ Ball.','einen','ein','eine','Ball giống đực, ở đối cách.'],
 ['Halb acht là mấy giờ?','7:30','8:30','8:00','Còn nửa giờ đến tám giờ.'],
 ['Đuôi -er trong Lehrer thường đọc thế nào?','[ɐ]','[iː]','[ɛ]','Đuôi -er không nhấn thường được nguyên âm hóa.'],
 ['Từ nào có âm [ʃ]?','schnell','Buch','ich','Sch là một âm xát.'],
 ['Chọn dạng đúng của sein trong Wir ___ hier.','sind','ist','bin','Wir sind hier nghĩa là Chúng tôi ở đây.']
]
const reading=[
 ['Ich heiße Linh. Ich komme aus Vietnam und wohne in Berlin. Linh đang sống ở đâu?','Berlin','Vietnam','Bonn','Wohnen nói về nơi ở.'],
 ['Heute lerne ich Deutsch. Morgen spiele ich Ball. Hôm nay người nói làm gì?','Học tiếng Đức','Chơi bóng','Đọc sách','Heute nghĩa là hôm nay.'],
 ['Das Buch kostet fünf Euro. Der Ball kostet zwei Euro. Mua cả hai hết bao nhiêu?','7 Euro','5 Euro','2 Euro','Fünf cộng zwei bằng sieben.'],
 ['Die Schule ist links. Rechts ist die Kirche. Bên phải là gì?','Nhà thờ','Trường học','Ga tàu','Rechts là bên phải. Kirche là nhà thờ.']
]
const writing=[
 ['Ich ___ Mai. (tên là)','heiße'],['Wir ___ Deutsch. (học)','lernen'],['Du ___ hier. (sein)','bist'],
 ['Ich kaufe ___ Ball. (một)','einen'],['Wo ___ du? (wohnen)','wohnst'],['Das ist mein ___. (sách)','Buch']
]
function shuffle<T>(items:T[]){
 const a=[...items]
 for(let i=a.length-1;i>0;i--){
   const j=Math.floor(Math.random()*(i+1))
   ;[a[i],a[j]]=[a[j],a[i]]
 }
 return a
}
export function practice(root:HTMLElement,mode:string,say:(s:string)=>void,record:(s:string)=>void){
 const panel=document.createElement('section')
 panel.className='card drill'
 root.append(panel)
 const cards=mode==='cards', speak=mode==='speak', write=mode==='write', listen=mode==='listen'
 const deck=shuffle(words)
 const questions=mode==='quiz'?shuffle(quizzes):mode==='read'?shuffle(reading):write?shuffle(writing):
   deck.slice(0,cards?deck.length:10).map(w=>[w.example,w.title,...shuffle(words.filter(v=>v!==w)).slice(0,2).map(v=>v.title),w.body])
 let index=0,score=0
 const missed:string[]=[]
 function show(){
   const total=questions.length
   panel.innerHTML=''
   function add(tag:string,text:string){
     const node=document.createElement(tag)
     node.textContent=text
     panel.append(node)
     return node
   }
   function button(text:string,fn:()=>void){
     const b=add('button',text);b.onclick=fn
   }
   if(index===total){
     const result=score+'/'+total+(cards?' thẻ nhớ':speak?' câu tự đánh giá đạt':' câu đúng')
     record(result)
     add('h2',result)
     if(missed.length)add('p','Ôn lại · '+missed.join(' • '))
     button('Luyện lại',()=>{panel.remove();practice(root,mode,say,record)})
     const back=add('a','Chọn bài khác') as HTMLAnchorElement
     back.href='#practice'
     return
   }
   const [question,answer,b,c,tip]=questions[index]
   const w=deck[index]
   add('small',(index+1)+' / '+total)
   function grade(ok:boolean){
     if(ok)score++
     else missed.push(answer)
     panel.querySelectorAll('button,input').forEach(el=>el.setAttribute('disabled',''))
     add('p',(ok?'✓ Đúng':'Ôn lại')+' · '+answer+' — '+(tip||question.replace('___',answer)))
     button(index===total-1?'Xem kết quả':'Tiếp tục',()=>{index++;show()})
     panel.querySelector<HTMLButtonElement>('button:enabled')?.focus()
   }
   if(cards||speak){
     add('h2',cards?w.title:w.example)
     button('▷ Nghe mẫu',()=>say(cards?w.title:w.example))
     if(speak)add('p','Đọc to theo mẫu. So sánh nhịp và âm cuối rồi tự đánh giá. Trang không ghi âm.')
     button(cards?'Lật thẻ':'Xem nghĩa',()=>{
       panel.querySelectorAll('button')[1].hidden=true
       add('p',cards?'['+w.ipa+'] · '+w.body+' · '+w.example+' — '+w.tip:w.tip)
       button('Cần ôn',()=>grade(false))
       button(cards?'Đã nhớ':'Đọc được',()=>grade(true))
     })
   }else if(write){
     add('h2',question)
     const field=add('input','') as HTMLInputElement
     field.placeholder='Nhập từ còn thiếu'
     const check=()=>{if(field.value.trim())grade(field.value.trim().normalize()===answer)}
     field.onkeydown=e=>{if(e.key==='Enter')check()}
     button('Kiểm tra',check)
     field.focus()
   }else{
     add('h2',listen?'Bạn nghe thấy từ nào?':question)
     if(listen)button('▷ Nghe từ',()=>say(answer))
     for(const option of shuffle([answer,b,c]))button(option,()=>grade(option===answer))
   }
 }
 show()
}
