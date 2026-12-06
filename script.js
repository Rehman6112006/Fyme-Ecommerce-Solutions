(function(){
  var G={amazon:'Amazon',ebay:'eBay',etsy:'Etsy'};
  var S=[
    ['amazon-fba-va','amazon','Amazon FBA Virtual Assistant','Your account, fully run for you — daily operations handled end to end.',['Inventory, shipments & FBA operations','Case handling & Seller Support follow-ups','Order management & customer messages','Account health monitoring']],
    ['amazon-ppc','amazon','Amazon PPC Management','Profitable ads at scale — our managed accounts average 21.61% ACoS and 4.63x ROAS.',['Full campaign structure & launch','Bid optimization & wasted-spend cleanup','Sponsored Products, Brands & Display','Weekly performance reporting']],
    ['amazon-listing','amazon','Listing Optimization','Listings rebuilt for rank and conversion — 700+ optimized to date.',['Title, bullets & description rewrite','Backend search terms & keyword mapping','Image stack & conversion recommendations','Competitor gap analysis']],
    ['amazon-seo','amazon','Amazon SEO','Organic rank growth you can verify — with proof, not promises.',['Full keyword research & indexing audit','Organic rank tracking on target keywords','Before-and-after indexing report','A9-focused content strategy']],
    ['amazon-aplus','amazon','A+ Content & Brand Store','Brand assets that turn product page visitors into buyers.',['A+ / Premium A+ module design','Brand Story & Brand Store setup','Conversion-focused copywriting','Mobile-first layout design']],
    ['amazon-reinstatement','amazon','Listing Reinstatement','Suppressed or blocked listing? 700+ reinstated with plans of action Amazon accepts.',['Root-cause investigation','Plan of Action writing & submission','ASIN & account-level appeals','Follow-up until resolution']],
    ['amazon-full','amazon','Full Amazon Account Management','All six services in one engagement — one specialist team running your entire account end to end, with weekly verified reporting.',null,'Everything included in one engagement'],
    ['ebay-setup','ebay','eBay Store Setup & Design','A store that looks credible and converts from day one.',['Store creation & category setup','Logo, banner & branding','Shipping, returns & payment policies','Store layout & featured sections']],
    ['ebay-listing','ebay','Listing Creation & eBay SEO','Titles, item specifics and Cassini SEO that get your items found.',['Keyword-driven titles','Complete item specifics','Description & image guidance','Bulk listing creation']],
    ['ebay-ads','ebay','Promoted Listings & Ads','Standard and Advanced campaigns tuned for profit, not just clicks.',['Promoted Listings Standard setup','Advanced (CPC) keyword campaigns','Ad-rate tuning by margin','Weekly performance reporting']],
    ['ebay-suspension','ebay','Suspension & Account Health','Appeals, VERO, IP and restriction cases handled with clear plans of action.',['Root-cause review','Appeal & Plan of Action writing','VERO and IP complaint responses','Selling-limit & restriction follow-up']],
    ['ebay-orders','ebay','Orders, Inventory & Support','Daily operations, run for you.',['Order processing & tracking uploads','Inventory sync & stock checks','Buyer messages & returns','Defect-rate monitoring']],
    ['ebay-pricing','ebay','Pricing & Competitor Analysis','Win Best Match and protect your margin.',['Competitor price tracking','Margin & fee calculations','Repricing strategy','Best Match performance review']],
    ['ebay-audit','ebay','Audits & Reporting','A clear picture of your store, every week.',['Full store & listing audit','Account health & metrics review','Prioritized fix list','Weekly progress reports']],
    ['ebay-dropship','ebay','eBay Dropshipping','Compliant, account-safe scaling.',['Supplier & product vetting','Policy-compliant listing practices','Order fulfillment workflow','Account-safe scaling limits']],
    ['ebay-full','ebay','Full eBay Account Management','Every eBay service, one team — store setup to daily operations.',null,'Everything included in one engagement'],
    ['etsy-setup','etsy','Etsy Shop Setup & Branding','Setup, banner and policies — a shop buyers trust.',['Shop creation & sections','Banner, logo & About page','Policies & shipping profiles','Payment & tax setup guidance']],
    ['etsy-seo','etsy','Listing Creation & Etsy SEO','Titles, 13 tags and attributes built for Etsy search.',['Keyword research','Titles & all 13 tags','Attributes & categories','Description rewrites']],
    ['etsy-ads','etsy','Etsy Ads & Promotions','Etsy Ads, sales and coupons that pay for themselves.',['Etsy Ads budget & listing selection','Sales & coupon planning','Performance reviews','Seasonal promotion calendar']],
    ['etsy-suspension','etsy','Suspension & Shop Health','Appeals, IP and policy cases.',['Suspension root-cause review','Appeal writing','IP & policy case responses','Follow-up until resolved']],
    ['etsy-orders','etsy','Orders, Reviews & Support','Orders, messages and reviews handled daily.',['Order processing','Buyer message replies','Review requests & responses','Case & dispute handling']],
    ['etsy-images','etsy','Listing Images & Design','Photos, mockups and shop visuals that stop the scroll.',['Listing photos & mockups','Thumbnail optimization','Shop banner & icon','Consistent brand visuals']],
    ['etsy-traffic','etsy','Off-Etsy Traffic','Pinterest, social and email traffic to your shop.',['Pinterest pins & boards','Social content for products','Email list & campaigns','Traffic tracking']],
    ['etsy-audit','etsy','Audits, Pricing & Reports','Shop audit, pricing review and weekly reports.',['Full shop audit','Pricing & fee review','Competitor check','Weekly reports']],
    ['etsy-full','etsy','Full Etsy Shop Management','Every Etsy service, one team — setup to daily operations.',null,'Everything included in one engagement'],
    ['about','co','About fyme E-Commerce','A specialist team for Amazon, eBay and Etsy sellers worldwide.',['Direct access to the specialist doing your work','Only verified numbers in reporting','Month-to-month, no lock-in','Amazon, eBay and Etsy under one team'],'What we stand for'],
    ['blog','co','Blog','Practical guides for marketplace sellers.',['How to lower ACoS without losing sales','What to do when your Amazon listing is suppressed','Etsy SEO: how to use all 13 tags','eBay Cassini SEO basics'],'Latest articles']
  ];
  var D={},grp={amazon:[],ebay:[],etsy:[]};
  S.forEach(function(x){D[x[0]]=x;if(grp[x[1]])grp[x[1]].push(x[0])});
  var WA='https://wa.me/447882504245',EMAIL='rehmanshakoor0@gmail.com';
  var home=document.getElementById('home'),pg=document.getElementById('page');

  /* ══ Pointer spotlight (global, follows mouse) ══ */
  var pageSpot=document.getElementById('pagespot');
  if(pageSpot){
    var sx=-400,sy=-400,tx=-400,ty=-400,spotIdle=true;
    window.addEventListener('mousemove',function(e){
      tx=e.clientX;ty=e.clientY;spotIdle=false;
    },{passive:true});
    (function loop(){
      if(spotIdle){tx=window.innerWidth/2;ty=window.innerHeight*0.35}
      sx+=(tx-sx)*0.12;sy+=(ty-sy)*0.12;
      pageSpot.style.left=sx.toFixed(1)+'px';
      pageSpot.style.top=sy.toFixed(1)+'px';
      requestAnimationFrame(loop);
    })();
  }

  /* ══ Hero-local mouse glow ══ */
  var hero=document.querySelector('.hero'),heroSpot=document.getElementById('heroSpot');
  if(hero&&heroSpot){
    var hx=0,hy=0,htx=0,hty=0,hIdle=true;
    hero.addEventListener('mousemove',function(e){
      var r=hero.getBoundingClientRect();
      htx=e.clientX-r.left;hty=e.clientY-r.top;hIdle=false;
    },{passive:true});
    (function hloop(){
      if(hIdle){htx=hero.offsetWidth*0.75;hty=hero.offsetHeight*0.3}
      hx+=(htx-hx)*0.08;hy+=(hty-hy)*0.08;
      heroSpot.style.left=hx.toFixed(1)+'px';
      heroSpot.style.top=hy.toFixed(1)+'px';
      requestAnimationFrame(hloop);
    })();
  }

  /* ══ Mobile menu toggle ══ */
  window.toggleMenu=function(){
    var nav=document.getElementById('nav');
    var menu=document.querySelector('.menu');
    nav.classList.toggle('open');
    if(menu)menu.classList.toggle('open');
  };

  /* ══ Mobile dropdown toggle ══ */
  window.toggleDropdown=function(btn){
    var mega=btn.nextElementSibling;
    if(!mega||!mega.classList.contains('mega'))return;
    var menuBtn=document.querySelector('.menu');
    var isMobile=!!(menuBtn&&menuBtn.offsetParent!==null);
    if(!isMobile){
      /* desktop: hover already reveals the menu — the click opens the platform page */
      btn.setAttribute('aria-expanded','false');
      return true;          /* let the href navigate */
    }
    /* mobile: toggle the accordion and block navigation */
    var wasOpen=mega.classList.contains('mobile-open');
    document.querySelectorAll('.mega.mobile-open').forEach(function(m){m.classList.remove('mobile-open')});
    if(!wasOpen)mega.classList.add('mobile-open');
    btn.setAttribute('aria-expanded',!wasOpen);
    return false;
  };
  document.addEventListener('click',function(e){
    if(!e.target.closest('#nav')){
      document.querySelectorAll('.mega.mobile-open').forEach(function(m){m.classList.remove('mobile-open')});
      document.querySelectorAll('.dd.show').forEach(function(d){d.classList.remove('show')});
    }
  });

  /* Brand watermarks — original-style logos */
  var WM={
    amazon:'<svg viewBox="0 0 140 48" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Amazon"><text x="2" y="28" font-family="Arial,Helvetica,sans-serif" font-size="27" font-weight="800" fill="#ffffff" letter-spacing="-1.5">amazon</text><path d="M14 34 Q66 49 122 33" fill="none" stroke="#FF9900" stroke-width="5" stroke-linecap="round"/><path d="M112 27 L126 33 L120 42" fill="none" stroke="#FF9900" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ebay:'<svg viewBox="0 0 140 48" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="eBay"><text x="4" y="35" font-family="Arial,Helvetica,sans-serif" font-size="33" font-weight="800" font-style="italic" letter-spacing="-2"><tspan fill="#E53238">e</tspan><tspan fill="#0064D2">B</tspan><tspan fill="#F5AF02">a</tspan><tspan fill="#86B817">y</tspan></text></svg>',
    etsy:'<svg viewBox="0 0 140 48" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Etsy"><text x="2" y="35" font-family="Georgia,serif" font-size="38" font-weight="700" font-style="italic" fill="#F1641E" letter-spacing="-1">Etsy</text></svg>'
  };

  /* ══ Platform landing pages — eBay & Etsy (built to match reference sites) ══ */
  var PLAT={
    ebay:{
      key:'ebay',
      badge:'eBay account management for sellers worldwide',
      title:'eBay account management that keeps you selling. <span class="accent">And growing.</span>',
      desc:'Store setup, listing SEO, Promoted Listings, suspensions or daily operations — whatever your eBay problem is, one team handles it end to end.',
      cta:'Get a free eBay store audit',
      dashTitle:'Seller health monitor',
      dashStatus:'Watched daily',
      dashBadge:'Top Rated Seller',
      dashRows:[
        ['Transaction defect rate','Top Rated limit','≤ 0.5%'],
        ['Late shipment rate','Top Rated limit','≤ 3%'],
        ['Cases closed without resolution','Top Rated limit','≤ 0.3%'],
        ['Tracking uploaded on time','Our standard','Every order']
      ],
      dashCaption:"eBay's own seller standards — we keep your account inside them.",
      stats:[['8','Core eBay services'],['4+','Years hands-on marketplaces'],['6','eBay marketplaces covered'],['7-day','WhatsApp support'],['100%','Contract-backed projects']],
      statsLabel:'Handled for you',
      svcTitle:'Every eBay service your store needs, under one roof',
      svcIntro:'From a brand-new store to a suspended account — pick one service or hand us the whole account.',
      services:[
        ['eBay Store Setup & Design','A store that looks credible and converts from day one.',['Seller account & store setup','Store categories & navigation','Banner, logo & storefront design','Shop policies, payments & shipping profiles']],
        ['Listing Creation & eBay SEO','Titles, item specifics and Cassini SEO that get your items found.',['Keyword-led titles & descriptions','Item specifics completed 100%','Bulk upload & HTML templates','Catalog & SKU management']],
        ['Promoted Listings & Ads','Standard and Advanced campaigns tuned for profit, not just clicks.',['Promoted Listings Standard & Advanced','Ad rate & keyword bid tuning','Markdown sales & coupons','Seasonal campaign planning']],
        ['Suspension & Account Health','Appeals, VERO, IP and restriction cases handled with clear plans of action.',['Suspension & restriction appeals','VERO & IP complaint handling','Restricted item & policy fixes','Defect rate & Top Rated monitoring']],
        ['Orders, Inventory & Support','Daily operations, run for you.',['Order processing & tracking upload','Inventory & stock sync','Returns, refunds & cases','Buyer messages & feedback']],
        ['Pricing & Competitor Analysis','Win Best Match and protect your margin.',['Competitor price monitoring','Repricing strategy','Product & niche research','Sell-through rate analysis']],
        ['Audits & Reporting','A clear picture of your store, every week.',['Full account & store audit','Traffic & listing analytics','Seller performance reports','Weekly progress reports']],
        ['eBay Dropshipping','Compliant, account-safe scaling.',['Compliant supplier setup','Amazon / AliExpress to eBay workflows','Automated listing & order sync','Account-safe scaling plan']]
      ],
      probLabel:'eBay problems we fix',
      probTitle:'Low sales, suspensions or a store that runs you?',
      probIntro:'Most eBay sellers come to us with one of these. We find the cause, fix it, and then run the account so it doesn\'t come back.',
      problems:[
        'Account suspended, restricted or under selling limits',
        'VERO notices, IP complaints or listings pulled for policy',
        'Listings getting views but no sales — or no views at all',
        'Defect rate or late shipments pushing you below standard',
        'Promoted Listings spending money without returning it',
        'No time to handle orders, returns and buyer messages'
      ],
      probCta:'Tell us your eBay problem',
      approachTitle:'How we approach every eBay account',
      approach:[
        ['Audit — find what is actually wrong','Week 1','We review seller health, listings, ads and policies.'],
        ['Fix — health, listings, policies','Weeks 2–4','Root causes corrected and prevented from returning.'],
        ['Grow — SEO, ads, pricing','Month 2+','Organic rank, profitable ads and margin protection.'],
        ['Run — daily operations & reports','Ongoing','Daily account work with weekly verified reporting.']
      ],
      approachNote:'Timeline varies by account. You get it in writing after the free audit.',
      howTitle:'From first message to a managed eBay store in three steps',
      how:[
        ['Free eBay store audit','Share your store link. We review seller health, listings, ads and policies, and send you a plain-language list of what\'s costing you sales.'],
        ['Plan, price, contract','Clear scope, clear price, clear results to expect — in a written contract. Work with us directly or through Fiverr, your choice.'],
        ['We run, you verify','We handle the daily work and report weekly with real numbers from your Seller Hub — so you always see what changed.']
      ],
      who:null,
      beyondTitle:'Selling on Amazon or Etsy too?',
      beyondIntro:'We manage those platforms with the same standard — each has its own dedicated services page.',
      beyond:[
        ['amazon','#amazon-full','Amazon Account Management','PPC, listings, SEO, A+ content and reinstatements — our core service, on every Amazon marketplace.','Explore Amazon services'],
        ['etsy','#etsy-full','Etsy Shop Management','Etsy listing optimization, Etsy SEO, Etsy Ads and shop management for handmade and print-on-demand sellers.','Explore Etsy services']
      ],
      faqTitle:'eBay account management FAQ',
      faq:[
        ['What does an eBay account manager do?','We run the parts of your eBay business that eat your time: listing SEO, Promoted Listings, seller health, orders, cases and buyer messages. You stay the owner — we do the daily work and report results with real data from Seller Hub.'],
        ['My eBay account is suspended. Can you help?','In most cases, yes. We find the real root cause, prepare a clear plan of action and handle the appeal with eBay. The sooner you contact us after a restriction, the faster recovery usually is.'],
        ['How much does eBay account management cost?','It depends on catalog size and which services you need — a listing SEO project costs far less than full account management. Request a free audit and you\'ll get an exact quote with the scope in writing.'],
        ['Do you handle VERO and IP complaints?','Yes. We review the notice, correct or remove the affected listings, prepare the response and put checks in place so the same issue does not keep coming back.'],
        ['Can you help me reach Top Rated Seller?','We monitor the four seller standards daily — defect rate, late shipment rate, cases closed without resolution and tracking uploaded on time — and keep your account inside eBay\'s limits.'],
        ['Is dropshipping allowed on eBay?','Yes, when done within eBay\'s policy. We set up compliant supplier workflows, automated listing and order sync, and scaling limits that keep your account safe.'],
        ['Do you require long-term contracts?','No. All engagements are month to month. We keep clients by delivering results, not by locking them in.']
      ]
    },
    etsy:{
      key:'etsy',
      badge:'Etsy shop management for sellers worldwide',
      title:'Etsy shop management that gets you found. <span class="accent">And gets you sales.</span>',
      desc:'Shop setup, Etsy SEO, Etsy Ads, product photos or a suspended shop — whatever your Etsy problem is, one team handles it end to end.',
      cta:'Get a free Etsy shop audit',
      dashTitle:'Star Seller monitor',
      dashStatus:'Watched daily',
      dashBadge:'Star Seller',
      dashRows:[
        ['First messages answered in 24h','Star Seller ≥ 95%','≥ 95%'],
        ['Orders shipped on time, with tracking','Star Seller ≥ 95%','≥ 95%'],
        ['Average review rating','Star Seller ≥ 4.8','≥ 4.8'],
        ['Orders in the 3-month review period','Star Seller 5+','5+']
      ],
      dashCaption:"Etsy's own Star Seller criteria — we keep your shop inside them.",
      stats:[['8','Core Etsy services'],['4+','Years hands-on marketplaces'],['13/13','Tags used on every listing'],['24h','Buyer message replies'],['100%','Contract-backed projects']],
      statsLabel:'Handled for you',
      svcTitle:'Every Etsy service your shop needs, under one roof',
      svcIntro:'From a brand-new shop to a suspended one — pick one service or hand us the whole shop.',
      services:[
        ['Etsy Shop Setup & Branding','A shop that looks trusted from the first visit.',['Account & shop setup','Banner, logo & About page','Policies, payments & shipping profiles','Shop sections & navigation']],
        ['Listing Creation & Etsy SEO','Listings that get found in Etsy search and clicked.',['Keyword research for Etsy search','Titles, all 13 tags & attributes','Descriptions written to convert','Bulk upload & variations']],
        ['Etsy Ads & Promotions','Ad budget that turns into orders, not just views.',['Etsy Ads setup & daily budget','Listing-level ad performance tuning','Sales events & coupon strategy','Seasonal campaign planning']],
        ['Suspension & Shop Health','Keep your shop open — or get it back open.',['Suspension & appeal handling','IP complaint & policy fixes','Listing reinstatement','Star Seller monitoring']],
        ['Orders, Reviews & Support','Daily shop operations handled for you.',['Order processing & tracking','Buyer messages within 24 hours','Returns, refunds & cases','Review & feedback management']],
        ['Listing Images & Design','Photos that stop the scroll and sell the product.',['Listing photo editing','Lifestyle & mockup images','Shop visual design','Packaging & insert design']],
        ['Off-Etsy Traffic','More buyers from outside Etsy search.',['Pinterest & social promotion','Email marketing to past buyers','Seasonal content calendar','Traffic source tracking']],
        ['Audits, Pricing & Reports','Know exactly where your shop stands.',['Full Etsy shop audit','Competitor & pricing analysis','Trend & seasonal tracking','Weekly performance reports']]
      ],
      probLabel:'Etsy problems we fix',
      probTitle:'Views but no sales? Or no views at all?',
      probIntro:'Most Etsy sellers come to us with one of these. We find the cause, fix it, and then run the shop so it doesn\'t come back.',
      problems:[
        'Listings not showing up in Etsy search',
        'Getting visits and favourites, but very few orders',
        'Etsy Ads spending the budget without returning it',
        'Shop suspended, or listings removed for IP or policy',
        'Lost — or never earned — the Star Seller badge',
        'No time for messages, orders, reviews and photos'
      ],
      probCta:'Tell us your Etsy problem',
      approachTitle:'How we approach every Etsy shop',
      approach:[
        ['Audit — find what is actually wrong','Week 1','We review SEO, photos, pricing, ads and shop health.'],
        ['Fix — SEO, photos, shop health','Weeks 2–4','Listing, visual and policy issues corrected.'],
        ['Grow — Etsy Ads, sales, off-Etsy traffic','Month 2+','More visibility from inside and outside Etsy.'],
        ['Run — orders, messages & reports','Ongoing','Daily operations with weekly verified reporting.']
      ],
      approachNote:'Timeline varies by shop. You get it in writing after the free audit.',
      howTitle:'From first message to a managed Etsy shop in three steps',
      how:[
        ['Free Etsy shop audit','Share your shop link. We review SEO, photos, pricing, ads and shop health, and send you a plain-language list of what\'s holding sales back.'],
        ['Plan, price, contract','Clear scope, clear price, clear results to expect — in a written contract. Work with us directly or through Fiverr, your choice.'],
        ['We run, you verify','We handle the daily work and report weekly with real numbers from your Etsy Shop Manager stats — so you always see what changed.']
      ],
      who:{
        title:'Etsy sellers we support worldwide',
        intro:'One Etsy marketplace, many buyer countries — we set up shipping, pricing and keywords for the markets you sell into.',
        items:[
          ['US','United States',"Etsy's biggest buyer market."],
          ['UK','United Kingdom','UK shops and UK-based buyers.'],
          ['EU','Europe','Germany, France and other EU buyers.'],
          ['CA','Canada','Canadian shops and cross-border shipping.'],
          ['AU','Australia','Australian shops and buyers.'],
          ['PoD','Handmade, Vintage & POD','Every Etsy shop type, including print-on-demand.']
        ]
      },
      beyondTitle:'Selling on Amazon or eBay too?',
      beyondIntro:'We manage those platforms with the same standard — each has its own dedicated services page.',
      beyond:[
        ['amazon','#amazon-full','Amazon Account Management','PPC, listings, SEO, A+ content and reinstatements — our core service, on every Amazon marketplace.','Explore Amazon services'],
        ['ebay','#ebay-full','eBay Account Management','Store setup, listing SEO, Promoted Listings, suspension appeals and daily operations on every eBay site.','Explore eBay services']
      ],
      faqTitle:'Etsy shop management FAQ',
      faq:[
        ['What does an Etsy shop manager do?','We run the parts of your Etsy shop that take up your day: listings and Etsy SEO, Etsy Ads and sales, photos, orders and tracking, buyer messages, reviews and shop health. You keep making the products — we handle the shop and report what changed.'],
        ['My Etsy shop is suspended. Can you help?','Yes. We find the real reason behind the suspension, fix what caused it, and prepare the appeal. Contact us as early as possible — the sooner we start, the more options there usually are.'],
        ['How much does Etsy shop management cost?','It depends on your shop size and which services you need — an SEO project costs far less than full management. Start with a free Etsy shop audit and you\'ll get an exact quote and scope in writing before you commit.'],
        ['How do you improve Etsy SEO?','We research the words buyers actually search, then rebuild titles, use all 13 tags, complete every attribute and improve the photos and price so more of the people who see your listing click and buy.'],
        ['Can you help me get the Star Seller badge?','We work to keep your message replies, on-time shipping with tracking and review rating inside Etsy\'s Star Seller criteria. You also need at least five orders in the three-month review period, so after the audit we\'ll tell you honestly how close you are.'],
        ['Do you handle IP complaints and removed listings?','Yes. We review the notice, correct or remove the affected listings, and put checks in place so the same problem doesn\'t keep coming back and put your shop at risk.'],
        ['Do you require long-term contracts?','Every project runs on a written contract so both sides are protected, but there\'s no long lock-in. You can work with us directly or order through Fiverr.']
      ]
    },
    amazon:{
      key:'amazon',
      badge:'Amazon account management for sellers worldwide',
      title:'Amazon account management that works. <span class="accent">And proves it.</span>',
      desc:'Product hunting, sourcing, listings, PPC, SEO or a suspended account — whatever your Amazon problem is, one team solves it end to end.',
      cta:'Get a free Amazon account audit',
      dashTitle:'Account health monitor',dashStatus:'Watched daily',dashBadge:'Healthy account',
      dashRows:[
        ['Order Defect Rate','Target','< 1%'],['Late Shipment Rate','Target','< 4%'],['Valid Tracking Rate','Our standard','> 95%'],['Policy warnings','Checked daily','None']
      ],
      dashCaption:"Amazon's own account health standards — we keep your seller account inside them.",
      stats:[['4.63x','Average ROAS'],['21.61%','Average ACoS'],['700+','Listings reinstated'],['150K+','Units sold'],['100%','Contract-backed']],
      statsLabel:'Handled for you',
      svcTitle:'Every Amazon service your business needs, under one roof',
      svcIntro:'From product hunting to a reinstated listing — pick one service or hand us the whole account.',
      services:[
        ['Amazon FBA Virtual Assistant','Your account, fully run for you — daily operations handled end to end.',['Inventory, shipments & FBA operations','Case handling & Seller Support follow-ups','Order management & customer messages','Account health monitoring']],
        ['Amazon PPC Management','Profitable ads at scale — our managed accounts average 21.61% ACoS and 4.63x ROAS.',['Full campaign structure & launch','Bid optimization & wasted-spend cleanup','Sponsored Products, Brands & Display','Weekly performance reporting']],
        ['Listing Optimization','Listings rebuilt for rank and conversion — 700+ optimized to date.',['Title, bullets & description rewrite','Backend search terms & keyword mapping','Image stack & conversion recommendations','Competitor gap analysis']],
        ['Amazon SEO','Organic rank growth you can verify — with proof, not promises.',['Full keyword research & indexing audit','Organic rank tracking on target keywords','Before-and-after indexing report','A9-focused content strategy']],
        ['A+ Content & Brand Store','Brand assets that turn product page visitors into buyers.',['A+ / Premium A+ module design','Brand Story & Brand Store setup','Conversion-focused copywriting','Mobile-first layout design']],
        ['Listing Reinstatement','Suppressed or blocked listing? 700+ reinstated with plans of action Amazon accepts.',['Root-cause investigation','Plan of Action writing & submission','ASIN & account-level appeals','Follow-up until resolution']]
      ],
      probLabel:'Amazon problems we fix',
      probTitle:'Low sales, suppressed listings or an account at risk?',
      probIntro:'Most Amazon sellers come to us with one of these. We find the cause, fix it, and then run the account so it doesn\'t come back.',
      problems:['Account suspended or a listing suppressed','PPC spend eating profit with no clear returns','Listings indexed for the wrong keywords','Buyer messages and cases piling up','No time for inventory, shipments and restocks','No idea what is actually changing week to week'],
      probCta:'Tell us your Amazon problem',
      approachTitle:'How we approach every Amazon account',
      approach:[['Audit — find what is actually wrong','Week 1','We review PPC, listings, SEO and account health.'],['Fix — health, listings, policies','Weeks 2–4','Root causes corrected and prevented from returning.'],['Grow — PPC, SEO, conversion','Month 2+','Profitable ads and organic rank growth.'],['Run — daily operations & reports','Ongoing','Daily account work with weekly verified reporting.']],
      approachNote:'Timeline varies by account. You get it in writing after the free audit.',
      howTitle:'From first message to a managed Amazon account in three steps',
      how:[['Free account audit','Share your store link or account access. We review PPC, listings, SEO and account health.'],['Plan, price, contract','Clear scope, clear price, clear results to expect — in a written contract. Direct or through Fiverr.'],['We run, you verify','We handle the daily work and report weekly with real numbers you can check yourself.']],
      who:null,
      beyondTitle:'Selling on eBay or Etsy too?',
      beyondIntro:'We manage those platforms with the same standard — each has its own dedicated services page.',
      beyond:[['ebay','#ebay-full','eBay Account Management','Store setup, listing SEO, Promoted Listings, suspension appeals and daily operations on every eBay site.','Explore eBay services'],['etsy','#etsy-full','Etsy Shop Management','Etsy listing optimization, Etsy SEO, Etsy Ads and shop management for handmade and print-on-demand sellers.','Explore Etsy services']],
      faqTitle:'Amazon account management FAQ',
      faq:[['What does an Amazon account manager do?','We run the parts of your Amazon business that eat your time: PPC campaigns, listing optimization, keyword indexing, inventory and shipment operations, case handling, and account health monitoring.'],['How much does Amazon account management cost?','Pricing depends on catalog size and which services you need. Request a free audit and you\'ll get an exact quote with the scope in writing.'],['My listing was suppressed or blocked. Can you get it back?','In most cases, yes. We\'ve reinstated 700+ listings by identifying the real root cause and writing plans of action Amazon accepts.'],['How is fyme E-Commerce different from big Amazon agencies?','You work directly with the specialist managing your account, we only report verified numbers, and every SEO project includes before-and-after indexing data.'],['Which Amazon marketplaces do you support?','All of them — US, UK, Europe, Canada, Middle East, Australia and every other Amazon region.'],['Do you require long-term contracts?','No. All engagements are month to month. We keep clients by delivering results, not by locking them in.']]
    }
  };

  var svcIcons=[
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V7l7-4 7 4v14"/><path d="M9 21v-6h6v6"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.6-3.6"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-7-7 18-2-8-9-3z"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M8 13h8"/><path d="M8 17h5"/></svg>',
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3h5v5"/><path d="M21 3 10 14"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></svg>'
  ];

  function esc(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')}

  function platformView(key){
    var p=PLAT[key],isEtsy=key==='etsy',isAmazon=key==='amazon';
    var wm=WM[key];
    var platLabel=isAmazon?'Amazon':isEtsy?'Etsy':'eBay';
    var fullName=isAmazon?'Amazon Account':isEtsy?'Etsy Shop':'eBay Account';
    var svcSlugs=isAmazon?['fba-va','ppc','listing','seo','aplus','reinstatement']:isEtsy?['setup','seo','ads','suspension','orders','images','traffic','audit']:['setup','listing','ads','suspension','orders','pricing','audit','dropship'];
    var rows=p.dashRows.map(function(r){return '<div class="pl-dash-row"><div class="pl-dash-label">'+esc(r[0])+'</div><span class="pl-dash-tag">'+esc(r[1])+'</span><b class="pl-dash-val">'+esc(r[2])+'</b></div>'}).join('');
    var stats=p.stats.map(function(s){return '<div class="pl-stat"><span class="n">'+esc(s[0])+'</span><span class="l">'+esc(s[1])+'</span></div>'}).join('');
    var services=p.services.map(function(s,i){
      return '<div class="svc" data-reveal><span class="ic">'+(svcIcons[i%svcIcons.length])+'</span><h3>'+esc(s[0])+'</h3><p>'+esc(s[1])+'</p><ul class="inc">'+s[2].map(function(b){return '<li>'+esc(b)+'</li>'}).join('')+'</ul><a class="more" href="#'+key+'-'+(svcSlugs[i]||'full')+'">Explore service →</a></div>'
    }).join('');
    var fullSvc='<div class="svc svc-wide" data-reveal><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 7h-9"/><path d="M14 17H5"/><circle cx="17" cy="17" r="3"/><circle cx="7" cy="17" r="3"/></svg></span><div style="max-width:700px"><h3>Full '+fullName+' Management</h3><p>All '+p.services.length+' services in one engagement — one specialist team running your entire '+(isEtsy?'shop':'account')+' end to end, with weekly verified reporting.</p></div><a class="btn btn-orange" href="#'+key+'-full">Explore full management →</a></div>';
    var probs='<ul>'+p.problems.map(function(x){return '<li class="stagger-item">'+esc(x)+'</li>'}).join('')+'</ul>';
    var approach=p.approach.map(function(a,i){return '<div class="pl-approach-step" data-reveal><div class="pl-ap-num">'+(i+1)+'</div><div class="pl-ap-body"><h3>'+esc(a[0])+'</h3><p>'+esc(a[2])+'</p></div><span class="pl-ap-time">'+esc(a[1])+'</span></div>'}).join('');
    var how=p.how.map(function(h,i){return '<div class="step" data-reveal><h3>'+esc(h[0])+'</h3><p>'+esc(h[1])+'</p></div>'}).join('');
    var who=p.who?'<section><div class="wrap"><p class="eyebrow">Who we work with</p><h2>'+esc(p.who.title)+'</h2><p class="lead">'+esc(p.who.intro)+'</p><div class="markets-6">'+p.who.items.map(function(m){return '<div class="mkt" data-reveal><span class="flag">'+esc(m[0])+'</span><div><h3>'+esc(m[1])+'</h3><p>'+esc(m[2])+'</p></div></div>'}).join('')+'</div></div></section>':'';
    var beyond=p.beyond.map(function(b){return '<div class="mkt plat" data-reveal>'+WM[b[0]]+'<div><h3>'+esc(b[2])+'</h3><p>'+esc(b[3])+'</p><br><a class="btn btn-orange" href="'+b[1]+'">'+esc(b[4])+' →</a></div></div>'}).join('');
    var faq=p.faq.map(function(f){return '<details class="faq-item" data-reveal><summary>'+esc(f[0])+'<span class="pm">+</span></summary><div class="a">'+esc(f[1])+'</div></details>'}).join('');
    var dashboard=isAmazon
      ? '<div class="dash-wrap">'+
        '<div class="dash">'+
        '<div class="dash-head"><span class="t">Managed portfolio overview</span><span class="live">Live</span></div>'+
        '<div class="dash-kpis"><div class="dk"><div class="v">4.63<em>x</em></div><div class="k">Average ROAS</div></div><div class="dk"><div class="v">21.61<em>%</em></div><div class="k">Average ACoS</div></div><div class="dk"><div class="v">150K<em>+</em></div><div class="k">Units sold</div></div></div>'+
        '<div class="dash-chart"><svg viewBox="0 0 320 130" preserveAspectRatio="none" role="img" aria-label="ROAS growth chart"><defs><linearGradient id="dg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F3CA6" stop-opacity=".45"/><stop offset="1" stop-color="#1F3CA6" stop-opacity="0"/></linearGradient></defs><path d="M14 116 L90 104 L170 88 L250 62 L306 26 L306 130 L14 130 Z" fill="url(#dg)"/><path d="M14 116 L90 104 L170 88 L250 62 L306 26" fill="none" stroke="#3B63E8" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="306" cy="26" r="5" fill="#fff" stroke="#3B63E8" stroke-width="3"/></svg></div>'+
        '<div class="dash-foot"><strong>Verified client numbers</strong> — yours reported the same way.</div>'+
        '</div>'+
        '<div class="chip-float chip-a"><span class="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg></span><span><span class="cl">Client ROAS in 90 days</span><span class="cv">1.6x → 4.5x</span></span></div>'+
        '<div class="chip-float chip-b"><span class="ci"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v16a2 2 0 0 0 2 2h16"/><path d="m7 14 4-4 3 3 5-6"/></svg></span><span><span class="cl">Every project</span><span class="cv">Contract-backed</span></span></div>'+
        '</div>'
      : '<div class="pl-dash-wrap"><div class="pl-dash-top"><span>Our target for you</span><span class="pl-dash-badge"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 17.1 6.1 20.3l1.2-6.6L2.5 9l6.6-.9L12 2z"/></svg>'+esc(p.dashBadge)+'</span></div>'+
        '<div class="pl-dash"><div class="pl-dash-head"><b>'+esc(p.dashTitle)+'</b><span class="pl-dash-live"><i></i>'+esc(p.dashStatus)+'</span></div>'+rows+'</div>'+
        '<p class="pl-dash-cap">'+esc(p.dashCaption)+'</p></div>';
    return '<div class="hero sub-hero pl-hero"><div class="glow2"></div><div class="spot" id="heroSpot"></div><div class="wrap sub-hero-inner"><div class="sub-hero-grid"><div class="sub-hero-copy">'+
      '<span class="hero-badge"><span class="dot"></span>'+esc(p.badge)+'</span>'+
      '<p class="crumb"><a href="#home">Home</a> / <span>'+platLabel+'</span></p>'+
      '<h1>'+p.title+'</h1>'+
      '<p>'+esc(p.desc)+'</p>'+
      '<div class="hero-ctas"><a class="btn btn-orange shine" href="#whatsapp">'+esc(p.cta)+'</a><a class="btn btn-ghost" href="#sp-services">See all '+platLabel+' services</a></div>'+
      '<div class="hero-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F58220" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Every project on a written contract. Order directly, or through Fiverr if you prefer.</div>'+
      '</div>'+dashboard+'</div></div></div>'+
      '<section class="pl-proof"><div class="wrap"><p class="eyebrow">'+esc(p.statsLabel)+'</p><div class="pl-stats">'+stats+'</div></div></section>'+
      '<section id="sp-services"><div class="wrap"><p class="eyebrow">'+platLabel+' services</p><h2>'+esc(p.svcTitle)+'</h2><p class="lead">'+esc(p.svcIntro)+'</p><div class="svc-grid">'+services+fullSvc+'</div></div></section>'+
      '<section class="pl-problems"><div class="wrap diff-grid"><div class="diff" data-reveal><p class="eyebrow">'+esc(p.probLabel)+'</p><h2>'+esc(p.probTitle)+'</h2><p>'+esc(p.probIntro)+'</p>'+probs+'<a class="btn btn-orange shine" href="#whatsapp">'+esc(p.probCta)+'</a></div><div class="proof-card" data-reveal><h3>What happens next</h3><div class="pl-next-list"><div><span>01</span><b>Free audit</b><p>We find what is actually wrong — no guesswork.</p></div><div><span>02</span><b>Clear written plan</b><p>Scope, price and expected results before you commit.</p></div><div><span>03</span><b>We run it</b><p>Daily work handled, weekly numbers verified.</p></div></div></div></div></section>'+
      '<section class="pl-approach"><div class="wrap"><p class="eyebrow">How we approach every '+(isAmazon?'Amazon account':isEtsy?'Etsy shop':'eBay account')+'</p><h2>'+esc(p.approachTitle)+'</h2><div class="pl-approach-list">'+approach+'</div><p class="pl-approach-note">'+esc(p.approachNote)+'</p></div></section>'+
      '<section id="process"><div class="wrap"><p class="eyebrow">How it works</p><h2>'+esc(p.howTitle)+'</h2><div class="steps">'+how+'</div></div></section>'+
      who+
      '<section><div class="wrap"><p class="eyebrow">Beyond '+platLabel+'</p><h2>'+esc(p.beyondTitle)+'</h2><p class="lead">'+esc(p.beyondIntro)+'</p><div class="markets">'+beyond+'</div></div></section>'+
      '<section><div class="wrap"><p class="eyebrow">Questions, answered</p><h2>'+esc(p.faqTitle)+'</h2><div class="faq-list">'+faq+'</div></div></section>';
  }

  /* ══ Service detail pages — rich content per service ══ */
  var SD={
    'amazon-fba-va':{
      heroHead:'For sellers who are out of hours.',
      heroSub:'Inventory, shipments, cases, orders and customer messages — a dedicated virtual assistant runs your Seller Central account day to day, so you can work on the business instead of inside it.',
      cta:'Get a free account audit',cta2:'See what’s included',
      builtFor:'Your Seller Central',
      snapStats:[['10+','Tasks handled weekly'],['4+','Years in Seller Central'],['24h','Message response'],['7-day','WhatsApp support'],['100%','Contract-backed']],
      snapNote:'One assistant, one account. You always know who is working on your store.',
      incTitle:'What your Amazon FBA VA handles',
      incIntro:'Everything below is included in a full VA engagement. Need only some of it? We scope it down and price it accordingly.',
      inc:[
        ['Inventory Management','Stock levels, restock alerts, ageing inventory and removal orders so you never run out or pay long-term storage fees.'],
        ['Shipment Creation & Tracking','FBA shipment plans, labelling, box content, carrier booking and follow-up on anything stuck in receiving.'],
        ['Buyer Messages','Every buyer message answered inside Amazon’s 24-hour window, in your brand voice.'],
        ['Account Health Monitoring','Daily checks on ODR, late shipment, policy warnings and anything that could put the account at risk.'],
        ['Seller Support Cases','Cases opened, escalated and chased until they are actually resolved — not just closed.'],
        ['Returns & Reimbursements','Return reasons tracked, damaged and lost inventory claimed back from Amazon.'],
        ['Listing & Catalogue Upkeep','New listings, flat files, variation fixes and catalogue errors corrected as they appear.'],
        ['Weekly Reporting','A short weekly report: what was done, what changed, what needs your decision.']
      ],
      benTitle:'Most sellers don’t need a full agency. They need their week back.',
      benIntro:'If you are packing shipments at midnight and answering buyer messages on your phone, the problem is not strategy — it is hours. A VA gives them back without you having to hire, train or manage anyone.',
      ben:['One assistant on your account, not a rotating pool of juniors','Direct WhatsApp access — no ticket queue between you and the work','Written contract and clear scope before any access is shared','Flexible hours — part-time to start, scale up when it works'],
      benCta:'Get a free account audit',
      timeTitle:'Where your VA spends the week',
      time:[['Daily operations — inventory, orders, shipments','40%'],['Buyer messages & returns','25%'],['Cases, account health & fixes','20%'],['Listing upkeep & reporting','15%']],
      timeNote:'Typical split for a full-time engagement. Yours is set after the audit.',
      how:[
        ['Free account audit','Share read-only access or a screen recording. We review operations, account health and where your hours are going.'],
        ['Scope, price, contract','You get a task list, hours and price in writing. Nothing starts until you approve it.'],
        ['Onboard & run','We take over the agreed tasks with a written SOP, then report weekly so you always see the work.']
      ],
      relatedTitle:'Related Amazon services',
      related:['amazon-ppc','amazon-listing','amazon-seo'],
      faqTitle:'Amazon FBA VA FAQ',
      faq:[
        ['What exactly does an Amazon FBA virtual assistant do?','A VA runs the daily operations of your Seller Central account: inventory and restocks, FBA shipments, buyer messages, returns, Seller Support cases, account health checks and listing upkeep. Strategy work like PPC or SEO is handled by our specialists on those services.'],
        ['Do I have to give full account access?','No. We start with the minimum access that lets us do the agreed work — usually a user permission set inside Seller Central rather than your main login. Everything is covered by the contract.'],
        ['Can I hire a VA part-time?','Yes. Many clients start with a few hours a day covering messages and inventory, then add tasks once the routine is working.'],
        ['Which time zone do you work in?','We cover US and UK business hours and reply on WhatsApp seven days a week. Buyer messages are answered inside Amazon’s 24-hour window regardless of the day.'],
        ['How is this different from hiring a freelancer?','You get a written scope, a documented SOP for every task, a backup if your assistant is unavailable, and one point of contact who is accountable for the work.'],
        ['How do you report the work?','A short weekly report listing what was done, what changed in the account, and anything that needs your decision.']
      ],
      ctaHead:'Ready to get your week back?',
      ctaText:'Book a free account audit and we’ll show you exactly which tasks a VA should take off your hands first. No cost, no obligation.'
    },
    'ebay-setup':{
      heroHead:'That buyers trust on the first click.',
      heroSub:'Seller account, store subscription, categories, policies and a storefront that looks like a real business — set up properly once, so nothing has to be unpicked later.',
      cta:'Get a free store review',cta2:'See what’s included',
      builtFor:'Mobile buyers',
      snap:[['Live','Store categories & navigation','Structured'],['Done','Business policies','Payment, postage, returns'],['Done','Storefront design','Banner, logo, about'],['Included','Listing template','Reusable']],
      snapStats:[['3','Business policy sets'],['1','Reusable listing template'],['4+','Years on marketplaces'],['7-day','WhatsApp support'],['100%','Contract-backed']],
      snapNote:'Set up once, properly. Badly built stores cost more to fix than to build.',
      incTitle:'What store setup and design includes',
      incIntro:'Everything needed to go from an empty account to a store that is ready to list and sell.',
      inc:[
        ['Seller account setup','Account registration, verification, payment setup and store subscription chosen for your volume.'],
        ['Store categories','Custom categories and navigation so buyers can actually browse your catalogue instead of scrolling.'],
        ['Business policies','Payment, postage and returns policies built once and applied across every listing.'],
        ['Storefront design','Store banner, logo placement and About page written to build trust with first-time buyers.'],
        ['Listing template','A clean, mobile-friendly listing template you can reuse for every new product.'],
        ['Postage & handling setup','Postage services, handling time and combined-postage rules configured for your products and markets.'],
        ['Policy compliance check','Restricted items, VERO risk and listing rules checked before you start listing, not after.'],
        ['Handover documentation','A short written guide of how the store is set up, so you or your team can work in it confidently.']
      ],
      benTitle:'Most store problems start on day one.',
      benIntro:'Wrong postage settings, no business policies, missing item specifics — these are cheap to fix at setup and expensive to fix after 300 listings are live on top of them.',
      ben:['Policies set once and applied across every listing','Mobile layout checked first, because that is where buyers are','Restricted and VERO risk reviewed before listing begins','Written handover so you are never dependent on us'],
      benCta:'Get a free store review',
      timeTitle:'How a setup project runs',
      time:[['Account, subscription & verification','Days 1–2'],['Policies, postage & categories','Days 2–4'],['Storefront design & template','Days 4–6'],['Compliance check & handover','Day 7']],
      timeNote:'Typical timeline for a new store. Existing stores are usually faster.',
      how:[
        ['Free store review','Tell us what you sell and where. We map what needs setting up and what to avoid in your category.'],
        ['Build & configure','Account, policies, categories, postage and storefront built to your products and markets.'],
        ['Handover & first listings','We publish the first listings together and hand over written documentation.']
      ],
      relatedTitle:'Related eBay services',
      related:['ebay-listing','ebay-ads','ebay-orders'],
      faqTitle:'eBay Store Setup & Design FAQ',
      faq:[
        ['Do I need an eBay Store subscription?','Only if you list regularly. Below roughly a few dozen listings a month the free allowance is usually enough. We recommend a tier based on your actual volume rather than the biggest one.'],
        ['Can you set up a store in a different country?','Yes. We set up on eBay.com, eBay.co.uk, eBay.de, eBay.com.au and others, with the postage and tax settings each site requires.'],
        ['Will you list my products too?','Setup covers the store structure plus your first listings. Bulk listing work is part of our listing creation service.'],
        ['What if I already have a store?','Then this becomes a rebuild: we audit what is set up wrong, fix the policies and categories, and redesign the storefront.'],
        ['Do you need my account password?','No. We work through the permissions eBay provides, and everything is covered by the contract.'],
        ['How long does it take?','Usually about a week for a new store, depending on how quickly verification and your product information come through.']
      ],
      ctaHead:'Ready to build your eBay store properly?',
      ctaText:'Tell us what you sell and we’ll map exactly what needs setting up. No cost, no obligation.'
    },
    'ebay-listing':{
      heroHead:'Built for Cassini and for buyers.',
      heroSub:'Keyword-led titles, complete item specifics, clean descriptions and bulk uploads — listings built so eBay can rank them and buyers actually want to click them.',
      cta:'Get a free listing review',cta2:'See what’s included',
      builtFor:'Cassini & buyers',
      snapStats:[['80','Title characters used'],['100%','Item specifics filled'],['4+','Years on marketplaces'],['7-day','WhatsApp support'],['100%','Contract-backed']],
      snapNote:'Item specifics are a ranking factor — most stores leave half of them empty.',
      incTitle:'What listing creation & SEO includes',
      incIntro:'Everything needed for listings eBay can rank and buyers want to click.',
      inc:[
        ['Keyword Research','Search terms taken from eBay’s own search data and top-performing competitor listings in your category.'],
        ['Title Writing','All 80 characters used properly — main keyword first, no filler words, no keyword stuffing.'],
        ['Item Specifics','Every required and recommended specific completed, because missing specifics quietly suppress your visibility.'],
        ['Description Rewrite','A clean, mobile-first description that answers buyer questions instead of scrolling banners.'],
        ['Photo Review','What each image should show and in what order, plus what is costing you the click.'],
        ['Bulk Upload & Templates','Catalogue uploads through file exchange or bulk tools, so hundreds of listings stay consistent.'],
        ['Variation & SKU Structure','Multi-variation listings set up correctly so stock, size and colour do not fragment your sales history.'],
        ['Rank Check After Publishing','We check where your listings actually appear for the target terms once live, and adjust.']
      ],
      benTitle:'Cassini ranks what sells, not what is stuffed with keywords.',
      benIntro:'eBay’s search engine looks at click-through, conversion, item specifics, postage and seller performance. Listings are written for the buyer first and use every structured field.',
      ben:['Keyword research comes from eBay search data, not Google data','All 80 title characters and every item specific are used','Descriptions are mobile-first because most buyers are on the app','Rank is checked after publishing, not assumed'],
      benCta:'Get a free listing review',
      timeTitle:'How a listing project runs',
      time:[['Keyword & competitor research','Days 1–2'],['Titles, specifics & descriptions','Days 3–5'],['Published or bulk uploaded','Day 6'],['Rank checked & adjusted','Day 14']],
      timeNote:'Bulk catalogue projects are scheduled in batches after the audit.',
      how:[
        ['Free listing review','Send us two or three listings. We show you what is missing in the titles, specifics and photos.'],
        ['Research & write','Keyword research, then titles, item specifics and descriptions written for approval before publishing.'],
        ['Publish & check rank','Listings go live or are bulk uploaded, then we check where they appear and adjust.']
      ],
      relatedTitle:'Related eBay services',
      related:['ebay-ads','ebay-pricing','ebay-setup'],
      faqTitle:'eBay Listing Optimization FAQ',
      faq:[
        ['How is eBay SEO different from Google SEO?','eBay’s Cassini ranks on sales conversion, click-through, item specifics, postage speed and seller performance — not backlinks. A listing that gets clicks and sells will outrank a keyword-stuffed one.'],
        ['How many listings can you handle?','From a single listing to a full catalogue. Large catalogues are handled through bulk upload files and scheduled in batches.'],
        ['Do item specifics really matter?','Yes — they power eBay’s filters. If a buyer filters by a value you left blank, your listing simply does not appear, however good the title is.'],
        ['Will you rewrite my existing listings?','Yes. Rebuilding existing listings usually gives faster results than adding new ones, because they already have sales history.'],
        ['Do you guarantee first-page ranking?','No. Ranking depends on price, postage, conversion and your seller performance. We guarantee the research and the work, not eBay’s algorithm.'],
        ['Can you list on multiple eBay sites?','Yes, with separate keyword research for each site rather than copying the same listing across marketplaces.']
      ],
      ctaHead:'Ready to rebuild your eBay listings?',
      ctaText:'Send us two or three listings and we’ll show you exactly what is holding them back. No cost, no obligation.'
    },
    'ebay-ads':{
      heroHead:'Managed for sales, not impressions.',
      heroSub:'Standard and Advanced campaigns, ad rates controlled against your margin, and weekly optimisation — so your ad spend brings orders instead of quietly eating your profit.',
      cta:'Get a free ads review',cta2:'See what’s included',
      builtFor:'Your margin',
      snapStats:[['Reviewed weekly','Campaign spend'],['2','Campaign types managed'],['7-day','Spend monitoring'],['4+','Years running ads'],['100%','Contract-backed']],
      snapNote:'Ad rate is taken from your margin — so every rate change is checked against it first.',
      incTitle:'What promoted listings management includes',
      incIntro:'Both eBay ad products, managed against the numbers that actually matter — margin after ad fees, not impressions.',
      inc:[
        ['Promoted Listings Standard','Ad rates set per category and per listing, based on what the sale can actually carry.'],
        ['Promoted Listings Advanced','Keyword-level campaigns with manual bids for the products where control is worth the effort.'],
        ['Margin-First Ad Rates','Every ad rate checked against your margin before it is raised, so you are not buying loss-making sales.'],
        ['Keyword & Placement Review','Search terms reviewed weekly, with negatives and bid changes on what spends without converting.'],
        ['Campaign Structure','Listings grouped so your best sellers are not subsidising items that never convert.'],
        ['Seasonal Planning','Ad rates and budgets planned around your category’s peaks instead of reacting after they pass.'],
        ['Sales & Markdown Coordination','Promotions, markdown sales and coupons coordinated with ads so they do not compete.'],
        ['Weekly Reporting','Spend, attributed sales, ad fee percentage and what changed — in plain language, every week.']
      ],
      benTitle:'Promoted Listings is easy to switch on — and easy to lose money with.',
      benIntro:'eBay suggests an ad rate and most sellers accept it across the whole store. That rate is not calculated from your margin, and on thin-margin items it can turn a profitable sale into a loss.',
      ben:['Ad rates set from your margin, not eBay’s suggested rate','Standard and Advanced used where each actually fits','Weekly search-term review, not set-and-forget','Direct access to the person managing your campaigns'],
      benCta:'Get a free ads review',
      timeTitle:'How campaigns are optimised',
      time:[['Audit current spend & ad fees','Week 1'],['Restructure campaigns','Week 1–2'],['Rate & bid tuning','Weekly'],['Seasonal planning','Ongoing']],
      timeNote:'Timelines depend on catalogue size and how much history the account already has.',
      how:[
        ['Free ads review','We look at your current campaigns, ad fee percentage and which listings are carrying the spend.'],
        ['Restructure & set rates','Campaigns rebuilt and ad rates set against your margin, with the plan agreed in writing first.'],
        ['Optimise weekly','Search terms, rates and budgets reviewed every week, with a report so you see exactly what changed.']
      ],
      relatedTitle:'Related eBay services',
      related:['ebay-listing','ebay-pricing','ebay-audit'],
      faqTitle:'eBay Promoted Listings FAQ',
      faq:[
        ['What is the difference between Standard and Advanced?','Standard charges a percentage of the sale only when an ad leads to a sale. Advanced is cost-per-click with keyword-level control. Standard suits most catalogues; Advanced suits high-volume listings where control pays for itself.'],
        ['What ad rate should I use?','There is no single right answer — it depends on your margin and category competition. We calculate the maximum rate your margin can carry, then work within it.'],
        ['Do ads help my organic ranking?','Indirectly. Ads generate sales and click-through, and both feed the signals Cassini uses. But ads cannot fix a listing that does not convert.'],
        ['How much budget do I need?','Standard has no daily budget — you pay a fee only on attributed sales. Advanced needs a daily budget, and we usually start small while data builds.'],
        ['Can you run ads on eBay UK and eBay US?','Yes, with separate campaigns and rates for each site, since competition and fees differ.'],
        ['What do I get each week?','A report with spend, attributed sales, ad fee percentage, what changed in the campaigns and what is planned next.']
      ],
      ctaHead:'Ready to make your eBay ads profitable?',
      ctaText:'Get a free ads review — we’ll show you where your spend is going and what to fix first. No cost, no obligation.'
    },
    'etsy-ads':{
      heroHead:'Budget that turns into orders.',
      heroSub:'Etsy Ads and promotions managed against your margin — daily budgets, listing selection, sales and seasonal planning, reviewed every week.',
      cta:'Get a free ads review',cta2:'See what’s included',
      builtFor:'Your margin',
      snapStats:[['Reviewed weekly','Listing spend'],['1','Weekly optimisation cycle'],['4+','Years running ads'],['7-day','Spend monitoring'],['100%','Contract-backed']],
      snapNote:'Etsy spreads budget across listings — so we decide which ones deserve it.',
      incTitle:'What Etsy Ads & promotions includes',
      incIntro:'Etsy Ads gives you less control than other platforms, which makes the decisions that remain far more important.',
      inc:[
        ['Etsy Ads setup & budget','Daily budget set from what your margin can carry, not from Etsy’s suggested number.'],
        ['Listing selection','Ads pointed at the listings that already convert, and turned off for the ones quietly eating the budget.'],
        ['Performance review','Views, orders and revenue per advertised listing reviewed weekly, with spend moved to what works.'],
        ['Sales & coupon strategy','Run-rate sales, percentage-off events and targeted coupons for abandoned carts and past buyers.'],
        ['Seasonal planning','Budgets and promotions planned before Q4 and your category’s peaks, not after they pass.'],
        ['Creative check','Thumbnail and price checked first, because an ad on a weak first photo is just paid for scrolling.'],
        ['Offsite Ads review','Where Offsite Ads fees apply and what that does to your real margin, explained in plain numbers.'],
        ['Weekly reporting','Spend, orders, revenue and return on ad spend — plus what changed and what is planned next.']
      ],
      benTitle:'Etsy Ads is easy to switch on and hard to control.',
      benIntro:'Etsy spreads the daily budget across listings automatically. Without regular review, budget drifts toward listings that get clicks rather than listings that make money, and thin-margin items can quietly run at a loss.',
      ben:['Budget set from your margin, not Etsy’s suggestion','Advertised listings chosen deliberately and reviewed weekly','Promotions coordinated with ads instead of competing with them','Direct access to the person managing your campaigns'],
      benCta:'Get a free ads review',
      timeTitle:'How campaigns are optimised',
      time:[['Audit current spend & ROAS','Week 1'],['Listing selection & budget reset','Week 1–2'],['Weekly review & adjustment','Weekly'],['Seasonal & promotion planning','Ongoing']],
      timeNote:'Etsy Ads need a few weeks of data before changes can be judged fairly.',
      how:[
        ['Free ads review','We look at your current spend, which listings are consuming it, and what it is returning.'],
        ['Reset & plan','Budget and listing selection reset against your margin, with the plan agreed in writing first.'],
        ['Optimise weekly','Spend reviewed every week and moved to what converts, with a report so you see what changed.']
      ],
      relatedTitle:'Related Etsy services',
      related:['etsy-seo','etsy-images','etsy-audit'],
      faqTitle:'Etsy Ads & Promotions FAQ',
      faq:[
        ['How much should I spend on Etsy Ads?','Enough to gather data without risking cash flow — many shops start around a few dollars a day. The right number comes from your margin per order, which we model first.'],
        ['Why is my ROAS low?','Usually the listing, not the ad. Weak first photo, uncompetitive price or thin reviews stop the conversion after the click. We check those before raising budget.'],
        ['What are Offsite Ads and can I turn them off?','Etsy advertises your listings on external platforms and charges a fee when they lead to a sale. Above a certain revenue threshold participation is mandatory. We factor the fee into your pricing.'],
        ['Do ads help my organic ranking?','Indirectly. Ads create views, favourites and sales, and those signals feed listing quality score — but ads cannot rescue a listing that does not convert.'],
        ['Are sales and coupons better than ads?','Often, especially for repeat buyers and abandoned carts. Both are cheaper than ads for warm traffic, which is why we plan them together.'],
        ['What do I get each week?','A report with spend, orders, revenue, return on ad spend, what changed and what is planned next.']
      ],
      ctaHead:'Ready to make your Etsy Ads profitable?',
      ctaText:'Get a free ads review — we’ll show you where your budget is going and what to fix first. No cost, no obligation.'
    }
  };

  /* Unique hero leaderboard per service — built from the reference site */
  var SDASH={
    'amazon-fba-va':{
      top:'Our target for you',badge:'Live',title:'A typical week with your VA',live:'Watched every day',
      rows:[['Inventory & restock checks','Daily','Every SKU'],['Shipment plans & FBA issues','As needed','Same day'],['Seller Support cases','Opened & chased','Until closed'],['Buyer messages','Within 24h','Every message']],
      cap:'One assistant, one account. You always know who is working on your store.'
    },
    'amazon-ppc':{
      top:'What we watch daily',badge:'Profitable ads',title:'PPC performance monitor',live:'Watched daily',
      rows:[['Average ACoS','Our target','21.61%'],['Average ROAS','Our target','4.63x'],['Wasted spend','Cleaned weekly','Ongoing'],['Campaign structure','Optimised','Weekly']],
      cap:'Lower ACoS, profitable ad scaling — verified numbers every week.'
    },
    'amazon-listing':{
      top:'What every listing gets',badge:'Live',title:'Listing quality monitor',live:'Checked per listing',
      rows:[['Title & bullets','Rewritten','Keyword-led'],['Backend keywords','Mapped','Complete'],['Image stack','Reviewed','Recommended'],['Conversion rate','Tracked','Before / after']],
      cap:'700+ listings rebuilt for rank and conversion.'
    },
    'amazon-seo':{
      top:'What we prove',badge:'Indexing report',title:'Keyword index monitor',live:'Tracked weekly',
      rows:[['Target keywords','Indexed','Verified'],['Organic rank','Tracked','Weekly'],['Before / after report','Included','Every project'],['A9 content strategy','Applied','Ongoing']],
      cap:'Organic rank growth you can verify — with proof, not promises.'
    },
    'amazon-aplus':{
      top:'What we build',badge:'Brand ready',title:'Brand asset monitor',live:'Checked per module',
      rows:[['A+ / Premium A+ modules','Designed','Mobile-first'],['Brand Story','Written','Included'],['Brand Store','Set up','Live'],['Conversion copy','Tested','Ongoing']],
      cap:'Brand assets that turn product page visitors into buyers.'
    },
    'amazon-reinstatement':{
      top:'Our target for you',badge:'700+ restored',title:'Reinstatement tracker',live:'Followed daily',
      rows:[['Root cause','Investigated','Found'],['Plan of Action','Written','Amazon format'],['Appeal submitted','Tracked','Until resolved'],['Listing status','Monitored','Restored']],
      cap:'Suppressed or blocked listing? 700+ reinstated with plans Amazon accepts.'
    },
    'ebay-setup':{
      top:'Our target for you',badge:'Store ready',title:'Setup snapshot',live:'Built for: Mobile buyers',
      rows:[['Store categories & navigation','Structured','Live'],['Business policies','Payment, postage, returns','Done'],['Storefront design','Banner, logo, about','Done'],['Listing template','Reusable','Included']],
      cap:'Set up once, properly. Badly built stores cost more to fix than to build.'
    },
    'ebay-listing':{
      top:'What every listing gets',badge:'Live',title:'Listing quality monitor',live:'Filled on every listing',
      rows:[['Title','80 characters','Keyword-led'],['Item specifics','All required','100% complete'],['Description','Mobile-friendly','Rewritten'],['Photos','Reviewed','Recommendations']],
      cap:'Item specifics are a ranking factor — most stores leave half of them empty.'
    },
    'ebay-ads':{
      top:'Checked before bidding',badge:'Your margin',title:'Campaign control',live:'How campaigns are managed',
      rows:[['Promoted Listings Standard','Ad rate tuned','Per category'],['Promoted Listings Advanced','Keyword bids','Managed'],['Wasted spend review','Every week','Ongoing'],['Margin check','Before ad rate','Every change']],
      cap:'Ad rate is taken from your margin — so every rate change is checked against it first.'
    },
    'ebay-suspension':{
      top:'Our target for you',badge:'Account health',title:'Seller health monitor',live:'Watched daily',
      rows:[['Transaction defect rate','Top Rated limit','≤ 0.5%'],['Late shipment rate','Top Rated limit','≤ 3%'],['Cases closed without resolution','Top Rated limit','≤ 0.3%'],['Tracking uploaded on time','Our standard','Every order']],
      cap:"eBay's own seller standards — we keep your account inside them."
    },
    'ebay-orders':{
      top:'Run for you',badge:'On time',title:'Daily operations monitor',live:'Checked daily',
      rows:[['Orders processed','Same day','Daily'],['Tracking uploaded','Every order','100%'],['Buyer messages','Within 24h','Answered'],['Stock sync','Daily','Verified']],
      cap:'Daily operations handled so nothing slips while you focus on sourcing.'
    },
    'ebay-pricing':{
      top:'Protected for you',badge:'Your margin',title:'Pricing monitor',live:'Tracked weekly',
      rows:[['Competitor prices','Tracked','Weekly'],['Repricing rules','Margin-safe','Applied'],['Sell-through rate','Monitored','Ongoing'],['Fee calculation','Every listing','Included']],
      cap:'Win Best Match without racing your margin to the bottom.'
    },
    'ebay-audit':{
      top:'What we review',badge:'Full audit',title:'Store audit monitor',live:'Every section',
      rows:[['Listing quality','Titles & specifics','Checked'],['Seller health','All standards','Reviewed'],['Ads & pricing','Spend & margin','Analysed'],['Weekly reports','Plain language','Included']],
      cap:'A clear picture of your store every week — with a prioritised fix list.'
    },
    'ebay-dropship':{
      top:'Built for you',badge:'Policy-safe',title:'Dropship compliance',live:'Checked before listing',
      rows:[['Supplier vetting','Compliant','Verified'],['Listing workflow','Policy-safe','Applied'],['Order sync','Automated','Running'],['Scaling limits','Account-safe','Set']],
      cap:'Compliant, account-safe scaling — nothing that puts your store at risk.'
    },
    'etsy-setup':{
      top:'Our target for you',badge:'Shop ready',title:'Setup snapshot',live:'Built for: Mobile buyers',
      rows:[['Shop sections & navigation','Structured','Live'],['Policies & shipping','Payments, returns','Done'],['Banner & About page','Branding','Done'],['Listing template','Reusable','Included']],
      cap:'Set up once, properly. A shop that looks trusted from the first visit.'
    },
    'etsy-seo':{
      top:'What every listing gets',badge:'Live',title:'Listing quality monitor',live:'Filled on every listing',
      rows:[['Title','Keyword-led','Written'],['Tags','All 13','100% used'],['Attributes','Every field','Completed'],['Photos','Reviewed','Recommendations']],
      cap:'Etsy rewards listings that convert — we work on both search and click-through.'
    },
    'etsy-ads':{
      top:'Checked before bidding',badge:'Your margin',title:'Ads & promotions control',live:'How campaigns are managed',
      rows:[['Etsy Ads','Daily budget','Managed'],['Listing-level tuning','Per listing','Weekly'],['Sales & coupons','Coordinated','Planned'],['Return on ads','Tracked','Weekly']],
      cap:'Ad budget that turns into orders, not just views.'
    },
    'etsy-suspension':{
      top:'Our target for you',badge:'Shop health',title:'Star Seller monitor',live:'Watched daily',
      rows:[['First messages answered in 24h','Star Seller ≥ 95%','≥ 95%'],['Orders shipped on time, with tracking','Star Seller ≥ 95%','≥ 95%'],['Average review rating','Star Seller ≥ 4.8','≥ 4.8'],['Orders in the 3-month review period','Star Seller 5+','5+']],
      cap:"Etsy's own Star Seller criteria — we keep your shop inside them."
    },
    'etsy-orders':{
      top:'Run for you',badge:'Within 24h',title:'Daily shop operations',live:'Checked daily',
      rows:[['Orders processed','Same day','Daily'],['Buyer messages','Within 24 hours','Answered'],['Reviews & feedback','Monitored','Responded'],['Returns & cases','Handled','Daily']],
      cap:'Daily shop operations handled so you can focus on making your products.'
    },
    'etsy-images':{
      top:'What every listing gets',badge:'Click-ready',title:'Visual quality monitor',live:'Reviewed per listing',
      rows:[['Listing photos','Edited','Mobile-first'],['Lifestyle & mockups','Created','Included'],['Thumbnail','Optimised','Checked'],['Shop visuals','Consistent','Applied']],
      cap:'Photos that stop the scroll and sell the product.'
    },
    'etsy-traffic':{
      top:'Built for you',badge:'Off-Etsy',title:'Traffic source monitor',live:'Tracked weekly',
      rows:[['Pinterest pins & boards','Published','Weekly'],['Social content','Product-led','Scheduled'],['Email campaigns','To past buyers','Planned'],['Traffic sources','Tracked','Weekly']],
      cap:'More buyers from outside Etsy search — tracked so you see what works.'
    },
    'etsy-audit':{
      top:'What we review',badge:'Full audit',title:'Shop audit monitor',live:'Every section',
      rows:[['Listing & SEO','Tags & attributes','Checked'],['Shop health','Star Seller','Reviewed'],['Pricing & trends','Competitors','Analysed'],['Weekly reports','Plain language','Included']],
      cap:'Know exactly where your shop stands — with a prioritised fix list.'
    }
  };

  function detailFor(slug){
    var s=D[slug],g=G[s[1]]||'Company',isEtsy=s[1]==='etsy',isAmazon=s[1]==='amazon';
    var d=SD[slug]||{};
    var platName=isEtsy?'Etsy':isAmazon?'Amazon':'eBay';
    var short=s[2].replace(/^(Amazon|eBay|Etsy)\s*/i,'');
    return {
      s:s,g:g,plat:platName,short:short,
      heroHead:d.heroHead||'Built to work from day one.',
      heroSub:d.heroSub||s[3],
      cta:d.cta||'Get a free audit',cta2:d.cta2||'See all services',
      builtFor:d.builtFor||(isEtsy?'Etsy buyers':isAmazon?'Ready-to-buy shoppers':'Today’s buyers'),
      snap:d.snap||[
        ['Included',short,'In this service'],
        ['Done','Strategy & setup','Verified'],
        ['Weekly','Progress reporting','Verified'],
        ['Direct','Your account manager','On WhatsApp']
      ],
      snapStats:d.snapStats||[['4+','Years hands-on marketplaces'],['7-day','WhatsApp support'],['100%','Contract-backed projects'],['1','Accountable team']],
      snapNote:d.snapNote||'Done properly once — so nothing has to be unpicked later.',
      incTitle:d.incTitle||('What '+short.toLowerCase()+' includes'),
      incIntro:d.incIntro||('Everything handled end to end, with verified reporting.'),
      inc:d.inc||(s[4]||[]).map(function(b){return [b,'Handled by a specialist and reported back with real numbers.']}),
      benTitle:d.benTitle||('Most '+platName+' problems start with the basics.'),
      benIntro:d.benIntro||('We fix the root cause first so the same issue does not come back after you have scaled.'),
      ben:d.ben||['One accountable specialist, not a rotating team','Only verified numbers in every report','Written scope before any work begins','Month-to-month — no long-term lock-in'],
      benCta:d.benCta||'Get a free audit',
      timeTitle:d.timeTitle||('How this project runs'),
      time:d.time||[['Audit & scope','Week 1'],['Build & fix','Weeks 2–4'],['Optimize & grow','Month 2+'],['Run & report','Ongoing']],
      timeNote:d.timeNote||'Timeline varies by account. You get it in writing after the free audit.',
      how:d.how||[
        ['Free '+platName+' audit','Share your store link. We review the relevant areas and send you a plain-language list of what to fix first.'],
        ['Plan, price, contract','Clear scope, clear price, clear results to expect — in a written contract. Direct or through Fiverr, your choice.'],
        ['We run, you verify','We handle the daily work and report weekly with real numbers from your Seller Hub — so you always see what changed.']
      ],
      relatedTitle:d.relatedTitle||('Related '+platName+' services'),
      related:d.related||S.filter(function(x){return x[1]===s[1]&&x[0]!==slug&&x[4]}).slice(0,3).map(function(x){return x[0]}),
      faqTitle:d.faqTitle||(short+' FAQ'),
      faq:d.faq||[
        ['What does this service include?',s[3]+' Every engagement starts with a written scope so you know exactly what is covered.'],
        ['How much does it cost?','It depends on catalog size and what you need. Request a free audit and you will get an exact quote and scope in writing before you commit.'],
        ['How soon will I see results?','Most clients see measurable changes within the first month. Timeline varies by account and you get it in writing after the free audit.'],
        ['Do you require long-term contracts?','No. All engagements are month to month. We keep clients by delivering results, not by locking them in.'],
        ['Will I work directly with the specialist?','Yes. You deal directly with the person doing the work, with replies on WhatsApp within a few hours seven days a week.'],
        ['How do I get started?','Click “Get a free audit”, share your store link, and we will send back a plain-language summary of what we would fix first.']
      ],
      ctaHead:d.ctaHead||('Ready to grow your '+platName+' business?'),
      ctaText:d.ctaText||('Get a free audit — we will show you exactly where your account is leaking money and what we would fix first. No cost, no obligation.')
    };
  }

  function dashHTML(cfg){
    var rows=cfg.rows.map(function(r){return '<div class="pl-dash-row"><div class="pl-dash-label">'+esc(r[0])+'</div><span class="pl-dash-tag">'+esc(r[1])+'</span><b class="pl-dash-val">'+esc(r[2])+'</b></div>'}).join('');
    return '<div class="pl-dash-wrap"><div class="pl-dash-top"><span>'+esc(cfg.top)+'</span><span class="pl-dash-badge"><svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12 2l2.9 6.1 6.6.9-4.8 4.7 1.2 6.6L12 17.1 6.1 20.3l1.2-6.6L2.5 9l6.6-.9L12 2z"/></svg>'+esc(cfg.badge)+'</span></div>'+
      '<div class="pl-dash"><div class="pl-dash-head"><b>'+esc(cfg.title)+'</b><span class="pl-dash-live"><i></i>'+esc(cfg.live)+'</span></div>'+rows+'</div>'+
      '<p class="pl-dash-cap">'+esc(cfg.cap)+'</p></div>';
  }

  function platDashHTML(key){
    var p=PLAT[key];
    if(!p)return '';
    return dashHTML({top:'Our target for you',badge:p.dashBadge,title:p.dashTitle,live:p.dashStatus,rows:p.dashRows,cap:p.dashCaption});
  }

  function serviceView(slug){
    var d=detailFor(slug),s=d.s,wm=WM[s[1]]||WM.amazon,wmClass='wm-'+s[1];
    var crumb='<p class="crumb"><a href="#home">Home</a> / <a href="#'+s[1]+'-full">'+esc(d.plat)+'</a> / <span>'+esc(s[2])+'</span></p>';
    var snapRows=d.snap.map(function(r){return '<div class="sd-snap-row"><span class="sd-snap-badge">'+esc(r[0])+'</span><b>'+esc(r[1])+'</b><em>'+esc(r[2])+'</em></div>'}).join('');
    var snapStats=d.snapStats.map(function(x){return '<div class="sd-stat"><span class="n">'+esc(x[0])+'</span><span class="l">'+esc(x[1])+'</span></div>'}).join('');
    var inc=d.inc.map(function(x,i){return '<div class="svc" data-reveal><span class="sd-inc-num">'+(i+1)+'</span><h3>'+esc(x[0])+'</h3><p>'+esc(x[1])+'</p></div>'}).join('');
    var ben='<ul>'+d.ben.map(function(x){return '<li class="stagger-item">'+esc(x)+'</li>'}).join('')+'</ul>';
    var time=d.time.map(function(t,i){return '<div class="sd-time" data-reveal><span class="sd-time-num">'+(i+1)+'</span><div><h3>'+esc(t[0])+'</h3><p class="sd-time-when">'+esc(t[1])+'</p></div></div>'}).join('');
    var how=d.how.map(function(h,i){return '<div class="step" data-reveal><h3>'+esc(h[0])+'</h3><p>'+esc(h[1])+'</p></div>'}).join('');
    var rel=d.related.filter(function(k){return D[k]}).map(function(k){return '<a class="svc" href="#'+k+'"><h3>'+esc(D[k][2])+'</h3><p>'+esc(D[k][3])+'</p><span class="more">Learn more →</span></a>'}).join('');
    var faq=d.faq.map(function(f){return '<details class="faq-item" data-reveal><summary>'+esc(f[0])+'<span class="pm">+</span></summary><div class="a">'+esc(f[1])+'</div></details>'}).join('');
    return '<div class="hero sub-hero sd-hero"><div class="glow2"></div><div class="wrap sub-hero-inner"><div class="sub-hero-grid"><div class="sub-hero-copy">'+
      '<span class="hero-badge"><span class="dot"></span>'+esc(d.plat)+'</span>'+crumb+
      '<h1>'+esc(s[2])+'</h1><p class="sd-hero-sub">'+esc(d.heroSub)+'</p>'+
      '<div class="hero-ctas"><a class="btn btn-orange shine" href="#whatsapp">'+esc(d.cta)+'</a><a class="btn btn-ghost" href="#sp-services">'+esc(d.cta2)+'</a></div>'+
      '<div class="hero-note"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F58220" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>Every project on a written contract. Order directly, or through Fiverr if you prefer.</div>'+
      '</div><div class="sd-hero-dash">'+(SDASH[slug]?dashHTML(SDASH[slug]):(PLAT[s[1]]?platDashHTML(s[1]):'<div class="sd-snap-grid"><div class="sd-snap-card"><div class="sd-snap-head"><b>Setup snapshot</b><span>Built for: '+esc(d.builtFor)+'</span></div>'+snapRows+'</div><div class="sd-stats">'+snapStats+'</div></div><p class="sd-snap-note">'+esc(d.snapNote)+'</p>'))+'</div></div></div></div>'+
      '<section id="sp-services"><div class="wrap"><p class="eyebrow">'+esc(d.plat)+' services</p><h2>'+esc(d.incTitle)+'</h2><p class="lead">'+esc(d.incIntro)+'</p><div class="svc-grid">'+inc+'</div></div></section>'+
      '<section class="sd-ben"><div class="wrap diff-grid"><div class="diff" data-reveal><p class="eyebrow">Why sellers choose us</p><h2>'+esc(d.benTitle)+'</h2><p>'+esc(d.benIntro)+'</p>'+ben+'<a class="btn btn-orange shine" href="#whatsapp">'+esc(d.benCta)+'</a></div>'+
      '<div class="proof-card" data-reveal><h3>What you get</h3><div class="pl-next-list"><div><span>01</span><b>Direct access</b><p>The specialist doing your work, on WhatsApp.</p></div><div><span>02</span><b>Verified numbers</b><p>Every claim backed by real data from your account.</p></div><div><span>03</span><b>Written scope</b><p>Clear price and deliverables before you commit.</p></div></div></div></div></section>'+
      '<section class="sd-time-sec"><div class="wrap"><p class="eyebrow">Process</p><h2>'+esc(d.timeTitle)+'</h2><div class="sd-times">'+time+'</div><p class="sd-time-note">'+esc(d.timeNote)+'</p></div></section>'+
      '<section id="process"><div class="wrap"><p class="eyebrow">How it works</p><h2>From first message to done <span class="grad-teal">in three steps</span></h2><div class="steps">'+how+'</div></div></section>'+
      '<section><div class="wrap"><p class="eyebrow">Works well with</p><h2>'+esc(d.relatedTitle)+'</h2><p class="lead">Most clients combine two or three services — the same account data feeds all of them.</p><div class="svc-grid">'+rel+'</div></div></section>'+
      '<section><div class="wrap"><p class="eyebrow">Questions, answered</p><h2>'+esc(d.faqTitle)+'</h2><div class="faq-list">'+faq+'</div></div></section>'+
      '<section class="sd-cta"><div class="wrap"><h2>'+esc(d.ctaHead)+'</h2><p>'+esc(d.ctaText)+'</p><div class="row"><a class="btn btn-orange shine" href="#whatsapp">Message us on WhatsApp</a><a class="btn btn-ghost" href="mailto:rehmanshakoor0@gmail.com">Email us</a></div></div></section>';
  }

  function view(slug){
    var s=D[slug],g=G[s[1]]||'Company',inc,rel='',steps='';
    var others=S.filter(function(x){return x[1]===s[1]&&x[0]!==slug&&x[4]});
    var wm=WM[s[1]]||WM.amazon;
    var wmClass='wm-'+s[1];
    if(s[4]){
      inc=s[4].map(function(b){return '<div class="svc"><h3><span class="ck">&#10003;</span>'+b+'</h3></div>'}).join('');
      if(s[1]!=='co')rel='<section><div class="wrap"><p class="eyebrow">More '+g+' services</p><h2>More '+g+' services</h2><div class="svc-grid">'+others.slice(0,3).map(function(x){return '<a class="svc" href="#'+x[0]+'"><h3>'+x[2]+'</h3><p>'+x[3]+'</p><span class="more">Learn more →</span></a>'}).join('')+'</div></div></section>'
      else inc=others.map(function(x){return '<a class="svc" href="#'+x[0]+'"><h3>'+x[2]+'</h3><p>'+x[3]+'</p><span class="more">Learn more →</span></a>'}).join('');
    }
    else{
      /* "full management" pages have no bullet list — show every sibling service instead */
      inc=others.map(function(x){return '<a class="svc" href="#'+x[0]+'"><h3>'+x[2]+'</h3><p>'+x[3]+'</p><span class="more">Learn more →</span></a>'}).join('');
      rel='<section><div class="wrap"><p class="eyebrow">One engagement</p><h2>Everything runs under <span class="grad-teal">one written scope</span></h2><p class="lead">No hand-offs between agencies, no duplicated work, no monthly surprise invoices. You get a single accountable team and one weekly report covering every service above.</p><div class="steps"><div class="step"><h3>Free audit</h3><p>We review your '+g+' account end to end and send a plain-language summary of what is leaking money.</p></div><div class="step"><h3>Plan and pricing</h3><p>You get a written scope, a fixed price and the results we commit to — before you commit to anything.</p></div><div class="step"><h3>We run, you verify</h3><p>We do the daily work and report weekly with real numbers you can check yourself.</p></div></div></div></section>';
    }
    if(s[1]!=='co')steps='<section id="process"><div class="wrap"><p class="eyebrow">How it works</p><h2>How it works</h2><div class="steps"><div class="step"><h3>Free audit</h3><p>We review your '+g+' account and send a plain-language summary of what to fix first.</p></div><div class="step"><h3>Plan and pricing</h3><p>You get a written scope, price and expected results — no surprises.</p></div><div class="step"><h3>We run, you verify</h3><p>We do the work and report weekly with real numbers.</p></div></div></div></section>';
    var crumb=(s[1]==='co')
      ? '<p class="crumb"><a href="#home">Home</a> / <span>'+s[2]+'</span></p>'
      : '<p class="crumb"><a href="#home">Home</a> / <a href="#'+s[1]+'-full">'+g+'</a> / <span>'+s[2]+'</span></p>';
    return '<div class="hero sub-hero"><div class="wrap sub-hero-inner"><div class="sub-hero-grid"><div class="sub-hero-copy"><div class="sub-hero-logo">'+wm+'</div>'+crumb+'<h1>'+s[2]+'</h1><p>'+s[3]+'</p><div class="hero-ctas"><a class="btn btn-orange shine" href="#whatsapp">Get a free audit</a><a class="btn btn-ghost" href="#sp-services">See all services</a></div></div><div class="brand-mark '+wmClass+'"><div class="bm-glow"></div><div class="bm-ring"></div>'+wm+'</div></div></div></div><section id="sp-services"><div class="wrap"><p class="eyebrow">What&rsquo;s included</p><h2>'+(s[5]||'What’s included')+'</h2><div class="svc-grid">'+inc+'</div></div></section>'+steps+rel
  }

  /* ══ Scroll reveal + counters (smooth engine) ══ */
  var io=new IntersectionObserver(function(es){
    es.forEach(function(e){
      if(!e.isIntersecting)return;
      var t=e.target;
      io.unobserve(t);
      if(t.dataset.count!==undefined){count(t);return}
      t.classList.add('show');
      /* animate any progress bars inside */
      t.querySelectorAll&&t.querySelectorAll('.fill').forEach(function(f){
        setTimeout(function(){f.style.width=f.getAttribute('data-w')||'0%'},160)
      });
      if(t.classList.contains('fill')){
        setTimeout(function(){t.style.width=t.getAttribute('data-w')||'0%'},160)
      }
      /* stagger children marked as .stagger-item */
      t.querySelectorAll&&t.querySelectorAll('.stagger-item').forEach(function(c,i){
        setTimeout(function(){c.classList.add('show')},i*90)
      });
      setTimeout(function(){t.classList.remove('rv')},1200)
    })
  },{threshold:.12,rootMargin:'0px 0px -8% 0px'});

  /* Animated counter */
  function count(el){
    var txt=el.textContent.trim();
    if(el.dataset.count&&el.dataset.suffix){
      var target=parseFloat(el.dataset.count),suffix=el.dataset.suffix,t0;
      function f(t){t0=t0||t;var p=Math.min((t-t0)/1200,1),v=target*(1-Math.pow(1-p,3));el.textContent=v.toFixed(1)+'x'+suffix.split('x')[1]||suffix;if(p<1)requestAnimationFrame(f)}
      requestAnimationFrame(f);return;
    }
    var m=txt.match(/^([\d,.]+)(.*)$/);if(!m)return;
    var raw=m[1],dec=(raw.split('.')[1]||'').length,to=parseFloat(raw.replace(/,/g,'')),suf=m[2],comma=raw.indexOf(',')>-1,t0;
    function f(t){t0=t0||t;var p=Math.min((t-t0)/1500,1),v=to*(1-Math.pow(1-p,3));el.textContent=(comma?Math.round(v).toLocaleString('en-US'):v.toFixed(dec))+suf;if(p<1)requestAnimationFrame(f)}
    requestAnimationFrame(f);
  }

  /* Smooth scroll with header offset — custom easing so long jumps stay snappy */
  window.smoothTo=function(hash,offset){
    var target=hash&&hash.length>1?document.getElementById(hash.slice(1)):null;
    if(!target){window.scrollTo(0,0);return}
    offset=offset||104;
    var startY=window.scrollY||window.pageYOffset||0;
    var raw=target.getBoundingClientRect().top+startY-offset;
    var maxY=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    var endY=Math.max(0,Math.min(raw,maxY));
    var dist=endY-startY;
    if(Math.abs(dist)<2){window.scrollTo(0,endY);return}
    var dur=Math.min(1100,Math.max(450,Math.abs(dist)*0.3));
    var root=document.documentElement;
    var prev=root.style.scrollBehavior;
    root.style.scrollBehavior='auto';   /* bypass CSS smooth so the rAF loop actually moves */
    var t0=null;
    function step(t){
      if(t0===null)t0=t;
      var p=Math.min((t-t0)/dur,1);
      var e=p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2;
      root.scrollTop=Math.round(startY+dist*e);
      if(p<1)requestAnimationFrame(step);
      else{root.scrollTop=endY;root.style.scrollBehavior=prev}
    }
    requestAnimationFrame(step);
  };

  /* Stagger reveal with directional variants */
  function reveal(root){
    var els=root.querySelectorAll('.svc,.step,.stat,.mkt,.test,.faq-item,.mb,[data-reveal]');
    els.forEach(function(el,i){
      var inRow=el.parentElement&&el.parentElement.classList.contains('svc-grid');
      el.classList.add('rv');
      if(inRow){
        var col=Array.prototype.indexOf.call(el.parentElement.children,el);
        el.classList.add('rv-scale');
        el.style.setProperty('--d',(col%4)*85+'ms');
      }else{
        el.style.setProperty('--d',(i%5)*70+'ms');
      }
      io.observe(el)
    });
    /* headings get their own sweep animation */
    root.querySelectorAll('h2').forEach(function(h,i){
      h.classList.add('rv');
      h.style.setProperty('--d',(i%3)*100+'ms');
      io.observe(h)
    });
    /* progress bars animate when their card reveals */
    root.querySelectorAll('.mb').forEach(function(m){
      io.observe(m)
    });
    /* stat numbers get counters */
    root.querySelectorAll('.stat .n').forEach(function(el){
      var txt=el.textContent.trim();
      if(/^[\d]/.test(txt)){el.dataset.count=1;io.observe(el)}
    });
  }

  /* Router */
  function route(){
    var h=location.hash.slice(1);
    var nav=document.getElementById('nav');
    nav.classList.remove('open');
    var menu=document.querySelector('.menu');
    if(menu)menu.classList.remove('open');
    /* the shared WhatsApp CTA copy adapts to the platform being viewed */
    var ct=document.getElementById('ctaTitle'),cx=document.getElementById('ctaText');
    if(ct&&cx){
      if(D[h]&&D[h][1]!=='co'){
        var gn=G[D[h][1]];
        ct.innerHTML='Ready to grow your <span class="grad-teal">'+gn+' business?</span>';
        cx.textContent='Get a free '+gn+' account audit — we\'ll show you exactly where your store is leaking money and what we\'d fix first. No cost, no obligation, any marketplace.';
      }else if(D[h]){
        ct.innerHTML='Ready to grow your <span class="grad-teal">marketplace business?</span>';
        cx.textContent="Get a free account audit — we'll show you exactly where your store is leaking money and what we'd fix first. No cost, no obligation.";
      }else{
        ct.innerHTML='Ready to grow your <span class="grad-teal">eBay store?</span>';
        cx.textContent="Get a free eBay store audit — we'll show you exactly where your store is leaking sales and what we'd fix first. No cost, no obligation, any marketplace.";
      }
    }
    if(D[h]){
      pg.innerHTML=(h==='amazon-full'||h==='ebay-full'||h==='etsy-full')?platformView(h.split('-')[0])
        :(D[h]&&D[h][4]?serviceView(h):view(h));
      home.hidden=true;
      pg.hidden=false;
      window.scrollTo(0,0);
      pg.classList.remove('in');
      void pg.offsetWidth;
      pg.classList.add('in');
      document.title=D[h][2].replace(/&/g,'&')+' — fyme E-Commerce';
      reveal(pg)
    }else{
      pg.hidden=true;
      home.hidden=false;
      document.title='fyme E-Commerce — eBay, Amazon & Etsy Account Management';
      var el=h&&document.getElementById(h);
      if(el)setTimeout(function(){window.smoothTo('#'+h)},40);
      else window.scrollTo(0,0)
    }
  }

  /* Setup dropdown links */
  var dd=[grp.ebay,grp.amazon,grp.etsy];
  document.querySelectorAll('.mega').forEach(function(d,i){
    d.querySelectorAll('a').forEach(function(a,j){a.setAttribute('href','#'+dd[i][j])})
  });
  document.querySelectorAll('nav ul.nav-links>li>a').forEach(function(a){
    var nav=a.getAttribute('data-nav');
    if(nav)a.href='#'+nav;
  });

  /* Footer links */
  var fm={'Amazon FBA VA':'amazon-fba-va','PPC Management':'amazon-ppc','Listing Optimization':'amazon-listing','Amazon SEO':'amazon-seo','A+ Content':'amazon-aplus','Listing Reinstatement':'amazon-reinstatement','eBay Management':'ebay-full','Etsy Management':'etsy-full','About':'about','Blog':'blog'};
  document.querySelectorAll('footer a').forEach(function(a){
    var k=fm[a.textContent.trim()];
    if(k)a.href='#'+k
  });

  /* Reveal home */
  reveal(home);

  /* Scroll progress + header state + parallax + active nav */
  var pbar=document.getElementById('progressBar');
  var hdr=document.getElementById('header');
  var stb=document.getElementById('scrollTop');
  var heroLeft=document.querySelector('.hero-left');
  var heroRight=document.querySelector('.hero-right');
  var ticking=false;
  function onScroll(){
    var st=window.scrollY;
    var dh=document.documentElement.scrollHeight-window.innerHeight;
    var pct=dh>0?(st/dh*100):0;
    pbar.style.width=pct+'%';
    if(st>40){hdr.classList.add('scrolled')}else{hdr.classList.remove('scrolled')}
    if(st>400){stb.classList.add('show')}else{stb.classList.remove('show')}
    /* hero parallax */
    if(st<900&&!home.hidden){
      if(heroLeft)heroLeft.style.transform='translate3d(0,'+(st*0.09).toFixed(1)+'px,0)';
      if(heroRight)heroRight.style.transform='translate3d(0,'+(st*-0.05).toFixed(1)+'px,0)';
    }
    /* active nav link */
    var links=document.querySelectorAll('nav ul.nav-links>li>a');
    var current='';
    var secs=document.querySelectorAll('main#home section[id]');
    secs.forEach(function(s){
      if(s.getBoundingClientRect().top<=140)current=s.id
    });
    links.forEach(function(a){
      var href=a.getAttribute('href')||'';
      a.classList.toggle('active',href==='#'+current);
    });
    ticking=false;
  }
  window.addEventListener('scroll',function(){
    if(!ticking){ticking=true;requestAnimationFrame(onScroll)}
  },{passive:true});
  stb.addEventListener('click',function(){window.scrollTo({top:0,behavior:'smooth'})});

  /* Cursor-follow glow on service cards */
  document.addEventListener('pointermove',function(e){
    var card=e.target.closest&&e.target.closest('.svc');
    if(!card)return;
    var r=card.getBoundingClientRect();
    card.style.setProperty('--mx',((e.clientX-r.left)/r.width*100)+'%');
    card.style.setProperty('--my',((e.clientY-r.top)/r.height*100)+'%');
  },{passive:true});

  /* Smooth scroll for all in-page anchors */
  document.addEventListener('click',function(e){
    var a=e.target.closest('a[href^="#"]');
    if(!a)return;
    var href=a.getAttribute('href');
    /* logo / Home — always return to the home page */
    if(href==='#'||href==='#home'){
      e.preventDefault();
      if(!home.hidden){window.scrollTo({top:0,behavior:'smooth'})}
      else{
        location.hash='';
        setTimeout(function(){window.scrollTo({top:0,behavior:'smooth'})},90)
      }
      return;
    }
    var id=href.slice(1);
    var el=document.getElementById(id);
    if(!el)return;
    /* target lives in the hidden view → let the router switch views and scroll there */
    if(!el.getClientRects().length)return;
    e.preventDefault();
    window.smoothTo(href);
    if(id==='whatsapp')highlightWA();
  });

  /* Highlight the WhatsApp button when the user lands on it */
  function highlightWA(){
    var b=document.getElementById('whatsapp');
    if(!b)return;
    b.classList.remove('wa-hit');
    void b.offsetWidth;
    b.classList.add('wa-hit');
    setTimeout(function(){b.classList.remove('wa-hit')},3200);
  }

  /* Init */
  window.addEventListener('hashchange',route);
  route();
})();
