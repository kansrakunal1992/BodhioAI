(()=>{const esc=v=>String(v).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
let src=location.pathname+location.search+' | from '+(document.referrer||'direct');
try{const f=sessionStorage.getItem('src');if(f)src=f;else sessionStorage.setItem('src',src)}catch{}
const h=document.querySelector('[name=source]');if(h&&!h.value)h.value=src.slice(0,500);
const el=document.getElementById('demo');if(!el)return;
const leads=el.dataset.kind==='leads';
const stages=['New','In progress','Converted'],people=['Asha','Rohit','Neha'];
const seed=()=>leads?[{n:'Sharma Traders',c:'Vikram, 98xxx 11020',s:'WhatsApp',g:'New',o:'Asha',note:'Wants a quote for 200 units'},{n:'Green Leaf Clinic',c:'Dr Iyer, 98xxx 40211',s:'Referral',g:'In progress',o:'Rohit',note:'Demo done, call Friday'},{n:'Kapoor Interiors',c:'Meera, 98xxx 77804',s:'Website',g:'Converted',o:'Neha',note:'Order confirmed'}]
:[{n:'Office chairs, ₹18,000',g:'Pending',log:['Submitted by Priya','Sent to manager']},{n:'Courier charges, ₹2,400',g:'Approved',log:['Submitted by Aman','Approved','Accounts notified']}];
let data=seed(),find='',filter='';
const sel=(a,v,attr)=>`<select ${attr}>${a.map(x=>`<option ${x===v?'selected':''}>${x}</option>`).join('')}</select>`;
function list(){const box=el.querySelector('#list');
box.innerHTML=data.map((d,i)=>{if(leads){if((filter&&filter!=='All stages'&&d.g!==filter)||!(d.n+d.c).toLowerCase().includes(find))return '';
return `<details class="card" data-i="${i}"><summary>${esc(d.n)} (${d.g})</summary><p>${esc(d.c)}, via ${esc(d.s)}</p><label>Stage${sel(stages,d.g,'data-k="g"')}</label><label>Assigned to${sel(people,d.o,'data-k="o"')}</label><label>Follow-up note<input data-k="note" value="${esc(d.note)}"></label></details>`}
return `<div class="card" data-i="${i}"><h3>${esc(d.n)}</h3><p><strong>${d.g}</strong></p><ol>${d.log.map(x=>`<li>${x}</li>`).join('')}</ol>${d.g==='Pending'?'<button class="btn" data-a="Approved">Approve</button> <button class="btn alt" data-a="Rejected">Reject</button> <button class="btn alt" data-a="esc">Escalate</button>':''}</div>`}).join('')||'<p>Nothing matches.</p>';
const c=g=>data.filter(d=>d.g===g).length;el.querySelector('#stats').textContent=leads?`Total ${data.length}, new ${c('New')}, in progress ${c('In progress')}, converted ${c('Converted')} (${Math.round(c('Converted')/data.length*100)}%)`:`Waiting for approval: ${c('Pending')}`}
function draw(){find='';filter='';el.innerHTML=`<p id="stats"></p><form class="row"><input required maxlength="60" name="n" aria-label="Name" placeholder="${leads?'New business name':'What do you need to buy?'}"><input required name="x" aria-label="${leads?'Phone':'Amount'}" placeholder="${leads?'Phone':'Amount in ₹'}" type="${leads?'tel':'number'}" min="1"><button class="btn">${leads?'Add lead':'Submit request'}</button></form>${leads?`<div class="row"><input id="find" placeholder="Search" aria-label="Search">${sel(['All stages',...stages],'','id="filter" aria-label="Stage"')}</div>`:''}<div id="list"></div><button class="btn alt" id="reset">Reset demo</button>`;list()}
el.addEventListener('submit',e=>{e.preventDefault();const f=e.target.elements,n=f.n.value;data.unshift(leads?{n,c:f.x.value,s:'Manual entry',g:'New',o:'Asha',note:''}:{n:`${n}, ₹${(+f.x.value).toLocaleString('en-IN')}`,g:'Pending',log:['Submitted by you','Sent to manager']});e.target.reset();list()});
el.addEventListener('input',e=>{if(e.target.id==='find'){find=e.target.value.toLowerCase();list()}});
el.addEventListener('change',e=>{const t=e.target;if(t.id==='filter'){filter=t.value;list()}else if(t.dataset.k){const i=t.closest('[data-i]').dataset.i;data[i][t.dataset.k]=t.value;list();const card=el.querySelector(`[data-i="${i}"]`);if(card)card.open=true}});
el.addEventListener('click',e=>{if(e.target.id==='reset'){data=seed();draw()}const a=e.target.dataset.a;if(a){const d=data[e.target.closest('[data-i]').dataset.i];if(a==='esc')d.log.push('Escalated to owner');else{d.g=a;d.log.push(a,'Requester notified (simulated)')}list()}});
draw()})();
