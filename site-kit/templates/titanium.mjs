// templates/titanium.mjs — stamps site.config.mjs into dist/<slug>/index.html
// Content is trusted (authored in the config), so strings are inserted as HTML.

const ICON = {
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"/></svg>',
  arrow: '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5a7 7 0 1 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>',
  g: '<svg class="gl" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>',
};
const STARS = '<span class="stars" aria-label="5 out of 5 stars">★★★★★</span>';
const initials = (n) => n.replace(/[^A-Za-z ]/g, ' ').split(' ').filter(Boolean).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
const pad = (i) => String(i + 1).padStart(2, '0');

const review = (r) => `<figure class="rv">
        <div class="rv-top">${STARS}${ICON.g}</div>
        <blockquote>“${r.text}”</blockquote>
        <figcaption><span class="av" aria-hidden="true">${initials(r.name)}</span><span><b>${r.name}</b><small>Google review</small></span></figcaption>
      </figure>`;

const objection = (o, i, n) => `
  <article class="obj" id="worry-${i + 1}">
    <div class="obj-side">
      <div class="obj-num"><b>${pad(i)}</b><span>of ${String(n).padStart(2, '0')}</span></div>
      <div class="fear-lbl">The worry</div>
      <blockquote class="fear"><span class="fear-t">“${o.fear}”</span></blockquote>
      <div class="verdict">${ICON.check} Here’s what actually happens</div>
    </div>
    <div class="obj-main">
      <h3 class="h3" data-reveal>${o.h}</h3>
      <p class="obj-p" data-reveal>${o.p}</p>
      <ul class="proof" data-reveal>${o.proof.map((p) => `<li>${ICON.check}${p}</li>`).join('')}</ul>
      ${o.photo ? `<figure class="obj-photo" data-reveal><img src="assets/${o.photo.src}" alt="${o.photo.alt}" loading="lazy" decoding="async"><figcaption>${o.photo.cap}</figcaption></figure>` : ''}
      <div class="rv-pair" data-reveal>
      ${o.reviews.map(review).join('\n      ')}
      </div>
    </div>
  </article>`;

// Loader: a thermostat climbs from -35 to 21 while frost melts off the screen, then the chrome logo catches the light.
const LOADER_JS = `(function(){
  var D=document,H=D.documentElement,ld=D.getElementById('ld');if(!ld)return;
  H.classList.add('ld-lock');
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,seen=false;
  try{seen=sessionStorage.getItem('tm-ld')==='1';sessionStorage.setItem('tm-ld','1');}catch(e){}
  var DUR=reduce?200:(seen?1000:2100),HOLD=reduce?150:(seen?600:1000);
  var cv=ld.querySelector('canvas'),cx=cv.getContext('2d');
  function frost(){
    var dpr=Math.min(window.devicePixelRatio||1,2),w=innerWidth,h=innerHeight;
    cv.width=w*dpr;cv.height=h*dpr;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,w,h);
    [[0,0],[w,0],[0,h],[w,h]].forEach(function(p){var g=cx.createRadialGradient(p[0],p[1],0,p[0],p[1],Math.max(w,h)*.5);g.addColorStop(0,'rgba(190,214,255,.20)');g.addColorStop(1,'rgba(190,214,255,0)');cx.fillStyle=g;cx.fillRect(0,0,w,h);});
    cx.strokeStyle='rgb(206,224,255)';cx.lineCap='round';
    function br(x,y,a,l,d){if(d>6||l<2.5)return;var x2=x+Math.cos(a)*l,y2=y+Math.sin(a)*l;cx.globalAlpha=Math.max(.07,.46-d*.065);cx.lineWidth=Math.max(.35,1.25-d*.17);cx.beginPath();cx.moveTo(x,y);cx.lineTo(x2,y2);cx.stroke();
      br(x2,y2,a+(Math.random()-.5)*.35,l*.8,d+1);
      if(Math.random()<.75)br(x2,y2,a+(Math.random()<.5?-1:1)*(.7+Math.random()*.35),l*.5,d+1);
      if(Math.random()<.3)br(x2,y2,a+(Math.random()<.5?-1:1)*(1+Math.random()*.3),l*.36,d+1);}
    var sm=Math.min(1,Math.min(w,h)/800),n=Math.round((w+h)/(sm<.6?24:16));
    for(var i=0;i<n;i++){var s=Math.random()*4|0,x,y,a;
      if(s===0){x=Math.random()*w;y=0;a=Math.PI/2;}else if(s===1){x=Math.random()*w;y=h;a=-Math.PI/2;}else if(s===2){x=0;y=Math.random()*h;a=0;}else{x=w;y=Math.random()*h;a=Math.PI;}
      br(x,y,a+(Math.random()-.5)*1.2,(16+Math.random()*64)*Math.max(.55,sm),0);}
    cx.globalAlpha=1;}
  try{frost();}catch(e){}
  var tk=ld.querySelector('.ticks'),NS='http://www.w3.org/2000/svg',ticks=[];
  for(var i=0;i<=36;i++){var an=(135+i*7.5)*Math.PI/180,r1=55,r2=(i%6===0)?50.5:52.5,l=D.createElementNS(NS,'line');
    l.setAttribute('x1',(60+Math.cos(an)*r1).toFixed(2));l.setAttribute('y1',(60+Math.sin(an)*r1).toFixed(2));l.setAttribute('x2',(60+Math.cos(an)*r2).toFixed(2));l.setAttribute('y2',(60+Math.sin(an)*r2).toFixed(2));
    l.setAttribute('class','tick');tk.appendChild(l);ticks.push(l);}
  var num=ld.querySelector('.ld-n'),arc=ld.querySelector('.arc'),warm=ld.querySelector('.ld-warm'),cold=ld.querySelector('.ld-cold'),st=ld.querySelector('.ld-status span'),C=207.35;
  var msgs=['Furnace offline','Call answered','Technician on the way','Heat restored'],cuts=[0,.28,.56,.9],mi=0;
  function setMsg(s){st.style.opacity='0';st.style.transform='translateY(-100%)';setTimeout(function(){st.textContent=s;st.style.transition='none';st.style.transform='translateY(100%)';void st.offsetHeight;st.style.transition='';st.style.transform='';st.style.opacity='1';},200);}
  var heroOk=false,img=D.querySelector('.hero-media img');
  if(!img||img.complete)heroOk=true;else{img.addEventListener('load',function(){heroOk=true;});img.addEventListener('error',function(){heroOk=true;});}
  function ease(t){return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;}
  var t0=null,skip=false,finished=false,gone=false;
  function frame(ts){if(t0===null)t0=ts;var k=skip?1:Math.min(1,(ts-t0)/DUR),e=ease(k);
    var temp=Math.round(-35+56*e);num.textContent=(temp<0?'\\u2212':'')+Math.abs(temp);
    arc.style.strokeDasharray=(C*e).toFixed(2)+' 400';
    var col=e<.5?'color-mix(in oklab, var(--ink) '+Math.round(e*180)+'%, var(--cold))':'color-mix(in oklab, var(--accent) '+Math.round((e-.5)*200)+'%, var(--ink))';arc.style.stroke=col;arc.style.color=col;
    cv.style.opacity=String(Math.max(0,1-e*1.3));cold.style.opacity=String(1-e);warm.style.opacity=String(e*.85);
    var hot=Math.round(e*36);for(var j=0;j<ticks.length;j++){var c=(e>.01&&j<=hot)?'tick hot':'tick';if(ticks[j].getAttribute('class')!==c)ticks[j].setAttribute('class',c);}
    var want=0;for(var q=0;q<cuts.length;q++)if(e>=cuts[q])want=q;if(want!==mi){mi=want;setMsg(msgs[mi]);}
    if(k<1)requestAnimationFrame(frame);else finish();}
  function reveal(){if(gone)return;gone=true;
    ld.classList.add('logo');
    setTimeout(function(){window.__tmReady=true;D.body.classList.add('ready');ld.classList.add('out');H.classList.remove('ld-lock');try{D.dispatchEvent(new Event('tm:ready'));}catch(e){}
      setTimeout(function(){if(ld.parentNode)ld.parentNode.removeChild(ld);},1250);},HOLD);}
  function finish(){if(finished)return;finished=true;
    if(heroOk)return reveal();
    var w=setInterval(function(){if(heroOk){clearInterval(w);reveal();}},80);setTimeout(function(){clearInterval(w);reveal();},2500);}
  ld.addEventListener('click',function(){skip=true;HOLD=Math.min(HOLD,350);});
  addEventListener('keydown',function(e){if(e.key==='Escape'){skip=true;HOLD=Math.min(HOLD,350);}});
  requestAnimationFrame(frame);
  setTimeout(function(){if(!gone){skip=true;heroOk=true;finish();reveal();}},6500);
})();`;

export const page = (c) => {
  const n = c.objections.length;
  return `<!DOCTYPE html>
<html lang="en-CA">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${c.title}</title>
<meta name="description" content="${c.description}">
<meta name="theme-color" content="#121628">
<meta property="og:type" content="website">
<meta property="og:title" content="${c.title}">
<meta property="og:description" content="${c.description}">
<meta property="og:image" content="assets/team.jpg">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/favicon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=${c.font}&display=swap" rel="stylesheet">
<link rel="preload" as="image" href="assets/hero.jpg">
<link rel="stylesheet" href="_shared/premium2.css">
<style>:root{--bg:${c.bg};--bg2:${c.bg2};--ink:${c.ink};--ink2:${c.ink2};--muted:${c.muted};--accent:${c.accent};--cold:${c.cold};--paper:${c.paper};--paper-ink:${c.paperInk};--star:${c.star}}</style>
<link rel="stylesheet" href="assets/site.css?v=${Date.now().toString(36)}">
<noscript><style>#ld{display:none}[data-in],[data-reveal]{opacity:1!important;transform:none!important}.h-hero .ln>span{transform:none!important}.rot-w:first-child{opacity:1;transform:none}</style></noscript>
<script type="application/ld+json">${JSON.stringify({
    '@context': 'https://schema.org', '@type': 'HVACBusiness', name: 'Titanium Mechanical Inc.', url: 'https://titaniummechanical.ca/',
    telephone: c.phone, email: c.email, image: 'assets/team.jpg',
    address: { '@type': 'PostalAddress', streetAddress: '377 Main St', addressLocality: 'Steinbach', addressRegion: 'MB', postalCode: 'R5G 1Z4', addressCountry: 'CA' },
    openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '00:00', closes: '23:59' },
    areaServed: c.areas.map((a) => a + ', MB'),
  })}</script>
</head>
<body>

<!-- ============ LOADER ============ -->
<div id="ld" role="status" aria-label="Loading Titanium Mechanical">
  <canvas aria-hidden="true"></canvas>
  <div class="ld-cold" aria-hidden="true"></div>
  <div class="ld-warm" aria-hidden="true"></div>
  <div class="ld-core" aria-hidden="true">
    <div class="ld-meta"><i></i>Steinbach, MB · 2:14 a.m.</div>
    <div class="ld-dial">
      <svg viewBox="0 0 120 120"><g class="ticks"></g>
        <circle class="trk" cx="60" cy="60" r="44" stroke-dasharray="207.35 400" transform="rotate(135 60 60)"/>
        <circle class="arc" cx="60" cy="60" r="44" stroke-dasharray="0 400" transform="rotate(135 60 60)"/>
      </svg>
      <div class="ld-read"><div class="ld-lbl">Indoor temp</div><div class="ld-num"><span class="ld-n">−35</span><sup>°C</sup></div></div>
    </div>
    <div class="ld-status"><span>Furnace offline</span></div>
  </div>
  <div class="ld-logo" aria-hidden="true"><div class="lw"><img src="assets/logo-dark.png" alt=""><div class="sheen"></div></div><div class="ld-tag">Heating · Cooling · Plumbing</div></div>
  <div class="ld-skip" aria-hidden="true">Click to skip</div>
</div>
<script>${LOADER_JS}</script>

<!-- ============ NAV ============ -->
<nav class="nav" id="nav" aria-label="Main">
  <a class="nav-logo" href="#top" aria-label="Titanium Mechanical home"><img src="assets/logo-dark.png" alt="Titanium Mechanical"></a>
  <div class="nav-links"><a href="#worries">Why us</a><a href="#services">Services</a><a href="#reviews">Reviews</a><a href="#financing">Financing</a><a href="#areas">Areas</a></div>
  <div class="nav-cta">
    <a class="nav-phone" href="tel:${c.tel}"><small>24/7 emergency</small><b>${c.phone}</b></a>
    <a class="btn btn-red btn-sm" href="#quote" data-magnetic>Free quote ${ICON.arrow}</a>
    <button class="nav-burger" id="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span></button>
  </div>
</nav>
<div class="menu-panel" id="menu">
  <a class="ml" href="#worries">Why us</a><a class="ml" href="#services">Services</a><a class="ml" href="#reviews">Reviews</a><a class="ml" href="#financing">Financing</a><a class="ml" href="#areas">Areas</a>
  <a class="btn btn-red" href="tel:${c.tel}">${ICON.phone} Call ${c.phone}</a>
</div>

<main id="top">

<!-- ============ HERO ============ -->
<header class="hero">
  <div class="hero-media"><img src="assets/hero.jpg" alt="The Titanium Mechanical fleet of service vans and trucks at the Steinbach shop" fetchpriority="high"></div>
  <div class="hero-shade" aria-hidden="true"></div>
  <div class="hero-in">
    <div class="eyebrow live" data-in style="transition-delay:.05s"><span class="dot"></span>${c.hero.eyebrow}</div>
    <h1 class="h1 h-hero"><span class="ln l1"><span>Your <span class="rot">${c.hero.rotate.map((w, i) => `<span class="rot-w${i === 0 ? ' is-on' : ''}"${i ? ' aria-hidden="true"' : ''}>${w}</span>`).join('')}</span></span></span><span class="ln"><span>back on. <em>Today.</em></span></span></h1>
    <p class="lede" data-in style="transition-delay:.35s">${c.hero.lede}</p>
    <div class="cta-row" data-in style="transition-delay:.45s">
      <a class="btn btn-red" href="tel:${c.tel}" data-magnetic>${ICON.phone} Call ${c.phone}</a>
      <a class="btn btn-ghost" href="#quote">Get my free quote ${ICON.arrow}</a>
    </div>
    <div class="trust" data-in style="transition-delay:.6s">
      <a class="trust-i trust-g" href="${c.googleUrl}" target="_blank" rel="noopener">${ICON.g}<b>${c.rating}</b>${STARS}<span>${c.reviewCount} Google reviews</span></a>
      <span class="trust-i"><b>A+</b> BBB Accredited</span>
      <span class="trust-i"><b>24/7</b> Emergency line</span>
    </div>
  </div>
  <figure class="hero-q" data-in style="transition-delay:.9s">
    ${STARS}
    <blockquote>“${c.hero.quote.text}”</blockquote>
    <figcaption>${ICON.g}${c.hero.quote.name} · Google review</figcaption>
  </figure>
  <div class="cue" aria-hidden="true"><i></i>Scroll</div>
</header>

<!-- ============ BRANDS ============ -->
<section class="brands" aria-label="Brands we install and service">
  <div class="brands-lbl">Brands we install, service and stand behind</div>
  <div class="marq"><div class="marq-track">${[0, 1].map((k) => `<div class="marq-set"${k ? ' aria-hidden="true"' : ''}>${c.brands.map((b) => `<img src="assets/brands/mono/${b}" alt="${k ? '' : b.replace(/[-_]/g, ' ').replace(/\.(png|webp|jpg)$/,'').replace(/logo|PNG1/gi,'').trim()}" width="${c.brandW?.[b] || 80}" height="40" decoding="sync" draggable="false">`).join('')}</div>`).join('')}</div></div>
</section>

<!-- ============ OBJECTIONS ============ -->
<section class="pitch" id="worries">
  <div class="wrap">
    <div class="pitch-grid">
      <div>
        <div class="eyebrow" data-reveal>${c.intro.eyebrow}</div>
        <h2 class="h2" data-split>${c.intro.h}</h2>
      </div>
      <div class="pitch-p" data-reveal>${c.intro.p.map((p) => `<p>${p}</p>`).join('')}</div>
    </div>
    <nav class="obj-index" aria-label="Jump to a worry" data-reveal>${c.objections.map((o, i) => `<a href="#worry-${i + 1}"><b>${pad(i)}</b>${o.fear.replace(/[.]$/, '')}</a>`).join('')}</nav>
  </div>
</section>

<section class="objs" aria-label="Worries, answered">
  <div class="wrap">${c.objections.map((o, i) => objection(o, i, n)).join('')}
  </div>
</section>

<section class="midcta">
  <div class="wrap">
    <div class="eyebrow" data-reveal>Seven worries. Seven answers.</div>
    <h2 class="h2" data-split>Ready for a contractor who <em>actually shows up?</em></h2>
    <div class="cta-row" data-reveal>
      <a class="btn btn-red" href="tel:${c.tel}" data-magnetic>${ICON.phone} Call ${c.phone}</a>
      <a class="btn btn-ghost" href="#quote">Get my free quote ${ICON.arrow}</a>
    </div>
  </div>
</section>

<!-- ============ TEAM ============ -->
<section class="team" aria-label="Our team">
  <div class="wrap team-head">
    <div>
      <div class="eyebrow" data-reveal>${c.team.eyebrow}</div>
      <h2 class="h2" data-split>${c.team.h}</h2>
    </div>
    <p data-reveal>${c.team.p}</p>
  </div>
  <div class="team-media"><img src="assets/team.jpg" alt="The full Titanium Mechanical team standing in front of their service vans" loading="lazy" decoding="async"></div>
</section>
<div class="wrap">
  <div class="team-facts" data-reveal>
    <div><b>Local since day one</b><span>Our shop is at 377 Main Street, Steinbach. Drop in any time.</span></div>
    <div><b>Our own crew</b><span>Technicians, installers, warehouse and front desk, all Titanium.</span></div>
    <div><b>Fully stocked fleet</b><span>More parts on the truck means more first-visit fixes.</span></div>
  </div>
</div>

<!-- ============ SERVICES ============ -->
<section class="services" id="services">
  <div class="wrap">
    <div class="sec-head">
      <div><div class="eyebrow" data-reveal>What we fix, install & maintain</div><h2 class="h2" data-split>One call. <em>Every system in your home.</em></h2></div>
      <p data-reveal>Residential, commercial and agricultural. If it heats, cools, moves water or cleans the air, we look after it.</p>
    </div>
    <div class="svc-list">
      ${c.services.map((s, i) => `<a class="svc" href="#quote" data-img="assets/${s.img}" data-reveal><span class="svc-n">${pad(i)}</span><span class="svc-thumb"><img src="assets/${s.img}" alt="" loading="lazy"></span><span class="svc-t">${s.t}</span><span class="svc-d">${s.d}</span><span class="svc-a">${ICON.arrow}</span></a>`).join('\n      ')}
    </div>
  </div>
  <div class="svc-float" aria-hidden="true"><div class="in"><img src="assets/${c.services[0].img}" alt=""></div></div>
</section>

<!-- ============ REVIEWS CAROUSEL ============ -->
<section class="reviews" id="reviews">
  <div class="wrap">
    <div class="rv-head">
      <div><div class="eyebrow" data-reveal>Real Google reviews. Unedited opinions.</div><h2 class="h2" data-split>Don’t take our word for it. <em>Take ${c.reviewCount} of theirs.</em></h2></div>
      <a class="gbadge" href="${c.googleUrl}" target="_blank" rel="noopener" data-reveal>${ICON.g}<div><div style="display:flex;align-items:center;gap:12px"><span class="big">${c.rating}</span>${STARS}</div><small>from ${c.reviewCount} reviews · <u>Read them on Google</u></small></div></a>
    </div>
  </div>
  <div class="car" tabindex="0" aria-roledescription="carousel" aria-label="Customer reviews from Google. Drag or use arrow keys.">
    <div class="car-track">
      ${c.carousel.map(review).join('\n      ')}
    </div>
  </div>
  <div class="wrap car-foot">
    <div class="car-hint"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M8 12h8M5 9l-3 3 3 3M19 9l3 3-3 3"/></svg>Drag to explore</div>
    <div class="car-ctrl"><button class="prev" aria-label="Previous review">${ICON.arrow}</button><button class="next" aria-label="Next review">${ICON.arrow}</button></div>
  </div>
</section>

<!-- ============ OFFERS ============ -->
<section class="offers" id="financing">
  <div class="wrap">
    <div class="off-grid">
      <div class="off-main" data-reveal>
        <div>
          <div class="eyebrow">${c.offers.eyebrow}</div>
          <h2 class="h2">${c.offers.h}</h2>
        </div>
        <div>
          <div class="price" aria-label="62 dollars a month"><sup>$</sup>62<small>/month*</small></div>
          <p style="margin-top:22px">${c.offers.p}</p>
          <div class="cta-row"><a class="btn btn-red" href="#quote" data-magnetic>See if I qualify ${ICON.arrow}</a></div>
        </div>
      </div>
      <div class="off-side">
        ${c.offers.side.map((s) => `<div class="off-card" data-reveal><div class="k">${s.k}</div><h3>${s.h}</h3><p>${s.p}</p></div>`).join('\n        ')}
      </div>
    </div>
    <div class="fin" data-reveal><b>Financing partners</b><img src="assets/brands/FinanceIt-Logo.png" alt="Financeit"><span>SNAP Home Finance</span><span>Manitoba energy-efficiency programs</span><span style="margin-left:auto;font-size:12.5px">*On approved credit. Contact us for details.</span></div>
  </div>
</section>

<!-- ============ AREAS ============ -->
<section class="areas" id="areas">
  <div class="wrap areas-grid">
    <div>
      <div class="eyebrow" data-reveal>Where we work</div>
      <h2 class="h2" data-split>Steinbach and the <em>whole southeast.</em></h2>
      <ul class="area-list" data-reveal>${c.areas.map((a) => `<li>${a}</li>`).join('')}</ul>
      <p class="areas-note" data-reveal>Our trucks have made the drive to Sprague, Vita and Oakbank too. Don’t see your town? Call anyway. If we can get there, we will.</p>
    </div>
    <figure class="areas-photo" data-reveal style="margin:0">
      <img src="assets/van.jpg" alt="A Titanium Mechanical service van parked at the shop" loading="lazy" decoding="async">
      <figcaption class="pin">${ICON.pin}<span><b>Titanium Mechanical</b>${c.address}</span></figcaption>
    </figure>
  </div>
  <div class="wrap">
    <div class="map" data-reveal>
      <iframe class="map-frame" title="Map showing Titanium Mechanical at ${c.address}" src="https://maps.google.com/maps?q=${encodeURIComponent('Titanium Mechanical, ' + c.address)}&t=m&z=14&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" tabindex="-1"></iframe>
      <button class="map-shield" type="button" aria-label="Interact with the map"><span>Click to explore the map</span></button>
      <div class="map-card">
        <div class="map-badge"><i></i>Open 24/7 for emergencies</div>
        <h3>Come see us in <em>Steinbach.</em></h3>
        <p>${c.address}</p>
        <div class="map-acts">
          <a class="btn btn-red" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent('Titanium Mechanical, ' + c.address)}" target="_blank" rel="noopener">Get directions ${ICON.arrow}</a>
          <a class="map-call" href="tel:${c.tel}">${ICON.phone}${c.phone}</a>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ FINAL CTA ============ -->
<section class="final" id="quote">
  <div class="wrap final-grid">
    <div>
      <div class="eyebrow" data-reveal>${c.final.eyebrow}</div>
      <h2 class="h2" data-split>${c.final.h}</h2>
      <p class="lede" data-reveal>${c.final.p}</p>
      <a class="phone-big" href="tel:${c.tel}" data-reveal>${ICON.phone}${c.phone}</a>
      <ul class="final-list" data-reveal>
        <li>${ICON.check}24/7 emergency service, holidays included</li>
        <li>${ICON.check}Same-day service available</li>
        <li>${ICON.check}Options and prices before any work begins</li>
        <li>${ICON.check}Free quotes on new systems</li>
      </ul>
      <p class="ps" data-reveal><b>P.S.</b> ${c.final.ps}</p>
    </div>
    <form class="quote" id="quoteForm" data-endpoint="${c.formEndpoint || ''}" data-email="${c.email}" data-tel="${c.tel}" data-phone="${c.phone}" novalidate data-reveal>
      <h3>Get your free quote</h3>
      <p class="sub">Takes 30 seconds. No obligation, no pressure.</p>
      <div class="field"><label for="f-name">Name</label><input id="f-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="f-phone">Phone</label><input id="f-phone" name="phone" type="tel" autocomplete="tel" required></div>
      <div class="field full"><label for="f-email">Email</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="field full"><label for="f-svc">What’s going on?</label>
        <select id="f-svc" name="service" required>
          <option value="" disabled selected>Choose one</option>
          <option>No heat / furnace problem</option><option>A/C not cooling</option><option>Plumbing or drain issue</option><option>Hot water tank</option><option>Quote on a new system</option><option>Maintenance / tune-up</option><option>Something else</option>
        </select></div>
      <div class="field full"><label for="f-msg">Details</label><textarea id="f-msg" name="message" placeholder="Tell us what’s happening, and anything about your system you know."></textarea></div>
      <div class="field full"><span class="lb">Best way to reach you</span>
        <div class="seg"><label><input type="radio" name="contact" value="Phone call" checked><span>Phone call</span></label><label><input type="radio" name="contact" value="Email"><span>Email</span></label><label><input type="radio" name="contact" value="Either"><span>Either</span></label></div></div>
      <button class="btn btn-red" type="submit">Get my free quote ${ICON.arrow}</button>
      <p class="note">No heat or water where it shouldn’t be? Don’t wait on a form. Call <a href="tel:${c.tel}"><b>${c.phone}</b></a>.</p>
    </form>
  </div>
</section>

</main>

<!-- ============ FOOTER ============ -->
<footer>
  <div class="wrap">
    <div class="foot-grid">
      <div class="foot-brand">
        <img src="assets/logo-dark.png" alt="Titanium Mechanical">
        <p>Family driven. Community trusted. Heating, cooling and plumbing for Steinbach and southeast Manitoba.</p>
        <div class="neb">A Nebula Group company</div>
      </div>
      <div class="foot-col"><h4>Contact</h4><a href="tel:${c.tel}">${c.phone}</a><a href="mailto:${c.email}">${c.email}</a><span>${c.address}</span></div>
      <div class="foot-col"><h4>Services</h4>${c.services.slice(0, 4).map((s) => `<a href="#services">${s.t}</a>`).join('')}<a href="#financing">Financing</a></div>
      <div class="foot-col"><h4>Hours</h4><span>Emergency service 24/7</span><span>365 days a year</span><a href="${c.googleUrl}" target="_blank" rel="noopener">Google reviews ★ ${c.rating}</a></div>
    </div>
    <div class="foot-bottom"><span>© <span id="yr">2026</span> Titanium Mechanical Inc. All rights reserved.</span><span>377 Main St, Steinbach, Manitoba</span></div>
  </div>
</footer>

<div class="mbar" id="mbar">
  <a class="btn btn-red" href="tel:${c.tel}">${ICON.phone} Call now</a>
  <a class="btn btn-ghost" href="#quote">Free quote</a>
</div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
<script src="https://unpkg.com/lenis@1.1.14/dist/lenis.min.js"></script>
<script src="https://unpkg.com/split-type@0.3.4/umd/index.min.js"></script>
<script src="assets/site.js?v=${Date.now().toString(36)}"></script>
<script>
(function(){
  function boot(){var s=document.createElement('script');s.src='_shared/premium2.js';s.onload=s.onerror=function(){window.TM_init&&window.TM_init();};document.body.appendChild(s);}
  var fr=(document.fonts&&document.fonts.ready)?Promise.race([document.fonts.ready,new Promise(function(r){setTimeout(r,2500);})]):Promise.resolve();
  fr.then(boot);
})();
</script>
</body>
</html>`;
};
