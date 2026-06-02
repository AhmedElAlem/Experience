const $=(s,root=document)=>root.querySelector(s);const $$=(s,root=document)=>[...root.querySelectorAll(s)];
window.addEventListener('load',()=>{document.body.classList.add('loaded')});
$('#year').textContent=new Date().getFullYear();
const menuBtn=$('#menuBtn'),nav=$('.nav');menuBtn.addEventListener('click',()=>nav.classList.toggle('open'));$$('.nav a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
// cursor glow
const glow=$('.cursor-glow');window.addEventListener('pointermove',e=>{if(glow){glow.style.transform=`translate(${e.clientX}px,${e.clientY}px) translate(-50%,-50%)`}});
// reveal
const io=new IntersectionObserver(entries=>{entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}})},{threshold:.12});$$('.reveal-up').forEach(el=>io.observe(el));
// hover glow position
$$('.engine-card').forEach(card=>card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();card.style.setProperty('--x',`${e.clientX-r.left}px`);card.style.setProperty('--y',`${e.clientY-r.top}px`)}));
// hero slider
const slides=$$('.hero-slide');const dots=$('#slideDots');let index=0,timer;slides.forEach((_,i)=>{const b=document.createElement('button');b.type='button';b.ariaLabel='Go to slide '+(i+1);b.innerHTML='<span></span>';b.addEventListener('click',()=>go(i));dots.appendChild(b)});const dotBtns=$$('button',dots);
function render(){slides.forEach((s,i)=>s.classList.toggle('active',i===index));dotBtns.forEach((d,i)=>{d.classList.toggle('active',i===index);d.innerHTML='<span></span>'});}
function go(i){index=(i+slides.length)%slides.length;render();clearInterval(timer);timer=setInterval(()=>go(index+1),7000)}
$('#prevSlide').addEventListener('click',()=>go(index-1));$('#nextSlide').addEventListener('click',()=>go(index+1));render();timer=setInterval(()=>go(index+1),7000);
// language content
const t={
 ar:{
 navVision:'الرؤية',navEngine:'النظام',navPlatforms:'منصات AI',navMedia:'الميديا',navFaq:'الأسئلة',navContact:'تواصل',
 heroEyebrow:'قسم استراتيجي من Scalixr AI',heroTitle1:'تجارب إبداعية بالذكاء الاصطناعي تحول الخيال إلى لحظات إنسانية.',heroText1:'Scalixr Experience يصمم منصات ترفيه غامرة، وبيئات حسية، ورحلات زائر مدعومة بالذكاء الاصطناعي.',heroBtn1:'استكشف نظام التجربة',heroBtn2:'شراكة مع Scalixr',
 slide2Eyebrow:'سرد قصصي غامر',slide2Title:'من القصة إلى الإحساس المكاني.',slide2Text:'بناء وجهات وفعاليات ومتاحف ومعالم تفاعلية كروايات حية تستجيب للناس والمزاج والسياق.',slide2Btn:'شاهد رحلة التجربة',
 slide3Eyebrow:'ذكاء رحلة الزائر',slide3Title:'صمم رحلة الزائر كاملة قبل يوم الافتتاح.',slide3Text:'محاكاة نقاط التفاعل، المشاعر، حركة الزوار، لحظات المحتوى، ونتائج التفاعل داخل منظومة ذكية واحدة.',slide3Btn:'الأسواق المستهدفة',
 slide4Eyebrow:'تحكم حسي',slide4Title:'مركز قيادة لترفيه المستقبل.',slide4Text:'إضاءة، إسقاط، صوت، روائح، حركة، أجواء، وتحليل تفاعل ضمن نظام تحكم مدعوم بالذكاء الاصطناعي.',slide4Btn:'منصات الذكاء الاصطناعي',
 visionEyebrow:'قسم التجارب الإبداعية',visionTitle:'الترفيه كمنظومة ذكية وحسية متكاملة.',visionText:'يجمع Scalixr Experience بين الذكاء الاصطناعي، والسرد القصصي، والتصميم المكاني، وهندسة الترفيه، والمفاهيم الرياضية، والتقنيات الحسية، والبيئات الغامرة لتحويل الخيال إلى تجارب إنسانية تفاعلية.',metric1:'منصة ذكية',metric2:'وكلاء متخصصون',metric3:'رحلة زائر',visionNoteTitle:'Experience OS',visionNote:'قصة · مساحة · إحساس · تحكم',
 engineEyebrow:'محرك التجارب الإبداعية',engineTitle:'نظام قابل للتكرار لبناء الوجهات الغامرة والمنتجات الترفيهية.',engine1Title:'ذكاء المفهوم',engine1Text:'توليد المفاهيم، الثيمات، القصص، ووعود التجربة قبل بدء الإنتاج المكلف.',engine2Title:'سرد غامر',engine2Text:'تحويل الأفكار إلى مشاهد مكانية، وتسلسل عاطفي، ولحظات حسية، ومسارات تفاعلية.',engine3Title:'الأجواء الحسية',engine3Text:'تنسيق الإضاءة، الإسقاط، الصوت، الروائح، الضباب، الحرارة، الحركة، والمؤثرات اللمسية.',engine4Title:'ذكاء تفاعل الزائر',engine4Text:'تحليل السلوك والتغذية الراجعة لتحسين التفاعل والحركة والرضا وقابلية التكرار.',
 journeyEyebrow:'من الفكرة إلى التشغيل',journeyTitle:'رحلة واحدة بخمس طبقات تحكم.',step1Title:'تخيّل',step1Text:'تطوير الاتجاه الإبداعي وعالم القصة ومنطق الوجهة.',step2Title:'حاكِ',step2Text:'نمذجة رحلة الزائر، التدفق، الإيقاع العاطفي، ونقاط التفاعل.',step3Title:'جهّز',step3Text:'ترجمة السيناريو إلى إسقاطات، إضاءة، صوت، مؤثرات، وإشارات تحكم.',step4Title:'شغّل',step4Text:'استخدام مركز قيادة مدعوم بالذكاء الاصطناعي لإدارة العروض والحالات الحية.',step5Title:'تعلّم',step5Text:'تحليل التفاعل والسلوك لتحسين المحتوى والتدفق والإصدارات المستقبلية.',
 platformsEyebrow:'تطبيقات ووكلاء الذكاء الاصطناعي',platformsTitle:'طبقة المنصات وراء الترفيه الإبداعي.',orbitCore:'قيادة التجربة',platform1:'منصة تصميم التجارب بالذكاء الاصطناعي',platform1Text:'مفاهيم، مناطق، أجواء، ومنطق تشغيل.',platform2:'محرك السرد القصصي الغامر',platform2Text:'تسلسلات روائية، مشاهد، وقوس إحساس الزائر.',platform3:'منشئ السيناريوهات الحسية',platform3Text:'إضاءة، صوت، روائح، ضباب، حركة، ومؤثرات.',platform4:'نظام محاكاة رحلة الزائر',platform4Text:'حركة، نقاط تفاعل، مشاركة، وسلوك التغذية الراجعة.',platform5:'مركز قيادة الترفيه الإبداعي',platform5Text:'تحكم بالعروض، حالات مباشرة، قياس أداء، وتشغيل.',
 marketsEyebrow:'الأسواق وحالات الاستخدام',marketsTitle:'مصمم للوجهات التي يتذكر فيها الناس التجربة.',market1:'وجهات ترفيهية',market1Text:'معالم مستقبلية، مراكز ترفيه عائلي، ومناطق تجارب غامرة.',market2:'متاحف وثقافة',market3:'سياحة وترفيه',
 mediaEyebrow:'الحركة والانغماس',mediaTitle:'لقطات فيديو مناسبة لموقع العرض.',faqEyebrow:'أسئلة شائعة',faqTitle:'أسئلة قد يسألها المستثمر أو الشريك.',faqText:'هذا القسم يشرح المشروع بسرعة للرعاة والمشغلين والجهات الحكومية وملاك الوجهات والشركاء الإبداعيين.',q1:'ماذا يبني Scalixr Experience؟',a1:'يبني مفاهيم تجارب غامرة مدعومة بالذكاء الاصطناعي، وأنظمة ترفيه، ومنصات سرد، وبيئات حسية، وذكاء رحلة الزائر.',q2:'هل هو مخصص فقط للترفيه؟',a2:'لا. يخدم السياحة، المناطق الثقافية، المعارض، التجارب الرياضية، الضيافة، المتاحف، المولات، وبيئات المدن المستقبلية.',q3:'كيف يدعم الذكاء الاصطناعي التجربة؟',a3:'يساعد في توليد المفاهيم، محاكاة رحلة الزائر، بناء السيناريوهات الحسية، التحكم بالعروض، تحليل التفاعل، وتحسين التشغيل.',q4:'هل يصلح كمشروع جاهز للرعاة؟',a4:'نعم. القسم مصمم كوحدة أعمال مستقلة تحت Scalixr AI، مناسبة للشراكات والمشغلين والمستثمرين والرعاة الاستراتيجيين.',
 contactEyebrow:'ابدأ الحوار',contactTitle:'ابنِ تجربة يشعر بها الناس ويتذكرونها ويشاركونها.',contactText:'للتعاون الاستراتيجي أو الاستثمار أو الرعاية أو تطوير المفاهيم، تواصل مع Scalixr AI.',contactPerson:'مسؤول المشروع',formName:'الاسم',formEmail:'البريد الإلكتروني',formMessage:'الرسالة',formBtn:'إرسال الاستفسار',backTop:'العودة للأعلى'
 }};
const langBtn=$('#langToggle');let lang='en';function setLang(next){lang=next;document.documentElement.lang=lang==='ar'?'ar':'en';document.documentElement.dir=lang==='ar'?'rtl':'ltr';document.body.classList.toggle('rtl',lang==='ar');langBtn.textContent=lang==='ar'?'EN':'AR';$$('[data-i18n]').forEach(el=>{const key=el.dataset.i18n;if(lang==='ar' && t.ar[key]) el.textContent=t.ar[key]; else if(el.dataset.en) el.textContent=el.dataset.en;});}
$$('[data-i18n]').forEach(el=>el.dataset.en=el.textContent);langBtn.addEventListener('click',()=>setLang(lang==='en'?'ar':'en'));
// contact form opens email
$('#contactForm').addEventListener('submit',e=>{e.preventDefault();const f=new FormData(e.currentTarget);const subject=encodeURIComponent('Scalixr Experience inquiry from '+(f.get('name')||''));const body=encodeURIComponent(`Name: ${f.get('name')}\nEmail: ${f.get('email')}\n\nMessage:\n${f.get('message')}`);location.href=`mailto:info@scalixrai.com?subject=${subject}&body=${body}`});
// subtle canvas particles
const canvas=$('#pulseCanvas'),ctx=canvas.getContext('2d');let pts=[];function resize(){canvas.width=innerWidth;canvas.height=innerHeight;pts=Array.from({length:Math.min(70,Math.floor(innerWidth/18))},()=>({x:Math.random()*canvas.width,y:Math.random()*canvas.height,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28}))}resize();addEventListener('resize',resize);function draw(){ctx.clearRect(0,0,canvas.width,canvas.height);for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>canvas.width)p.vx*=-1;if(p.y<0||p.y>canvas.height)p.vy*=-1;ctx.fillStyle='rgba(141,109,255,.45)';ctx.beginPath();ctx.arc(p.x,p.y,1.2,0,Math.PI*2);ctx.fill()}for(let i=0;i<pts.length;i++)for(let j=i+1;j<pts.length;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<110){ctx.strokeStyle=`rgba(77,251,215,${(1-d/110)*.16})`;ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}requestAnimationFrame(draw)}draw();

// Back-to-top hard fix: works even if the header is fixed or the URL already contains #top
const backTop = document.querySelector('.back-top');
if (backTop) {
  backTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    history.replaceState(null, '', window.location.pathname + window.location.search);
  });
}
