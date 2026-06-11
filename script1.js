
(function(){
 const reqKey='sadafPrivateFileRequests';
 const propKey='sadafAdvisorFileProposals';
 const samplePhotos=['ad2.jpg','ad5.jpg','ad8.jpg'];
 const sampleAdvisors=[{name:'آقای اکبری',role:'متخصص فاز ۸ و فایل‌های خرید',initial:'ا'},{name:'خانم کیانی',role:'مشاور فایل‌های خانوادگی پردیس',initial:'ک'},{name:'آقای ثالث',role:'مشاور رهن و اجاره و فایل‌های فوری',initial:'ث'}];
 const form=document.getElementById('requestForm');
 const phaseInput=document.getElementById('phaseField');
 const dealSelect=document.querySelector('select[name="deal"]');
 const purchaseBudgetField=document.getElementById('purchaseBudgetField');
 const depositField=document.getElementById('depositField');
 const rentField=document.getElementById('rentField');
 const editingInput=document.getElementById('editingRequestId');
 const editNote=document.getElementById('editNote');
 const submitBtn=document.getElementById('submitRequestBtn');
 const cancelEditBtn=document.getElementById('cancelEditBtn');
 const successBox=document.getElementById('successBox');

 function read(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return []}}
 function write(k,v){localStorage.setItem(k,JSON.stringify(v))}
 function now(){return new Date().toLocaleDateString('fa-IR')}
 function esc(v){return String(v??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
 function faNum(n){return String(n).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}
 function proposalUnreadCount(){return read(propKey).filter(p=>!p.seen).length}
 function updateProposalCounters(count){const badge=document.getElementById('proposalTabBadge');const summary=document.getElementById('proposalSummary');const summaryCount=document.getElementById('proposalSummaryCount');const n=Number(count||0);if(badge){if(n>0){badge.textContent=faNum(Math.min(n,99));badge.classList.add('show')}else{badge.textContent='';badge.classList.remove('show')}}if(summary&&summaryCount){summaryCount.textContent=faNum(n);summary.classList.toggle('show',n>0)}}
 function updatePrivateBadge(){const badge=document.getElementById('privateRequestBadge');if(!badge)return;const count=read(reqKey).length+proposalUnreadCount();if(count>0){badge.textContent=faNum(Math.min(count,99));badge.classList.add('show')}else{badge.textContent='';badge.classList.remove('show')}}
 function switchTab(tab){document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+tab));render()}
 document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));

 function updateFinanceFields(){const isRent=dealSelect&&dealSelect.value==='رهن و اجاره';if(purchaseBudgetField)purchaseBudgetField.classList.toggle('is-hidden',isRent);if(depositField)depositField.classList.toggle('is-hidden',!isRent);if(rentField)rentField.classList.toggle('is-hidden',!isRent)}
 if(dealSelect){dealSelect.addEventListener('change',updateFinanceFields);updateFinanceFields()}

 function toPersianDigits(v){return String(v||'').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}
 function toEnglishDigits(v){return String(v||'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))}
 function moneyNumber(value){const raw=toEnglishDigits(value).replace(/[^0-9]/g,'');return raw?Number(raw):0}
 function formatToman(value){const n=moneyNumber(value);return n?toPersianDigits(n.toLocaleString('en-US'))+' تومان':''}
 function formatMoneyInsideBox(value){const n=moneyNumber(value);return n?toPersianDigits(n.toLocaleString('en-US')):''}
 function numberToPersianWords(num){
  num=Number(num||0);if(!num)return '';
  const ones=['','یک','دو','سه','چهار','پنج','شش','هفت','هشت','نه'];
  const teens=['ده','یازده','دوازده','سیزده','چهارده','پانزده','شانزده','هفده','هجده','نوزده'];
  const tens=['','','بیست','سی','چهل','پنجاه','شصت','هفتاد','هشتاد','نود'];
  const hundreds=['','صد','دویست','سیصد','چهارصد','پانصد','ششصد','هفتصد','هشتصد','نهصد'];
  const scales=['','هزار','میلیون','میلیارد','هزار میلیارد'];
  function underThousand(n){let parts=[];let h=Math.floor(n/100),r=n%100;if(h)parts.push(hundreds[h]);if(r>=10&&r<20)parts.push(teens[r-10]);else{let t=Math.floor(r/10),o=r%10;if(t)parts.push(tens[t]);if(o)parts.push(ones[o])}return parts.join(' و ')}
  let groups=[];while(num>0){groups.push(num%1000);num=Math.floor(num/1000)}
  let out=[];for(let i=groups.length-1;i>=0;i--){if(groups[i])out.push((underThousand(groups[i])+(scales[i]?' '+scales[i]:'')).trim())}
  return out.join(' و ');
 }
 function updateAmountWord(inp){const holder=document.querySelector('.amount-word[data-for="'+inp.name+'"]');if(!holder)return;const n=moneyNumber(inp.value);if(!n){holder.textContent='';holder.classList.remove('visible');return}holder.textContent=numberToPersianWords(n)+' تومان';holder.classList.add('visible')}
 function normalizeMoney(value){const formatted=formatToman(value);return formatted||'ثبت نشده'}
 function formatMoneyInputs(){document.querySelectorAll('input[name="budget"],input[name="deposit"],input[name="rent"]').forEach(inp=>{const sync=()=>{inp.value=formatMoneyInsideBox(inp.value);updateAmountWord(inp)};inp.addEventListener('input',sync);inp.addEventListener('blur',sync)})}
 function clearAmountWords(){document.querySelectorAll('.amount-word').forEach(el=>{el.textContent='';el.classList.remove('visible')})}
 formatMoneyInputs();

 function updateSelectedPhases(){const selected=[...document.querySelectorAll('.quick-picks .pick.active')].map(b=>b.dataset.value);if(phaseInput){phaseInput.value=selected.join('، ')}}
 function setSelectedPhases(value){const selected=String(value||'').split('،').map(x=>x.trim()).filter(Boolean);document.querySelectorAll('.quick-picks .pick').forEach(b=>b.classList.toggle('active',selected.includes(b.dataset.value)));updateSelectedPhases()}
 document.querySelectorAll('.quick-picks .pick').forEach(btn=>btn.addEventListener('click',function(){this.classList.toggle('active');updateSelectedPhases()}));

 function makeProposal(req,i){const advisor=sampleAdvisors[i%sampleAdvisors.length];const rent=req.deal==='رهن و اجاره';return {id:'prop-'+req.id+'-'+i,requestId:req.id,seen:false,advisor:advisor.name,advisorRole:advisor.role,initial:advisor.initial,title:(rent?'فایل رهن و اجاره ':'فایل خرید ')+(req.type||'ملک')+' در '+(req.phase||'پردیس'),phase:req.phase,type:req.type,deal:req.deal,price:rent?'ودیعه پیشنهادی متناسب با بودجه شما':'قیمت پیشنهادی نزدیک به بودجه شما',photo:samplePhotos[i%samplePhotos.length],text:'این فایل بر اساس فاز، نوع ملک و بودجه‌ای که ثبت کردید پیشنهاد شده و برای بررسی اولیه مناسب است.'}}
 function requestFromForm(existing){
  updateSelectedPhases();
  const fd=new FormData(form);
  const deal=fd.get('deal');
  const budgetText=deal==='رهن و اجاره'?('ودیعه: '+normalizeMoney(fd.get('deposit'))+' / اجاره: '+normalizeMoney(fd.get('rent'))):normalizeMoney(fd.get('budget'));
  return {id:existing?.id||('req-'+Date.now()),date:existing?.date||now(),updatedAt:existing?'ویرایش‌شده در '+now():'',deal:deal,phase:fd.get('phase'),type:fd.get('type'),beds:fd.get('beds'),area:fd.get('area')||'ثبت نشده',budget:budgetText,budgetRaw:fd.get('budget')||'',deposit:fd.get('deposit')||'',rent:fd.get('rent')||'',callTime:fd.get('callTime'),urgency:fd.get('urgency'),desc:fd.get('desc')||'توضیحی ثبت نشده',status:existing?.status||'در انتظار بررسی مشاوران'};
 }
 function resetEditMode(){editingInput.value='';if(editNote)editNote.classList.remove('visible');if(cancelEditBtn)cancelEditBtn.classList.remove('visible');if(submitBtn)submitBtn.textContent='ثبت درخواست و دریافت پیشنهاد مشاوران'}
 function resetForm(){form.reset();clearAmountWords();updateFinanceFields();setSelectedPhases('');resetEditMode()}
 function showSuccess(text){if(!successBox)return;successBox.textContent=text;successBox.style.display='block';setTimeout(()=>{successBox.style.display='none'},4500)}

 form.addEventListener('submit',function(e){
  e.preventDefault();
  updateSelectedPhases();
  if(!phaseInput.value){phaseInput.focus();phaseInput.setCustomValidity('حداقل یک فاز را انتخاب کنید');phaseInput.reportValidity();setTimeout(()=>phaseInput.setCustomValidity(''),1200);return}
  const editId=editingInput.value;
  let list=read(reqKey);
  const oldReq=editId?list.find(r=>r.id===editId):null;
  const req=requestFromForm(oldReq);
  if(editId){list=list.map(r=>r.id===editId?req:r);write(reqKey,list);let props=read(propKey).filter(p=>p.requestId!==editId);props.unshift(makeProposal(req,0),makeProposal(req,1));write(propKey,props);showSuccess('درخواست شما ویرایش شد. پیشنهادهای مرتبط با نسخه جدید هم به‌روزرسانی شد.');resetForm();render();switchTab('requests');}
  else{list.unshift(req);write(reqKey,list);const props=read(propKey);props.unshift(makeProposal(req,0),makeProposal(req,1));write(propKey,props);showSuccess('درخواست فایل اختصاصی شما ثبت شد. پیشنهادهای مشاوران مرتبط در همین صفحه قابل مشاهده است.');resetForm();render();switchTab('proposals');}
 });
 if(cancelEditBtn){cancelEditBtn.addEventListener('click',resetForm)}

 function editRequest(id){const r=read(reqKey).find(x=>x.id===id);if(!r)return;editingInput.value=r.id;form.deal.value=r.deal||'خرید';updateFinanceFields();setSelectedPhases(r.phase||'');form.elements.type.value=r.type||'آپارتمان';form.elements.beds.value=r.beds||'مهم نیست';form.elements.area.value=r.area==='ثبت نشده'?'':(r.area||'');form.elements.budget.value=formatMoneyInsideBox(r.budgetRaw||r.budget||'');form.elements.deposit.value=formatMoneyInsideBox(r.deposit||'');form.elements.rent.value=formatMoneyInsideBox(r.rent||'');form.elements.callTime.value=r.callTime||'هر زمان';form.elements.urgency.value=r.urgency||'عادی';form.elements.desc.value=r.desc==='توضیحی ثبت نشده'?'':(r.desc||'');document.querySelectorAll('input[name="budget"],input[name="deposit"],input[name="rent"]').forEach(updateAmountWord);if(editNote)editNote.classList.add('visible');if(cancelEditBtn)cancelEditBtn.classList.add('visible');if(submitBtn)submitBtn.textContent='ذخیره تغییرات درخواست';switchTab('form');setTimeout(()=>form.scrollIntoView({behavior:'smooth',block:'start'}),50)}
 function deleteRequest(id){const list=read(reqKey);const r=list.find(x=>x.id===id);if(!r)return;const ok=confirm('این درخواست حذف شود؟ پیشنهادهای نمونه مرتبط با آن هم حذف می‌شود.');if(!ok)return;write(reqKey,list.filter(x=>x.id!==id));write(propKey,read(propKey).filter(p=>p.requestId!==id));if(editingInput.value===id)resetForm();render();showSuccess('درخواست حذف شد.')}
 const requestsList=document.getElementById('requestsList');
 if(requestsList){requestsList.addEventListener('click',function(e){const editBtn=e.target.closest('[data-edit-request]');const deleteBtn=e.target.closest('[data-delete-request]');if(editBtn)editRequest(editBtn.dataset.editRequest);if(deleteBtn)deleteRequest(deleteBtn.dataset.deleteRequest)})}

 function renderRequests(){const box=document.getElementById('requestsList');const list=read(reqKey);if(!list.length){box.innerHTML='<div class="empty">هنوز درخواستی ثبت نکرده‌اید.<br>از تب «درخواست جدید» مشخصات فایل موردنظرتان را ثبت کنید.</div>';return}box.innerHTML=list.map(r=>`<article class="request-card"><div class="request-top"><h2>${esc(r.deal)} ${esc(r.type)} در ${esc(r.phase)}</h2><span class="status">${esc(r.status)}</span></div><div class="chips"><span class="chip">${esc(r.beds)}</span><span class="chip">متراژ: ${esc(r.area)}</span><span class="chip">بودجه: ${esc(r.budget)}</span><span class="chip">تماس: ${esc(r.callTime)}</span><span class="chip">${esc(r.urgency)}</span>${r.updatedAt?`<span class="chip">${esc(r.updatedAt)}</span>`:''}</div><p class="request-desc">${esc(r.desc)}</p><div class="request-actions"><button class="request-action" type="button" data-edit-request="${esc(r.id)}">ویرایش درخواست</button><button class="request-action danger" type="button" data-delete-request="${esc(r.id)}">حذف درخواست</button></div></article>`).join('')}
 function markProposalSeen(id){const props=read(propKey);let changed=false;const next=props.map(p=>{if(p.id===id&&!p.seen){changed=true;return {...p,seen:true}}return p});if(changed)write(propKey,next)}
 function deleteProposal(id){const props=read(propKey);const prop=props.find(p=>p.id===id);if(!prop)return;const ok=confirm('این پیشنهاد از لیست شما حذف شود؟');if(!ok)return;write(propKey,props.filter(p=>p.id!==id));render();showSuccess('پیشنهاد مشاور از لیست شما حذف شد.')}
 window.markProposalSeen=markProposalSeen;
 window.deleteProposal=deleteProposal;
 function renderProposals(){const box=document.getElementById('proposalsList');const props=read(propKey);const unread=props.filter(p=>!p.seen).length;updateProposalCounters(unread);if(!props.length){box.innerHTML='<div class="empty">هنوز پیشنهادی از مشاوران ثبت نشده است.<br>بعد از ثبت درخواست، پیشنهادهای نمونه اینجا نمایش داده می‌شود.</div>';return}box.innerHTML=props.map(p=>`<article class="proposal-card"><div class="proposal-img"><img src="${esc(p.photo)}" alt="${esc(p.title)}"><span class="match-badge">${p.seen?'مشاهده‌شده':'پیشنهاد جدید'}</span><span class="proposal-price">${esc(p.price)}</span></div><div class="proposal-body"><div class="advisor-line"><span class="avatar">${esc(p.initial)}</span><div><strong>${esc(p.advisor)}</strong><small>${esc(p.advisorRole)}</small></div></div><h2>${esc(p.title)}</h2><div class="chips"><span class="chip">${esc(p.phase)}</span><span class="chip">${esc(p.type)}</span><span class="chip">${esc(p.deal)}</span></div><p class="proposal-text">${esc(p.text)}</p><div class="proposal-actions with-delete"><a class="btn primary" href="property-detail.html?id=${encodeURIComponent(p.id)}&source=advisorProposal" onclick="markProposalSeen('${esc(p.id)}')">مشاهده فایل</a><a class="btn" href="messages.html?advisor=${encodeURIComponent(p.advisor)}&property=${encodeURIComponent(p.title)}">پیام به مشاور</a></div><div class="proposal-delete-wrap"><button class="btn danger" type="button" onclick="deleteProposal('${esc(p.id)}')">حذف پیشنهاد</button></div></div></article>`).join('')}
 function render(){renderRequests();renderProposals();updatePrivateBadge()}
 render();
})();
