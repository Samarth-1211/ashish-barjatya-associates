const el = id => document.getElementById(id);
const sheet = el('sheet'), view = el('viewport'), card = el('card');
const icons = {
  pin:'<path d="M12 1a8 8 0 0 0-8 8c0 6 8 14 8 14s8-8 8-14a8 8 0 0 0-8-8Zm0 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z"/>',
  play:'<path d="M6 2v20l16-10Z"/>',
  photo:'<path d="M8 4 9 2h6l1 2h5v16H3V4zm4 3a5 5 0 1 0 .01 10A5 5 0 0 0 12 7Z"/>',
  plot:'<path d="m12 1 11 10-11 12L1 12Zm0 5-6 6 6 6 6-7Z"/>'
};
let group='All', current=null, zoom=1, detailLoaded=false;
const markers=[];
function symbol(p){
  const key=p.id==='office'?'pin':p.photos.length&&p.group==='Places'?'photo':p.actions.length?'play':'plot';
  return '<svg viewBox="0 0 24 24" aria-hidden="true">'+icons[key]+'</svg>';
}
function show(p){
  current=p;
  el('kind').textContent=p.group;
  el('place').textContent=p.title;
  el('summary').textContent=p.meta;
  const gallery=el('gallery'), actions=el('actions');
  gallery.replaceChildren(); actions.replaceChildren();
  for(const [file,caption] of p.photos){
    const figure=document.createElement('figure'), image=new Image(), text=document.createElement('figcaption');
    image.src='photos/'+file+'.jpg'; image.alt=caption; text.textContent=caption;
    figure.append(image,text); gallery.append(figure);
  }
  for(const [text,url] of p.actions){
    const a=document.createElement('a'); a.textContent=text; a.href=url;
    a.target='_blank'; a.rel='noopener noreferrer'; actions.append(a);
  }
  for(const m of markers)m.button.classList.toggle('selected',m.p===p);
  card.showModal();card.scrollTop=0;
}
function makeMarker(p,x,y){
  const button=document.createElement('button'), lead=document.createElement('span');
  button.className='mark '+p.group.toLowerCase(); button.title=p.title;
  button.setAttribute('aria-label',p.title);button.innerHTML='<i>'+symbol(p)+'</i>';button.onclick=()=>show(p);
  lead.className='lead';lead.setAttribute('aria-hidden','true');
  el('markers').append(lead,button);markers.push({button,lead,p,x,y});
}
function position(){
  const used=[];
  for(const m of markers){
    const visible=group==='All'||m.p.group===group;
    m.button.hidden=!visible;m.lead.hidden=!visible;
    m.button.style.display=visible?'grid':'none';
    if(!visible)continue;
    const x=m.x*sheet.clientWidth/1886,y=m.y*sheet.clientHeight/2399.9453;
    let dx=0,dy=0;
    for(let radius=0;radius<=136;radius+=17){
      let found=false;
      for(let step=0;step<12;step++){
        const theta=step*Math.PI/6;
        dx=Math.round(radius*Math.cos(theta));dy=Math.round(radius*Math.sin(theta));
        if(used.every(pt=>Math.hypot(x+dx-pt.x,y+dy-pt.y)>=35)){found=true;break;}
      }
      if(found)break;
    }
    used.push({x:x+dx,y:y+dy});
    m.button.style.left=x+dx+'px'; m.button.style.top=y+dy+'px';
    m.lead.style.cssText='left:'+x+'px;top:'+y+'px;width:'+Math.hypot(dx,dy)+'px;transform:rotate('+Math.atan2(dy,dx)+'rad)';
  }
}
function changeZoom(value,focusX,focusY){
  const fx=focusX??(view.scrollLeft+view.clientWidth/2)/sheet.clientWidth;
  const fy=focusY??(view.scrollTop+view.clientHeight/2)/sheet.clientHeight;
  zoom=Math.max(0.35,Math.min(12,value));
  sheet.style.width=zoom*100+'%'; sheet.style.marginInline=zoom<1?'auto':'0';
  if(zoom>1.2&&!detailLoaded){detailLoaded=true;el('layout').src='layout/detail.webp';}
  view.scrollLeft=fx*sheet.clientWidth-view.clientWidth/2;
  view.scrollTop=fy*sheet.clientHeight-view.clientHeight/2;
  el('in').disabled=zoom>=12; el('out').disabled=zoom<=.35;position();
}
function list(){
  const dir=el('directory');dir.replaceChildren();
  for(const p of locations.filter(p=>group==='All'||p.group===group)){
    const row=document.createElement('button'), icon=document.createElement('span'), label=document.createElement('span');
    row.className='item';icon.className='mini '+p.group.toLowerCase();icon.innerHTML=symbol(p);
    label.textContent=p.title;row.append(icon,label);row.onclick=()=>show(p);dir.append(row);
  }
  position();
}
for(const p of locations){
  makeMarker(p,p.x,p.y);
  for(const [x,y] of p.alt)makeMarker(p,x,y);
}
for(const tab of document.querySelectorAll('.filter button'))tab.onclick=()=>{
  group=tab.textContent;
  for(const b of tab.parentNode.children)b.setAttribute('aria-pressed',String(b===tab));
  list();
};
el('feature').onclick=()=>show(locations.find(p=>p.id==='club'));
el('close').onclick=()=>card.close();
el('locate').onclick=()=>{
  card.close();changeZoom(Math.max(zoom,3),current.x/1886,current.y/2399.9453);
  view.scrollIntoView({block:'center'});
};
el('in').onclick=()=>changeZoom(zoom*1.6);el('out').onclick=()=>changeZoom(zoom/1.6);
el('fit').onclick=()=>changeZoom(Math.min(1,view.clientHeight*1886/(view.clientWidth*2399.9453)),.5,.5);
card.onclick=e=>{
  if(e.target!==card)return;
  const b=card.getBoundingClientRect();
  if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)card.close();
};
new ResizeObserver(position).observe(sheet);
list();

const advisors = [
  {name: 'Bhavana', number: '9827040503'},
  {name: 'Shraddha', number: '9200038706'},
  {name: 'Ankit', number: '7035470355'},
  {name: 'Arpit', number: '7489003823'},
  {name: 'Pooja', number: '9827040803'},
  {name: 'Narayan', number: '9770209896'}
];
const advisorDialog = el('advisor-dialog');
function chooseAdvisor(mode) {
  const call = mode === 'call';
  el('advisor-title').textContent = call ? 'Choose an advisor to call' : 'Choose an advisor to message';
  const options = el('advisor-options');
  options.hidden = false;
  el('contact-detail').hidden = true;
  const choices = advisors.map(advisor => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = advisor.name;
    button.onclick = () => showContact(advisor, mode);
    return button;
  });
  options.replaceChildren(...choices);
  if (!advisorDialog.open) advisorDialog.showModal();
  else choices[0].focus();
  advisorDialog.scrollTop = 0;
}
function showContact({name, number}, mode) {
  const call = mode === 'call';
  const phone = '+91' + number;
  const message = mode === 'visit'
    ? 'Hello ' + name + ', I’d like to arrange a site visit at Omaxe City-1. Please contact me.'
    : 'Hello ' + name + ', I’d like to know more about plots and villas at Omaxe City-1. Please contact me.';
  const url = 'https://wa.me/91' + number + '?text=' + encodeURIComponent(message);
  el('advisor-options').hidden = true;
  el('advisor-title').textContent = (call ? 'Call ' : 'Message ') + name;
  el('advisor-phone').textContent = '+91 ' + number.slice(0,5) + ' ' + number.slice(5);
  const launch = el('launch-contact');
  launch.href = call ? 'tel:' + phone : url;
  launch.textContent = call ? 'Open phone dialer' : 'Open WhatsApp';
  el('copy-contact-number').onclick = () => copyContact(phone, 'Number copied.');
  el('copy-chat-link').hidden = call;
  el('copy-chat-link').onclick = () => copyContact(url, 'WhatsApp link copied.');
  el('contact-hint').textContent = call ? 'If the dialer stays closed, copy the number into your Phone app.'
    : 'If WhatsApp stays closed, copy the chat link and open it in Chrome or Safari.';
  el('copy-status').textContent = '';
  el('manual-copy').hidden = true;
  el('change-advisor').onclick = () => chooseAdvisor(mode);
  el('contact-detail').hidden = false;
  advisorDialog.scrollTop = 0;
  launch.focus();
}
async function copyContact(value, success) {
  const field = el('manual-copy');
  field.hidden = true;
  try {
    await navigator.clipboard.writeText(value);
    el('copy-status').textContent = success;
  } catch {
    field.hidden = false;
    field.value = value;
    field.focus();
    field.select();
    el('copy-status').textContent = document.execCommand('copy') ? success : 'Press and hold the selected text to copy.';
  }
}
document.querySelectorAll('[data-contact]').forEach(button => {
  button.addEventListener('click', () => chooseAdvisor(button.dataset.contact));
});
el('dismiss-advisors').onclick = () => advisorDialog.close();
advisorDialog.addEventListener('click', event => {
  if (event.target !== advisorDialog) return;
  const bounds = advisorDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) advisorDialog.close();
});
