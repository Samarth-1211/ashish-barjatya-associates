const guruPortraits=[
  [
    "g0.png",
    "पीठाधीश्वर स्वामी<br>चिन्मयानंद सरस्वती जी"
  ],
  [
    "g1.png",
    "पूज्य स्वामी गिरिजानंद<br>सरस्वती जी महाराज"
  ],
  [
    "g5.png",
    "स्वामी रामानंद जी<br>योगीराज"
  ],
  [
    "g3.png",
    "जगद्गुरु श्री कृपालु<br>जी महाराज"
  ],
  [
    "g4.png",
    "पूज्य गुरुदेव श्री करुणामय<br>एवं पूज्य गुरुमाँ"
  ],
  [
    "sadhguru.webp",
    "सद्गुरु<br>जग्गी वासुदेव जी"
  ],
  [
    "g6.png",
    "श्री रामकृष्ण<br>परमहंस जी"
  ],
  [
    "g7.png",
    "पंडित श्रीराम शर्मा<br>आचार्य जी"
  ],
  [
    "g8.png",
    "पूज्य डॉ. बी. वी.<br>दुबे जी"
  ]
]
gallery.innerHTML=guruPortraits.map(([src,name])=>`<figure><img src="${src}" alt=""><figcaption>${name}</figcaption></figure>`).join("")
const titles={sahasranam:'श्री ललिता सहस्रनाम',trishati:'श्री ललिता त्रिशती',ashtottar:'श्री ललिता अष्टोत्तर शतनामावली',kshama:'देवी अपराध क्षमापन स्तोत्रम्',anand:'श्री आनन्दलहरी'}
const covers={
  sahasranam:['श्री ललिता','सहस्रनाम','१००० नाम','#310205'],
  trishati:['श्री ललिता','त्रिशती','३०० नाम','#21072e'],
  ashtottar:['श्री ललिता','अष्टोत्तरशत','१०८ नाम','#0b1532'],
  kshama:['देवी अपराध','क्षमापन स्तोत्रम्','१२ श्लोक','#39100a'],
  anand:['श्री','आनन्दलहरी','२० श्लोक','#01251c']
}
const icon=id=>'<svg class="icon" aria-hidden="true"><use href="#'+id+'Icon"/></svg>'
const tracks=[
  ['नाम','naam','माँ तेरे कितने नाम सुहाएँ','tseuJ65y98o','5:20'],
  ['चरण','charan','माँ तेरे चरणों में मेरा संसार है','kjuTRzI_gTI','5:02'],
  ['कांची','kanchi','कांची की रानी, हे माँ कामाक्षी','jqp6XNy4zA8','4:03'],
  ['गुरु','guru','गुरु अष्टकम्','BnFr9TIwYG0','2:00','pSC1Y2twBGs','गुरु बिन क्या पाया संसार'],
  ['भक्ति','maalamaal','भक्ति से हो जाऊँ मालामाल','a8__Ujz4E-I','4:09'],
  ['वरदान','vardan','माँ, मुझे ऐसा वरदान दे','WK3tMIgjk30','5:05'],
  ['हनुमान','hanuman','माँ मुझे अपना हनुमान बना ले','o5wXE0ElPRY','2:43','znVNSQCwb-I','दूसरा वीडियो देखें'],
  ['माँ','bhakti','माँ मुझे ऐसी भक्ति दे','kMMsyYGRpvQ','4:30']
]
const related=[
  ['Y89tvt0Q6CU','श्री श्री विद्याधाम, इंदौर का परिचय'],
  ['9XCdHkf1Rd0','माँ ललिता, श्रीविद्या और श्रीचक्र'],
  ['sP7V-h0rKw0','एक परम शक्ति के अनेक रूप']
]
function yt(id,label,cls,body) {
  return '<a class="'+cls+'" aria-label="'+label+' — YouTube पर देखें" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener noreferrer">'+body+'</a>'
}
document.querySelector('#songs').innerHTML=tracks.map(([,image,label,id,duration,other,alt])=>{
 const cover='<span class="thumb"><img loading="lazy" src="bhajans/'+image+'.webp" alt=""><time>'+duration+'</time></span>'
 const caption='<span class="song-name">'+icon('video')+label+'</span>'
 return '<article>'+yt(id,label,'song',cover+caption)+(other?yt(other,label+' • '+alt,'alt',alt):'')+'</article>'
}).join('')
document.querySelector('#extras').innerHTML=related.map(([id,label])=>yt(id,label,'',icon('video')+label)).join('')

let key,pos,timer
function toast(t){notice.textContent=t;clearTimeout(timer);timer=setTimeout(()=>notice.textContent='',4200)}
share.onclick=async()=>{const url=location.origin+'/Devi/';try{if(navigator.share)await navigator.share({title:'श्री माता',url});else{await navigator.clipboard.writeText(url);toast('लिंक कॉपी हो गया')}}catch(e){if(e.name!=='AbortError')prompt('लिंक कॉपी करें',url)}}
for(const [k,t] of Object.entries(titles)){
const b=books[k],el=document.createElement('article')
const [first,second,count,shade]=covers[k]
const label=t+' · '+count
const art='<button class="cover '+k+'" aria-label="'+label+' पढ़ें" style="--shade:'+shade+'"><img src="covers/'+k+'.webp" alt=""><span class="inscription"><span class="first">'+first+'</span><span class="second">'+second+'</span><span class="amount">'+count+'</span></span></button>'
const meta='<span class="meta">'+b.n+' पृष्ठ · '+(b.bytes/1e6).toFixed(1)+' MB</span>'
const read='<button class="read solid" aria-label="'+t+' पढ़ें">'+icon('book')+'पढ़ें</button>'
const download='<button class="dl" title="PDF डाउनलोड करें" aria-label="'+t+' PDF डाउनलोड करें">'+icon('download')+'PDF</button>'
el.innerHTML=art+meta+'<div class="actions">'+read+download+'</div>'
el.querySelector('.cover').onclick=()=>el.querySelector('.read').click()
el.querySelector('.read').onclick=()=>{key=k;document.querySelector('#title').textContent=t;num.max=b.n;total.textContent='/ '+b.n;let start=1;try{start=Number(localStorage.getItem(k))||1}catch{}show(start);reader.showModal()}
const btn=el.querySelector('.dl')
btn.onclick=async()=>{btn.disabled=true;let url
try{if(b.parts.length===1 && b.parts[0].endsWith(".pdf"))url=b.parts[0];else{let parts=[],size=0
for(const p of b.parts){btn.textContent=Math.round(size/b.bytes*100)+'%';const r=await fetch(p);if(!r.ok)throw Error();const part=await r.blob();parts.push(part);size+=part.size}
if(size!==b.bytes)throw Error();url=URL.createObjectURL(new Blob(parts,{type:'application/pdf'}))}
const a=document.createElement('a');a.download=k+'-mobile.pdf';a.href=url;document.body.append(a);a.click();a.remove();if(url.startsWith('blob:'))setTimeout(()=>URL.revokeObjectURL(url),90000)
}catch{toast('डाउनलोड पूरा नहीं हुआ। दोबारा प्रयास करें।')}finally{btn.disabled=false;btn.innerHTML=icon('download')+'PDF'}}
shelf.append(el)}
const enlargement=document.getElementById('illustration')
const viewer=enlargement.querySelector('.viewer')
const hint=document.getElementById('zoom-hint')
enlargement.querySelector('button').onclick=()=>enlargement.close()
enlargement.onclose=()=>viewer.replaceChildren()
function enlargePicture(path,label){
  const img=new Image()
  img.alt=label
  if(pos===2)img.className='portrait'
  img.onload=()=>{if(enlargement.open)viewer.replaceChildren(img)}
  img.onerror=()=>{if(enlargement.open)viewer.textContent='चित्र नहीं खुला। पाठ पर लौटकर फिर कोशिश करें।'}
  img.onclick=()=>enlargement.close()
  viewer.textContent='चित्र खुल रहा है…'
  enlargement.showModal()
  img.src=path
}
async function showIllustratedPage(book,number,seq){
  const img=new Image()
  img.alt='पृष्ठ '+number
  page.textContent='पृष्ठ खुल रहा है…'
  img.src=book.pages[number-1]
  await img.decode()
  if(seq!==serial)return
  page.replaceChildren(img)
  for(const [index,[file,x,y,w,h]] of (book.illustrations[number]||[]).entries()){
    const button=document.createElement('button')
    button.type='button'
    button.className='picture-target'
    const label='पृष्ठ '+number+' का चित्र '+(index+1)
    button.setAttribute('aria-label',label+' बड़ा देखें')
    button.style.cssText='left:'+x+'%;top:'+y+'%;width:'+(w-x)+'%;height:'+(h-y)+'%'
    button.onclick=()=>enlargePicture(file,label)
    page.append(button)
  }
}
let currentURL,cachePath,cacheBlob,serial=0;async function show(n){let b=books[key];pos=num.value=Math.min(b.n,Math.max(1,n));prev.disabled=pos===1;next.disabled=pos===b.n
const seq=++serial
hint.hidden=!b.illustrations
reader.classList.toggle('with-art',!!b.illustrations)
try{
if(b.pages){
  await showIllustratedPage(b,pos,seq)
  if(seq!==serial)return
}else{
const [j,off,len]=b.loc[pos-1],path=b.parts[j]
if(cachePath!==path){page.textContent='पृष्ठ खुल रहा है…';const r=await fetch(path);if(!r.ok)throw Error();let v=await r.blob();if(seq!==serial)return;cacheBlob=v;cachePath=path}
if(currentURL)URL.revokeObjectURL(currentURL)
currentURL=URL.createObjectURL(cacheBlob.slice(off,off+len,'image/jpeg'))
page.innerHTML='<img alt="पृष्ठ '+pos+'" src="'+currentURL+'">'
}
}catch{if(seq===serial)page.textContent='पृष्ठ नहीं खुला। पुनः जाएँ दबाएँ।';return}
for(const [u,x,y,w,h] of b.links[pos]||[]){let a=document.createElement('a');a.href=u;a.target='_blank';a.rel='noopener';a.ariaLabel='भक्ति लिंक खोलें';a.style.cssText='left:'+x+'%;top:'+y+'%;width:'+(w-x)+'%;height:'+(h-y)+'%';page.append(a)}
try{localStorage.setItem(key,pos)}catch{}}
prev.onclick=()=>show(pos-1);next.onclick=()=>show(pos+1);form.onsubmit=e=>{e.preventDefault();num.blur();show(+num.value)}
reader.onkeydown=e=>{if(e.target!==num&&['ArrowLeft','ArrowRight'].includes(e.key))show(pos+(e.key==='ArrowLeft'?-1:1))}
let x;page.ontouchstart=e=>x=e.touches[0].clientX;page.ontouchend=e=>{let d=e.changedTouches[0].clientX-x;if(Math.abs(d)>65&&window.visualViewport.scale===1)show(pos+(d<0?1:-1))}
