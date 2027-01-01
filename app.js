/* ============================================================
   TAIBA ADVANCED DENTAL CARE — Interactive Application
   ============================================================ */
(() => {
  'use strict';

  /* ================= CLINIC CONFIG — EDIT THESE =================
     whatsapp     : your WhatsApp number with country code (no + or spaces).
                    Bookings are sent here when a patient confirms.
     upiId        : your UPI ID (find it in GPay/PhonePe/Paytm profile).
                    Leave '' to hide the online payment option.
     advanceAmount: advance ₹ patients pay online to confirm (0 = none).
     sheetsUrl    : OPTIONAL Google Apps Script URL to save every booking
                    into a Google Sheet (setup guide in README.md).
  ================================================================ */
  const CONFIG = {
    whatsapp: '917893396022',
    upiId: '',
    upiName: 'Taiba Advanced Dental Care',
    advanceAmount: 200,
    sheetsUrl: '',
    /* ---- INSTANT OWNER ALERTS (all free) — fill the ones you activate ---- */
    alertWhatsappKey: '',   // CallMeBot apikey -> alert pops up in YOUR WhatsApp
    alertTelegramToken: '', // BotFather token -> alert in Telegram
    alertTelegramChat: '',  // your Telegram chat/user id
    alertEmailKey: '',      // web3forms access key -> alert in your email inbox
    alertEmail: ''          // the email that receives alerts
  };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const icon = (id, cls = 'icon') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- CONTENT DATA ---------------- */
  const SERVICES = [
    { id:'complete-care', name:'Complete Dental Treatments', cat:'General Care', icon:'tooth', short:'A full assessment of your oral health and complete dental care — planned personally by Dr. Habeebuddin Basheer.', desc:'Your visit begins with a complete oral examination: teeth, gums, bite and existing dental work are checked carefully, followed by a clear explanation of anything that needs attention. Every treatment you need is planned and carried out by one experienced dentist — so your care never changes hands.', benefits:['Complete oral health assessment','A clear, honest treatment plan','All care performed by one dedicated dentist','Time to ask every question you have'], duration:'30 – 45 min', ideal:'Every patient, first visit or review' },
    { id:'scaling', name:'Scaling', cat:'General Care', icon:'sparkle', short:'Gentle ultrasonic cleaning to remove plaque, tartar and stains — and keep your gums healthy.', desc:'Professional scaling removes the hardened tartar and plaque your toothbrush cannot reach, treating the bleeding and swelling of early gum disease before it advances. The visit finishes with polishing to leave your teeth smooth, clean and refreshed.', benefits:['Removes plaque, tartar and surface stains','Treats bleeding gums and bad breath at the source','Gentle ultrasonic technique, comfortable throughout','Helps prevent gum disease and tooth loss'], duration:'30 min', ideal:'Bleeding gums, stains, or every 6 months' },
    { id:'filling', name:'Filling', cat:'Restorative', icon:'shield', short:'Tooth-coloured fillings that repair cavities cleanly and blend with your natural tooth.', desc:'Cavities are cleaned and filled with durable, tooth-coloured composite material, restoring your tooth\'s natural shape and strength in a single comfortable visit. Shade-matched precisely to your tooth, the result is practically invisible.', benefits:['Repairs cavities before they worsen','Natural, tooth-coloured composite','Completed comfortably in one visit','Durable and long-lasting'], duration:'30 – 45 min', ideal:'Cavities and minor tooth damage' },
    { id:'root-canal', name:'Root Canal Treatment', cat:'Restorative', icon:'shield', short:'Modern, gentle root canal care that relieves pain and saves your natural tooth.', desc:'When a tooth is deeply decayed or infected, root canal treatment removes the infection inside the tooth and seals it — relieving pain while keeping your natural tooth in place. Treatment is done under effective anaesthesia with modern rotary instruments, and the tooth is later protected with a ceramic cap.', benefits:['Relieves toothache and removes infection','Saves your natural tooth — no extraction needed','Gentle anaesthesia, comfortable procedure','Finished and protected with a ceramic cap'], duration:'1 – 2 visits', ideal:'Deep decay, infection or severe toothache' },
    { id:'ceramic-cap', name:'Ceramic Cap', cat:'Restorative', icon:'crown', short:'A strong, natural-looking ceramic crown that protects and restores a damaged tooth.', desc:'A ceramic cap (crown) covers a weak, cracked or root-canal-treated tooth completely, restoring its shape, strength and appearance. Custom-made and shade-matched, it blends seamlessly with your surrounding teeth and lasts for years.', benefits:['Protects weak or root-canal-treated teeth','Shade-matched ceramic for a natural look','Restores full chewing strength','Durable, metal-free material'], duration:'2 visits', ideal:'Damaged or root-canal-treated teeth' },
    { id:'fpd', name:'FPD', cat:'Restorative', icon:'crown', short:'Fixed Partial Dentures — custom ceramic bridges that replace missing teeth securely and naturally.', desc:'An FPD (fixed partial denture) is a custom-made ceramic bridge that closes the gap left by missing teeth, anchored firmly on the neighbouring teeth. Carefully matched to your natural bite and shade, it restores complete function and a seamless look — without removable plates.', benefits:['Fixed in place — no removable denture','Restores comfortable chewing and clear speech','Shade and shape matched to your natural teeth','Keeps neighbouring teeth from shifting'], duration:'2 – 3 visits', ideal:'One or more missing teeth' },
    { id:'implants', name:'Implants', cat:'Restorative', icon:'tooth', short:'Permanent tooth replacement that looks, feels and works like your own tooth.', desc:'A dental implant is a small titanium post placed gently into the jaw to act as a new tooth root, topped with a custom crown. With 27 years of experience, Dr. Habeebuddin Basheer plans every case carefully for a secure, long-lasting and natural result.', benefits:['Feels and functions like a natural tooth','Preserves the jawbone and your facial shape','No damage to neighbouring healthy teeth','A long-term, durable solution'], duration:'A few months, start to finish', ideal:'Missing single or multiple teeth' },
    { id:'extraction', name:'Extraction', cat:'Restorative', icon:'shield', short:'Gentle, unhurried removal of a badly damaged tooth — with careful aftercare.', desc:'When a tooth cannot be saved, a gentle extraction is the kindest option. Dr. Habeebuddin Basheer performs removals with thorough anaesthesia and a calm, steady technique, then guides you through a comfortable recovery — including options to replace the tooth afterwards.', benefits:['Thorough anaesthesia before anything begins','Gentle, experienced technique','Clear aftercare for smooth healing','Replacement options — FPD or implants — discussed'], duration:'30 – 45 min', ideal:'Badly damaged or unsalvageable teeth' },
    { id:'smile-design', name:'Smile Design', cat:'Cosmetic', icon:'sparkle', short:'A carefully planned makeover for your smile — shape, shade and symmetry designed around you.', desc:'Smile Design combines cosmetic treatment — shaping, whitening, crowns or veneers where suitable — into one plan built around your face and your goals. You see and approve the direction before any work begins, so the result is confident and naturally yours.', benefits:['Your smile planned around your face','Preview and approve before treatment starts','Combines whitening, shaping and crowns sensibly','Natural-looking, long-lasting results'], duration:'Multiple visits, fully planned', ideal:'Stained, chipped, uneven or gapped teeth' },
    { id:'full-mouth-implants', name:'Full Mouth Implants', cat:'Restorative', icon:'crown', short:'A complete arch rebuilt on implants — eat, speak and smile with total confidence again.', desc:'For patients missing most or all of their teeth, full mouth implants rebuild an entire arch on a small number of precisely placed implants. The result is fixed, stable and life-changing — planned stage by stage with clear timelines and costs from the very beginning.', benefits:['A fixed, stable full set of teeth','Restores strong, comfortable biting and chewing','Prevents the sunken look of bone loss','Planned in clear stages with honest timelines'], duration:'Planned over several months', ideal:'Most or all teeth missing or failing' },
    { id:'orthodontics', name:'Orthodontics Treatment', cat:'Orthodontic', icon:'align', short:'Braces and alignment correction for straighter teeth and a healthier bite — at any age.', desc:'Orthodontic treatment gently moves teeth into proper alignment, correcting crowding, gaps and bite problems. Dr. Habeebuddin Basheer assesses your bite, explains the realistic options and timelines, and monitors every stage personally until your new smile is settled.', benefits:['Straightens crowded or gapped teeth','Corrects bite problems that wear teeth down','Options and timelines explained clearly','Personally monitored at every stage'], duration:'12 – 24 months, guided', ideal:'Crowding, gaps or bite concerns' },
    { id:'home-checkups', name:'At-Home Check-ups', cat:'Home & Online', icon:'home', short:'A complete dental check-up at your doorstep — ideal for seniors, homebound patients and busy families.', desc:'Cannot come to the clinic? Dr. Habeebuddin Basheer comes to you. An at-home check-up covers a full oral examination, honest advice on anything that needs treatment, and a clear plan for next steps — all in the comfort of your own home, at a time that suits you.', benefits:['Full oral examination at your home','Ideal for seniors and homebound patients','Honest guidance on any treatment needed','Booked at a time convenient for you'], duration:'30 – 45 min at your home', ideal:'Seniors, homebound patients, busy families' }
  ];
  const SERVICE_CATEGORIES = ['All','General Care','Cosmetic','Restorative','Orthodontic','Home & Online'];
  const FEATURED_IDS = ['implants','smile-design','home-checkups'];

  const CONSULT_TYPES = [
    { icon:'video', mode:'online', title:'Video Consultation', desc:'A live, one-on-one video call with Dr. Habeebuddin Basheer to discuss pain, sensitivity, swelling or any concern — with clear guidance on what to do next.', meta:'15 – 30 min · Secure video call' },
    { icon:'scan', mode:'online', title:'Digital Smile Review', desc:'Share a few photos of your smile and receive honest observations and options — ideal before planning Smile Design, FPD or implant work.', meta:'Photo-based · Written guidance' },
    { icon:'shield', mode:'online', title:'Second Opinion', desc:'Already have a treatment plan elsewhere? We review your X-rays and proposal and give you an experienced, independent point of view.', meta:'Records review · 30 min' },
    { icon:'home', mode:'home', title:'At-Home Check-up', desc:'A complete doorstep dental examination at your home — thorough, unhurried and followed by a clear plan for any treatment you may need.', meta:'Doorstep visit · By arrangement' }
  ];

  const FAQS = [
    { q:'What treatments does Taiba Advanced Dental Care offer?', a:'We offer complete dental treatments — Scaling, Root Canal Treatment, FPD (fixed bridges), Implants, Extraction, Smile Design, Full Mouth Implants and Orthodontics — plus At-Home Check-ups and online consultations. Everything is performed personally by Dr. Habeebuddin Basheer, who has 27 years of experience.' },
    { q:'Is treatment painful?', a:'Your comfort comes first. Every procedure is done under thorough, effective anaesthesia with gentle techniques, and each step is explained before it begins. Most patients tell us their treatment was far more comfortable than they expected.' },
    { q:'Will I know the cost before treatment begins?', a:'Yes. After examining you, Dr. Habeebuddin Basheer explains exactly what is needed, your options and the full cost — and treatment only begins once you are completely comfortable with the plan.' },
    { q:'What is an At-Home Check-up?', a:'It is a complete dental check-up carried out at your home — ideal for elderly family members, patients who cannot travel easily, or anyone who prefers the convenience. The doctor examines you, advises on anything that needs care, and books any follow-up treatment at the clinic.' },
    { q:'How do online consultations work?', a:'You book a video slot, receive a secure meeting link, and speak directly with Dr. Habeebuddin Basheer about your concern. You receive clear guidance on your next step — whether that is treatment at the clinic, an at-home check-up, or simple reassurance.' },
    { q:'How do I book an appointment?', a:'Use the Appointment page to choose an in-clinic visit, an At-Home Check-up or an online consult, pick a convenient time, and confirm. You can also call us directly — the details are on the About page.' }
  ];
  const CONSULT_FAQS = [
    { q:'What do I need for a video consultation?', a:'Just a phone or laptop with a camera, a stable internet connection and decent lighting. If you have recent X-rays or photos of the problem area, keep them handy — they make the consultation far more useful.' },
    { q:'Is my consultation private and secure?', a:'Yes. Every consultation is one-on-one over a secure video link, and anything you share — photos, reports or history — is used only for your care and kept strictly confidential.' },
    { q:'Can treatment be prescribed or planned online?', a:'Guidance, care plans and appropriate prescriptions can be provided where clinically suitable. Anything that needs hands-on treatment — Scaling, Root Canal, FPD, Implants, Extraction — is scheduled at the clinic, and we will tell you honestly what you need.' },
    { q:'Can I combine an online consult with an At-Home Check-up?', a:'Absolutely — it is a popular combination. Discuss your concern online first, and if a physical examination is needed, an At-Home Check-up can be arranged at a time that suits you.' }
  ];

  const QUIZ = [
    { q:'What is your main concern today?', options:[
      { label:'Tooth pain, sensitivity or swelling', value:'urgent' },
      { label:'Missing or damaged teeth', value:'implants' },
      { label:'I want a brighter, more even smile', value:'cosmetic' },
      { label:'Straightening my teeth', value:'ortho' }
    ]},
    { q:'How long has this been on your mind?', options:[
      { label:'Just recently', value:'recent' },
      { label:'A few months', value:'months' },
      { label:'For years', value:'years' }
    ]},
    { q:'How would you prefer to start?', options:[
      { label:'A quick video call from home', value:'video' },
      { label:'A check-up at my home', value:'home' },
      { label:'Visit the clinic in person', value:'clinic' }
    ]}
  ];
  const QUIZ_RESULTS = {
    urgent:{ title:'Priority Dental Assessment', text:'Pain or swelling deserves prompt attention. A short video assessment helps Dr. Habeebuddin Basheer understand the urgency and arrange the right relief — Root Canal Treatment, Extraction or simpler care — as needed.', service:'Root Canal Treatment', consult:'Video Consultation' },
    implants:{ title:'Implant & FPD Assessment', text:'Missing or damaged teeth have excellent fixed solutions today. We will assess the gap and explain whether an Implant or an FPD bridge is the stronger, more lasting option for you.', service:'Implants', consult:'Video Consultation' },
    cosmetic:{ title:'Smile Design Consultation', text:'A smile-focused consultation is the perfect start. We will discuss what you would love to change and plan your Smile Design around your face and your goals.', service:'Smile Design', consult:'Digital Smile Review' },
    ortho:{ title:'Orthodontic Assessment', text:'We will assess your bite and alignment and explain the Orthodontics options, realistic timelines and what results to expect — clearly and honestly.', service:'Orthodontics Treatment', consult:'Video Consultation' },
    general:{ title:'Complete Dental Check-up', text:'A thorough check-up is the ideal first step. We will assess your whole oral health and set out any care you need in a clear, honest plan.', service:'Complete Dental Treatments', consult:'Video Consultation' }
  };

  /* ---------------- STATE ---------------- */
  const state = {
    route:'/', mode:'clinic', service:'General Consultation', date:null, time:null, step:1,
    bookings: JSON.parse(localStorage.getItem('dtac_bookings') || '[]'),
    filter:'All', testimonialIndex:0, quizStep:0, quizAnswers:[], lastBooking:null
  };

  /* ---------------- PRELOADER ---------------- */
  function initPreloader(){
    const pre = $('#preloader'), fill = $('#preloaderFill');
    let p = 0;
    const timer = setInterval(() => {
      p = Math.min(100, p + (p < 60 ? 8 : 5));
      fill.style.width = p + '%';
      if (p >= 100) { clearInterval(timer); setTimeout(() => pre.classList.add('is-done'), 260); }
    }, 55);
    setTimeout(() => pre.classList.add('is-done'), 1800); // safety
  }

  /* ---------------- REVEAL / SCROLL OBSERVERS ---------------- */
  let revealObserver, counterObserver, timelineObserver;
  function setupObservers(){
    if (revealObserver) revealObserver.disconnect();
    revealObserver = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting){ e.target.classList.add('is-visible'); revealObserver.unobserve(e.target); } });
    }, { threshold:.12, rootMargin:'0px 0px -40px 0px' });
    $$('.reveal, .reveal-visual', $('#app')).forEach(el => revealObserver.observe(el));

    if (counterObserver) counterObserver.disconnect();
    counterObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, target = +el.dataset.count, dec = +(el.dataset.decimals || 0), suffix = el.dataset.suffix || '';
        const duration = prefersReduced ? 10 : 1600, start = performance.now();
        function tick(now){
          const t = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = target * eased;
          el.textContent = (dec ? val.toFixed(dec) : Math.round(val).toLocaleString('en-IN')) + suffix;
          if (t < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    }, { threshold:.5 });
    $$('[data-count]', $('#app')).forEach(el => counterObserver.observe(el));

    const tl = $('#timeline');
    if (tl){
      timelineObserver = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting){ $('#timelineFill').style.width = '100%'; timelineObserver.unobserve(e.target); } });
      }, { threshold:.3 });
      timelineObserver.observe(tl);
    }
  }

  /* ---------------- ROUTING ---------------- */
  function parseHash(){
    const raw = (location.hash || '#/').slice(1);
    const [path, query] = raw.split('?');
    return { path: path.startsWith('/') ? path : '/' + path, params: new URLSearchParams(query || '') };
  }
  function navigate(withCurtain = true){
    const { path, params } = parseHash();
    const valid = ['/','/services','/consulting','/appointment','/about'];
    const target = valid.includes(path) ? path : '/';
    closeMenu(); closeChat(); closeModal(); closeDrawer();
    const show = () => {
      $$('.view', $('#app')).forEach(v => { v.hidden = v.dataset.view !== target; });
      state.route = target;
      $$('.nav__link').forEach(a => a.classList.toggle('is-active', a.dataset.route === target));
      window.scrollTo({ top:0, behavior:'instant' });
      setupObservers();
      if (target === '/services') renderServices();
      if (target === '/consulting') renderQuiz();
      if (target === '/appointment'){
        if (state.step === 5){ state.step = 1; $('#bookingForm').hidden = false; }
        const m = params.get('mode');
        if (m === 'online' || m === 'home' || m === 'clinic') selectMode(m);
        if (params.get('service')){ const s = SERVICES.find(x => x.name === params.get('service')); if (s) selectService(s.name); }
        renderBooking();
      }
      updateFloatingDock();
      const curtain = $('#pageCurtain');
      if (withCurtain){
        curtain.classList.add('is-out');
        curtain.classList.remove('is-in');
        setTimeout(() => curtain.classList.remove('is-out'), 600);
      } else {
        curtain.classList.remove('is-in','is-out');
      }
    };
    if (withCurtain && !prefersReduced){
      const curtain = $('#pageCurtain');
      curtain.classList.remove('is-out');
      curtain.classList.add('is-in');
      setTimeout(show, 480);
    } else show();
  }

  /* ---------------- HEADER / SCROLL ---------------- */
  function initScroll(){
    const onScroll = () => {
      const y = window.scrollY;
      $('#header').classList.toggle('is-scrolled', y > 40);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      $('#scrollProgress').style.width = (docH > 0 ? (y / docH) * 100 : 0) + '%';
      $('#backTop').classList.toggle('is-visible', y > 600);
      updateFloatingDock();
      $$('[data-parallax]').forEach(el => {
        const f = +el.dataset.parallax;
        el.style.transform = `translate3d(0, ${y * f}px, 0)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive:true });
    onScroll();
    $('#backTop').addEventListener('click', () => window.scrollTo({ top:0, behavior:'smooth' }));

    // Magnetic buttons
    if (!prefersReduced && matchMedia('(pointer:fine)').matches){
      $$('.magnetic').forEach(el => {
        el.addEventListener('mousemove', e => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate(${(e.clientX - r.left - r.width/2) * .12}px, ${(e.clientY - r.top - r.height/2) * .16}px)`;
        });
        el.addEventListener('mouseleave', () => el.style.transform = '');
      });
    }
  }
  function updateFloatingDock(){
    const show = window.scrollY > 420 && !$('#chatWidget').classList.contains('is-open');
    $('#floatingDock').classList.toggle('is-visible', show);
  }
  function closeMenu(){
    $('#nav').classList.remove('is-open');
    $('#menuToggle').setAttribute('aria-expanded','false');
    $('#menuToggle').innerHTML = icon('menu');
    document.body.classList.remove('no-scroll');
  }
  function initMenu(){
    $('#menuToggle').addEventListener('click', () => {
      const open = !$('#nav').classList.contains('is-open');
      $('#nav').classList.toggle('is-open', open);
      $('#menuToggle').setAttribute('aria-expanded', String(open));
      $('#menuToggle').innerHTML = icon(open ? 'close' : 'menu');
      document.body.classList.toggle('no-scroll', open);
    });
    $$('#nav .nav__link').forEach(a => a.addEventListener('click', closeMenu));
  }

  /* ---------------- HOME: FEATURED SERVICES, FAQ, TESTIMONIALS ---------------- */
  function serviceCardHTML(s, featured = true){
    const cat = s.cat;
    return `<article class="${featured ? 'service-card' : 'catalog-card'}" data-service="${s.id}" tabindex="0" role="button" aria-label="View details for ${s.name}" style="${featured ? '' : `animation-delay:${Math.min($$('#servicesGrid .catalog-card').length * .035, .35)}s`}">
      <div class="${featured ? 'service-card__icon' : 'catalog-card__top'}">
        ${featured ? icon(s.icon) : `<span class="catalog-card__icon">${icon(s.icon)}</span><span class="catalog-card__cat">${cat}</span>`}
      </div>
      ${featured ? `<div class="service-card__cat">${cat}</div>` : ''}
      <h3>${s.name}</h3>
      <p>${s.short}</p>
      <div class="${featured ? 'service-card__foot' : 'catalog-card__foot'}"><span>Explore treatment</span><span class="service-card__arrow">${icon('arrow')}</span></div>
    </article>`;
  }
  function initHomeContent(){
    $('#featuredServices').innerHTML = FEATURED_IDS.map(id => serviceCardHTML(SERVICES.find(s => s.id === id))).join('');
    renderAccordion($('#faqAccordion'), FAQS);
    renderTestimonials();
    initCompare();
  }
  function renderAccordion(el, items){
    el.innerHTML = items.map((it, i) => `<div class="acc-item${i === 0 ? ' is-open' : ''}">
      <button class="acc-item__trigger" aria-expanded="${i === 0}">${it.q}${icon('chevron-down')}</button>
      <div class="acc-item__content"><p>${it.a}</p></div>
    </div>`).join('');
    $$('.acc-item', el).forEach(item => {
      const btn = $('.acc-item__trigger', item), content = $('.acc-item__content', item);
      if (item.classList.contains('is-open')) content.style.maxHeight = content.scrollHeight + 'px';
      btn.addEventListener('click', () => {
        const open = item.classList.toggle('is-open');
        btn.setAttribute('aria-expanded', String(open));
        content.style.maxHeight = open ? content.scrollHeight + 'px' : '0px';
      });
    });
  }
  function renderTestimonials(){
    const track = $('#testimonialTrack'), dots = $('#testDots');
    const cards = SERVICES.filter(s => s.id !== 'home-checkups');
    track.innerHTML = cards.map((t, i) => `<article class="highlight-card" data-service="${t.id}" tabindex="0" role="button" aria-label="View details for ${t.name}" style="animation-delay:${(i * .05).toFixed(2)}s">
      <div class="highlight-card__top"><span class="highlight-card__icon">${icon(t.icon)}</span><span class="highlight-card__num">0${i + 1}</span></div>
      <h3>${t.name}</h3>
      <p>${t.short}</p>
      <div class="highlight-card__foot"><span class="highlight-card__cat">${t.cat}</span><span>${t.duration} ${icon('arrow')}</span></div>
    </article>`).join('');
    const perView = () => window.innerWidth <= 640 ? 1 : window.innerWidth <= 1100 ? 2 : 3;
    const maxIndex = () => Math.max(0, cards.length - perView());
    dots.innerHTML = Array.from({ length: maxIndex() + 1 }, (_, i) => `<button aria-label="Go to slide ${i+1}" class="${i === 0 ? 'is-active' : ''}"></button>`).join('');
    function update(){
      const n = maxIndex();
      state.testimonialIndex = Math.min(state.testimonialIndex, n);
      const card = $('.testimonial', track);
      const gap = parseFloat(getComputedStyle(track).gap) || 24;
      const width = card ? card.getBoundingClientRect().width + gap : 0;
      track.style.transform = `translateX(${-state.testimonialIndex * width}px)`;
      $$('button', dots).forEach((d, i) => d.classList.toggle('is-active', i === state.testimonialIndex));
    }
    $('#testPrev').addEventListener('click', () => { state.testimonialIndex = (state.testimonialIndex - 1 + maxIndex() + 1) % (maxIndex() + 1); update(); });
    $('#testNext').addEventListener('click', () => { state.testimonialIndex = (state.testimonialIndex + 1) % (maxIndex() + 1); update(); });
    $$('button', dots).forEach((d, i) => d.addEventListener('click', () => { state.testimonialIndex = i; update(); }));
    window.addEventListener('resize', update);
    update();
    let paused = false;
    setInterval(() => {
      if (paused || $('#view-home').hidden) return;
      state.testimonialIndex = state.testimonialIndex >= maxIndex() ? 0 : state.testimonialIndex + 1;
      update();
    }, 6500);
    $('#testimonialCarousel').addEventListener('mouseenter', () => paused = true);
    $('#testimonialCarousel').addEventListener('mouseleave', () => paused = false);
  }
  function initCompare(){
    const box = $('#compare'), handle = $('#compareHandle');
    let dragging = false;
    const set = x => {
      const r = box.getBoundingClientRect();
      const pos = Math.max(4, Math.min(96, ((x - r.left) / r.width) * 100));
      box.style.setProperty('--pos', pos + '%');
      handle.setAttribute('aria-valuenow', Math.round(pos));
    };
    box.addEventListener('pointerdown', e => { dragging = true; box.setPointerCapture(e.pointerId); set(e.clientX); });
    box.addEventListener('pointermove', e => { if (dragging) set(e.clientX); });
    box.addEventListener('pointerup', () => dragging = false);
    handle.addEventListener('keydown', e => {
      const cur = +handle.getAttribute('aria-valuenow');
      if (e.key === 'ArrowLeft'){ box.style.setProperty('--pos', Math.max(4, cur-5) + '%'); handle.setAttribute('aria-valuenow', Math.max(4, cur-5)); }
      if (e.key === 'ArrowRight'){ box.style.setProperty('--pos', Math.min(96, cur+5) + '%'); handle.setAttribute('aria-valuenow', Math.min(96, cur+5)); }
    });
  }

  /* ---------------- SERVICES PAGE ---------------- */
  function renderServices(){
    const tabs = $('#serviceFilters'), grid = $('#servicesGrid');
    tabs.innerHTML = SERVICE_CATEGORIES.map(c => `<button type="button" role="tab" class="filter-tab${c === state.filter ? ' is-active' : ''}" data-cat="${c}" aria-selected="${c === state.filter}">${c}</button>`).join('');
    $$('.filter-tab', tabs).forEach(btn => btn.addEventListener('click', () => {
      state.filter = btn.dataset.cat;
      $$('.filter-tab', tabs).forEach(b => { const on = b === btn; b.classList.toggle('is-active', on); b.setAttribute('aria-selected', String(on)); });
      renderServiceGrid();
    }));
    renderServiceGrid();
  }
  function renderServiceGrid(){
    const list = state.filter === 'All' ? SERVICES : SERVICES.filter(s => s.cat === state.filter);
    $('#serviceCount').textContent = list.length;
    $('#servicesGrid').innerHTML = list.map((s, i) => serviceCardHTML(s, false).replace('style="', `style="animation-delay:${Math.min(i * .035, .35)}s;`)).join('');
  }
  function initServiceInteractions(){
    document.addEventListener('click', e => {
      const card = e.target.closest('[data-service]');
      if (card) openServiceModal(card.dataset.service);
    });
    document.addEventListener('keydown', e => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-service]')){ e.preventDefault(); openServiceModal(e.target.dataset.service); }
    });
    $$('[data-close-modal]').forEach(el => el.addEventListener('click', closeModal));
  }
  function openServiceModal(id){
    const s = SERVICES.find(x => x.id === id);
    if (!s) return;
    $('#serviceModalBody').innerHTML = `
      <span class="modal__cat">${s.cat} Care</span>
      <h2 id="modalTitle">${s.name}</h2>
      <p class="modal__desc">${s.desc}</p>
      <ul class="modal__list">${s.benefits.map(b => `<li>${icon('check')}<span>${b}</span></li>`).join('')}</ul>
      <div class="modal__meta"><span>${icon('clock')} Typical time: ${s.duration}</span><span>${icon('heart')} Best for: ${s.ideal}</span></div>
      <button class="btn btn--primary btn--lg" id="modalBookBtn"><span>Book This Treatment</span>${icon('arrow')}</button>`;
    $('#serviceModal').classList.add('is-open');
    $('#serviceModal').setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
    $('#modalBookBtn').addEventListener('click', () => {
      closeModal();
      selectService(s.name);
      location.hash = '#/appointment';
    });
  }
  function closeModal(){
    $('#serviceModal').classList.remove('is-open');
    $('#serviceModal').setAttribute('aria-hidden','true');
    if (!$('#nav').classList.contains('is-open') && !$('#bookingsDrawer').classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }

  /* ---------------- CONSULTING PAGE ---------------- */
  function initConsulting(){
    const types = $('#consultTypes');
    types.innerHTML = CONSULT_TYPES.map(t => `<article class="consult-type">
      <div class="consult-type__icon">${icon(t.icon)}</div>
      <div><h3>${t.title}</h3><p>${t.desc}</p><div class="consult-type__meta">${t.meta}</div>
      <a href="#/appointment?mode=${t.mode}" data-link class="consult-type__book"><span>Book this consult</span>${icon('arrow')}</a></div>
    </article>`).join('');
    renderAccordion($('#consultFaqAccordion'), CONSULT_FAQS);
    renderQuiz();
  }
  function renderQuiz(){
    const body = $('#quizBody'), bar = $('#quizBar');
    if (state.quizStep >= QUIZ.length){
      const ans = QUIZ_RESULTS[state.quizAnswers[0]] || QUIZ_RESULTS.general;
      bar.style.width = '100%';
      body.innerHTML = `<div class="quiz-result">
        <div class="quiz-result__icon">${icon('sparkle')}</div>
        <div class="eyebrow" style="justify-content:center"><span class="eyebrow__line"></span> Your Recommendation</div>
        <h3>${ans.title}</h3><p>${ans.text}</p>
        <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
          <a href="#/appointment?mode=${({ clinic:'clinic', home:'home' })[state.quizAnswers[2]] || 'online'}&service=${encodeURIComponent(ans.service)}" data-link class="btn btn--primary"><span>Book Recommended Care</span>${icon('arrow')}</a>
          <button class="btn btn--outline" id="quizRestart">Start Over</button>
        </div></div>`;
      $('#quizRestart').addEventListener('click', () => { state.quizStep = 0; state.quizAnswers = []; renderQuiz(); });
      return;
    }
    const q = QUIZ[state.quizStep];
    bar.style.width = ((state.quizStep + 1) / QUIZ.length * 100) + '%';
    body.innerHTML = `<div class="quiz-q">${q.q}</div><div class="quiz-options">${q.options.map((o, i) => `<button class="quiz-option" data-val="${o.value}"><span>${o.label}</span>${icon('check')}</button>`).join('')}</div>
      <div style="display:flex;justify-content:space-between;align-items:center;margin-top:20px"><small style="color:var(--muted);font-size:.72rem">Question ${state.quizStep+1} of ${QUIZ.length}</small>${state.quizStep > 0 ? '<button class="btn btn--text" id="quizBack">← Back</button>' : ''}</div>`;
    $$('.quiz-option', body).forEach(btn => btn.addEventListener('click', () => {
      state.quizAnswers[state.quizStep] = btn.dataset.val;
      state.quizStep++;
      renderQuiz();
    }));
    const back = $('#quizBack', body);
    if (back) back.addEventListener('click', () => { state.quizStep--; renderQuiz(); });
  }

  /* ---------------- APPOINTMENT BOOKING ---------------- */
  const MORNING = ['11:00 AM','11:30 AM','12:00 PM','12:30 PM','01:00 PM','01:30 PM'];
  const EVENING = ['05:00 PM','05:30 PM','06:00 PM','06:30 PM','07:00 PM','07:30 PM','08:00 PM','08:30 PM','09:00 PM','09:30 PM'];
  const ONLINE_SLOTS = ['11:00 AM','12:00 PM','01:00 PM','05:30 PM','07:00 PM','08:30 PM','09:30 PM'];
  const HOME_SLOTS = ['11:00 AM','12:00 PM','01:00 PM','05:30 PM','07:00 PM','08:30 PM'];
  const MODE_LABELS = { clinic:'In-Clinic Visit', home:'At-Home Check-up', online:'Online Video Consult' };
  const modeLabel = m => MODE_LABELS[m] || 'In-Clinic Visit';

  function nextDays(count = 14){
    const out = [], now = new Date();
    for (let i = 1; i <= count; i++){
      const d = new Date(now); d.setDate(now.getDate() + i);
      out.push(d);
    }
    return out;
  }
  const fmtDate = d => d.toLocaleDateString('en-IN', { weekday:'long', day:'numeric', month:'long', year:'numeric' });
  const shortDay = d => d.toLocaleDateString('en-IN', { weekday:'short' });
  const isoDate = d => `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

  function selectMode(mode){
    state.mode = mode;
    $$('.mode-card').forEach(c => c.classList.toggle('is-selected', c.dataset.mode === mode));
    if (state.time && state.mode === 'home' && !HOME_SLOTS.includes(state.time)) state.time = null;
    if (state.time && state.mode === 'online' && !ONLINE_SLOTS.includes(state.time)) state.time = null;
    updateSummary();
    renderBooking();
  }
  function selectService(name){
    state.service = name;
    renderBookingChips();
    updateSummary();
  }
  function renderBookingChips(){
    const wrap = $('#bookingServiceChips');
    const names = ['General Consultation', ...SERVICES.map(s => s.name)];
    wrap.innerHTML = names.map(n => `<button type="button" class="service-chip${n === state.service ? ' is-selected' : ''}" data-svc="${n.replace(/"/g,'&quot;')}">${n}</button>`).join('');
    $$('.service-chip', wrap).forEach(btn => btn.addEventListener('click', () => selectService(btn.dataset.svc)));
  }
  function renderBooking(){
    if (!$('#view-appointment')) return;
    // Mode cards
    $$('.mode-card').forEach(c => c.classList.toggle('is-selected', c.dataset.mode === state.mode));
    renderBookingChips();
    renderDays();
    renderSlots();
    updateSummary();
    showStep(state.step);
  }
  function renderDays(){
    const strip = $('#dayStrip');
    strip.innerHTML = nextDays().map(d => {
      const sunday = d.getDay() === 0;
      const iso = isoDate(d);
      return `<button type="button" class="day-card${iso === state.date ? ' is-selected' : ''}${sunday ? ' is-sunday' : ''}" data-date="${iso}" aria-label="${fmtDate(d)}${sunday ? ' — Sunday, by appointment' : ''}">
        <small>${shortDay(d)}</small><strong>${d.getDate()}</strong><span>${d.toLocaleDateString('en-IN',{month:'short'})}</span>
      </button>`;
    }).join('');
    $$('.day-card', strip).forEach(btn => btn.addEventListener('click', () => {
      state.date = btn.dataset.date; state.time = null;
      renderDays(); renderSlots(); updateSummary();
    }));
  }
  function renderSlots(){
    const morning = $('#morningSlots'), evening = $('#eveningSlots');
    if (state.mode === 'online'){
      morning.innerHTML = ONLINE_SLOTS.filter(t => t.includes('AM') || t === '12:00 PM').map(t => slotHTML(t)).join('');
      evening.innerHTML = ONLINE_SLOTS.filter(t => !t.includes('AM') && t !== '12:00 PM').map(t => slotHTML(t)).join('');
    } else if (state.mode === 'home'){
      morning.innerHTML = HOME_SLOTS.filter(t => t.includes('AM')).map(t => slotHTML(t)).join('');
      evening.innerHTML = HOME_SLOTS.filter(t => !t.includes('AM')).map(t => slotHTML(t)).join('');
    } else {
      const seed = state.date ? state.date.split('-').reduce((a,b) => a + +b, 0) : 0;
      morning.innerHTML = MORNING.map((t, i) => slotHTML(t, (seed + i * 3) % 7 === 0)).join('');
      evening.innerHTML = EVENING.map((t, i) => slotHTML(t, (seed + i * 5) % 9 === 0)).join('');
    }
    $$('.slot', $('#bookingForm')).forEach(btn => btn.addEventListener('click', () => {
      if (btn.classList.contains('is-disabled')) return;
      state.time = btn.dataset.time;
      $$('.slot', $('#bookingForm')).forEach(s => s.classList.toggle('is-selected', s === btn));
      updateSummary();
    }));
    if (state.time){
      const match = $$('.slot', $('#bookingForm')).find(s => s.dataset.time === state.time && !s.classList.contains('is-disabled'));
      $$('.slot', $('#bookingForm')).forEach(s => s.classList.toggle('is-selected', s === match));
      if (!match) state.time = null;
    }
  }
  function slotHTML(t, disabled = false){
    return `<button type="button" class="slot${t === state.time ? ' is-selected' : ''}${disabled ? ' is-disabled' : ''}" data-time="${t}" ${disabled ? 'disabled' : ''}>${t}</button>`;
  }
  function showStep(n){
    state.step = n;
    $$('.booking-step').forEach(s => s.classList.toggle('is-active', +s.dataset.step === n));
    $$('.stepper__item').forEach(s => {
      const k = +s.dataset.step;
      s.classList.toggle('is-active', k === n);
      s.classList.toggle('is-done', k < n);
    });
    $('#bookingSuccess').hidden = n !== 5;
    $('#bookingStepper').hidden = n === 5;
    if (n === 4) renderReview();
  }
  function updateSummary(){
    $('#sumMode').textContent = modeLabel(state.mode);
    $('#sumService').textContent = state.service;
    $('#sumDate').textContent = state.date ? fmtDate(new Date(state.date + 'T12:00:00')) : 'Select a day';
    $('#sumTime').textContent = state.time || 'Select a slot';
  }
  function renderReview(){
    const name = $('#bName').value.trim(), phone = $('#bPhone').value.trim(), email = $('#bEmail').value.trim();
    const notes = $('#bNotes').value.trim(), age = $('#bAge').value.trim();
    const rows = [
      ['Visit type', modeLabel(state.mode)],
      ['Service', state.service],
      ['Date', state.date ? fmtDate(new Date(state.date + 'T12:00:00')) : '—'],
      ['Time', state.time || '—'],
      ['Patient', name + (age ? ` (${age} yrs)` : '')],
      ['Contact', `${phone} · ${email}`],
      ...(notes ? [['Notes', notes]] : [])
    ];
    $('#reviewCard').innerHTML = rows.map(([k,v]) => `<div class="review-row"><span>${k}</span><strong>${escapeHTML(v)}</strong></div>`).join('');
  }
  function escapeHTML(s){ return String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }

  /* ---------------- WHATSAPP & PAYMENT HANDOFF ---------------- */
  const waLink = text => 'https://wa.me/' + CONFIG.whatsapp + '?text=' + encodeURIComponent(text);
  function bookingText(b){
    return [
      '🦷 New Appointment Booking — Taiba Advanced Dental Care',
      '',
      'Booking ID: ' + b.id,
      'Visit: ' + modeLabel(b.mode),
      'Treatment: ' + b.service,
      'Date: ' + fmtDate(new Date(b.date + 'T12:00:00')),
      'Time: ' + b.time,
      'Patient: ' + b.name + (b.age ? ' (' + b.age + ' yrs)' : ''),
      'Phone: ' + b.phone,
      b.email ? 'Email: ' + b.email : '',
      b.notes ? 'Notes: ' + b.notes : ''
    ].filter(Boolean).join('\n');
  }
  function upiLink(b){
    const params = new URLSearchParams({
      pa: CONFIG.upiId, pn: CONFIG.upiName, am: String(CONFIG.advanceAmount),
      cu: 'INR', tn: 'Advance ' + b.id + ' — ' + b.service
    });
    return 'upi://pay?' + params.toString();
  }
  function renderBookingExtras(b){
    const slot = $('#successExtras');
    if (!slot) return;
    const wa = CONFIG.whatsapp ? `<a class="btn btn--wa btn--lg" href="${waLink(bookingText(b))}" target="_blank" rel="noopener"><svg class="icon"><use href="#i-whatsapp"/></svg><span>Send Booking on WhatsApp</span></a>
      <small class="success-hint">Tap to open WhatsApp — press send and our team will confirm your slot instantly.</small>` : '';
    let pay = '';
    if (CONFIG.upiId && CONFIG.advanceAmount > 0){
      const link = upiLink(b);
      const qr = 'https://api.qrserver.com/v1/create-qr-code/?size=340x340&margin=8&data=' + encodeURIComponent(link);
      pay = `<div class="pay-card">
        <div class="pay-card__title">${icon('shield')} Pay <b>₹${CONFIG.advanceAmount}</b> advance via UPI to confirm your slot</div>
        <img class="pay-card__qr" src="${qr}" alt="UPI QR code for advance payment" loading="lazy"
             onerror="this.style.display='none';this.nextElementSibling.style.display='block'" />
        <div class="pay-card__id">UPI ID: <b>${escapeHTML(CONFIG.upiId)}</b></div>
        <a class="btn btn--primary" href="${link}"><span>Open UPI App to Pay</span>${icon('arrow')}</a>
        <small>Works with GPay · PhonePe · Paytm · any UPI app — or simply pay at the clinic.</small>
      </div>`;
    }
    slot.innerHTML = wa + pay;
  }
  function notifySheets(b){
    if (!CONFIG.sheetsUrl) return;
    try {
      fetch(CONFIG.sheetsUrl, { method:'POST', mode:'no-cors',
        headers:{ 'Content-Type':'application/x-www-form-urlencoded' },
        body:new URLSearchParams({ payload: JSON.stringify(b) }) }).catch(() => {});
    } catch(err){}
  }


  /* ---------------- INSTANT OWNER ALERTS ---------------- */
  function sendAlert(title, lines){
    const text = title + '\n' + lines.filter(Boolean).join('\n');
    try {
      if (CONFIG.alertWhatsappKey && CONFIG.whatsapp){
        new Image().src = 'https://api.callmebot.com/whatsapp.php?phone=%2B' + CONFIG.whatsapp +
          '&text=' + encodeURIComponent(text) + '&apikey=' + encodeURIComponent(CONFIG.alertWhatsappKey);
      }
      if (CONFIG.alertTelegramToken && CONFIG.alertTelegramChat){
        fetch('https://api.telegram.org/bot' + CONFIG.alertTelegramToken + '/sendMessage', {
          method:'POST', headers:{ 'Content-Type':'application/json' },
          body: JSON.stringify({ chat_id: CONFIG.alertTelegramChat, text })
        }).catch(() => {});
      }
      if (CONFIG.alertEmailKey && CONFIG.alertEmail){
        const fd = new URLSearchParams({ access_key: CONFIG.alertEmailKey, subject: title,
          from_name: 'Taiba Website', message: text });
        fetch('https://api.web3forms.com/submit', { method:'POST', body: fd }).catch(() => {});
      }
    } catch(err){}
  }

  function validateStep3(){
    let ok = true;
    const name = $('#bName'), phone = $('#bPhone'), email = $('#bEmail'), consent = $('#bConsent');
    const err = (key, msg, input = null) => {
      const el = $(`[data-error="${key}"]`);
      if (el) el.textContent = msg;
      if (input) input.classList.toggle('is-invalid', !!msg);
      if (msg) ok = false;
    };
    err('name', name.value.trim().length < 2 ? 'Please enter your full name.' : '', name);
    const digits = phone.value.replace(/\D/g, '');
    err('phone', digits.length < 10 ? 'Please enter a valid 10-digit phone number.' : '', phone);
    err('email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) ? 'Please enter a valid email address.' : '', email);
    err('consent', !consent.checked ? 'Please confirm before continuing.' : null);
    return ok;
  }
  function initBookingForm(){
    $$('.mode-card').forEach(c => c.addEventListener('click', () => selectMode(c.dataset.mode)));
    $$('[data-next]').forEach(btn => btn.addEventListener('click', () => {
      const next = +btn.dataset.next;
      if (next === 3){
        if (!state.date){ alert('Please choose a date to continue.'); return; }
        if (!state.time){ alert('Please choose a time slot to continue.'); return; }
      }
      if (next === 4 && !validateStep3()) return;
      showStep(next);
    }));
    $$('[data-prev]').forEach(btn => btn.addEventListener('click', () => showStep(+btn.dataset.prev)));
    $$('#bookingForm input, #bookingForm textarea').forEach(el => el.addEventListener('input', () => {
      el.classList.remove('is-invalid');
      const key = el.name, errEl = key ? $(`[data-error="${key}"]`) : null;
      if (errEl) errEl.textContent = '';
    }));
    $('#bConsent').addEventListener('change', () => { $('[data-error="consent"]').textContent = ''; });

    $('#bookingForm').addEventListener('submit', e => {
      e.preventDefault();
      if (!validateStep3()){ showStep(3); return; }
      const booking = {
        id:'DTC-' + String(Math.floor(100000 + Math.random() * 900000)),
        name:$('#bName').value.trim(), phone:$('#bPhone').value.trim(), email:$('#bEmail').value.trim(),
        mode:state.mode, service:state.service, date:state.date, time:state.time,
        age:$('#bAge').value.trim(), notes:$('#bNotes').value.trim(), created:new Date().toISOString()
      };
      state.bookings.unshift(booking);
      localStorage.setItem('dtac_bookings', JSON.stringify(state.bookings));
      state.lastBooking = booking;
      updateBookingsBadge();
      $('#successTicket').innerHTML = `
        <div class="review-row"><span>Booking ID</span><strong>${booking.id}</strong></div>
        <div class="review-row"><span>Visit</span><strong>${modeLabel(booking.mode)}</strong></div>
        <div class="review-row"><span>Service</span><strong>${escapeHTML(booking.service)}</strong></div>
        <div class="review-row"><span>When</span><strong>${fmtDate(new Date(booking.date + 'T12:00:00'))} at ${booking.time}</strong></div>
        <div class="review-row"><span>Patient</span><strong>${escapeHTML(booking.name)}</strong></div>`;
      showStep(5);
      window.scrollTo({ top: $('#view-appointment').offsetTop + 150, behavior:'smooth' });
      renderBookingExtras(booking);
      notifySheets(booking);
      sendAlert('🦷 NEW BOOKING — ' + booking.id, [
        modeLabel(booking.mode) + ' · ' + booking.service,
        fmtDate(new Date(booking.date + 'T12:00:00')) + ' at ' + booking.time,
        booking.name + (booking.age ? ' (' + booking.age + ' yrs)' : '') + ' · ' + booking.phone,
        booking.email ? booking.email : '',
        booking.notes ? 'Note: ' + booking.notes : ''
      ]);
    });
    $('#downloadIcs').addEventListener('click', () => state.lastBooking && downloadICS(state.lastBooking));
    updateBookingsBadge();
  }
  function downloadICS(b){
    const [tpart, ampm] = b.time.split(' ');
    let [h, m] = tpart.split(':').map(Number);
    if (ampm === 'PM' && h !== 12) h += 12;
    if (ampm === 'AM' && h === 12) h = 0;
    const start = new Date(b.date + 'T00:00:00'); start.setHours(h, m, 0, 0);
    const end = new Date(start.getTime() + (b.mode === 'online' ? 30 : 45) * 60000);
    const fmt = d => d.toISOString().replace(/[-:]/g,'').split('.')[0] + 'Z';
    const ics = ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Taiba Advanced Dental Care//Appointment//EN','BEGIN:VEVENT',
      `UID:${b.id}@taibaadvancedentalcare.com`,`DTSTAMP:${fmt(new Date())}`,`DTSTART:${fmt(start)}`,`DTEND:${fmt(end)}`,
      `SUMMARY:${b.mode === 'online' ? 'Online Dental Consult' : b.mode === 'home' ? 'At-Home Dental Check-up' : 'Dental Appointment'} — ${b.service}`,
      `DESCRIPTION:Booking ID ${b.id}. Patient: ${b.name}. Taiba Advanced Dental Care — Dr. Habeebuddin Basheer.`,
      'LOCATION:' + (b.mode === 'online' ? 'Secure video link (sent by care team)' : b.mode === 'home' ? 'At your home (address confirmed by our care team)' : "Taiba Advanced Dental Care, Skill Estate 'A' Block, Jahara Mashid Road, Humayun Nagar, Hyderabad"),
      'END:VEVENT','END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([ics], { type:'text/calendar;charset=utf-8' }));
    a.download = `appointment-${b.id}.ics`;
    a.click(); URL.revokeObjectURL(a.href);
  }
  function updateBookingsBadge(){
    const badge = $('#bookingsBadge');
    badge.hidden = state.bookings.length === 0;
    badge.textContent = state.bookings.length;
  }
  function initBookingsDrawer(){
    const drawer = $('#bookingsDrawer');
    const open = () => {
      renderBookingsList();
      drawer.classList.add('is-open'); drawer.setAttribute('aria-hidden','false');
      document.body.classList.add('no-scroll');
    };
    $('#bookingsBtn').addEventListener('click', open);
    $('#drawerClose').addEventListener('click', closeDrawer);
    $('#drawerBackdrop').addEventListener('click', close);
    $('#drawerBookBtn').addEventListener('click', close);
  }
  function closeDrawer(){
    const drawer = $('#bookingsDrawer');
    drawer.classList.remove('is-open'); drawer.setAttribute('aria-hidden','true');
    if (!$('#nav').classList.contains('is-open') && !$('#serviceModal').classList.contains('is-open')) document.body.classList.remove('no-scroll');
  }
  function renderBookingsList(){
    const el = $('#bookingsList');
    if (!state.bookings.length){
      el.innerHTML = `<div class="drawer__empty">${icon('calendar')}<p>No appointments booked yet.<br/>Your confirmed visits will appear here.</p></div>`;
      return;
    }
    el.innerHTML = state.bookings.map(b => `<div class="booking-item">
      <div class="booking-item__top"><strong>${escapeHTML(b.service)}</strong><span class="booking-item__tag">${({ clinic:'In-Clinic', home:'At-Home', online:'Online' })[b.mode] || 'Visit'}</span></div>
      <p>${fmtDate(new Date(b.date + 'T12:00:00'))} · ${b.time}</p>
      <p>${escapeHTML(b.name)} · ${b.id}</p>
      <div class="booking-item__actions"><button data-wa="${b.id}">Resend on WhatsApp</button><button data-ics="${b.id}">Add to calendar</button><button data-cancel="${b.id}">Cancel</button></div>
    </div>`).join('');
    $$('[data-wa]', el).forEach(btn => btn.addEventListener('click', () => {
      const b = state.bookings.find(x => x.id === btn.dataset.wa);
      if (b && CONFIG.whatsapp) window.open(waLink(bookingText(b)), '_blank');
    }));
    $$('[data-ics]', el).forEach(btn => btn.addEventListener('click', () => {
      const b = state.bookings.find(x => x.id === btn.dataset.ics); if (b) downloadICS(b);
    }));
    $$('[data-cancel]', el).forEach(btn => btn.addEventListener('click', () => {
      state.bookings = state.bookings.filter(x => x.id !== btn.dataset.cancel);
      localStorage.setItem('dtac_bookings', JSON.stringify(state.bookings));
      updateBookingsBadge(); renderBookingsList();
    }));
  }

  /* ---------------- CHAT WIDGET ---------------- */
  const QUICK_REPLIES = ['What treatments do you offer?','Any current offers?','Book an appointment','At-home check-up?','Clinic timings & location'];
  function initChat(){
    addChatMsg('bot', 'Hello! Welcome to <strong>Taiba Advanced Dental Care</strong> ✨ I’m your care concierge. Dr. Habeebuddin Basheer and our team are happy to help — how can I assist you today?');
    $('#chatQuick').innerHTML = QUICK_REPLIES.map(q => `<button class="chat-quick" data-q="${q}">${q}</button>`).join('');
    $$('.chat-quick').forEach(b => b.addEventListener('click', () => handleChat(b.dataset.q)));
    $('#chatClose').addEventListener('click', closeChat);
    $$('[data-open-chat]').forEach(b => b.addEventListener('click', openChat));
    $('#chatForm').addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#chatInput'), text = input.value.trim();
      if (!text) return;
      input.value = '';
      addChatMsg('user', text);
      setTimeout(() => handleChat(text), 450);
    });
  }
  function openChat(){
    $('#chatWidget').classList.add('is-open');
    $('#chatWidget').setAttribute('aria-hidden','false');
    updateFloatingDock();
    setTimeout(() => $('#chatInput').focus(), 300);
  }
  function closeChat(){
    $('#chatWidget').classList.remove('is-open');
    $('#chatWidget').setAttribute('aria-hidden','true');
    updateFloatingDock();
  }
  function addChatMsg(who, text){
    const wrap = $('#chatMessages');
    const el = document.createElement('div');
    el.className = 'chat-msg chat-msg--' + who;
    el.innerHTML = text;
    wrap.appendChild(el);
    wrap.scrollTop = wrap.scrollHeight;
  }
  function chatReply(text){
    const q = text.toLowerCase();
    if (q.includes('book') || q.includes('appointment') || q.includes('slot')) return 'I’d be happy to help you book! Choose an in-clinic visit, an At-Home Check-up or an online consult — with your preferred time — on our <a href="#/appointment" data-link style="text-decoration:underline;color:var(--deep)">Appointment page</a>. Want me to take you there?';
    if (q.includes('home') || q.includes('house') || q.includes('doorstep') || q.includes('visit us at home')) return 'Yes! Dr. Habeebuddin Basheer offers At-Home Check-ups — a complete dental examination at your doorstep, ideal for seniors or anyone who prefers care at home. Book one on our <a href="#/appointment?mode=home&service=At-Home%20Check-ups" data-link style="text-decoration:underline;color:var(--deep)">Appointment page</a> (choose “At-Home Check-up”).';
    if (q.includes('online') || q.includes('video') || q.includes('consult')) return 'Yes! We offer secure video consultations, digital smile reviews and second opinions with Dr. Habeebuddin Basheer. Explore them on our <a href="#/consulting" data-link style="text-decoration:underline;color:var(--deep)">Online Consulting page</a>, or book a video slot directly.';
    if (q.includes('treatment') || q.includes('service') || q.includes('implant') || q.includes('scaling') || q.includes('root canal') || q.includes('braces') || q.includes('ortho') || q.includes('smile') || q.includes('fpd') || q.includes('filling') || q.includes('cap') || q.includes('extraction')) return 'We offer complete dental treatments — Scaling, Filling, Root Canal Treatment, FPD, Ceramic Caps, Implants, Extraction, Smile Design, Full Mouth Implants and Orthodontics — plus At-Home Check-ups. See the full list on our <a href="#/services" data-link style="text-decoration:underline;color:var(--deep)">Treatments page</a>.';
    if (q.includes('offer') || q.includes('discount') || q.includes('free') || q.includes('50')) return 'Yes! We\'re currently offering a <strong>FREE Dental Check-up</strong> and <strong>50% off all dental treatments</strong> — including Scaling, Filling, Extraction, Root Canal Treatment and Ceramic Caps. Book your slot on our <a href="#/appointment" data-link style="text-decoration:underline;color:var(--deep)">Appointment page</a> to avail it!';
    if (q.includes('time') || q.includes('hour') || q.includes('timing') || q.includes('open')) return 'Our timings are <strong>11 AM – 2 PM and 5 PM – 10 PM</strong>, Monday to Saturday. Sundays are open by appointment. At-home and online slots can be arranged flexibly.';
    if (q.includes('location') || q.includes('where') || q.includes('address') || q.includes('reach') || q.includes('hyderabad') || q.includes('humayun')) return 'We\'re at <strong>Skill Estate \'A\' Block, Parking Area 503, Jahara Mashid Road, beside Qamar Function Hall, Humayun Nagar, Hyderabad</strong>. Drop by during clinic hours or <a href="#/appointment" data-link style="text-decoration:underline;color:var(--deep)">book a slot</a> first!';
    if (q.includes('pain') || q.includes('afraid') || q.includes('anxiety') || q.includes('scared')) return 'You’re in gentle hands. Dr. Habeebuddin Basheer brings 27 years of experience, every procedure is done under thorough anaesthesia, and everything moves at your pace. Many anxious patients tell us it was the most relaxed dental visit they’ve ever had. 🤍';
    if (q.includes('cost') || q.includes('price') || q.includes('fee')) return 'We believe in complete transparency: after your assessment Dr. Habeebuddin Basheer explains the full treatment plan and costs before starting anything. No hidden surprises.';
    if (q.includes('emergency') || q.includes('urgent') || q.includes('toothache')) return 'For urgent pain or a broken tooth, please call us at <a href="tel:+917893396022" style="text-decoration:underline;color:var(--deep)">+91 78933 96022</a> or book the earliest slot — urgent concerns are seen as promptly as possible.';
    return 'Thank you for reaching out! A member of our care team would be glad to help with that. You can <a href="#/appointment" data-link style="text-decoration:underline;color:var(--deep)">book a visit</a>, <a href="#/appointment?mode=home&service=At-Home%20Check-ups" data-link style="text-decoration:underline;color:var(--deep)">arrange an at-home check-up</a>, <a href="#/consulting" data-link style="text-decoration:underline;color:var(--deep)">start an online consult</a>, or call us directly.';
  }
  function handleChat(text){
    addChatMsg('bot', chatReply(text));
  }

  /* ---------------- CONTACT FORM ---------------- */
  function initContactForm(){
    const form = $('#contactForm');
    if (!form) return;
    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = $('#cName').value.trim(), phone = $('#cPhone').value.trim(), msg = $('#cMsg').value.trim();
      const fb = $('#contactFeedback');
      if (!name || phone.replace(/\D/g,'').length < 10 || !msg){
        fb.style.color = '#b8534e';
        fb.textContent = 'Please fill in your name, a valid phone number and a short message.';
        return;
      }
      fb.style.color = 'var(--deep)';
      const waMsg = `Hello, this is ${name}. ${msg} (Phone: ${phone})`;
      fb.innerHTML = `Thank you, ${escapeHTML(name.split(' ')[0])}! To get the fastest reply, send it to us on WhatsApp:<br/><a class="contact-wa" href="${waLink(waMsg)}" target="_blank" rel="noopener">${icon('whatsapp')} Send on WhatsApp</a>`;
      sendAlert('✉️ WEBSITE MESSAGE', [name + ' · ' + phone, msg]);
      form.reset();
    });
  }

  /* ---------------- GLOBAL LINK HANDLING ---------------- */
  function initLinks(){
    document.addEventListener('click', e => {
      const link = e.target.closest('a[data-link]');
      if (link && link.getAttribute('href').startsWith('#/')){
        if (location.hash === link.getAttribute('href')){ e.preventDefault(); window.scrollTo({ top:0, behavior:'smooth' }); }
        return; // hashchange handles it
      }
      const cLink = e.target.closest('#chatMessages a[data-link]');
      if (cLink){ closeChat(); }
    });
    let lastCallPing = 0;
    document.addEventListener('click', e => {
      const tel = e.target.closest('a[href^="tel:"]');
      if (tel && Date.now() - lastCallPing > 30000){
        lastCallPing = Date.now();
        sendAlert('📞 CALL FROM WEBSITE', ['Someone tapped your clinic phone number on the website just now.', 'Time: ' + new Date().toLocaleTimeString('en-IN')]);
      }
    }, true);
    window.addEventListener('hashchange', () => navigate(true));
  }

  /* ---------------- BOOT ---------------- */
  function init(){
    $('#year').textContent = new Date().getFullYear();
    initPreloader();
    initMenu();
    initScroll();
    initLinks();
    initHomeContent();
    initConsulting();
    initBookingForm();
    initBookingsDrawer();
    initServiceInteractions();
    initChat();
    initContactForm();
    const dw = $('#dockWa');
    if (dw){
      if (CONFIG.whatsapp){ dw.href = waLink('Hi! I have a dental question.'); dw.hidden = false; }
      else dw.hidden = true;
    }
    navigate(false);
  }
  document.addEventListener('DOMContentLoaded', init);
})();
