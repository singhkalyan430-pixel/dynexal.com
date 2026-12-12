// Load shared responsive viewport rules on every page that uses the global script.
(function(){
  const href="/responsive-layout.css?v=20261210-fluid";
  const brandHref="/brand-evolution.css?v=20261210-phase1";
  if(!document.querySelector('link[href="'+brandHref+'"]')){const brand=document.createElement("link");brand.rel="stylesheet";brand.href=brandHref;(document.head||document.documentElement).appendChild(brand);}
  if(document.querySelector('link[ href="'+href+'"],link[href="'+href+'"]'))return;
  const link=document.createElement("link");
  link.rel="stylesheet";
  link.href=href;
  (document.head||document.documentElement).appendChild(link);
})();

// Ensure Google AdSense Auto Ads code is available on pages using the shared site script.
(function(){
  const publisher="ca-pub-8410579032864445";
  if(document.querySelector('script[src*="adsbygoogle.js"][src*="'+publisher+'"]'))return;
  const ads=document.createElement('script');
  ads.async=true;
  ads.src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client="+publisher;
  ads.crossOrigin="anonymous";
  (document.head||document.documentElement).appendChild(ads);
})();

// Remove accidental literal newline escape text left above the site header.
(function(){
  const body=document.body;
  if(!body)return;
  while(body.firstChild && body.firstChild.nodeType===Node.TEXT_NODE && /^(?:\\n)+$/.test(body.firstChild.textContent.trim())){
    body.removeChild(body.firstChild);
  }
})();
// Shared site shell: identical homepage header and polished footer on every page.
(function(){
  const path=window.location.pathname.toLowerCase();
  const segments=path.split('/').filter(Boolean);
  const depth=segments.length && !path.endsWith('/') ? Math.max(0,segments.length-1) : 0;
  const root=window.location.pathname.toLowerCase().startsWith('/academy')?'../':'../'.repeat(depth);
  const header=document.querySelector('header.site-header');
  if(header){
    header.innerHTML='<div class="container nav-wrap"><a class="logo" href="'+root+'index.html" aria-label="Dynexal Technologies home"><span class="logo-copy"><strong>Dynexal Technologies</strong><small>Learn | Build | Integrate | Grow</small></span></a><nav class="nav" aria-label="Main navigation"></nav><nav class="header-social" aria-label="Follow Dynexal Technologies"><span class="header-social-label">Follow us</span><a class="social-linkedin" href="https://www.linkedin.com/search/results/companies/?keywords=Dynexal%20Technologies" target="_blank" rel="noopener noreferrer" aria-label="Find Dynexal Technologies on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 9h3.558v11.452H3.56z"/></svg></a><a class="social-facebook" href="https://www.facebook.com/share/1FVCP2i81Y/" target="_blank" rel="noopener noreferrer" aria-label="Dynexal Technologies on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14C16.5 3.05 15.48 3 14.29 3c-2.49 0-4.19 1.52-4.19 4.31V9.6H7.3v3.2h2.8V21z"/></svg></a></nav><button class="menu-btn" type="button" aria-label="Open menu" aria-controls="primary-navigation" aria-expanded="false">☰</button></div>';
  }
  const footer=document.querySelector('footer.footer');
  if(footer){
    footer.innerHTML='<div class="container footer-wrap"><div class="footer-main"><a class="logo" href="'+root+'index.html" aria-label="Dynexal Technologies home"><span class="logo-copy"><strong>Dynexal Technologies</strong><small>Learn | Build | Integrate | Grow</small></span></a><p class="footer-tagline">Practical Business Central, AI and integration solutions for developers and businesses.</p></div><nav class="footer-links" aria-label="Footer navigation"><a href="'+root+'about.html">About</a><a href="'+root+'services.html">Services</a><a href="'+root+'portfolio.html">Portfolio</a><a href="'+root+'academy/">Dynexal Academy</a><a href="'+root+'contact.html">Contact</a><a href="'+root+'privacy-policy.html">Privacy Policy</a><a href="'+root+'terms.html">Terms</a><a href="'+root+'disclaimer.html">Disclaimer</a><a href="'+root+'cookie-policy.html">Cookie Policy</a></nav><nav class="footer-social" aria-label="Official social media"><a href="https://www.linkedin.com/search/results/companies/?keywords=Dynexal%20Technologies" target="_blank" rel="noopener noreferrer" aria-label="Find Dynexal Technologies on LinkedIn"><span aria-hidden="true">in</span> LinkedIn</a><a href="https://www.facebook.com/share/1FVCP2i81Y/" target="_blank" rel="noopener noreferrer" aria-label="Dynexal Technologies on Facebook"><span aria-hidden="true">f</span> Facebook</a></nav><div class="footer-bottom"><span>© 2026 Dynexal Technologies. All rights reserved.</span><span>Founded and operated by Zatin Singh · Noida, Uttar Pradesh, India · Online / Remote Services</span></div></div>';
    if(!document.getElementById('dynexal-shared-footer-style')){
      const style=document.createElement('style');
      style.id='dynexal-shared-footer-style';
      style.textContent=`
        footer.footer{display:block!important;width:100%!important;margin:0!important;padding:40px 0 18px!important;background:#071426!important;color:#aebdd0!important;border-top:1px solid #203a56!important}
        footer.footer .footer-wrap{width:min(1240px,90%)!important;margin:0 auto!important;display:grid!important;grid-template-columns:minmax(260px,1.15fr) minmax(360px,1.4fr) minmax(150px,.65fr)!important;gap:28px 44px!important;align-items:start!important}
        footer.footer .footer-main{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:13px!important}
        footer.footer .footer-main .logo{display:flex!important;align-items:center!important;gap:12px!important;color:#fff!important}
        footer.footer .footer-main .logo-mark{width:44px!important;height:44px!important;flex:0 0 44px!important}
        footer.footer .footer-main .logo-copy strong{font-size:23px!important;color:#fff!important;line-height:1.15!important}
        footer.footer .footer-main .logo-copy small{font-size:11px!important;color:#9eb4ca!important}
        footer.footer .footer-tagline{max-width:330px!important;margin:0!important;color:#aebdd0!important;font-size:13px!important;line-height:1.7!important;text-align:left!important}
        footer.footer .footer-links{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px 20px!important;align-content:start!important;padding:0!important;width:100%!important;border:0!important}
        footer.footer .footer-links a{color:#bdcada!important;font-size:12px!important;text-decoration:none!important;line-height:1.5!important}
        footer.footer .footer-links a:hover{color:#49baff!important}
        footer.footer .footer-social{display:flex!important;flex-direction:column!important;align-items:flex-start!important;gap:10px!important}
        footer.footer .footer-social a{display:inline-flex!important;align-items:center!important;gap:9px!important;min-width:116px!important;padding:8px 11px!important;border:1px solid rgba(148,177,207,.25)!important;border-radius:9px!important;color:#e6f1fc!important;font-size:12px!important;font-weight:700!important;text-decoration:none!important}
        footer.footer .footer-social a span{display:inline-flex!important;align-items:center!important;justify-content:center!important;width:22px!important;height:22px!important;border-radius:6px!important;background:#0A66C2!important;color:#fff!important;font-weight:900!important}
        footer.footer .footer-social a:last-child span{background:#1877F2!important}
        footer.footer .footer-bottom{grid-column:1/-1!important;display:flex!important;justify-content:space-between!important;align-items:center!important;gap:12px 24px!important;width:100%!important;padding-top:17px!important;border-top:1px solid rgba(148,177,207,.18)!important;color:#8296ad!important;font-size:10.5px!important;line-height:1.6!important}
        footer.footer .footer-bottom span{display:block!important;text-align:left!important}
        @media(max-width:900px){footer.footer .footer-wrap{grid-template-columns:1fr 1fr!important;gap:25px 30px!important}footer.footer .footer-main{grid-column:1/-1!important}footer.footer .footer-bottom{flex-direction:column!important;align-items:flex-start!important}}
        @media(max-width:560px){footer.footer{padding:30px 0 16px!important}footer.footer .footer-wrap{width:90%!important;grid-template-columns:1fr!important;gap:22px!important}footer.footer .footer-main{grid-column:auto!important}footer.footer .footer-links{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:11px 14px!important}footer.footer .footer-social{flex-direction:row!important;flex-wrap:wrap!important}footer.footer .footer-bottom{font-size:10px!important;gap:6px!important}}
      `;
      document.head.appendChild(style);
    }
  }
})();
// Global header social links: keep the same follow icons across all public pages.
(function(){
  const navWrap=document.querySelector('header.site-header .nav-wrap');
  if(!navWrap || navWrap.querySelector('.header-social')) return;
  const social=document.createElement('nav');
  social.className='header-social';
  social.setAttribute('aria-label','Follow Dynexal Technologies');
  social.innerHTML='<span class="header-social-label">Follow us for the latest updates</span><a href="https://www.linkedin.com/search/results/companies/?keywords=Dynexal%20Technologies" target="_blank" rel="noopener noreferrer" aria-label="Find Dynexal Technologies on LinkedIn"><span aria-hidden="true">in</span></a><a href="https://www.facebook.com/share/1FVCP2i81Y/" target="_blank" rel="noopener noreferrer" aria-label="Dynexal Technologies on Facebook"><span aria-hidden="true">f</span></a>';
  const menuButton=navWrap.querySelector('.menu-btn');
  navWrap.insertBefore(social,menuButton||null);
  if(!document.getElementById('dynexal-global-social-style')){
    const style=document.createElement('style');
    style.id='dynexal-global-social-style';
    style.textContent='.header-social{display:flex;align-items:center;gap:8px;margin-left:12px;flex-shrink:0}.header-social-label{font-size:11px;font-weight:700;letter-spacing:.2px;color:#9fb5cc;white-space:nowrap}.header-social a{width:34px;height:34px;display:inline-flex;align-items:center;justify-content:center;border-radius:9px;color:#fff!important;text-decoration:none!important;box-shadow:0 2px 7px rgba(0,0,0,.16);transition:transform .2s,filter .2s}.header-social a svg{display:block;width:19px;height:19px;fill:currentColor}.header-social a.social-linkedin{background:#0A66C2}.header-social a.social-facebook{background:#1877F2}.header-social a:hover{transform:translateY(-2px);filter:brightness(1.08)}@media(max-width:900px){.header-social{gap:5px;margin-left:auto}.header-social-label{font-size:10px}.header-social a{width:29px;height:29px}.header-social a svg{width:17px;height:17px}}@media(max-width:520px){.header-social-label{display:none}.header-social{margin-left:auto;margin-right:8px}}';
    document.head.appendChild(style);
  }
})();
// Dynexal global branding — consistent D mark + wordmark
(function(){
  document.querySelectorAll('header .logo, footer .logo').forEach(logo=>{
    let mark=logo.querySelector('.logo-mark');
    if(!mark){
      mark=document.createElement('span');
      mark.className='logo-mark';
      mark.setAttribute('aria-hidden','true');
      logo.insertBefore(mark,logo.firstChild);
    }
    let copy=logo.querySelector('.logo-copy');
    if(!copy){
      const spans=[...logo.children].filter(el=>el.tagName==='SPAN' && el!==mark);
      const text=spans.map(el=>el.textContent.trim()).join(' ').trim() || 'Dynexal Technologies';
      spans.forEach(el=>el.remove());
      copy=document.createElement('span');
      copy.className='logo-copy';
      copy.innerHTML='<strong></strong><small></small>';
      copy.querySelector('strong').textContent=text;
      logo.appendChild(copy);
    }
    const strong=copy.querySelector('strong');
    const small=copy.querySelector('small');
    if(strong)strong.textContent='Dynexal Technologies';
    if(small)small.textContent='Learn | Build | Integrate | Grow';
  });
})();

// Shared global navigation — one plain, consistent structure on every page
(function(){
  const nav=document.querySelector('.nav');
  if(!nav)return;
  const segments=window.location.pathname.split('/').filter(Boolean);
  const depth=segments.length && !window.location.pathname.endsWith('/') ? Math.max(0,segments.length-1) : 0;
  const root=window.location.pathname.toLowerCase().startsWith('/academy')?'../':'../'.repeat(depth);
  const links=[
    {label:'Home',href:root+'index.html',key:'home'},
    {label:'Services',href:root+'services.html',key:'services',menu:[['Business Central Development',root+'capabilities/business-central.html'],['API & System Integration',root+'capabilities/api-integration.html'],['AI & Automation',root+'capabilities/ai-automation.html'],['Reporting & RDLC',root+'capabilities/rdlc-reporting.html']]},
    {label:'Solutions',href:root+'services.html',key:'services',menu:[['Business Central & AL',root+'capabilities/business-central.html'],['AL Development',root+'capabilities/al-development.html'],['Shopify Integration',root+'capabilities/shopify-integration.html'],['API Integration',root+'capabilities/api-integration.html'],['AI & Automation',root+'capabilities/ai-automation.html'],['Reporting & Analytics',root+'capabilities/rdlc-reporting.html']]},
    {label:'Projects',href:root+'portfolio.html',key:'portfolio',menu:[['All Projects',root+'portfolio.html'],['E-commerce Integration',root+'projects/ecommerce-integration.html'],['Role Center Dashboard',root+'projects/role-center-dashboard.html'],['Reporting Toolkit',root+'projects/rdlc-reporting-toolkit.html'],['API Integration',root+'projects/api-integration.html']]},
    {label:'Insights',href:root+'articles.html',key:'insights',menu:[['All Insights',root+'articles.html'],['AL Development',root+'topics/al-development.html'],['Business Central API',root+'topics/business-central-api.html'],['Reports & RDLC',root+'topics/rdlc-business-central.html'],['AI + Business Central',root+'articles/ai-business-central-complete-guide.html']]},
    {label:'Academy',href:root+'academy/',key:'academy',menu:[['Academy Home',root+'academy/'],['Courses & Tutorials',root+'tutorials.html'],['Interview Preparation',root+'interview-prep.html'],['Skill Assessment',root+'skill-test.html']]},
    {label:'About',href:root+'about.html',key:'about'},
    {label:'Contact',href:root+'contact.html',key:'contact'}
  ];  const path=window.location.pathname.toLowerCase();
  let current='home';
  if(path.startsWith('/academy/')||path.endsWith('/academy')||path.endsWith('/tutorials.html')||path.endsWith('/interview-prep.html')||path.endsWith('/skill-test.html'))current='academy';
  else if(path.includes('/articles/'))current='insights';
  else if(path.includes('/topics/'))current='topics';
  else if(path.includes('/projects/')||path.endsWith('/portfolio.html'))current='portfolio';
  else if(path.endsWith('/services.html'))current='services';
  else if(path.endsWith('/about.html'))current='about';
  else if(path.endsWith('/contact.html'))current='contact';
  nav.id='primary-navigation';
  nav.innerHTML='';
  links.forEach(item=>{
    if(item.menu){
      const wrap=document.createElement('div');
      wrap.className='has-dropdown';
      const a=document.createElement('a');
      a.href=item.href;
      a.textContent=item.label;
      if(item.key===current){a.classList.add('active');a.setAttribute('aria-current','page')}
      const menu=document.createElement('div');
      menu.className='dropdown-menu';
      menu.setAttribute('role','menu');
      item.menu.forEach(([label,href])=>{
        const sub=document.createElement('a');
        sub.href=href;
        sub.textContent=label;
        sub.setAttribute('role','menuitem');
        menu.appendChild(sub);
      });
      wrap.append(a,menu);
      nav.appendChild(wrap);
    }else{
      const a=document.createElement('a');
      a.href=item.href;
      a.textContent=item.label;
      if(item.key===current){a.classList.add('active');a.setAttribute('aria-current','page')}
      nav.appendChild(a);
    }
  });
})();

// Academy navigation highlight — clear and steady, without pulsing animation.
(function(){
  const nav=document.querySelector('.nav');
  if(!nav)return;
  const style=document.createElement('style');
  style.textContent=`
    @media(min-width:901px){
      .site-header .nav .has-dropdown>a[href*="academy/"]{
        color:#b9eaff!important;
        font-weight:750!important;
        letter-spacing:.1px!important;
        text-shadow:none!important;
        animation:none!important;
      }
      .site-header .nav .has-dropdown>a[href*="academy/"]:hover,
      .site-header .nav .has-dropdown>a[href*="academy/"]:focus-visible,
      .site-header .nav .has-dropdown>a[href*="academy/"].active{
        color:#fff!important;
      }
    }
  `;
  document.head.appendChild(style);
})();
 
// Global theme — use the standard Dynexal default layout (no theme switch).
(function(){
  document.documentElement.setAttribute('data-theme','light');
  try{ localStorage.removeItem('dynexal-theme'); }catch(e){}
})();

// Navigation visual polish
(function(){
  const nav=document.querySelector('.nav');
  if(!nav)return;
  const style=document.createElement('style');
  style.textContent=`
    .site-header .logo{display:flex!important;align-items:center!important;gap:13px!important;white-space:nowrap!important}
    .site-header .logo-mark{display:block!important;width:52px!important;height:52px!important;flex:0 0 52px!important;background:url('/assets/dynexal-mark.svg') center/contain no-repeat!important;color:transparent!important;font-size:0!important}
    .site-header .logo-copy{display:flex!important;flex-direction:column!important;line-height:1.08!important}
    .site-header .logo-copy strong{font-size:30px!important;line-height:1!important;letter-spacing:-.9px!important;color:#fff!important;font-weight:800!important}
    .site-header .logo-copy small{margin-top:6px!important;font-size:12px!important;font-weight:500!important;color:#9eb0c7!important;letter-spacing:.25px!important}
    @media(min-width:901px){
      .site-header .nav{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:31px!important;font-size:17px!important;white-space:nowrap!important;overflow:visible!important}
      .site-header .nav>a,.site-header .nav>.has-dropdown>a{height:82px!important;display:flex!important;align-items:center!important;position:relative!important;color:#cbd5e1!important}
      .site-header .nav>a:hover,.site-header .nav>.has-dropdown>a:hover,.site-header .nav>a:focus-visible,.site-header .nav>.has-dropdown>a:focus-visible{color:#fff!important}
      .site-header .nav>.has-dropdown{position:relative!important;height:82px!important;display:flex!important;align-items:center!important}
      .site-header .nav>.has-dropdown>.dropdown-menu{display:none!important;position:absolute!important;top:74px!important;left:50%!important;transform:translateX(-50%)!important;min-width:230px!important;padding:9px!important;background:#0b1729!important;border:1px solid #203b5b!important;border-radius:14px!important;box-shadow:0 18px 40px rgba(0,0,0,.32)!important;z-index:9999!important}
      .site-header .nav>.has-dropdown:hover>.dropdown-menu,.site-header .nav>.has-dropdown:focus-within>.dropdown-menu{display:flex!important;flex-direction:column!important;gap:2px!important}
      .site-header .nav>.has-dropdown>.dropdown-menu a{display:block!important;padding:11px 13px!important;border-radius:9px!important;color:#cbd5e1!important;text-decoration:none!important;font-size:14px!important;white-space:nowrap!important}
      .site-header .nav>.has-dropdown>.dropdown-menu a:hover{background:#132b47!important;color:#fff!important}
      .site-header .nav>a.active:after,.site-header .nav>.has-dropdown>a.active:after{content:""!important;display:block!important;position:absolute!important;left:0!important;right:0!important;bottom:0!important;height:3px!important;border-radius:4px!important;background:#0aa5ff!important}
    }
    @media(max-width:1100px){
      .site-header .logo-mark{width:40px!important;height:40px!important;flex-basis:40px!important}
      .site-header .logo-copy strong{font-size:23px!important}
      .site-header .logo-copy small{font-size:10.5px!important}
    }
  `;
  document.head.appendChild(style);
})();

// Mobile Chrome "Desktop site" mode — preserve the true desktop layout
(function(){
  const isMobileUA=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent||'');
  const syncDesktopSite=()=>{
    const desktopSite=(!isMobileUA) || window.innerWidth>=700;
    document.documentElement.classList.toggle('desktop-site-mode',desktopSite);
    document.body.classList.toggle('desktop-site-mode',desktopSite);
  };
  syncDesktopSite();
  window.addEventListener('resize',syncDesktopSite);
})();

// Mobile navigation — explicit body state for reliable mobile drawer rendering
(function(){
  const btn=document.querySelector('.menu-btn');
  const nav=document.querySelector('.nav');
  if(!btn||!nav)return;

  const mq=window.matchMedia('(max-width:900px)');

  const closeAllSubmenus=()=>{
    nav.querySelectorAll('.has-dropdown').forEach(item=>{
      item.classList.remove('mobile-open');
      const menu=item.querySelector(':scope > .dropdown-menu');
      if(menu){menu.hidden=true;menu.style.removeProperty('display');}
    });
  };

  const setOpen=(open)=>{
    nav.classList.toggle('mobile-nav-open',open);
    document.body.classList.toggle('mobile-menu-open',open);
    if(!open)closeAllSubmenus();
    btn.setAttribute('aria-expanded',String(open));
    btn.setAttribute('aria-label',open?'Close menu':'Open menu');
    btn.textContent=open?'✕':'☰';
  };

  const sync=()=>{
    if(!mq.matches){
      setOpen(false);
      nav.style.removeProperty('display');
      nav.style.removeProperty('position');
      nav.style.removeProperty('top');
      nav.style.removeProperty('left');
      nav.style.removeProperty('right');
      nav.style.removeProperty('bottom');
      return;
    }
    nav.style.removeProperty('display');
    nav.style.removeProperty('position');
    nav.style.removeProperty('top');
    nav.style.removeProperty('left');
    nav.style.removeProperty('right');
    nav.style.removeProperty('bottom');
    setOpen(nav.classList.contains('mobile-nav-open'));
  };

  setOpen(false);
  sync();
  window.addEventListener('resize',sync);
  mq.addEventListener?.('change',sync);

  btn.addEventListener('click',(event)=>{
    event.preventDefault();
    event.stopPropagation();
    if(mq.matches) setOpen(!nav.classList.contains('mobile-nav-open'));
  });

  nav.querySelectorAll('.has-dropdown > a').forEach(a=>{
    a.addEventListener('click',(event)=>{
      if(!mq.matches)return;
      event.preventDefault();
      event.stopPropagation();
      const parent=a.parentElement;
      const menu=parent.querySelector(':scope > .dropdown-menu');
      const willOpen=!parent.classList.contains('mobile-open');

      nav.querySelectorAll('.has-dropdown').forEach(item=>{
        const other=item.querySelector(':scope > .dropdown-menu');
        item.classList.remove('mobile-open');
        if(other)other.hidden=true;
        const trigger=item.querySelector(':scope > a');
        if(trigger)trigger.setAttribute('aria-expanded','false');
      });

      parent.classList.toggle('mobile-open',willOpen);
      if(menu)menu.hidden=!willOpen;
    });
  });
  document.addEventListener('click',(event)=>{
    if(!mq.matches||!nav.classList.contains('mobile-nav-open'))return;
    if(!event.target.closest('.site-header'))setOpen(false);
  });
})();



// Portfolio visual polish
(function(){
  if(!location.pathname.toLowerCase().endsWith('/portfolio.html'))return;
  const style=document.createElement('style');style.textContent=`
  .portfolio-page{background:#f7f9fc}
  .portfolio-hero{position:relative;overflow:hidden}
  .portfolio-hero:before{background:linear-gradient(90deg,rgba(4,28,50,.98) 0%,rgba(7,48,79,.91) 48%,rgba(7,48,79,.64) 100%),url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2200&q=80') center/cover no-repeat!important}
  .portfolio-hero>*{position:relative;z-index:1}
  .case-meta{display:flex!important;flex-wrap:wrap!important;gap:8px!important}
  .case-meta span{white-space:nowrap}
  `;document.head.appendChild(style);
})();

// Dynexal Analytics event tracking — GA4 business funnel
(function(){
  const track=(name,params={})=>{
    if(typeof window.gtag==='function') window.gtag('event',name,params);
  };
  window.dynexalTrack=track;
  document.addEventListener('click',(event)=>{
    const target=event.target.closest('a,button');
    if(!target)return;
    const href=target.getAttribute('href')||'';
    const text=(target.textContent||'').trim().replace(/\\s+/g,' ').slice(0,100);
    if(target.matches('#dynexal-ai-launcher,[data-ai-launcher]')){
      track('ai_assistant_opened',{page_path:location.pathname});
    }
    if(href.includes('#premium') || target.matches('#premium-pay,[data-pay-premium]')){
      track('premium_cta_click',{page_path:location.pathname,cta_text:text});
    }
    if(href.includes('articles/') || href.includes('topics/')){
      track('content_click',{page_path:location.pathname,destination:href,link_text:text});
    }
    if(/whatsapp|wa\.me/i.test(href)){
      track('contact_click',{method:'whatsapp',page_path:location.pathname});
    }
  });
  document.addEventListener('submit',(event)=>{
    const form=event.target;
    if(form?.id==='public-review-form' || form?.id==='review-form'){
      track('review_submitted',{page_path:location.pathname});
    }
  });
})();

// Google Analytics 4
(function(){
  const id='G-M2JGL0B9K1';window.dataLayer=window.dataLayer||[];
  function gtag(){window.dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config',id);
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+id;document.head.appendChild(s);
})();

// Hero slideshow — selectors match the homepage hero markup
(function(){
  const slides=[...document.querySelectorAll('.hero-slide-full')];
  const dots=[...document.querySelectorAll('.hero-slider-dot')];
  if(!slides.length)return;
  let current=Math.max(0,slides.findIndex(s=>s.classList.contains('active')));
  let timer=null;
  const show=i=>{
    current=(i+slides.length)%slides.length;
    slides.forEach((slide,n)=>{
      const active=n===current;
      slide.classList.toggle('active',active);
      slide.classList.remove('slide-out-left');
      slide.setAttribute('aria-hidden',active?'false':'true');
      if('inert' in slide)slide.inert=!active;
    });
    dots.forEach((dot,n)=>{
      const active=n===current;
      dot.classList.toggle('active',active);
      dot.setAttribute('aria-selected',active?'true':'false');
      dot.setAttribute('aria-current',active?'true':'false');
    });
  };
  const stop=()=>{if(timer){clearInterval(timer);timer=null;}};
  const start=()=>{
    stop();
    if(!document.hidden && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
      timer=setInterval(()=>show(current+1),6000);
    }
  };
  document.querySelector('.slide-btn.next')?.addEventListener('click',()=>{show(current+1);start()});
  document.querySelector('.slide-btn.prev')?.addEventListener('click',()=>{show(current-1);start()});
  dots.forEach((dot,n)=>dot.addEventListener('click',()=>{show(n);start()}));
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  const hero=document.querySelector('.hero-showcase');
  hero?.addEventListener('mouseenter',stop);
  hero?.addEventListener('mouseleave',start);
  show(current);
  start();
})();

// Tutorial filters
(function(){
  const filters=[...document.querySelectorAll('.filters .filter')],posts=[...document.querySelectorAll('.post-grid .post')];
  if(!filters.length||!posts.length)return;
  const map={'All Tutorials':'all','AL Development':'AL DEVELOPMENT','Reports':'REPORTING','Integrations':'INTEGRATION','AI':'AI'};
  filters.forEach(f=>{f.addEventListener('click',()=>{const key=map[f.textContent.trim()]||'all';filters.forEach(x=>x.classList.toggle('active',x===f));posts.forEach(p=>{const tag=(p.querySelector('.tag')?.textContent||'').toUpperCase();p.hidden=key!=='all'&&!tag.includes(key)})})});
})();

// Isolated capabilities marquee — Shadow DOM prevents global site CSS from stacking cards vertically
(function(){
  const host=document.querySelector('.dynexal-marquee');
  if(!host || host.dataset.isolatedMarquee==='1')return;
  host.dataset.isolatedMarquee='1';
  const items=[
    ['BC','Business Central','ERP development & extensions','business-central-development.html'],
    ['</>','AL Development','Tables, pages, codeunits & events','al-development.html'],
    ['↔','API Integration','REST, OAuth, JSON & webhooks','api-integration.html'],
    ['▤','RDLC Reporting','Datasets, layouts & business reports','rdlc-reporting.html'],
    ['◈','Shopify Integration','Products, orders & synchronization','shopify-integration.html'],
    ['✦','AI Automation','AI assistants & intelligent workflows','ai-automation.html'],
    ['✓','Testing & Security','Permissions, tests & performance','testing-security.html'],
    ['⌂','Technical Consulting','Architecture & implementation guidance','technical-consulting.html']
  ];
  const root=host.shadowRoot||host.attachShadow({mode:'open'});
  const style=document.createElement('style');
  style.textContent=`
    :host{display:block;width:100%;height:170px;overflow:hidden;position:relative;box-sizing:border-box}
    .viewport{width:100%;height:100%;overflow:hidden;position:relative;padding:10px 0 20px;box-sizing:border-box}
    .track{position:absolute;left:0;top:10px;display:flex;flex-direction:row;flex-wrap:nowrap;align-items:stretch;gap:18px;width:max-content;height:128px;animation:run 48s linear infinite!important;animation-play-state:running!important;will-change:transform}
    .card{display:flex;flex:0 0 300px;width:300px;height:128px;box-sizing:border-box;align-items:center;gap:16px;padding:20px 22px;border:1px solid #dbe6f1;border-top:3px solid #1d7ed0;border-radius:17px;background:#fff;box-shadow:0 10px 28px rgba(18,50,82,.08);color:#17243a;text-decoration:none;font-family:inherit}
    .card:nth-child(4n+2){border-top-color:#20a0a8}.card:nth-child(4n+3){border-top-color:#5267d9}.card:nth-child(4n+4){border-top-color:#e27b32}
    .icon{flex:0 0 48px;width:48px;height:48px;display:grid;place-items:center;border-radius:13px;background:#edf6ff;color:#1679c9;font-size:15px;font-weight:850}
    .card:nth-child(4n+2) .icon{background:#edfafa;color:#16858b}.card:nth-child(4n+3) .icon{background:#eff0ff;color:#5267d9}.card:nth-child(4n+4) .icon{background:#fff4ea;color:#d96c1f}
    .copy{min-width:0}.copy strong{display:block;font-size:16px;line-height:1.25}.copy small{display:block;margin-top:7px;color:#66788f;font-size:12px;line-height:1.4}.copy em{display:block;margin-top:8px;color:#1679c9;font-size:11px;font-style:normal;font-weight:800}
    .card:hover{transform:translateY(-5px);box-shadow:0 16px 34px rgba(18,50,82,.13)}
    @keyframes run{from{transform:translate3d(0,0,0)}to{transform:translate3d(calc(-50% - 9px),0,0)}}
    .viewport:hover .track{animation-play-state:paused!important}
    :host([data-theme="dark"]) .card{background:#0d1a2b;border-color:#203550;color:#f2f7ff;box-shadow:0 10px 28px rgba(0,0,0,.2)}
    :host([data-theme="dark"]) .copy small{color:#aebdd0}
    :host([data-theme="dark"]) .copy em{color:#6fc6ff}
    @media(max-width:800px){
      :host{height:158px}
      .track{height:116px;gap:14px;animation-duration:42s}
      .card{flex-basis:260px;width:260px;height:116px;padding:18px}
    }
    @media(prefers-reduced-motion:reduce){.track{animation:run 48s linear infinite!important}}
  `;
  const viewport=document.createElement('div');viewport.className='viewport';
  const track=document.createElement('div');track.className='track';
  items.concat(items).forEach((it,i)=>{
    const a=document.createElement('a');a.className='card';a.href=it[3];
    if(i>=items.length){a.setAttribute('aria-hidden','true');a.tabIndex=-1}
    a.innerHTML='<span class="icon"></span><span class="copy"><strong></strong><small></small>'+ (i<items.length?'<em>Learn more →</em>':'') +'</span>';
    a.querySelector('.icon').textContent=it[0];
    a.querySelector('strong').textContent=it[1];
    a.querySelector('small').textContent=it[2];
    track.appendChild(a);
  });
  viewport.appendChild(track);root.append(style,viewport);
  const sync=()=>host.setAttribute('data-theme',document.documentElement.getAttribute('data-theme')||'light');
  sync();new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
})();
 
// Dynexal AI Assistant
(function(){
  if(document.getElementById('dynexal-ai-launcher'))return;
  const API_PRIMARY='/api/chat',API_FALLBACK='https://dynexal-ai-assistant.vercel.app/api/chat',history=[];
  const style=document.createElement('style');style.textContent=`
  #dynexal-ai-launcher{position:fixed;right:18px;bottom:18px;z-index:9998;border:0;border-radius:999px;background:linear-gradient(135deg,#1d4ed8,#06b6d4);color:#fff;padding:9px 13px;font:700 12px/1.1 system-ui;box-shadow:0 8px 20px rgba(0,0,0,.26);cursor:pointer}
  #dynexal-ai-panel{position:fixed;right:22px;bottom:78px;width:min(400px,calc(100vw - 28px));height:min(600px,calc(100vh - 110px));z-index:9999;display:none;flex-direction:column;background:#0b1220;color:#eaf2ff;border:1px solid #263a5b;border-radius:18px;box-shadow:0 20px 60px rgba(0,0,0,.45);overflow:hidden;font-family:system-ui,sans-serif}
  #dynexal-ai-head{display:flex;justify-content:space-between;align-items:center;padding:15px 16px;background:#101d36;border-bottom:1px solid #263a5b}.ai-sub{font-size:11px;color:#91a4c2;margin-top:3px}
  #dynexal-ai-messages{flex:1;overflow:auto;padding:14px}.ai-msg{max-width:86%;padding:10px 12px;margin-bottom:10px;border-radius:14px;font-size:13px;line-height:1.55;white-space:pre-wrap}.ai-bot{background:#13223a;border:1px solid #243c60}.ai-user{background:#1d4ed8;margin-left:auto}.ai-source{display:block;color:#7db2ff;font-size:11px;margin:5px 0}
  #dynexal-ai-quick{display:flex;gap:7px;overflow:auto;padding:0 12px 10px}.ai-q{white-space:nowrap;border:1px solid #2a4267;background:#101c31;color:#cfe0f8;border-radius:999px;padding:7px 10px;font-size:11px;cursor:pointer}
  #dynexal-ai-form{display:flex;gap:8px;padding:12px;border-top:1px solid #263a5b;background:#0a111e}#dynexal-ai-input{flex:1;min-width:0;border:1px solid #2a4267;border-radius:12px;background:#111c2e;color:#fff;padding:10px;outline:none}#dynexal-ai-send{border:0;border-radius:12px;background:#2563eb;color:#fff;padding:0 14px;font-weight:700}.ai-close{border:0;background:none;color:#b9c7dc;font-size:22px;cursor:pointer}.ai-reset{border:1px solid #2a4267;background:#101c31;color:#bcd5ff;border-radius:8px;padding:5px 8px;font-size:10px;cursor:pointer}
  @media(max-width:600px){
#dynexal-ai-launcher{right:12px;bottom:12px;padding:8px 11px;font-size:11px;line-height:1;max-width:calc(100vw - 24px);z-index:9998}
#dynexal-ai-panel{right:10px;bottom:64px;width:calc(100vw - 20px);height:min(70vh,560px);z-index:9999}
}
  `;document.head.appendChild(style);
  const launch=document.createElement('button');launch.id='dynexal-ai-launcher';launch.textContent='🤖 Ask Dynexal AI';launch.setAttribute('aria-label','Open Dynexal AI');
  const panel=document.createElement('section');panel.id='dynexal-ai-panel';panel.innerHTML=`<div id="dynexal-ai-head"><div><strong>🤖 Dynexal AI</strong><div class="ai-sub">Business Central • AL • Integrations • AI</div></div><div><button class="ai-reset">New Chat</button> <button class="ai-close" aria-label="Close">×</button></div></div><div id="dynexal-ai-messages"></div><div id="dynexal-ai-quick"><button class="ai-q">Event Subscriber?</button><button class="ai-q">Custom API?</button><button class="ai-q">HttpClient?</button><button class="ai-q">RDLC Reports?</button></div><form id="dynexal-ai-form"><input id="dynexal-ai-input" maxlength="2000" autocomplete="off" placeholder="Ask a Business Central question..."><button id="dynexal-ai-send">Send</button></form>`;
  document.body.append(launch,panel);
  const messages=panel.querySelector('#dynexal-ai-messages'),input=panel.querySelector('#dynexal-ai-input'),form=panel.querySelector('#dynexal-ai-form');
  const add=(text,type='bot')=>{const d=document.createElement('div');d.className='ai-msg '+(type==='user'?'ai-user':'ai-bot');d.textContent=text;messages.appendChild(d);messages.scrollTop=messages.scrollHeight;return d};
  const reset=()=>{history.length=0;messages.innerHTML='';add("Hi! I'm Dynexal AI 👋\n\nAsk me about Business Central, AL, APIs, integrations, RDLC, Shopify or AI.");input.focus()};
  const ask=async q=>{const loading=add('Thinking…');try{const payload={method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({message:q,history:history.slice(-6)})};let r=await fetch(API_PRIMARY,payload);let raw=await r.text();let data;try{data=JSON.parse(raw)}catch(_){data=null}if(!r.ok||!data){try{r=await fetch(API_FALLBACK,payload);raw=await r.text();try{data=JSON.parse(raw)}catch(_){data=null}}catch(_){/* keep primary response */}}if(!r.ok||!data)throw Error(data?.error||'Dynexal AI service is unavailable. Please try again in a moment.');if(data.error)throw Error(data.error);loading.remove();add(data.answer||'I could not generate an answer.');if(Array.isArray(data.sources)&&data.sources.length){const box=document.createElement('div');box.className='ai-msg ai-bot';box.innerHTML='<strong>📚 Related Dynexal tutorials</strong>';data.sources.forEach(s=>{if(s?.url){const a=document.createElement('a');a.className='ai-source';a.href=s.url;a.textContent=s.title+' →';box.appendChild(a)}});messages.appendChild(box)}history.push({role:'user',text:q},{role:'model',text:data.answer||''});}catch(e){loading.textContent=e?.message||'Sorry, I could not connect to Dynexal AI. Please try again.'}};
  launch.addEventListener('click',()=>{panel.style.display='flex';if(!messages.children.length)reset();input.focus()});panel.querySelector('.ai-close').addEventListener('click',()=>panel.style.display='none');panel.querySelector('.ai-reset').addEventListener('click',reset);
  form.addEventListener('submit',e=>{e.preventDefault();const q=input.value.trim();if(!q)return;add(q,'user');input.value='';ask(q)});
  panel.querySelectorAll('.ai-q').forEach(b=>b.addEventListener('click',()=>{const q=b.textContent.trim();add(q,'user');ask(q)}));
})();


// Homepage hero carousel — resilient autoplay and manual controls.
(function(){
  const init=()=>{
    const root=document.querySelector('.hero-auto-slider');
    if(!root || root.dataset.carouselReady==='true') return;
    const slides=Array.from(root.querySelectorAll('.hero-slide-full'));
    const dots=Array.from(root.querySelectorAll('.hero-slider-dot'));
    if(slides.length<2) return;
    root.dataset.carouselReady='true';
    let current=Math.max(0,slides.findIndex(s=>s.classList.contains('active')));
    let timer=null;
    const update=()=>{
      slides.forEach((slide,index)=>{
        const active=index===current;
        slide.classList.toggle('active',active);
        slide.setAttribute('aria-hidden',active?'false':'true');
        slide.inert=!active;
      });
      dots.forEach((dot,index)=>{
        const active=index===current;
        dot.classList.toggle('active',active);
        dot.setAttribute('aria-selected',active?'true':'false');
        dot.setAttribute('tabindex',active?'0':'-1');
      });
    };
    const goTo=index=>{current=(index+slides.length)%slides.length;update();};
    const stop=()=>{if(timer!==null){window.clearInterval(timer);timer=null;}};
    const start=()=>{
      stop();
      if(!document.hidden) timer=window.setInterval(()=>goTo(current+1),6000);
    };
    dots.forEach((dot,index)=>dot.addEventListener('click',()=>{goTo(index);start();}));
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();else start();});
    update();
    start();
  };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
 
/* Dynexal Web Push opt-in — visitors can subscribe to useful updates. */
(function(){
  if(window.__dynexalPushInitialized)return;
  window.__dynexalPushInitialized=true;

  const supports = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
  if(!supports || !window.isSecureContext)return;

  const SNOOZE_KEY = "dynexal_push_prompt_snooze_v1";
  const SNOOZE_MS = 7 * 24 * 60 * 60 * 1000;
  let vapidPublicKey = "";

  const escapeHtml = value => String(value ?? "").replace(/[&<>"]/g, ch => ({
    "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"
  }[ch]));

  function snoozed(){
    try{return Number(localStorage.getItem(SNOOZE_KEY)||0) > Date.now();}catch(_){return false;}
  }

  function snooze(){
    try{localStorage.setItem(SNOOZE_KEY,String(Date.now()+SNOOZE_MS));}catch(_){}
  }

  function injectStyles(){
    if(document.getElementById("dynexal-push-style"))return;
    const style=document.createElement("style");
    style.id="dynexal-push-style";
    style.textContent=
      ".dynexal-push-card{position:fixed;right:22px;bottom:22px;z-index:99998;width:min(390px,calc(100vw - 28px));padding:18px 18px 16px;border:1px solid rgba(98,227,210,.35);border-radius:18px;background:linear-gradient(145deg,#0b2135,#071522);box-shadow:0 24px 60px rgba(0,0,0,.34);color:#eef7ff;font-family:inherit;animation:dynexalPushIn .35s ease}.dynexal-push-card .kicker{font-size:9px;font-weight:900;letter-spacing:.15em;color:#62e3d2}.dynexal-push-card h3{margin:7px 0 7px;font-size:18px;line-height:1.25}.dynexal-push-card p{margin:0;color:#9eb3c6;font-size:12px;line-height:1.6}.dynexal-push-actions{display:flex;gap:9px;margin-top:14px}.dynexal-push-actions button{border:0;border-radius:10px;padding:10px 13px;font:inherit;font-size:12px;font-weight:900;cursor:pointer}.dynexal-push-allow{background:#62e3d2;color:#061329}.dynexal-push-later{background:#17344d;color:#dcecff}.dynexal-push-card .fine{margin-top:10px;font-size:9px;color:#647f94}.dynexal-push-success{display:flex;align-items:center;gap:10px}.dynexal-push-success strong{font-size:13px}.dynexal-push-success span{display:block;font-size:11px;color:#8fa8bc;margin-top:2px}@keyframes dynexalPushIn{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}@media(max-width:560px){.dynexal-push-card{right:12px;bottom:12px;width:calc(100vw - 24px)}}";
    document.head.appendChild(style);
  }

  function urlBase64ToUint8Array(base64String){
    const padding="=".repeat((4-base64String.length%4)%4);
    const base64=(base64String+padding).replace(/-/g,"+").replace(/_/g,"/");
    const raw=window.atob(base64);
    const output=new Uint8Array(raw.length);
    for(let i=0;i<raw.length;i++)output[i]=raw.charCodeAt(i);
    return output;
  }

  async function loadConfig(){
    const response=await fetch("/api/push-config",{headers:{Accept:"application/json"}});
    if(!response.ok)throw new Error("Push service is not configured.");
    const data=await response.json();
    vapidPublicKey=String(data.publicKey||"");
    if(!vapidPublicKey)throw new Error("Missing VAPID public key.");
  }

  async function saveSubscription(subscription){
    const response=await fetch("/api/push-subscribe",{
      method:"POST",
      headers:{"Content-Type":"application/json","Accept":"application/json"},
      body:JSON.stringify({subscription})
    });
    if(!response.ok)throw new Error("Unable to save notification subscription.");
    try{localStorage.setItem("dynexal_push_subscribed_v1","1");}catch(_){}
  }

  async function ensureSubscription(){
    const registration=await navigator.serviceWorker.register("/push-sw.js",{scope:"/"});
    await loadConfig();

    let subscription=await registration.pushManager.getSubscription();
    if(!subscription){
      const permission=await Notification.requestPermission();
      if(permission!=="granted")return null;
      subscription=await registration.pushManager.subscribe({
        userVisibleOnly:true,
        applicationServerKey:urlBase64ToUint8Array(vapidPublicKey)
      });
    }
    await saveSubscription(subscription);
    return subscription;
  }

  function removeCard(card){
    if(card&&card.parentNode)card.remove();
  }

  function showPrompt(){
    if(Notification.permission==="denied" || snoozed())return;
    injectStyles();

    const card=document.createElement("div");
    card.className="dynexal-push-card";
    card.setAttribute("role","dialog");
    card.setAttribute("aria-label","Dynexal notification subscription");
    card.innerHTML=
      '<div class="kicker">DYNEXAL • STAY UPDATED</div>'+
      '<h3>Get useful Dynexal updates 🔔</h3>'+
      '<p>Receive occasional Business Central tips, interview resources and important new-content updates even after you leave the website.</p>'+
      '<div class="dynexal-push-actions">'+
        '<button type="button" class="dynexal-push-allow">Allow updates</button>'+
        '<button type="button" class="dynexal-push-later">Maybe later</button>'+
      '</div>'+
      '<div class="fine">You can turn notifications off anytime in your browser settings.</div>';

    document.body.appendChild(card);

    card.querySelector(".dynexal-push-later").addEventListener("click",()=>{
      snooze();
      removeCard(card);
      if(typeof window.dynexalTrack==="function")window.dynexalTrack("push_prompt_dismissed");
    });

    card.querySelector(".dynexal-push-allow").addEventListener("click",async()=>{
      const button=card.querySelector(".dynexal-push-allow");
      button.disabled=true;
      button.textContent="Enabling…";
      try{
        const subscription=await ensureSubscription();
        if(!subscription){
          button.disabled=false;
          button.textContent="Allow updates";
          return;
        }
        card.innerHTML='<div class="dynexal-push-success"><div>✓</div><div><strong>Notifications enabled</strong><span>We’ll only send useful Dynexal updates.</span></div></div>';
        if(typeof window.dynexalTrack==="function")window.dynexalTrack("push_subscribed");
        setTimeout(()=>removeCard(card),3000);
      }catch(error){
        console.error("Dynexal push subscription error:",error);
        button.disabled=false;
        button.textContent="Try again";
        if(typeof window.dynexalTrack==="function")window.dynexalTrack("push_subscribe_error");
      }
    });
  }

  async function init(){
    try{
      const registration=await navigator.serviceWorker.register("/push-sw.js",{scope:"/"});
      await loadConfig();

      const existing=await registration.pushManager.getSubscription();
      if(existing){
        await saveSubscription(existing);
        return;
      }

      if(Notification.permission==="denied" || snoozed())return;

      setTimeout(()=>{
        if(Notification.permission==="default" && !document.hidden)showPrompt();
      },18000);
    }catch(error){
      console.debug("Dynexal Web Push unavailable:",error?.message||error);
    }
  }

  init();
})();



// Shared social links — render consistently on every page that loads the global script.
(function(){
  const header=document.querySelector('.site-header, header.site-header, header');
  if(!header)return;
  const wrap=header.querySelector('.nav-wrap, .container')||header;
  let social=wrap.querySelector('.header-social');
  if(!social){
    social=document.createElement('nav');
    social.className='header-social';
    const menuButton=wrap.querySelector('.menu-btn, .menu-toggle, button[aria-label*="menu" i]');
    if(menuButton)wrap.insertBefore(social,menuButton); else wrap.appendChild(social);
  }
  social.setAttribute('aria-label','Follow Dynexal Technologies');
  social.innerHTML='<span class="header-social-label">Follow us</span><a class="social-linkedin" href="https://www.linkedin.com/search/results/companies/?keywords=Dynexal%20Technologies" target="_blank" rel="noopener noreferrer" aria-label="Find Dynexal Technologies on LinkedIn"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM3.56 9h3.558v11.452H3.56z"/></svg></a><a class="social-facebook" href="https://www.facebook.com/share/1FVCP2i81Y/" target="_blank" rel="noopener noreferrer" aria-label="Dynexal Technologies on Facebook"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="currentColor" d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14C16.5 3.05 15.48 3 14.29 3c-2.49 0-4.19 1.52-4.19 4.31V9.6H7.3v3.2h2.8V21z"/></svg></a>';

  if(!document.getElementById('dynexal-global-social-style')){
    const style=document.createElement('style');
    style.id='dynexal-global-social-style';
    style.textContent='.header-social{display:flex;align-items:center;gap:8px;margin-left:12px;white-space:nowrap}.header-social-label{font-size:11px;font-weight:700;letter-spacing:.2px;color:#9fb5cc}.header-social a{display:inline-flex;align-items:center;justify-content:center;width:34px;height:34px;border-radius:9px;color:#fff!important;text-decoration:none!important;box-shadow:0 2px 7px rgba(0,0,0,.14);transition:transform .18s ease,filter .18s ease}.header-social a svg{display:block;width:19px;height:19px;fill:currentColor}.header-social a.social-linkedin{background:#0A66C2}.header-social a.social-facebook{background:#1877F2}.header-social a:hover{transform:translateY(-2px);filter:brightness(1.08)}@media(max-width:900px){.header-social{gap:5px;margin-left:auto}.header-social-label{font-size:10px}.header-social a{width:29px;height:29px}.header-social a svg{width:16px;height:16px}}@media(max-width:520px){.header-social{gap:4px;margin-left:auto}.header-social-label{display:none}.header-social a{width:28px;height:28px}.header-social a svg{width:16px;height:16px}}';
    document.head.appendChild(style);
  }
})();


/* Restore the larger Dynexal brand lockup and balance desktop navigation. */
(function(){
  if(document.getElementById('dynexal-header-fit-fix'))return;
  const style=document.createElement('style');
  style.id='dynexal-header-fit-fix';
  style.textContent=`
    .site-header .nav-wrap{
      width:min(1480px,97%)!important;
      max-width:1480px!important;
      min-height:92px!important;
      height:92px!important;
      gap:14px!important;
      justify-content:space-between!important;
    }
    .site-header .logo{
      flex:0 0 auto!important;
      display:flex!important;
      align-items:center!important;
      gap:12px!important;
      white-space:nowrap!important;
    }
    .site-header .logo .logo-mark{
      display:block!important;
      width:56px!important;
      height:56px!important;
      flex:0 0 56px!important;
      border-radius:12px!important;
      background:url('/assets/dynexal-mark.svg') center/contain no-repeat!important;
    }
    .site-header .logo-copy{display:flex!important;flex-direction:column!important;line-height:1.08!important}
    .site-header .logo-copy strong{font-size:27px!important;letter-spacing:-.8px!important;line-height:1.08!important}
    .site-header .logo-copy small{font-size:13px!important;margin-top:6px!important}
    .site-header .nav{
      flex:1 1 auto!important;
      min-width:0!important;
      display:flex!important;
      justify-content:space-evenly!important;
      align-items:center!important;
      gap:clamp(8px,.8vw,14px)!important;
      font-size:14px!important;
      white-space:nowrap!important;
    }
    .site-header .nav>a,.site-header .nav .has-dropdown>a{font-size:14px!important}
    .site-header .nav .nav-contact{padding:10px 12px!important;margin-left:0!important;font-size:13px!important;white-space:nowrap!important}
    .site-header .header-social{display:flex!important;flex:0 0 auto!important;align-items:center!important;gap:7px!important;margin:0 0 0 2px!important;white-space:nowrap!important}
    .site-header .header-social-label{font-size:10px!important}
    .site-header .header-social a{display:inline-flex!important;flex:0 0 34px!important;width:34px!important;height:34px!important;align-items:center!important;justify-content:center!important;overflow:visible!important}
    .site-header .header-social a svg{display:block!important;width:19px!important;height:19px!important}
    @media(max-width:1350px) and (min-width:901px){
      .site-header .nav-wrap{gap:9px!important}
      .site-header .header-social-label{display:none!important}
      .site-header .nav{gap:6px!important}
      .site-header .nav>a,.site-header .nav .has-dropdown>a{font-size:12px!important}
      .site-header .nav .nav-contact{padding:8px 9px!important;font-size:11px!important}
      .site-header .logo-copy strong{font-size:23px!important}
      .site-header .logo-copy small{font-size:11px!important}
      .site-header .logo .logo-mark{width:48px!important;height:48px!important;flex-basis:48px!important}
      .site-header .header-social a{flex-basis:30px!important;width:30px!important;height:30px!important}
    }
    @media(max-width:1050px) and (min-width:901px){
      .site-header .logo-copy strong{font-size:20px!important}
      .site-header .logo .logo-mark{width:42px!important;height:42px!important;flex-basis:42px!important}
      .site-header .nav{gap:4px!important}
      .site-header .nav>a,.site-header .nav .has-dropdown>a{font-size:11px!important}
      .site-header .nav .nav-contact{padding:7px!important;font-size:10px!important}
    }
    @media(max-width:900px){
      .site-header .nav-wrap{width:92%!important;min-height:76px!important;height:76px!important;gap:8px!important}
      .site-header .nav{display:none!important}
      .site-header .logo-copy strong{font-size:22px!important}
      .site-header .logo-copy small{font-size:11px!important}
      .site-header .logo .logo-mark{width:46px!important;height:46px!important;flex-basis:46px!important}
      .site-header .header-social{margin-left:auto!important}
    }
    @media(max-width:520px){
      .site-header .nav-wrap{min-height:70px!important;height:70px!important}
      .site-header .logo{gap:7px!important}
      .site-header .logo-copy strong{font-size:17px!important;letter-spacing:-.4px!important}
      .site-header .logo-copy small{font-size:9px!important}
      .site-header .logo .logo-mark{width:35px!important;height:35px!important;flex-basis:35px!important}
      .site-header .header-social-label{display:none!important}
      .site-header .header-social{gap:4px!important;margin-right:3px!important}
      .site-header .header-social a{flex-basis:26px!important;width:26px!important;height:26px!important}
      .site-header .header-social a svg{width:14px!important;height:14px!important}
      .site-header .menu-btn{font-size:21px!important}
    }
  `;
  document.head.appendChild(style);
})();

/* Load the shared responsive device layer on every page that uses the site script.
   Pages with an explicit link keep their existing single stylesheet reference. */
(function () {
  var responsiveLink = document.querySelector('link[href*="device-preview-fix.css"]');
  if (responsiveLink) {
    if (responsiveLink.parentNode !== document.head) document.head.appendChild(responsiveLink);
    return;
  }
  responsiveLink = document.createElement('link');
  responsiveLink.rel = 'stylesheet';
  responsiveLink.href = '/device-preview-fix.css?v=20261212-all-devices';
  responsiveLink.setAttribute('data-dynexal-device-fix', 'true');
  document.head.appendChild(responsiveLink);
})();
