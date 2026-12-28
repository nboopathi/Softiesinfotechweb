(() => {
  const samples = [
    {id:'retail', category:['Business software','வணிக மென்பொருள்'], title:['Retail POS & Inventory','கடை பில்லிங் மற்றும் இருப்பு'], summary:['Sales, billing and stock in one clear dashboard.','விற்பனை, பில்லிங் மற்றும் இருப்பை ஒரே dashboard-ல் பார்க்கலாம்.'], description:['A concept for small retailers to track daily sales, manage products and prepare bills.','சிறு கடைகளின் தினசரி விற்பனை, பொருட்கள் மற்றும் பில்களை நிர்வகிக்கும் மாதிரி வடிவமைப்பு.'], points:[['Billing','Stock tracking','Sales reports'],['பில்லிங்','இருப்பு கண்காணிப்பு','விற்பனை அறிக்கைகள்']], views:[['Sales overview','விற்பனை சுருக்கம்'],['Inventory view','இருப்பு விவரங்கள்']]},
    {id:'school', category:['Education software','கல்வி மென்பொருள்'], title:['School Payroll','பள்ளி சம்பள மென்பொருள்'], summary:['Staff, attendance and monthly payroll at a glance.','பணியாளர்கள், வருகை மற்றும் மாதச் சம்பள விவரங்கள்.'], description:['A concept for school administrators to organize staff attendance and monthly salary preparation.','பள்ளி நிர்வாகம் வருகைப் பதிவுகளையும் மாதச் சம்பளப் பணிகளையும் ஒழுங்குபடுத்தும் மாதிரி வடிவமைப்பு.'], points:[['Staff records','Attendance','Salary summaries'],['பணியாளர் பதிவுகள்','வருகை','சம்பளச் சுருக்கம்']], views:[['Payroll overview','சம்பளச் சுருக்கம்'],['Salary register','சம்பளப் பதிவேடு']]},
    {id:'booking', category:['Mobile app','மொபைல் செயலி'], title:['Local Service Booking','உள்ளூர் சேவை முன்பதிவு'], summary:['A mobile experience for finding and booking local services.','உள்ளூர் சேவைகளைத் தேடி முன்பதிவு செய்யும் செயலி.'], description:['A concept mobile app for customers to browse services, choose a time and review a booking.','சேவைகளைப் பார்த்து நேரத்தைத் தேர்ந்தெடுத்து முன்பதிவை உறுதிசெய்யும் மாதிரி மொபைல் செயலி.'], points:[['Service discovery','Time slots','Booking history'],['சேவைத் தேடல்','நேரத் தேர்வு','முன்பதிவு வரலாறு']], views:[['Service discovery','சேவைத் தேடல்'],['Booking screen','முன்பதிவுத் திரை']]},
    {id:'web', category:['Website design','இணையதள வடிவமைப்பு'], title:['Business Website','வணிக இணையதளம்'], summary:['A modern responsive site for a professional services brand.','தொழில்முறை சேவை நிறுவனத்திற்கான நவீன இணையதளம்.'], description:['A concept website with a focused homepage, clear service pages and simple enquiry options.','முகப்புப் பக்கம், சேவை விவரங்கள் மற்றும் தொடர்பு வசதிகளுடன் கூடிய மாதிரி இணையதளம்.'], points:[['Responsive pages','Service content','Enquiry links'],['திரைக்கு ஏற்ற பக்கங்கள்','சேவை விவரங்கள்','தொடர்பு இணைப்புகள்']], views:[['Homepage','முகப்புப் பக்கம்'],['Services view','சேவைப் பக்கம்']]}
  ];
  const grid=document.getElementById('portfolio-grid'), dialog=document.getElementById('portfolio-dialog');
  const art=document.getElementById('portfolio-art'), title=document.getElementById('portfolio-title'), description=document.getElementById('portfolio-description'), tag=document.getElementById('portfolio-tag'), points=document.getElementById('portfolio-points'), tabs=document.getElementById('portfolio-tabs');
  const lang=()=>document.documentElement.lang==='ta'?1:0;
  let current=0, view=0;
  const bars=heights=>heights.map(h=>'<i style="height:'+h+'%"></i>').join('');
  const browser=name=>'<div class="pf-browserbar"><i></i><i></i><i></i><span>'+name+'</span></div>';
  function dashboard(kind,detail){
    const school=kind==='school';
    const brand=school?'Campus Desk':'Retail Desk';
    const nav=school?['Overview','Staff','Attendance','Payroll']:['Overview','Sales','Inventory','Reports'];
    const stats=school?[[ 'Staff','42'],['Present','38'],['Payroll','Ready']]:[['Sales','₹24,800'],['Orders','86'],['Stock','128']];
    const rows=school?[['Teaching staff','Reviewed'],['Office staff','Ready'],['Support staff','Ready']]:[['Notebook stock','Updated'],['Coffee beans','Updated'],['Paper cups','Updated']];
    const table='<div class="pf-table">'+rows.map(r=>'<div class="pf-row"><span>'+r[0]+'</span><b>'+r[1]+'</b></div>').join('')+'</div>';
    const chart='<div class="pf-chart"><div class="pf-chart-label">'+(school?'Monthly payroll':'Weekly sales')+'</div><div class="pf-bars">'+bars([35,62,48,79,57,85,70,95,76,100])+'</div></div>';
    return '<div class="pf-screen">'+browser(brand)+'<div class="pf-dash"><div class="pf-sidebar"><b>'+brand+'</b>'+nav.map((n,i)=>'<span>'+(detail&&i===2?'• ':'')+n+'</span>').join('')+'</div><div class="pf-dash-main"><div class="pf-screen-title">'+(detail?(school?'Salary register':'Inventory list'):(school?'Payroll overview':'Sales overview'))+'</div>'+(detail?table:'<div class="pf-stats">'+stats.map(s=>'<div class="pf-stat"><small>'+s[0]+'</small><b>'+s[1]+'</b></div>').join('')+'</div>'+chart)+'</div></div></div>';
  }
  function phone(detail){
    return '<div class="pf-phone-wrap"><div class="pf-phone"><div class="pf-notch"></div><div class="pf-phone-title">'+(detail?'Your booking':'Service nearby')+'</div><div class="pf-phone-hero">'+(detail?'✓':'✳')+'</div><div class="pf-phone-chip">'+(detail?'Home cleaning':'Popular services')+'</div><div class="pf-phone-chip">'+(detail?'10:30 AM':'Home cleaning')+'</div><div class="pf-phone-chip">'+(detail?'Confirmed':'Salon at home')+'</div></div><div class="pf-float-panel"><b>'+(detail?'Appointment':'Select a date')+'</b><div class="pf-calendar">'+Array.from({length:21},(_,i)=>'<span class="'+(i===12?'chosen':'')+'">'+(i+1)+'</span>').join('')+'</div></div></div>';
  }
  function website(detail){
    const art='<svg class="pf-architecture" viewBox="0 0 160 110" aria-hidden="true"><path fill="#456987" d="M5 105 52 35 100 56 70 105Z"/><path fill="#86b9d1" d="M52 35 95 13 143 38 100 56Z"/><path fill="#30516c" d="M100 56 143 38 143 88 70 105Z"/><path fill="#b3d8e8" d="M22 79 52 35 100 56 70 105Z"/><path fill="#638fa9" d="M36 77 53 51 81 63 64 90Z"/><path stroke="#d5edf5" stroke-width="2" d="M47 60 75 73M40 70 69 83M111 53 111 90M124 47 124 86"/></svg>';
    return '<div class="pf-screen">'+browser('Northline Studio')+'<div class="pf-webhero"><div><small>NORTHLINE STUDIO</small><b>'+(detail?'Our services':'Spaces designed for life')+'</b><em>'+(detail?'Explore services':'View our work')+'</em></div>'+art+'</div><div class="pf-webfoot"><span>Consultation</span><span>Design</span><span>Projects</span></div></div>';
  }
  function visual(id,detail=false){
    const content=id==='retail'||id==='school'?dashboard(id,detail):id==='booking'?phone(detail):website(detail);
    return '<div class="pf-art '+id+'" aria-hidden="true">'+content+'</div>';
  }
  function renderGrid(){
    grid.innerHTML=samples.map((s,i)=>'<button type="button" class="pf-card" data-index="'+i+'" aria-haspopup="dialog">'+visual(s.id)+'<div class="pf-card-body"><div><span class="pf-tag">'+s.category[lang()]+'</span><h3>'+s.title[lang()]+'</h3><p>'+s.summary[lang()]+'</p></div><span class="pf-arrow" aria-hidden="true">↗</span></div></button>').join('');
  }
  function renderDialog(){
    const s=samples[current],l=lang();
    art.innerHTML=visual(s.id,view===1);
    tag.textContent=s.category[l]+' · '+(l?'மாதிரி':'Concept');
    title.textContent=s.title[l]; description.textContent=s.description[l];
    points.replaceChildren(...s.points[l].map(t=>{const el=document.createElement('span');el.textContent=t;return el;}));
    tabs.replaceChildren(...s.views.map((v,i)=>{const b=document.createElement('button');b.type='button';b.textContent=v[l];b.setAttribute('aria-pressed',String(view===i));b.addEventListener('click',()=>{view=i;renderDialog();});return b;}));
    document.getElementById('portfolio-count').textContent=(current+1)+' / '+samples.length;
  }
  grid.addEventListener('click',e=>{const card=e.target.closest('[data-index]');if(!card)return;current=Number(card.dataset.index);view=0;renderDialog();dialog.showModal();});
  document.getElementById('portfolio-close').addEventListener('click',()=>dialog.close());
  document.getElementById('portfolio-prev').addEventListener('click',()=>{current=(current+samples.length-1)%samples.length;view=0;renderDialog();});
  document.getElementById('portfolio-next').addEventListener('click',()=>{current=(current+1)%samples.length;view=0;renderDialog();});
  document.getElementById('portfolio-contact').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
  document.getElementById('lang').addEventListener('click',()=>{renderGrid();if(dialog.open)renderDialog();});
  renderGrid();
})();
