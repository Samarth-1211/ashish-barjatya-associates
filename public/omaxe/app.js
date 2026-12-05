'use strict';
const $ = id => document.getElementById(id);
const advisors = [
  {id:'bhavana',name:'Bhavana',phone:'9827040503'},
  {id:'shraddha',name:'Shraddha',phone:'9200038706'},
  {id:'ankit',name:'Ankit',phone:'7035470355'},
  {id:'arpit',name:'Arpit',phone:'7489003823'},
  {id:'pooja',name:'Pooja',phone:'9827040803'},
  {id:'narayan',name:'Narayan',phone:'9770209896'}
];
function advisorFromURL() {
  const id = new URL(location.href).searchParams.get('advisor')?.toLowerCase();
  return advisors.find(item => item.id === (id === 'bhavna' ? 'bhavana' : id));
}
let selected = advisorFromURL();
const floors = ['','1st','2nd','3rd','4th','5th','6th','7th'];
const inventory = stock.flats.map(([number,profile]) => {
  const [built,superBuilt] = stock.profiles[profile];
  return {number,floor:Math.floor(number/100),type:['J','K'].includes(profile)?'2.5 BHK':'2 BHK',built,superBuilt};
});
const area = new Intl.NumberFormat('en-IN',{minimumFractionDigits:2,maximumFractionDigits:2});
$('edition').textContent = stock.edition;
$('total').textContent = inventory.length + ' available';
for(const floor of new Set(inventory.map(f=>f.floor))) $('floor').add(new Option(floors[floor]+' floor',floor));

function messageFor(advisor,flat,kind) {
  if (kind === 'visit') return `Hi ${advisor.name}, I’d like to arrange a site visit to Omaxe City Centre, Indore. Please confirm a meeting time.`;
  if (kind === 'layout') return `Hi ${advisor.name}, please share the verified floor plan, entrance direction and balcony view for Flat ${flat} at Omaxe City Centre, Indore.`;
  const unit = inventory.find(f=>f.number===Number(flat));
  return unit ? `Hi ${advisor.name}, I’m interested in Flat ${unit.number} (${unit.type}) at Omaxe City Centre, Indore. Please share the price and availability.`
    : `Hi ${advisor.name}, please share details of the available flats at Omaxe City Centre, Indore.`;
}
function chatURL(advisor,flat,kind) {
  return 'https://api.whatsapp.com/send?phone=91'+advisor.phone+'&text='+encodeURIComponent(messageFor(advisor,flat,kind));
}
function contact(kind,flat='',advisor=selected,label='') {
  const action = kind==='call' ? 'Call' : 'WhatsApp';
  const text = label || action + (advisor ? ' '+advisor.name : ' an advisor');
  const attrs = `class="action" data-kind="${kind}" data-flat="${flat}"`;
  if(!advisor) return `<button ${attrs}>${text}</button>`;
  const phone='91'+advisor.phone;
  const href=kind==='call'?'tel:+'+phone:chatURL(advisor,flat,kind);
  return `<a ${attrs} data-advisor="${advisor.id}" href="${href}" target="_top">${text}</a>`;
}
function row(f) {
  return `<tr><td><span class="mobile-label">Flat </span>${f.number}</td><td>${f.type} · 2 baths</td>
    <td><span class="mobile-label">Built-up · sq ft</span>${area.format(f.built)}</td>
    <td><span class="mobile-label">Super built-up · sq ft</span>${area.format(f.superBuilt)}</td><td><div class="flat-actions">${contact('wa',f.number)}<button type="button" class="ask-layout" data-plan-flat="${f.number}">Ask for layout</button></div></td></tr>`;
}
const planSelect = $('plan-flat');
for (const flat of inventory) planSelect.add(new Option('Flat ' + flat.number + ' · ' + flat.type, flat.number));
function renderPlanContact() {
  $('plan-contact').innerHTML = planSelect.value ? contact('layout',planSelect.value,selected,'Request layout on WhatsApp') : '';
}
planSelect.addEventListener('change', renderPlanContact);
$('list').addEventListener('click', event => {
  const button = event.target.closest('[data-plan-flat]');
  if (!button) return;
  planSelect.value = button.dataset.planFlat;
  renderPlanContact();
  $('floor-plan-enquiry').open = true;
  planSelect.focus();
});

document.querySelector('a[href="#floor-plan-enquiry"]').addEventListener('click', () => {
  $('floor-plan-enquiry').open = true;
});
function render() {
  renderPlanContact();
  $('visit-contact').innerHTML = contact('visit','',selected,'WhatsApp for a site visit');
  $('advisor-name').textContent=selected?.name || 'Choose your advisor';
  $('choose').textContent=selected ? 'Change' : 'Choose';
  $('offer-contact').innerHTML=contact('call');
  $('general-contact').innerHTML=contact('wa');
  const query=$('search').value.trim().replace(/[०-९]/g,d=>d.charCodeAt(0)-0x966);
  const visible=inventory.filter(f=>String(f.number).includes(query)&&(!$('floor').value||f.floor===Number($('floor').value))&&(!$('type').value||f.type===$('type').value));
  $('count').textContent=visible.length+' of '+inventory.length+' flats';
  $('empty').hidden=visible.length!==0;
  $('list').innerHTML=[...new Set(visible.map(f=>f.floor))].map(floor=>{
    const flats=visible.filter(f=>f.floor===floor);
    return `<section class="group"><h3>${floors[floor]} floor<span>${flats.length} ${flats.length===1?'flat':'flats'}</span></h3>
      <table class="rows" aria-label="${floors[floor]} floor flats"><thead><tr><th>Flat</th><th>Type</th><th>Built-up · sq ft</th><th>Super built-up · sq ft</th><th>Enquiry</th></tr></thead><tbody>${flats.map(row).join('')}</tbody></table></section>`;
  }).join('');
}
function pick(kind,flat) {
  $('picker-title').textContent = kind ? 'Choose an advisor to '+(kind==='call'?'call':'message') : 'Choose your advisor';
  $('choices').innerHTML = advisors.map(a=>kind ? contact(kind,flat,a,a.name) : `<button data-advisor="${a.id}">${a.name}</button>`).join('');
  $('picker').showModal();
}
// Only unassigned contact buttons need the picker. Assigned contacts follow native links.
document.addEventListener('click', event => {
  const trigger = event.target.closest('button[data-kind]');
  if (trigger) pick(trigger.dataset.kind, trigger.dataset.flat);
});

$('choices').addEventListener('click', event => {
  const choice = event.target.closest('[data-advisor]');
  if (!choice) return;
  selected = advisors.find(advisor => advisor.id === choice.dataset.advisor);
  const url = new URL(location.href);
  url.searchParams.set('advisor', selected.id);
  history.replaceState(history.state, '', url);
  render();
  // Leave the tapped link in its open dialog until its native activation has run.
  if (choice.tagName === 'A') setTimeout(() => $('picker').close(), 0);
  else $('picker').close();
});
$('choose').addEventListener('click', () => pick());
function makeTourFrame(video, title) {
  const frame = document.createElement('iframe');
  const params = new URLSearchParams({autoplay: '1', playsinline: '1', rel: '0'});
  frame.title = title;
  frame.src = 'https://www.youtube-nocookie.com/embed/' + video + '?' + params;
  frame.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  frame.allowFullscreen = true;
  return frame;
}
const featuredPlay = $('featured-play');
featuredPlay.addEventListener('click', () => {
  $('welcome-audio').pause();
  const frame = makeTourFrame(featuredPlay.dataset.video, $('featured-title').textContent);
  $('featured-screen').replaceChildren(frame);
  frame.focus();
});
const viewer = $('tour-viewer');
document.addEventListener('click', event => {
  const button = event.target.closest('.tour-trigger');
  if (!button) return;
  $('welcome-audio').pause();
  const {video} = button.closest('article').dataset;
  const title = button.querySelector('strong').textContent;
  $('featured-screen').replaceChildren(featuredPlay);
  const frame = makeTourFrame(video, title);
  $('tour-title').textContent = title;
  $('tour-full').href = 'https://www.youtube.com/watch?v=' + video;
  $('tour-screen').replaceChildren(frame);
  viewer.showModal();
});
viewer.addEventListener('close', () => $('tour-screen').replaceChildren());
$('search').addEventListener('input',render);
$('floor').addEventListener('change',render);
$('type').addEventListener('change',render);
$('reset').addEventListener('click',()=>{for(const id of ['search','floor','type'])$(id).value='';render();$('search').focus();});
render();

$('offer-motion').addEventListener('click', event => {
  const button = event.currentTarget;
  const paused = button.closest('.promo').classList.toggle('motion-paused');
  const label = paused ? 'Resume offer animation' : 'Pause offer animation';
  button.setAttribute('aria-label', label);
  button.title = label;
  button.textContent = paused ? '▶' : 'Ⅱ';
});


const welcomeAudio = $('welcome-audio');
const welcomeButton = $('welcome-toggle');

function updateWelcomeButton() {
  const playing = !welcomeAudio.paused && !welcomeAudio.ended;
  $('welcome-icon').textContent = playing ? '🔊' : '🔈';
  const action = playing ? 'Pause audio' : welcomeAudio.ended ? 'Replay offer' : 'Hear the offer';
  $('welcome-label').textContent = action;
  welcomeButton.setAttribute('aria-label', action);
}
for (const event of ['playing', 'pause', 'ended']) {
  welcomeAudio.addEventListener(event, updateWelcomeButton);
}
welcomeButton.addEventListener('click', () => {
  if (!welcomeAudio.paused) {
    welcomeAudio.pause();
    return;
  }
  if ($('featured-screen').querySelector('iframe')) $('featured-screen').replaceChildren(featuredPlay);
  welcomeAudio.play().catch(() => {
    $('welcome-label').textContent = 'Hear the offer';
    welcomeButton.setAttribute('aria-label', 'Hear the offer');
  });
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) welcomeAudio.pause();
});
window.addEventListener('pagehide', () => welcomeAudio.pause());
if (!document.hidden) welcomeAudio.play().catch(updateWelcomeButton);
