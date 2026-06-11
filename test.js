
(function(){
 const reqKey='sadafPrivateFileRequests';
 const propKey='sadafAdvisorFileProposals';
 const samplePhotos=['ad2.jpg','ad5.jpg','ad8.jpg'];
 const sampleAdvisors=[{name:'آقای اکبری',role:'متخصص فاز ۸ و فایل‌های خرید',initial:'ا'},{name:'خانم کیانی',role:'مشاور فایل‌های خانوادگی پردیس',initial:'ک'},{name:'آقای ثالث',role:'مشاور رهن و اجاره و فایل‌های فوری',initial:'ث'}];
 function read(k){try{return JSON.parse(localStorage.getItem(k)||'[]')}catch(e){return []}}
 function write(k,v){localStorage.setItem(k,JSON.stringify(v))}
 function now(){return new Date().toLocaleDateString('fa-IR')}
 function switchTab(tab){document.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab));document.querySelectorAll('.panel').forEach(p=>p.classList.toggle('active',p.id==='panel-'+tab));render()}
 document.querySelectorAll('.tabs button').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.tab)));
 const phaseInput=document.getElementById('phaseField');
 const dealSelect=document.querySelector('select[name="deal"]');
 const purchaseBudgetField=document.getElementById('purchaseBudgetField');
 const depositField=document.getElementById('depositField');
 const rentField=document.getElementById('rentField');
 function updateFinanceFields(){const isRent=dealSelect&&dealSelect.value==='رهن و اجاره';if(purchaseBudgetField)purchaseBudgetField.classList.toggle('is-hidden',isRent);if(depositField)depositField.classList.toggle('is-hidden',!isRent);if(rentField)rentField.classList.toggle('is-hidden',!isRent)}
 if(dealSelect){dealSelect.addEventListener('change',updateFinanceFields);updateFinanceFields()}
formatMoneyInputs()
 function toPersianDigits(v){return String(v||'').replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])}
function toEnglishDigits(v){return String(v||'').replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d))}
function moneyNumber(value){const raw=toEnglishDigits(value).replace(/[^0-9]/g,'');return raw?Number(raw):0}
function formatToman(value){const n=moneyNumber(value);return n?toPersianDigits(n.toLocaleString('en-US'))+' تومان':''}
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
function formatMoneyInputs(){document.querySelectorAll('input[name="budget"],input[name="deposit"],input[name="rent"]').forEach(inp=>{inp.addEventListener('input',()=>updateAmountWord(inp));inp.addEventListener('blur',()=>{const v=normalizeMoney(inp.value);inp.value=v==='ثبت نشده'?'':v;updateAmountWord(inp)})})}
function clearAmountWords(){document.querySelectorAll('.amount-word').forEach(el=>{el.textContent='';el.classList.remove('visible')})}
function updateSelectedPhases(){const selected=[...document.querySelectorAll('.quick-picks .pick.active')].map(b=>b.dataset.value);if(phaseInput){phaseInput.value=selected.join('، ')}}
 document.querySelectorAll('.quick-picks .pick').forEach(btn=>btn.addEventListener('click',function(){this.classList.toggle('active');updateSelectedPhases()}));
 function makeProposal(req,i){const advisor=sampleAdvisors[i%sampleAdvisors.length];const rent=req.deal==='رهن و اجاره';return {id:'prop-'+req.id+'-'+i,requestId:req.id,advisor:advisor.name,advisorRole:advisor.role,initial:advisor.initial,title:(rent?'فایل رهن و اجاره ':'فایل خرید ')+(req.type||'ملک')+' در '+(req.phase||'پردیس'),phase:req.phase,type:req.type,deal:req.deal,price:rent?'ودیعه پیشنهادی متناسب با بودجه شما':'قیمت پیشنهادی نزدیک به بودجه شما',photo:samplePhotos[i%samplePhotos.length],text:'این فایل بر اساس فاز، نوع ملک و بودجه‌ای که ثبت کردید پیشنهاد شده و برای بررسی اولیه مناسب است.'}}
 document.getElementById('requestForm').addEventListener('submit',function(e){e.preventDefault();updateSelectedPhases();if(!phaseInput.value){phaseInput.focus();phaseInput.setCustomValidity('حداقل یک فاز را انتخاب کنید');phaseInput.reportValidity();setTimeout(()=>phaseInput.setCustomValidity(''),1200);return}const fd=new FormData(this);const deal=fd.get('deal');const budgetText=deal==='رهن و اجاره'?('ودیعه: '+normalizeMoney(fd.get('deposit'))+' / اجاره: '+normalizeMoney(fd.get('rent'))):normalizeMoney(fd.get('budget'));const req={id:'req-'+Date.now(),date:now(),deal:deal,phase:fd.get('phase'),type:fd.get('type'),beds:fd.get('beds'),area:fd.get('area')||'ثبت نشده',budget:budgetText,deposit:fd.get('deposit')||'',rent:fd.get('rent')||'',callTime:fd.get('callTime'),urgency:fd.get('urgency'),desc:fd.get('desc')||'توضیحی ثبت نشده',status:'در انتظار بررسی مشاوران'};const list=read(reqKey);list.unshift(req);write(reqKey,list);const props=read(propKey);props.unshift(makeProposal(req,0),makeProposal(req,1));write(propKey,props);document.getElementById('successBox').style.display='block';this.reset();clearAmountWords();updateFinanceFields();document.querySelectorAll('.quick-picks .pick').forEach(b=>b.classList.remove('active'));updateSelectedPhases();render();switchTab('proposals');setTimeout(()=>{const s=document.getElementById('successBox');if(s)s.style.display='none'},4500)});
 function renderRequests(){const box=document.getElementById('requestsList');const list=read(reqKey);if(!list.length){box.innerHTML='<div class="empty">هنوز درخواستی ثبت نکرده‌اید.<br>از تب «درخواست جدید» مشخصات فایل موردنظرتان را ثبت کنید.</div>';return}box.innerHTML=list.map(r=>`<article class="request-card"><div class="request-top"><h2>${r.deal} ${r.type} در ${r.phase}</h2><span class="status">${r.status}</span></div><div class="chips"><span class="chip">${r.beds}</span><span class="chip">متراژ: ${r.area}</span><span class="chip">بودجه: ${r.budget}</span><span class="chip">تماس: ${r.callTime}</span><span class="chip">${r.urgency}</span></div><p class="request-desc">${r.desc}</p></article>`).join('')}
 function renderProposals(){const box=document.getElementById('proposalsList');const props=read(propKey);if(!props.length){box.innerHTML='<div class="empty">هنوز پیشنهادی از مشاوران ثبت نشده است.<br>بعد از ثبت درخواست، پیشنهادهای نمونه اینجا نمایش داده می‌شود.</div>';return}box.innerHTML=props.map(p=>`<article class="proposal-card"><div class="proposal-img"><img src="${p.photo}" alt="${p.title}"><span class="match-badge">پیشنهاد مطابق درخواست</span><span class="proposal-price">${p.price}</span></div><div class="proposal-body"><div class="advisor-line"><span class="avatar">${p.initial}</span><div><strong>${p.advisor}</strong><small>${p.advisorRole}</small></div></div><h2>${p.title}</h2><div class="chips"><span class="chip">${p.phase}</span><span class="chip">${p.type}</span><span class="chip">${p.deal}</span></div><p class="proposal-text">${p.text}</p><div class="proposal-actions"><a class="btn primary" href="property-detail.html?id=${encodeURIComponent(p.id)}&source=advisorProposal">مشاهده فایل</a><a class="btn" href="messages.html?advisor=${encodeURIComponent(p.advisor)}&property=${encodeURIComponent(p.title)}">پیام به مشاور</a></div></div></article>`).join('')}
 function render(){renderRequests();renderProposals()}
 render();
})();
