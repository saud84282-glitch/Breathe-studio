// Breathe Studio: responsive menu + lightweight FAQ assistant
const menuButton=document.querySelector('.menu-btn');
const nav=document.querySelector('.nav');
menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
const chat=document.getElementById('chat'),launch=document.getElementById('chatLaunch'),close=document.getElementById('chatClose');
const body=document.getElementById('chatBody'),input=document.getElementById('chatInput');
function toggle(open){chat.classList.toggle('open',open);chat.setAttribute('aria-hidden',String(!open));if(open)input.focus();}
launch.addEventListener('click',()=>toggle(!chat.classList.contains('open')));close.addEventListener('click',()=>toggle(false));
function add(text,who){const p=document.createElement('p');p.className=who;p.textContent=text;body.appendChild(p);body.scrollTop=body.scrollHeight;}
function reply(q){q=q.toLowerCase();
 if(/where|location|address|map|direction/.test(q))return 'Breathe Studio is on the second floor, 189, Gandhi Nagar, Ghaziabad, Uttar Pradesh 201001. Use the Get Directions link in the Find Us section.';
 if(/phone|call|contact|number|whatsapp/.test(q))return 'You can call or WhatsApp Breathe Studio at +91 70422 09851.';
 if(/time|timing|open|close|hour/.test(q))return 'The business listing shows closing time as 10:30 PM. Please call +91 70422 09851 to confirm today’s full timings.';
 if(/fee|price|cost|membership|plan|join/.test(q))return 'For current membership fees and offers, please WhatsApp the studio at +91 70422 09851. We don’t want to share outdated prices.';
 if(/zumba|aerobic|class|activity/.test(q))return 'The listing mentions dedicated rooms for activities such as Zumba and aerobics. Please contact the studio to confirm current class schedules.';
 if(/trainer|coach|personal/.test(q))return 'The studio listing highlights knowledgeable and supportive trainers. Contact the team to ask about current trainer availability.';
 if(/equipment|machine|facility/.test(q))return 'The listing mentions top-end equipment and a wide variety of machines. Please contact the studio to confirm current facilities.';
 if(/hi|hello|hey/.test(q))return 'Hello! Welcome to Breathe Studio. Ask me about location, timings, facilities or membership.';
 return 'I can help with location, contact details, listed timings, facilities and membership enquiries. For confirmed information, WhatsApp +91 70422 09851.';
}
function ask(q){q=q.trim();if(!q)return;add(q,'user');input.value='';setTimeout(()=>add(reply(q),'bot'),220);}
document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();ask(input.value);});
document.querySelectorAll('.quick button').forEach(b=>b.addEventListener('click',()=>ask(b.dataset.q)));
