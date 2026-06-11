
(function(){
 function load(){try{var items=JSON.parse(localStorage.getItem('sadafSubmittedProperties')||'[]');return Array.isArray(items)?items:[];}catch(e){return [];}}
 function esc(v){return String(v==null?'':v).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});}
 function q(name){return new URLSearchParams(location.search).get(name);}
 function fmt(iso){try{return new Date(iso).toLocaleDateString('fa-IR');}catch(e){return '—';}}

function buildValueOpinion(item,advisorNote){
 var phase=item.phase||'موقعیت این فایل';
 var area=item.area?String(item.area).replace(' متر','')+' متر':'';
 var deal=item.dealType||'معامله';
 var price=item.price||'';
 var status=item.status||'';
 var rooms=item.rooms||'';
 var parking=item.parking||'';
 var desc=item.description||'';
 var note=advisorNote||'';
 var generic=note.indexOf('قبل از بازدید')>-1 && note.indexOf('ارزش بازدید')<0;
 if(note && !generic){return note;}
 var valueParts=[];
 if(phase){valueParts.push('موقعیت '+phase);}
 if(area){valueParts.push('متراژ '+area);}
 if(rooms){valueParts.push(rooms);}
 if(parking){valueParts.push(parking);}
 var core=valueParts.slice(0,3).join('، ');
 var reason='این فایل از نظر مشاور صدف به‌خاطر '+(core||'ترکیب مشخصات اصلی')+' ارزش بررسی و بازدید دارد.';
 if(price){reason+=' عدد اعلام‌شده فایل هم باید کنار قیمت فایل‌های مشابه همان محدوده سنجیده شود تا ارزش واقعی آن مشخص شود.';}
 if(status && status!=='در انتظار بررسی'){
   reason+=' برچسب «'+status+'» یعنی این فایل نسبت به فایل‌های معمولی همان بخش، نکته قابل توجهی برای بررسی دارد.';
 }
 if(desc){reason+=' '+desc;}
 return reason;
}
 function enc(v){return encodeURIComponent(String(v||''));}
 var featured={
  'featured-1':{
    id:'featured-1',title:'آپارتمان لوکس ۱۲۰ متری فاز ۸',phase:'پردیس فاز ۸',propertyType:'آپارتمان',area:'۱۲۰',rooms:'۲ خواب',parking:'پارکینگ دارد',dealType:'فروش',price:'قیمت کل: ۷ میلیارد و ۹۰۰ میلیون تومان',status:'ویژه صدف',thumbnail:'featured1.jpg',createdAt:new Date().toISOString(),advisor:'خانم کیانی',advisorRole:'مشاور فروش و کارشناسی فایل‌های منتخب',advisorPhone:'02176240118',description:'این فایل برای خریدارانی مناسب است که دنبال یک واحد تمیز، خوش‌نقشه و قابل بازدید در محدوده آرام‌تر پردیس هستند. نورگیری خوب، دسترسی مناسب و وضعیت آماده بازدید باعث شده این ملک برای بخش فایل‌های منتخب صدف انتخاب شود.',completeText:'این واحد از نظر چیدمان داخلی برای خانواده‌ای مناسب است که فضای پذیرایی روشن، اتاق‌های قابل استفاده و دسترسی قابل قبول به مسیرهای اصلی پردیس را می‌خواهد. تمرکز این فایل روی مصرف واقعی است؛ یعنی قبل از اینکه وارد جزئیات مذاکره شوید، متراژ، موقعیت و کیفیت کلی ملک با نیاز روزمره خانواده هماهنگ است. برای تصمیم بهتر، در بازدید باید نورگیری، طبقه، وضعیت مشاعات و شرایط پرداخت دقیق بررسی شود.',advisorNote:'از نظر من این واحد برای کسی خوب است که هم ظاهر تمیز و قابل سکونت می‌خواهد، هم نمی‌خواهد درگیر فایل‌های پرریسک و نامشخص شود. قبل از بازدید، بهتر است درباره طبقه، نورگیری و شرایط پرداخت با من هماهنگ کنید تا اگر با نیازتان جور بود برای بازدید وقت بگذاریم.',highlights:['مناسب سکونت خانوادگی با چیدمان کاربردی','عکس‌های کامل‌تر در بازدید و صفحه جزئیات قابل بررسی است','گزینه مناسب برای خرید مطمئن با همراهی مشاور صدف']
  },
  'featured-2':{
    id:'featured-2',title:'واحد خانوادگی خوش‌نقشه فاز ۲',phase:'پردیس فاز ۲',propertyType:'آپارتمان',area:'۱۰۵',rooms:'۲ خواب',parking:'پارکینگ دارد',dealType:'فروش',price:'قیمت کل: ۶ میلیارد و ۴۵۰ میلیون تومان',status:'پیشنهاد مشاور',thumbnail:'featured2.jpg',createdAt:new Date().toISOString(),advisor:'آقای اکبری',advisorRole:'مشاور خرید و فروش فاز ۲',advisorPhone:'02176240118',description:'این ملک برای خانواده‌هایی که دسترسی، نقشه خوب و موقعیت شهری برایشان مهم است انتخاب شده. مزیت اصلی فایل، ترکیب لوکیشن قابل قبول، قیمت قابل بررسی و امکان پیگیری سریع با مشاور اختصاصی است.',completeText:'مزیت اصلی این فایل، قرار گرفتن در محدوده‌ای است که برای زندگی روزمره راحت‌تر است؛ دسترسی به خدمات، رفت‌وآمد و امکانات اطراف اهمیت بیشتری دارد. نقشه ملک برای خانواده‌های کوچک و متوسط کاربردی است و اگر خریدار دنبال فاز ۲ باشد، این فایل می‌تواند جزو گزینه‌های جدی برای بازدید باشد. قبل از تصمیم نهایی بهتر است وضعیت طبقه، نور، مشاعات و قیمت فایل‌های مشابه همان محدوده مقایسه شود.',advisorNote:'این فایل را بیشتر به خانواده‌هایی پیشنهاد می‌کنم که فاز ۲ برایشان اولویت دارد و دنبال نقشه کاربردی هستند. نکته مهم این ملک موقعیت و دسترسی آن است؛ اگر بودجه و متراژ با خواسته شما نزدیک باشد، ارزش بازدید حضوری دارد.',highlights:['موقعیت مناسب برای مصرف‌کننده واقعی','دسترسی بهتر به خدمات روزمره پردیس','امکان هماهنگی بازدید از طریق مشاور فایل']
  },
  'featured-3':{
    id:'featured-3',title:'گزینه سرمایه‌گذاری فاز ۳',phase:'پردیس فاز ۳',propertyType:'آپارتمان',area:'۹۰',rooms:'۲ خواب',parking:'پارکینگ مشاع/قابل بررسی',dealType:'فروش',price:'قیمت کل: ۵ میلیارد و ۸۰۰ میلیون تومان',status:'فایل کم‌یاب',thumbnail:'featured3.jpg',createdAt:new Date().toISOString(),advisor:'آقای ثالث',advisorRole:'مشاور سرمایه‌گذاری و فایل‌های خاص',advisorPhone:'02176240118',description:'این فایل بیشتر برای خریدارانی مناسب است که دنبال گزینه قابل بررسی از نظر قیمت و رشد منطقه‌ای هستند. به دلیل شرایط قیمت‌گذاری و محدود بودن فایل‌های مشابه، در بخش منتخب قرار گرفته است.',completeText:'این گزینه بیشتر برای کسی مناسب است که می‌خواهد با بودجه کنترل‌شده‌تر وارد بازار پردیس شود و همزمان نیم‌نگاهی به رشد آینده منطقه دارد. متراژ پایین‌تر باعث می‌شود قیمت کل قابل مدیریت‌تر باشد، اما باید وضعیت سند، کیفیت ساختمان، دسترسی و قیمت فایل‌های مشابه با دقت بررسی شود. برای خریدار سرمایه‌ای، این نوع فایل زمانی ارزشمند است که قیمت خرید، نقدشوندگی و امکان رشد منطقه‌ای با هم جور باشند.',advisorNote:'این گزینه را بیشتر برای خریدار سرمایه‌ای یا کسی می‌بینم که می‌خواهد با بودجه منطقی‌تر وارد بازار شود. قبل از تصمیم، باید وضعیت قیمت فایل‌های مشابه، شرایط سند و امکان رشد منطقه را دقیق‌تر بررسی کنیم.',highlights:['قیمت قابل بررسی نسبت به فایل‌های مشابه','مناسب برای خریدار سرمایه‌ای یا مصرفی سبک‌تر','پیگیری سریع وضعیت فایل از طریق پیام یا تماس']
  },
  'ad-1':{
    id:'ad-1',title:"فایل ویژه فاز ۸",phase:"پردیس، فاز ۸",propertyType:"آپارتمان",area:"120",rooms:"۳ خواب",parking:"پارکینگ",dealType:"فروش",price:"قیمت کل: ۶,۲۰۰,۰۰۰,۰۰۰ تومان",priceNum:6200000000,status:"ویژه صدف",thumbnail:"ad1.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"فایل تمیز و آماده بازدید با موقعیت قابل بررسی",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۸ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["فایل تمیز و آماده بازدید با موقعیت قابل بررسی", "موقعیت: پردیس، فاز ۸", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-2':{
    id:'ad-2',title:"واحد خانوادگی فاز ۲",phase:"پردیس، فاز ۲",propertyType:"آپارتمان",area:"145",rooms:"۴ خواب",parking:"نورگیر",dealType:"رهن و اجاره",price:"ودیعه: ۷۵۰,۰۰۰,۰۰۰ تومان",priceNum:750000000,status:"پیشنهاد مشاور",thumbnail:"ad2.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"انتخاب مناسب برای خانواده‌هایی که دسترسی برایشان مهم است",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۲ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["انتخاب مناسب برای خانواده‌هایی که دسترسی برایشان مهم است", "موقعیت: پردیس، فاز ۲", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-3':{
    id:'ad-3',title:"گزینه سرمایه‌گذاری فاز ۳",phase:"پردیس، فاز ۳",propertyType:"آپارتمان",area:"95",rooms:"۲ خواب",parking:"خوش‌نقشه",dealType:"فروش",price:"قیمت کل: ۵,۸۴۵,۰۰۰,۰۰۰ تومان",priceNum:5845000000,status:"فایل کم‌یاب",thumbnail:"ad3.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"مناسب خریدار سرمایه‌ای با بودجه کنترل‌شده‌تر",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۳ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["مناسب خریدار سرمایه‌ای با بودجه کنترل‌شده‌تر", "موقعیت: پردیس، فاز ۳", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-4':{
    id:'ad-4',title:"برج مدرن فاز ۵",phase:"پردیس، فاز ۵",propertyType:"آپارتمان",area:"130",rooms:"۳ خواب",parking:"ویو باز",dealType:"فروش",price:"قیمت کل: ۶,۹۰۰,۰۰۰,۰۰۰ تومان",priceNum:6900000000,status:"نوساز",thumbnail:"ad4.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"واحدی با حس مدرن، مناسب سکونت یا سرمایه‌گذاری",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۵ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["واحدی با حس مدرن، مناسب سکونت یا سرمایه‌گذاری", "موقعیت: پردیس، فاز ۵", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-5':{
    id:'ad-5',title:"مجتمع آرام فاز ۹",phase:"پردیس، فاز ۹",propertyType:"آپارتمان",area:"110",rooms:"۲ خواب",parking:"محیط آرام",dealType:"فروش",price:"قیمت کل: ۵,۱۵۰,۰۰۰,۰۰۰ تومان",priceNum:5150000000,status:"خوش‌قیمت",thumbnail:"ad5.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"گزینه‌ای آرام و قابل بررسی برای مصرف‌کننده واقعی",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۹ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["گزینه‌ای آرام و قابل بررسی برای مصرف‌کننده واقعی", "موقعیت: پردیس، فاز ۹", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-6':{
    id:'ad-6',title:"برج لوکس فاز ۱۱",phase:"پردیس، فاز ۱۱",propertyType:"آپارتمان",area:"125",rooms:"۳ خواب",parking:"لابی",dealType:"رهن و اجاره",price:"ودیعه: ۹۵۰,۰۰۰,۰۰۰ تومان",priceNum:950000000,status:"لوکس",thumbnail:"ad6.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"برای کسانی که واحد مرتب و خوش‌دسترسی می‌خواهند",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۱۱ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["برای کسانی که واحد مرتب و خوش‌دسترسی می‌خواهند", "موقعیت: پردیس، فاز ۱۱", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-7':{
    id:'ad-7',title:"آپارتمان روشن فاز ۴",phase:"پردیس، فاز ۴",propertyType:"آپارتمان",area:"98",rooms:"۲ خواب",parking:"نورگیر",dealType:"فروش",price:"قیمت کل: ۴,۹۵۰,۰۰۰,۰۰۰ تومان",priceNum:4950000000,status:"بازدید آماده",thumbnail:"ad7.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"واحد جمع‌وجور با نور خوب و قیمت قابل بررسی",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۴ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["واحد جمع‌وجور با نور خوب و قیمت قابل بررسی", "موقعیت: پردیس، فاز ۴", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-8':{
    id:'ad-8',title:"واحد خوش‌نقشه فاز ۳",phase:"پردیس، فاز ۳",propertyType:"آپارتمان",area:"105",rooms:"۲ خواب",parking:"آسانسور",dealType:"رهن و اجاره",price:"ودیعه: ۶۲۰,۰۰۰,۰۰۰ تومان",priceNum:620000000,status:"خانوادگی",thumbnail:"ad8.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"نقشه کاربردی برای سکونت آرام و کم‌دردسر",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۳ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["نقشه کاربردی برای سکونت آرام و کم‌دردسر", "موقعیت: پردیس، فاز ۳", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-9':{
    id:'ad-9',title:"فایل خاص فاز ۵",phase:"پردیس، فاز ۵",propertyType:"آپارتمان",area:"155",rooms:"۳ خواب",parking:"دو پارکینگ",dealType:"فروش",price:"قیمت کل: ۸,۲۰۰,۰۰۰,۰۰۰ تومان",priceNum:8200000000,status:"فایل خاص",thumbnail:"ad9.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"متراژ بالاتر با مشخصات مناسب خانواده‌های جدی",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۵ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["متراژ بالاتر با مشخصات مناسب خانواده‌های جدی", "موقعیت: پردیس، فاز ۵", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  },
  'ad-10':{
    id:'ad-10',title:"واحد آماده سکونت فاز ۱۰",phase:"پردیس، فاز ۱۰",propertyType:"آپارتمان",area:"115",rooms:"۲ خواب",parking:"انباری",dealType:"فروش",price:"قیمت کل: ۵,۶۰۰,۰۰۰,۰۰۰ تومان",priceNum:5600000000,status:"آماده سکونت",thumbnail:"ad10.jpg",createdAt:new Date().toISOString(),advisor:'مشاور صدف',advisorRole:'مشاور اختصاصی این فایل',advisorPhone:'02176240118',description:"برای خریدارانی که دنبال فایل تمیز و قابل بازدید هستند",completeText:"این فایل در بخش آگهی‌های پردیس بر اساس ترکیب موقعیت، متراژ، قیمت و امکان پیگیری سریع انتخاب شده است. برای تصمیم بهتر، قبل از بازدید حضوری باید شرایط پرداخت، وضعیت سند، طبقه، نورگیری و قیمت فایل‌های مشابه همان محدوده بررسی شود. اگر مشخصات این ملک به بودجه و نیاز شما نزدیک است، گفت‌وگو با مشاور می‌تواند مسیر بازدید را سریع‌تر و دقیق‌تر کند.",advisorNote:"این فایل برای متقاضیانی مناسب است که فاز ۱۰ را در محدوده انتخاب‌های جدی خود دارند. قبل از بازدید، بهتر است درباره قیمت، شرایط پرداخت و جزئیات ساختمان سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیازتان نزدیک‌اند.",highlights:["برای خریدارانی که دنبال فایل تمیز و قابل بازدید هستند", "موقعیت: پردیس، فاز ۱۰", "امکان پیگیری سریع از طریق تماس یا پیام به مشاور"]
  }
 };
 var items=load(), id=q('id')||localStorage.getItem('sadafLastPropertyId'), item=items.find(function(x){return String(x.id)===String(id);})||featured[id];
 var box=document.getElementById('content');
 if(!item){box.innerHTML='<section class="detail-head"><h1>فایلی پیدا نشد</h1><p>برای مشاهده جزئیات، ابتدا یک فایل ملک ثبت کنید.</p></section><div class="actions"><a class="btn primary" href="submit-property.html">ثبت ملک جدید</a><a class="btn" href="index.html">بازگشت به خانه</a></div>';return;}
 if(item.id) localStorage.setItem('sadafLastPropertyId',item.id);
 var isFeatured=!!featured[String(item.id)];
 var advisor=item.advisor||'مشاور صدف';
 var advisorPhone=String(item.advisorPhone||'02176240118');
 var advisorRole=item.advisorRole||'مشاور اختصاصی این فایل';
 var completeText=item.completeText||'این فایل نیاز به بررسی تکمیلی دارد. قبل از تصمیم نهایی بهتر است موقعیت، قیمت فایل‌های مشابه، شرایط پرداخت، وضعیت مدارک و امکان بازدید حضوری با مشاور بررسی شود تا انتخاب شما فقط بر اساس عکس و قیمت نباشد.';
 var advisorNote=item.advisorNote||'این فایل توسط مشاور صدف بررسی شده و قبل از بازدید حضوری می‌توانید درباره قیمت، موقعیت، شرایط پرداخت و زمان بازدید سؤال کنید تا فقط برای فایل‌هایی وقت بگذارید که واقعاً به نیاز شما نزدیک هستند.';
 var valueOpinion=buildValueOpinion(item,advisorNote);
 var img=item.thumbnail?'<img src="'+esc(item.thumbnail)+'" alt="'+esc(item.title)+'">':'بدون تصویر';
 var highlights=(Array.isArray(item.highlights)&&item.highlights.length?item.highlights:['بررسی شرایط ملک و هماهنگی بازدید از طریق مشاور صدف','امکان دریافت توضیحات تکمیلی قبل از بازدید حضوری','پیگیری فایل از طریق تماس یا پیام به مشاور']).map(function(h){return '<li>'+esc(h)+'</li>';}).join('');
 var favMeta=[item.phase||'پردیس',(item.area?item.area+' متر':''),item.rooms||'',item.parking||''].filter(Boolean).join('|');
 var compareButton='<button type="button" class="detail-compare-btn" id="detailCompareBtn" aria-label="افزودن به مقایسه" title="افزودن به مقایسه"><svg viewBox="0 0 24 24"><path d="M5 5h6v14H5z"></path><path d="M13 8h6v11h-6z"></path></svg><span>افزودن به مقایسه</span></button>';
 var favButton='<button type="button" class="detail-fav-btn" data-fav-id="'+esc(item.id||'featured')+'" data-fav-title="'+esc(item.title||'فایل منتخب صدف')+'" data-fav-img="'+esc(item.thumbnail||'featured1.jpg')+'" data-fav-href="property-detail.html?id='+enc(item.id||'featured')+'" data-fav-transaction="'+esc((String(item.dealType||item.transaction||'خرید').indexOf('رهن')>-1||String(item.dealType||'').indexOf('اجاره')>-1)?'رهن‌واجاره':'خرید')+'" data-fav-area="'+esc(item.area||0)+'" data-fav-price-num="'+esc(item.priceNum||0)+'" data-fav-price="'+esc(item.price||'قیمت ثبت نشده')+'" data-fav-location="'+esc(item.phase||'پردیس')+'" data-fav-meta="'+esc(favMeta)+'" aria-label="افزودن به علاقه‌مندی‌ها" aria-pressed="false"><svg viewBox="0 0 24 24"><path d="M12 20.8s-7.8-4.7-7.8-10.7A4.9 4.9 0 0 1 12 6a4.9 4.9 0 0 1 7.8 4.1c0 6-7.8 10.7-7.8 10.7z"></path></svg></button>';
 var messageUrl='messages.html?advisor='+enc(advisor)+'&propertyId='+enc(item.id||'featured')+'&propertyTitle='+enc(item.title||'فایل منتخب صدف')+'&phone='+enc(advisorPhone);
 var callHref='tel:'+advisorPhone.replace(/[^0-9+]/g,'');
 var contactRole=(String(item.dealType||item.transaction||'').indexOf('رهن')>-1 || String(item.dealType||'').indexOf('اجاره')>-1) ? 'tenant' : 'buyer';
 function rememberCustomerClickedFile(){
   if(!item || !item.id) return;
   var key='sadafCustomerClickedFiles';
   var hiddenKey='sadafCustomerHiddenVisits';
   var items=[]; try{items=JSON.parse(localStorage.getItem(key)||'[]')||[];}catch(e){items=[];}
   if(!Array.isArray(items)) items=[];
   // اگر مشتری قبلاً این فایل را از «بازدیدهای من» حذف کرده باشد، با باز کردن دوباره فایل دوباره اجازه نمایش پیدا می‌کند.
   try{
     var hidden=JSON.parse(localStorage.getItem(hiddenKey)||'[]')||[];
     if(Array.isArray(hidden)){
       hidden=hidden.filter(function(k){
         var parts=String(k||'').split('|');
         return !(String(parts[0])===String(item.id) && String(parts[3]||'')==='clicked');
       });
       localStorage.setItem(hiddenKey,JSON.stringify(hidden));
     }
   }catch(e){}
   var rec={
     propertyId:String(item.id),
     propertyTitle:item.title||'فایل صدف',
     title:item.title||'فایل صدف',
     phase:item.phase||'پردیس',
     propertyType:item.propertyType||'ملک',
     area:item.area||'',
     dealType:item.dealType||item.transaction||'',
     price:item.price||'',
     thumbnail:item.thumbnail||'',
     advisor:advisor,
     clickedAt:new Date().toISOString(),
     source:'detail-click'
   };
   items=items.filter(function(x){return String(x&&x.propertyId)!==String(rec.propertyId);});
   items.unshift(rec);
   try{localStorage.setItem(key,JSON.stringify(items.slice(0,60)));}catch(e){}
 }
 rememberCustomerClickedFile();
 box.innerHTML='<section class="detail-head"><h1>'+esc(item.title||'ملک ثبت‌شده')+'</h1><p>'+(isFeatured?'این فایل جزو گزینه‌های منتخب صدف است و قبل از تماس، خلاصه مزیت‌های اصلی آن را می‌بینید.':'پرونده این ملک با همین کد در بخش‌های مرتبط سایت قابل پیگیری است.')+'</p></section><div class="hero-img">'+img+favButton+compareButton+'</div><section class="info-card"><h2>چرا این فایل ارزش دیدن دارد؟</h2><div class="value-opinion"><strong>نظر مشاور صدف</strong><p>'+esc(valueOpinion)+'</p></div><span class="detail-mini-label">مشخصات کلیدی فایل</span><div class="meta"><span>'+esc(item.phase||'پردیس')+'</span><span>'+esc(item.propertyType||'ملک')+'</span><span>'+esc(item.area||'—')+' متر</span><span>'+esc(item.rooms||'—')+'</span><span>'+esc(item.parking||'پارکینگ نامشخص')+'</span><span>'+esc(item.dealType||'نوع معامله')+'</span></div><strong class="price">'+esc(item.price||'قیمت ثبت نشده')+'</strong><span class="status">'+esc(item.status||'در انتظار بررسی')+'</span><p class="desc">'+esc(item.description||item.address||'توضیحی برای این فایل ثبت نشده است.')+'</p><ul class="detail-list">'+highlights+'</ul><p class="desc">کد فایل: '+esc(item.id)+' · تاریخ ثبت: '+fmt(item.createdAt)+'</p></section>'+(isFeatured?'':'<section class="action-card"><div class="actions" style="margin-bottom:0"><a class="btn primary" href="expert-status.html?id='+enc(item.id)+'">وضعیت کارشناسی</a><a class="btn" href="documents.html?id='+enc(item.id)+'">مدارک</a><a class="btn" href="visit-requests.html?id='+enc(item.id)+'">درخواست بازدید</a><a class="btn" href="my-ads.html">آگهی‌های من</a></div></section>')+(isFeatured?'<section class="complete-desc-card"><span class="mini-title">توضیحات تکمیلی ملک</span><h2>نگاه دقیق‌تر به این فایل</h2><p>'+esc(completeText)+'</p></section>':'')+'<section class="advisor-card" id="advisor-contact"><div class="advisor-top"><div class="advisor-avatar-detail">'+esc(advisor.replace(/^آقای\s+|^خانم\s+/,'').charAt(0)||'ص')+'</div><div><strong>'+esc(advisor)+'</strong><small>'+esc(advisorRole)+'</small></div></div><div class="advisor-note"><strong>هماهنگی با مشاور همین فایل</strong><p>برای بررسی دقیق‌تر قیمت، شرایط بازدید و جزئیات معامله می‌توانید مستقیم با مشاور این فایل در ارتباط باشید.</p></div><div class="advisor-actions"><a class="btn call advisor-action-link" data-action="call" data-contact-role="'+esc(contactRole)+'" href="'+esc(callHref)+'"><span>تماس با مشاور</span><small>مشاوره سریع درباره همین فایل</small></a><a class="btn message advisor-action-link" data-action="message" data-contact-role="'+esc(contactRole)+'" href="'+esc(messageUrl)+'"><span>پیام به مشاور</span><small>سؤال خود را درباره این ملک بپرسید</small></a></div></section>';
 function loadProfile(){try{return JSON.parse(localStorage.getItem('sadafProfileData')||'{}')||{};}catch(e){return {};}}
 function isLoggedIn(){return localStorage.getItem('sadafCustomerLoggedIn')==='1' || localStorage.getItem('sadafAdvisorLoggedIn')==='1';}
 function setBuyerContactRole(role){
   var p=loadProfile();
   if(role==='tenant'){p.role='tenant';p.roleSource='contact';p.roleAuto=false;}
   else {p.role='buyer';p.roleSource='contact';p.roleAuto=false;}
   localStorage.setItem('sadafProfileData',JSON.stringify(p));
   var up={}; try{up=JSON.parse(localStorage.getItem('sadafUserProfile')||'{}')||{};}catch(e){}
   up.role=p.role; localStorage.setItem('sadafUserProfile',JSON.stringify(up));
   if(localStorage.getItem('sadafUserRole')!=='advisor') localStorage.setItem('sadafUserRole','customer');
 }
 var softLoginState={step:1,action:'contact',role:contactRole,phone:'',name:''};
 function normalizeDigits(v){return String(v||'').replace(/[۰-۹]/g,function(d){return '۰۱۲۳۴۵۶۷۸۹'.indexOf(d);}).replace(/[٠-٩]/g,function(d){return '٠١٢٣٤٥٦٧٨٩'.indexOf(d);});}
 function onlyDigits(v){return normalizeDigits(v).replace(/\D/g,'');}
 function isValidPhone(v){v=onlyDigits(v);return /^09\d{9}$/.test(v);}
 function cleanPersianName(v){return String(v||'').replace(/[^آ-یءئؤۀة\s]/g,'').replace(/[۰-۹٠-٩0-9]/g,'').replace(/\s{2,}/g,' ');}
 function isValidPersianName(v){v=cleanPersianName(v).trim().replace(/\s+/g,' ');return /^[آ-یءئؤۀة\s]{3,}$/.test(v) && v.indexOf(' ')>-1;}
 function setSoftStep(step){
   softLoginState.step=step;
   document.querySelectorAll('.soft-login-step').forEach(function(el){el.classList.toggle('active',Number(el.getAttribute('data-step'))===step);});
   document.querySelectorAll('.soft-login-progress i').forEach(function(el,i){el.classList.toggle('active',i<step);});
   var next=document.getElementById('softLoginNext'), back=document.getElementById('softLoginBack'), err=document.getElementById('softLoginError');
   if(next) next.textContent=step===3?'تأیید و ادامه':'ادامه';
   if(back) back.style.display=step>1?'flex':'none';
   if(err){err.classList.remove('show');err.textContent='';}
 }
 function finishSoftLogin(){
   var role=softLoginState.role||contactRole;
   var p=loadProfile();
   p.name=softLoginState.name; p.fullName=softLoginState.name; p.mobile=softLoginState.phone; p.phone=softLoginState.phone;
   p.role=(role==='tenant')?'tenant':'buyer'; p.roleSource='contact'; p.roleAuto=false;
   localStorage.setItem('sadafProfileData',JSON.stringify(p));
   var up={}; try{up=JSON.parse(localStorage.getItem('sadafUserProfile')||'{}')||{};}catch(e){}
   up.name=p.name; up.fullName=p.fullName; up.mobile=p.mobile; up.phone=p.phone; up.role=p.role;
   localStorage.setItem('sadafUserProfile',JSON.stringify(up));
   localStorage.setItem('sadafCustomerLoggedIn','1');
   localStorage.setItem('sadafUserRole','customer');
   try{localStorage.removeItem('sadafPendingAdvisorContact');}catch(e){}
   var sheet=document.getElementById('loginNeededSheet'); if(sheet){sheet.classList.remove('show');sheet.setAttribute('aria-hidden','true');}
   addReturnNotice(softLoginState.action);
 }
 function showLoginNeeded(action,role){
   var sheet=document.getElementById('loginNeededSheet'), txt=document.getElementById('loginNeededText'), title=document.getElementById('softLoginTitle');
   softLoginState={step:1,action:action||'contact',role:role||contactRole,phone:'',name:''};
   if(title) title.textContent=(action==='message')?'پیام به مشاور همین فایل':'تماس با مشاور همین فایل';
   if(txt){txt.textContent=(action==='message')?'برای پیام دادن به مشاور، لطفاً اطلاعات را تکمیل نمایید.':'برای دیدن شماره تماس مشاور، لطفاً اطلاعات را تکمیل نمایید.';}
   var phone=document.getElementById('softLoginPhone'), name=document.getElementById('softLoginName'), code=document.getElementById('softLoginCode');
   if(phone) phone.value=''; if(name) name.value=''; if(code) code.value='';
   setSoftStep(1);
   if(sheet){sheet.classList.add('show'); sheet.setAttribute('aria-hidden','false'); setTimeout(function(){if(phone)phone.focus();},80);}
 }
 function addReturnNotice(action){
   var old=document.querySelector('.return-action-note');
   if(old) old.remove();
   var note=document.createElement('div'); note.className='return-action-note';
   note.innerHTML='<span class="return-timer">10</span><strong>پروفایل ساخته شد</strong>حالا می‌توانید ارتباط با مشاور همین فایل را ادامه دهید.';
   var advisorNote=document.querySelector('.advisor-note');
   var advisorCard=document.querySelector('.advisor-card');
   if(advisorNote && advisorNote.parentNode){advisorNote.insertAdjacentElement('afterend',note);}
   else if(advisorCard){advisorCard.insertBefore(note, advisorCard.firstChild);}
   try{note.scrollIntoView({behavior:'smooth',block:'center'});}catch(e){}
   var left=10, timer=note.querySelector('.return-timer');
   var int=setInterval(function(){
     left-=1;
     if(timer) timer.textContent=String(left);
     if(left<=0){clearInterval(int); note.classList.add('hide'); setTimeout(function(){if(note&&note.parentNode) note.remove();},380);}
   },1000);
 }
 document.querySelectorAll('.advisor-action-link').forEach(function(a){
   a.addEventListener('click',function(e){
     var action=a.getAttribute('data-action')||'contact';
     var role=a.getAttribute('data-contact-role')||contactRole;
     if(!isLoggedIn()){e.preventDefault();showLoginNeeded(action,role);return;}
     if(role==='buyer' || role==='tenant') setBuyerContactRole(role);
   });
 });
 var closeLogin=document.getElementById('loginNeededClose');
 if(closeLogin){closeLogin.addEventListener('click',function(){var sheet=document.getElementById('loginNeededSheet'); if(sheet){sheet.classList.remove('show');sheet.setAttribute('aria-hidden','true');}});}
 var softNext=document.getElementById('softLoginNext'), softBack=document.getElementById('softLoginBack');
 function showSoftError(msg){var err=document.getElementById('softLoginError'); if(err){err.textContent=msg;err.classList.add('show');}}
 var softPhone=document.getElementById('softLoginPhone'), softCode=document.getElementById('softLoginCode'), softName=document.getElementById('softLoginName');
 if(softPhone){softPhone.addEventListener('input',function(){this.value=onlyDigits(this.value).slice(0,11);});}
 if(softName){softName.addEventListener('input',function(){var cleaned=cleanPersianName(this.value); if(this.value!==cleaned){this.value=cleaned;} });}
 if(softCode){softCode.addEventListener('input',function(){this.value=onlyDigits(this.value).slice(0,4);});}
 if(softBack){softBack.addEventListener('click',function(){setSoftStep(Math.max(1,(softLoginState.step||1)-1));});}
 if(softNext){softNext.addEventListener('click',function(){
   var step=softLoginState.step||1;
   if(step===1){var ph=onlyDigits((document.getElementById('softLoginPhone')||{}).value||''); if(!isValidPhone(ph)){showSoftError('شماره موبایل باید ۱۱ رقم و با 09 شروع شود.');return;} softLoginState.phone=ph; setSoftStep(2); var name=document.getElementById('softLoginName'); if(name) setTimeout(function(){name.focus();},60); return;}
   if(step===2){var nameInput=document.getElementById('softLoginName'); var nm=cleanPersianName((nameInput||{}).value||'').trim().replace(/\s+/g,' '); if(nameInput) nameInput.value=nm; if(!isValidPersianName(nm)){showSoftError('لطفاً فقط اسم و فامیل فارسی خود را وارد کنید.');return;} softLoginState.name=nm; var hint=document.getElementById('softLoginCodeHint'); if(hint) hint.textContent='کد ورود برای شماره '+softLoginState.phone+' ارسال شد. کد تست: 1234'; setSoftStep(3); var code=document.getElementById('softLoginCode'); if(code) setTimeout(function(){code.focus();},60); return;}
   if(step===3){var cd=onlyDigits((document.getElementById('softLoginCode')||{}).value||''); if(cd!=='1234'){showSoftError('کد ورود اشتباه است. برای تست کد 1234 را وارد کنید.');return;} finishSoftLogin();}
 });}
 try{
   var params=new URLSearchParams(location.search);
   var cont=params.get('continue')||'';
   var pending=JSON.parse(localStorage.getItem('sadafPendingAdvisorContact')||'{}')||{};
   if(isLoggedIn() && cont && pending && String(pending.propertyId)===String(item.id||'featured')){
     setBuyerContactRole(pending.role||contactRole);
     addReturnNotice(cont);
     if(cont==='message'){ setTimeout(function(){ location.href=messageUrl; }, 650); }
     else { localStorage.removeItem('sadafPendingAdvisorContact'); }
   }
 }catch(e){}

})();
