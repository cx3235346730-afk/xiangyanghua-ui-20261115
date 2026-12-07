(() => {
  'use strict';

  const categories = [
    {id:'meat', label:'鲜肉专区', short:'鲜肉专区', image:['food.png',50,652,104,105]},
    {id:'food', label:'食品饮料', short:'食品饮料', image:['food.png',50,263,104,92]},
    {id:'clean', label:'家清日化', short:'家清日化', image:['food.png',50,452,104,100]},
    {id:'home', label:'家居百货', short:'家居百货', image:['food.png',50,856,104,99]},
    {id:'pet', label:'宠物用品', short:'宠物用品', image:['food.png',50,1055,104,99]},
    {id:'fruit', label:'水果', short:'水果', image:['food.png',50,1247,104,102]},
    {id:'health', label:'健康生活', short:'健康生活', image:['home.png',430,1340,125,95]},
    {id:'hot', label:'网红爆品', short:'网红爆品', image:['food.png',50,263,104,92]},
  ];
  const products = [
    {id:'m1', category:'meat', name:'锡盟肚包肉（3号）', sub:'草原好味 · 冷链配送', price:'139.00', badge:'冷链', stock:'300', image:'ximeng-stuffed-tripe-studio.jpg'},
    {id:'f1', category:'food', name:'乐事薯片 混合口味', sub:'40g × 5袋 · 薄脆可口', price:'16.90', badge:'热销', stock:'120', image:'lays-assorted-chips-studio.jpg'},
    {id:'m2', category:'meat', name:'羔羊半排骨（A级）', sub:'内蒙草原 · 精选好物', price:'179.00', badge:'冷链', stock:'参考库存', image:'lamb-ribs-studio.jpg'},
    {id:'f2', category:'food', name:'洽洽嘎吱脆薯片', sub:'35g × 6袋 · 休闲零食', price:'26.90', badge:'热销', stock:'参考库存', image:'qiaqia-crisps-studio.jpg'},
    {id:'p1', category:'pet', name:'熙讯木薯猫砂', sub:'植物混合 · 5kg 多规格', price:'15.90', badge:'热销', stock:'参考库存', image:'cassava-cat-litter-studio.jpg'},
    {id:'f3', category:'food', name:'葡萄干沙琪玛', sub:'良品铺子 · 500g', price:'15.90', badge:'新品', stock:'参考库存', image:'raisin-sachima-studio.jpg'},
    {id:'p2', homeLabel:'店主推荐', category:'pet', name:'实木猫窝 创意拼搭', sub:'温暖猫窝 · 趣味生活', price:'49.00', badge:'新品', stock:'参考库存', image:'wooden-cat-house-studio.jpg'},
    {id:'h1', homeLabel:'热销好物', category:'home', name:'四季亚麻拖鞋', sub:'软底静音 · 家居好物', price:'29.90', badge:'热销', stock:'参考库存', image:'linen-slippers-studio.jpg'},
    {id:'m3', category:'meat', name:'苏尼特羊肚包肉（1号）', sub:'草原精选 · 冷链配送', price:'159.00', badge:'冷链', stock:'参考库存', image:'sunite-stuffed-tripe-studio.jpg'},
    {id:'p3', category:'pet', name:'智能宠物饮水机', sub:'无线不锈钢 · 宠物用品', price:'43.00', badge:'新品', stock:'参考库存', image:'pet-water-fountain-studio.jpg'},
  ];
  const banners = [
    {image:'v1-warm-hero.jpg', title:['把日子过成','喜欢的样子'], subtitle:'精选生活好物', category:'food', button:'探索好物'},
    {image:'v1-banner-meat.jpg', title:['一日三餐','认真对待'], subtitle:'鲜肉专区 · 用心挑选', category:'meat', button:'探索鲜肉'},
    {image:'v1-banner-home.jpg', title:['日常好物','慢慢挑选'], subtitle:'家居百货 · 温柔日常', category:'home', button:'探索家居'},
  ];
  const state = {route:'home', category:'food', query:'', product:null, previous:'home', report:[], homeFilter:'all', favorites:[], heroSlide:0, couponClaimed:false, flashRemaining:8325};
  const screen = document.getElementById('screen');
  const photoObserver = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!isIntersecting || !target.isConnected) continue;
      target.src = target.dataset.src;
      target.removeAttribute('data-src');
      photoObserver.unobserve(target);
    }
  }, {root: screen, rootMargin: '180px 0px'}) : null;
  const nav = document.getElementById('bottom-nav');
  const toast = document.getElementById('toast');
  let toastTimer;
  let carouselTimer;
  let flashTimer;
  let carousel;
  const esc = v => String(v).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;').replaceAll("'",'&#39;');

  const icons = {
    star:'<path d="m12 2.5 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5-5.8-3-5.8 3 1.1-6.5L2.6 9.3l6.5-.9Z"/>',
    flame:'<path d="M12 2c.9 4.4 5.7 6.1 5.7 9.7 1.1-1.3 1.6-2.9 1.6-4.2 1.8 2.3 2.6 4.7 2.1 7.6A9.3 9.3 0 0 1 3 13.5c0-3.2 1.6-6.2 4.3-8.6-.3 2.7.4 4.7 1.8 5.9C9.5 7.2 12 5.8 12 2Z"/>',
    bagPlus:'<path d="M13.5 20H5.2a1.7 1.7 0 0 1-1.7-1.7V7.4h15v6.1M7.5 8V5a3.5 3.5 0 0 1 7 0v3M18.5 15v7m-3.5-3.5h7"/>',
    home:'<path d="m4.5 10 7.5-6.2 7.5 6.2v8.8a1.5 1.5 0 0 1-1.5 1.5h-3.7v-5.9H9.7v5.9H6a1.5 1.5 0 0 1-1.5-1.5Z"/>',
    grid:'<rect x="3.1" y="3.1" width="7.1" height="7.1" rx="2"/><rect x="13.8" y="3.1" width="7.1" height="7.1" rx="2"/><rect x="3.1" y="13.8" width="7.1" height="7.1" rx="2"/><rect x="13.8" y="13.8" width="7.1" height="7.1" rx="2"/>',
    bag:'<rect x="4.5" y="7" width="15" height="13" rx="2"/><path d="M8.4 8V6.2a3.6 3.6 0 0 1 7.2 0V8"/>',
    cart:'<path d="M3 4h2.1l1.8 10.4a2 2 0 0 0 2 1.7h8.2a2 2 0 0 0 2-1.6L20.6 8H5.9"/><circle cx="9.4" cy="19.4" r="1.25"/><circle cx="17.3" cy="19.4" r="1.25"/>',
    user:'<circle cx="12" cy="8.1" r="3.6"/><path d="M5 20.1c.4-3.5 3.1-5.7 7-5.7s6.6 2.2 7 5.7"/>',
    search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m15.6 15.6 4.8 4.8"/>',
    heart:'<path d="M20.5 8.7c0 4-4.8 7.7-8.5 10.4C8.3 16.4 3.5 12.7 3.5 8.7a4.6 4.6 0 0 1 8.5-2.4 4.6 4.6 0 0 1 8.5 2.4Z"/>',
    back:'<path d="m15 5-7 7 7 7"/>',
    box:'<path d="M3 8.5 12 4l9 4.5v10L12 23l-9-4.5z"/><path d="m3 8.5 9 4.5 9-4.5M12 13v10M7.5 6.3l9 4.5"/>',
  };
  function icon(name, extra='') { return `<svg class="icon ${extra}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`; }
  function productPhoto(product, width = 480, defer = false) {
    const loading = width === 1024 ? 'eager' : 'lazy';
    const source = defer && photoObserver ? 'data-src' : 'src';
    return `<img class="product-photo" ${source}="./assets/mobile/${width}/${esc(product.image)}" width="${width}" height="${width}" alt="${esc(product.name)}" loading="${loading}" decoding="async">`;
  }
  function categoryIcon(name) {
    const valid = ['all','meat','food','home','pet','clean','fruit','health','hot'];
    const key = valid.includes(name) ? name : 'all';
    return `<img class="cat-img" src="./assets/mobile/icons/${key}.png?rev=glass3d-1" width="44" height="44" alt="" decoding="async">`;
  }
  function shopMark() {
    return `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" aria-hidden="true"><circle cx="16" cy="13" r="3"/><path d="M16 6V3m0 20V16M9 13H6m20 0h-3M11 8 8.5 5.5M23.5 20.5 21 18M21 8l2.5-2.5M8.5 20.5 11 18M16 28c-3.8 0-6-2.2-6-5.5 3.6 0 5.7 1.7 6 4M16 28c0-4 2-6 6-6 0 3.4-2.2 6-6 6Z"/></svg>`;
  }
  function statusBar() {
    return `<div class="status-bar"><span>9:41</span><span class="status-icons" aria-hidden="true"><svg width="17" height="12" viewBox="0 0 17 12" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="4" y="6" width="3" height="6" rx="1"/><rect x="8" y="3" width="3" height="9" rx="1"/><rect x="12" y="1" width="3" height="11" rx="1"/></svg><svg width="15" height="12" viewBox="0 0 15 12" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"><path d="M1 4c3.5-3.5 9.5-3.5 13 0M3.5 6.5c2-2 6-2 8 0M6 9c.8-.8 2.2-.8 3 0"/></svg><svg width="23" height="12" viewBox="0 0 23 12" fill="none" stroke="currentColor"><rect x=".5" y="1" width="19" height="10" rx="3"/><rect x="2.5" y="3" width="14" height="6" rx="1" fill="currentColor" stroke="none"/><path d="M21 4v4" stroke-width="2"/></svg></span></div>`;
  }
  function capsule() { return `<span class="capsule" aria-hidden="true"><span class="capsule-dots">•••</span><span class="capsule-divider"></span><span class="capsule-ring"></span></span>`; }
  function searchForm(value='', extra='') {
    return `<form class="search-form ${extra}" data-search-form role="search">${icon('search')}<input type="search" name="query" value="${esc(value)}" placeholder="搜索本店好物" aria-label="搜索本店好物"><button class="search-submit" type="submit">搜索</button></form>`;
  }
  function pageHeader(title, back=false, withSearch=false) {
    return `<header class="page-header">${statusBar()}<div class="page-title-row">${back?`<button class="back-button" type="button" data-action="back" aria-label="返回">${icon('back')}</button>`:'<span class="spacer"></span>'}<h1>${esc(title)}</h1>${capsule()}</div>${withSearch?searchForm(state.query,'search-page-form'):''}</header>`;
  }
  function sectionHeading(title, right='', action='') {
    return `<div class="section-heading"><h2>${esc(title)}</h2>${action?`<button class="section-link" type="button" data-action="${action}">${esc(right)} ›</button>`:`<span class="minor">${esc(right)}</span>`}</div>`;
  }
  function productCard(product) {
    return `<article class="product-card"><button class="product-open" type="button" data-action="product" data-id="${product.id}" aria-label="查看${esc(product.name)}"><div class="product-image">${productPhoto(product)}</div><div class="product-body"><span class="product-name">${esc(product.name)}</span><span class="product-sub">${esc(product.sub)}</span></div></button><div class="product-bottom"><span class="price"><span class="currency">¥</span><span class="amount">${esc(product.price)}</span></span><button class="add-button" type="button" data-action="add" data-id="${product.id}" aria-label="将${esc(product.name)}加入购物车">+</button></div></article>`;
  }
  function warmCard(product, index) {
    const { id, name, sub, price, homeLabel } = product;
    const favorite = state.favorites.includes(id);
    const isHot = homeLabel === '热销好物';
    const safeName = esc(name);
    return `<article class="warm-card">
      <button type="button" class="warm-card-open" data-action="product" data-id="${id}" aria-label="查看${safeName}">
        <span class="warm-card-image">${productPhoto(product, 480, index >= 2)}</span>
        <span class="warm-card-copy">
          <span class="warm-card-title">${safeName}</span>
          <span class="warm-card-sub">${esc(sub)}</span>
          <span class="warm-card-price"><small>¥</small>${esc(price)}</span>
        </span>
      </button>
      ${homeLabel ? `<span class="warm-card-label${isHot ? ' is-hot' : ''}">
        ${icon(isHot ? 'flame' : 'star')}${esc(homeLabel)}
      </span>` : ''}
      <button type="button" class="warm-favorite${favorite ? ' is-active' : ''}" data-action="favorite" data-id="${id}" aria-label="${favorite ? '取消收藏' : '收藏'}${safeName}" aria-pressed="${favorite}">${icon('heart')}</button>
      <button type="button" class="warm-add" data-action="add" data-id="${id}" aria-label="将${safeName}加入购物车">${icon('bagPlus')}</button>
    </article>`;
  }
  function formatFlashTime(total) {
    const s = Math.max(0, total);
    const h = String(Math.floor(s / 3600)).padStart(2, '0');
    const m = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const sec = String(s % 60).padStart(2, '0');
    return `<b>${h}</b><i>:</i><b>${m}</b><i>:</i><b>${sec}</b>`;
  }
  function renderHomeActivities() {
    const flashDeals = [
      {product: products.find(p=>p.id==='h1'), origin:'39.90', tag:'7.5折'},
      {product: products.find(p=>p.id==='f1'), origin:'22.90', tag:'直降'},
    ].filter(item=>item.product);
    const meatPick = products.find(p=>p.id==='m1');
    const petPick = products.find(p=>p.id==='p2');
    const ticketSvg = `<svg viewBox="0 0 28 28" fill="none" aria-hidden="true"><path d="M4.5 9.2A2.2 2.2 0 0 1 6.7 7h14.6a2.2 2.2 0 0 1 2.2 2.2v2.4a2.4 2.4 0 0 0 0 4.8v2.4a2.2 2.2 0 0 1-2.2 2.2H6.7a2.2 2.2 0 0 1-2.2-2.2v-2.4a2.4 2.4 0 0 0 0-4.8V9.2Z" fill="#fce7c8" stroke="#6c4523" stroke-width="1.6" stroke-linejoin="round"/><path d="M10.5 7.5v13" stroke="#b98653" stroke-width="1.3" stroke-dasharray="2.2 2.2"/><path d="M16.8 11.4v5.2m-2.2-3.4h4.4m-4.4 2.2h4.4" stroke="#b35327" stroke-width="1.5" stroke-linecap="round"/></svg>`;
    return `<section class="warm-activity-wrap" aria-label="小铺精选活动">
      <div class="warm-coupon-bar">
        <span class="warm-coupon-icon">${ticketSvg}</span>
        <div class="warm-coupon-copy">
          <strong>小铺暖心券 <em>¥12</em></strong>
          <span>满 ¥99 立减 · 店内好物通用</span>
        </div>
        <button type="button" class="warm-coupon-btn ${state.couponClaimed?'is-claimed':''}" data-action="claim-coupon">${state.couponClaimed?'已领取 ✓':'立即领取'}</button>
      </div>
      <div class="warm-activities">
        <div class="warm-act-flash">
          <div class="warm-act-head">
            <div class="warm-act-title-row">
              <strong>限时特惠</strong>
              <span class="warm-timer" data-flash-timer aria-label="活动倒计时">${formatFlashTime(state.flashRemaining)}</span>
            </div>
            <span class="warm-act-sub">今日立省 · 精选好价</span>
          </div>
          <div class="warm-flash-items">
            ${flashDeals.map(({product, origin, tag})=>`<button type="button" class="warm-flash-item" data-action="product" data-id="${product.id}" aria-label="查看限时特惠${esc(product.name)}">
              <span class="warm-flash-thumb">${productPhoto(product, 192)}<em>${esc(tag)}</em></span>
              <span class="warm-flash-price"><small>¥</small>${esc(product.price)}</span>
              <del>¥${esc(origin)}</del>
            </button>`).join('')}
          </div>
        </div>
        <button type="button" class="warm-act-topic is-meat" data-action="category" data-id="meat">
          <span class="warm-topic-copy">
            <em>冷链顺丰</em>
            <strong>草原鲜肉节</strong>
            <span>肚包肉 / 羊排直发</span>
          </span>
          <span class="warm-topic-thumb">${meatPick?productPhoto(meatPick, 192):''}</span>
        </button>
        <button type="button" class="warm-act-topic is-pet" data-action="category" data-id="pet">
          <span class="warm-topic-copy">
            <em>本周上新</em>
            <strong>萌宠好物季</strong>
            <span>猫窝 / 饮水机上新</span>
          </span>
          <span class="warm-topic-thumb">${petPick?productPhoto(petPick, 192):''}</span>
        </button>
      </div>
    </section>`;
  }
  function renderHome() {
    const filters = [{id:'all',label:'全部'},{id:'meat',label:'鲜肉'},{id:'food',label:'食品'},{id:'home',label:'家居'},{id:'pet',label:'宠物'},{id:'clean',label:'日用'}];
    const order = ['h1','p2','m1','f1','m2','f2','p1','f3','m3','p3'];
    const arranged = order.map(id=>products.find(product=>product.id===id)).filter(Boolean);
    const shown = state.homeFilter === 'all' ? arranged : arranged.filter(product=>product.category===state.homeFilter);
    return `<header class="home-header warm-header">${statusBar()}<div class="warm-topbar"><div class="warm-identity"><img class="warm-avatar" src="./assets/mobile/v1-warm-avatar.jpg" alt=""><div><div class="warm-shop-name"><span>向阳花</span><span class="warm-shop-accent">随心选</span><span class="warm-shop-badge"><svg viewBox="0 0 20 16" aria-hidden="true"><path d="M2.1 5.1 5.3 7.4 10 1.8l4.7 5.6 3.2-2.3-1.4 8.5H3.5Z"/></svg><span>优选小铺</span></span></div><div class="warm-shop-sub">用心挑选，分享日常</div></div></div><div class="warm-header-actions"><button type="button" data-action="search" aria-label="搜索商品">${icon('search')}</button><button class="warm-header-bag" type="button" data-action="report" aria-label="购物车">${icon('bag')}${state.report.length?`<span>${state.report.length}</span>`:''}</button></div></div></header>
      <div class="home-body warm-body"><section class="warm-hero" aria-label="首页海报轮播" aria-roledescription="轮播">
      ${banners.map((banner,index)=>`<div class="warm-slide" role="group" aria-roledescription="海报" aria-label="${index+1} / ${banners.length}" style="--slide-slot:${slideSlot(index)}" ${index===state.heroSlide?'':'inert'}><img draggable="false" src="./assets/mobile/${banner.image}" ${index===state.heroSlide?'fetchpriority="high"':''} alt="" class="warm-hero-image"><div class="warm-hero-copy"><h1>${banner.title.map(esc).join('<br>')}</h1><p>${esc(banner.subtitle)}</p><button type="button" data-action="category" data-id="${banner.category}">${esc(banner.button)}</button></div></div>`).join('')}
      <div class="warm-carousel-dots" role="group" aria-label="切换海报">${banners.map((banner,index)=>`<button type="button" class="warm-carousel-dot ${index===state.heroSlide?'is-active':''}" data-action="hero-slide" data-index="${index}" aria-label="第 ${index+1} 张海报：${esc(banner.title.join('，'))}" aria-current="${index===state.heroSlide}"></button>`).join('')}</div></section>
      <div class="warm-filters" aria-label="筛选商品">${filters.map(item=>`<button type="button" class="warm-filter ${item.id===state.homeFilter?'is-active':''}" data-action="home-filter" data-id="${item.id}" aria-pressed="${item.id===state.homeFilter}"><span class="warm-filter-icon">${categoryIcon(item.id)}</span><span class="warm-filter-label">${esc(item.label)}</span></button>`).join('')}</div>
      ${renderHomeActivities()}
      <section class="warm-selection" aria-label="店主精选"><div class="warm-section-heading"><h2>店主精选</h2><button type="button" data-action="category" data-id="food">查看全部 <span aria-hidden="true">→</span></button></div>${shown.length?`<div class="warm-grid">${shown.map(warmCard).join('')}</div>`:`<div class="warm-empty"><span class="empty-cat-icon">${categoryIcon(state.homeFilter)}</span><p>该分类好物正在精挑细选中</p><button type="button" data-action="home-filter" data-id="all">查看全部好物</button></div>`}</section>
      <div class="warm-about"><span>${shopMark()}</span><div><strong>用心挑选，分享日常</strong><p>把喜欢的好物，慢慢分享给你。</p></div><button type="button" data-action="guide">关于小店</button></div><div class="end-note">THANK YOU FOR STOPPING BY</div></div>`;
  }
  function renderCategory() {
    const current = categories.find(c=>c.id===state.category) || categories[1];
    const list = state.category === 'hot' ? products.filter(p=>p.badge==='热销') : products.filter(p=>p.category===current.id);
    return `${pageHeader('商品分类',false,true)}<div class="category-layout"><aside class="category-side" aria-label="商品分类">${categories.map(c=>`<button type="button" data-action="category" data-id="${c.id}" class="${c.id===current.id?'is-active':''}"><span class="category-side-icon">${categoryIcon(c.id)}</span><span>${esc(c.label)}</span></button>`).join('')}</aside><section class="category-panel"><div class="category-head"><div class="category-head-title"><span class="category-head-icon">${categoryIcon(current.id)}</span><h2>${esc(current.label)}</h2></div><span>${list.length} 件示例商品</span></div>${list.length?`<div class="product-grid">${list.map(productCard).join('')}</div>`:`<div class="empty-search"><span class="empty-cat-icon">${categoryIcon(current.id)}</span><p>该分类暂未展示商品</p></div>`}</section></div>`;
  }
  function renderSearch() {
    const term = state.query.trim().toLowerCase();
    const list = term ? products.filter(p=>(p.name+p.sub+(categories.find(c=>c.id===p.category)?.label||'')).toLowerCase().includes(term)) : [];
    return `${pageHeader('搜索商品',true,true)}<div class="page-content"><p class="search-count">${term?`找到 ${list.length} 件相关商品`:'输入关键词查看商品'}</p>${list.length?`<div class="product-grid">${list.map(productCard).join('')}</div>`:`<div class="empty-search">${term?'没有找到相关商品，换个词试试':'搜索商品名称或分类'}</div>`}</div>`;
  }
  function renderDetail() {
    const p = products.find(item=>item.id===state.product) || products[0];
    return `${pageHeader('商品详情',true)}<div class="detail-content"><div class="detail-image">${productPhoto(p, 1024)}</div><section class="detail-panel"><h1>${esc(p.name)}</h1><p class="detail-description">${esc(p.sub)}</p><div class="detail-price price"><span class="currency">¥</span><span class="amount">${esc(p.price)}</span></div><div class="detail-stats"><span>商品信息与价格仅供参考</span></div></section><section class="detail-panel"><h1 style="font-size:16px">商品详情</h1><p class="detail-description">${esc(p.sub)}。把喜欢的好物加入购物车，慢慢挑选。</p></section></div>`;
  }
  function renderReport() {
    const selected = state.report.map(id=>products.find(p=>p.id===id)).filter(Boolean);
    const content = selected.length ? `<div class="report-card">${selected.map(p=>`<div class="report-item"><div class="product-image">${productPhoto(p, 192)}</div><div><p class="report-name">${esc(p.name)}</p><span class="report-price">¥${esc(p.price)}</span></div><button class="remove-button" type="button" data-action="remove" data-id="${p.id}">移除</button></div>`).join('')}</div><div class="info-strip"><div><strong>喜欢的好物，都在这里</strong><span>商品信息与价格仅供参考</span></div><button type="button" data-action="guide">了解小店</button></div>` : `<div class="report-card empty-report"><div class="empty-icon">${icon('cart')}</div><h2>购物车还是空的</h2><p>去小店挑选一些喜欢的好物吧</p><button class="wide-button" type="button" data-action="category" data-id="food">去逛逛</button></div>`;
    return `${pageHeader('购物车')}<div class="page-content">${content}</div>`;
  }
  function renderMy() {
    return `${pageHeader('我的')}<div class="page-content"><section class="profile-card"><div class="profile-banner"><img src="./assets/mobile/v1-warm-hero.jpg" alt=""><div class="profile-overlay"><strong>向阳花小店</strong><span>为平常日子，挑选一点喜欢</span></div></div><div class="profile-actions"><button class="wide-button" type="button" data-action="demo">登录 / 注册</button><p class="profile-hint">欢迎来到向阳花随心选</p></div></section><div class="profile-links"><button type="button" data-action="demo"><span>我的订单</span><span>›</span></button><button type="button" data-action="guide"><span>关于小店</span><span>›</span></button></div></div>`;
  }
  function renderGuide() {
    return `${pageHeader('关于小店',true)}<div class="page-content"><section class="guide-card"><span class="shop-eyebrow">A LITTLE SHOP FOR EVERYDAY</span><h2 class="guide-title">你好，欢迎来到向阳花</h2><p>这是一家分享日常好物的小店。我们喜欢用心挑选，也喜欢把生活里的小小欢喜分享给你。</p><p>慢慢逛，找到适合自己的那一点喜欢。</p></section></div>`;
  }
  function renderNav() {
    if (state.route === 'detail') {
      nav.className='detail-actions';
      nav.innerHTML=`<button class="wide-button" type="button" data-action="add-detail">加入购物车</button><button class="wide-button secondary" type="button" data-action="demo">分享</button>`;
      return;
    }
    nav.className='bottom-nav';
    const current = state.route==='search' || state.route==='guide' ? '' : state.route;
    const entries=[['home','首页','home'],['category','分类','grid'],['report','购物车','bag'],['my','我的','user']];
    nav.innerHTML=entries.map(([route,label,iconName])=>`<button type="button" class="nav-item ${route===current?'is-active':''}" data-action="${route}" ${route===current?'aria-current="page"':''}>${icon(iconName,'nav-icon-'+route)}${route==='report'&&state.report.length?`<span class="nav-count">${state.report.length}</span>`:''}<span>${label}</span></button>`).join('');
  }
  function render(reset=true) {
    clearInterval(carouselTimer);
    carousel = null;
    clearInterval(flashTimer);
    const pages={home:renderHome,category:renderCategory,search:renderSearch,detail:renderDetail,report:renderReport,my:renderMy,guide:renderGuide};
    screen.innerHTML=(pages[state.route]||renderHome)();
    renderNav();
    if(reset) screen.scrollTop=0;
    if (photoObserver) {
      photoObserver.disconnect();
      screen.querySelectorAll('.product-photo[data-src]').forEach(img => photoObserver.observe(img));
    }
    if(state.route==='home') {
      carousel = bindCarousel(screen.querySelector('.warm-hero'));
      startHeroCarousel();
      startFlashTimer();
    }
  }
  function startFlashTimer() {
    clearInterval(flashTimer);
    flashTimer=setInterval(()=>{
      const el=screen.querySelector('[data-flash-timer]');
      if(!el || document.hidden) return;
      state.flashRemaining=state.flashRemaining>0?state.flashRemaining-1:8325;
      el.innerHTML=formatFlashTime(state.flashRemaining);
    },1000);
  }
  function slideSlot(index) {
    const steps = (index - state.heroSlide + banners.length) % banners.length;
    return steps > banners.length / 2 ? steps - banners.length : steps;
  }

  function bindCarousel(hero) {
    const slides = [...hero.querySelectorAll('.warm-slide')];
    const dots = [...hero.querySelectorAll('.warm-carousel-dot')];
    let gesture = null;
    let suppressClick = false;

    function select(index) {
      const previousSlots = slides.map((_, i) => slideSlot(i));
      state.heroSlide = (index + slides.length) % slides.length;
      hero.classList.remove('is-dragging');
      hero.style.removeProperty('--drag-x');
      slides.forEach((slide, i) => {
        const slot = slideSlot(i);
        // When wrapping, move the offscreen neighbour directly to the other side.
        slide.classList.toggle('is-repositioned', Math.abs(previousSlots[i] - slot) > 1);
        slide.style.setProperty('--slide-slot', slot);
        slide.inert = slot !== 0;
        dots[i].classList.toggle('is-active', slot === 0);
        dots[i].setAttribute('aria-current', String(slot === 0));
      });
    }

    hero.addEventListener('pointerdown', event => {
      if (!event.isPrimary || event.button !== 0) return;
      suppressClick = false;
      if (event.target.closest('.warm-carousel-dots')) return;
      gesture = { id: event.pointerId, x: event.clientX, y: event.clientY, dragging: false };
      clearInterval(carouselTimer);
    });
    hero.addEventListener('pointermove', event => {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      const dy = event.clientY - gesture.y;
      if (!gesture.dragging) {
        if (Math.abs(dx) < 6 || Math.abs(dx) <= Math.abs(dy)) return;
        gesture.dragging = true;
        hero.setPointerCapture(event.pointerId);
        hero.classList.add('is-dragging');
      }
      const width = hero.clientWidth;
      hero.style.setProperty('--drag-x', Math.max(-width, Math.min(width, dx)) + 'px');
    });
    function finish(event) {
      if (!gesture || gesture.id !== event.pointerId) return;
      const dx = event.clientX - gesture.x;
      const advance = event.type === 'pointerup' && gesture.dragging &&
        Math.abs(dx) >= Math.min(48, hero.clientWidth * 0.14);
      suppressClick = gesture.dragging;
      gesture = null;
      select(state.heroSlide - (advance ? Math.sign(dx) : 0));
      startHeroCarousel();
    }
    hero.addEventListener('pointerup', finish);
    hero.addEventListener('pointercancel', finish);
    hero.addEventListener('lostpointercapture', event => {
      if (event.target === hero) finish(event);
    });
    hero.addEventListener('pointerleave', event => {
      if (gesture && !gesture.dragging) finish(event);
    });
    hero.addEventListener('click', event => {
      if (!suppressClick || event.detail === 0) return;
      event.preventDefault();
      event.stopPropagation();
      suppressClick = false;
    }, true);
    return { select, hero };
  }

  function startHeroCarousel() {
    clearInterval(carouselTimer);
    carouselTimer = setInterval(() => {
      if (!carousel || document.hidden || carousel.hero.querySelector(':focus-visible')) return;
      carousel.select(state.heroSlide + 1);
    }, 4000);
  }
  function setRoute(route) { state.route=route; render(); }
  function notify(message) { clearTimeout(toastTimer); toast.textContent=message; toast.classList.add('show'); toastTimer=setTimeout(()=>toast.classList.remove('show'),1800); }
  function addItem(id) {
    if (!state.report.includes(id)) state.report.push(id);
    render(false);
    notify('已加入购物车');
  }
  document.addEventListener('click', event=>{
    const button=event.target.closest('[data-action]');
    if(!button) return;
    const action=button.dataset.action, id=button.dataset.id;
    if(action==='hero-slide') { carousel.select(Number(button.dataset.index)); startHeroCarousel(); return; }
    if(action==='home') return setRoute('home');
    if(action==='search') return setRoute('search');
    if(action==='home-filter') { state.homeFilter=id || 'all'; return render(false); }
    if(action==='claim-coupon') {
      if(state.couponClaimed) return notify('暖心券已领取，结算可直接抵扣');
      state.couponClaimed=true;
      render(false);
      return notify('已领取 满¥99减¥12暖心券');
    }
    if(action==='favorite') { state.favorites=state.favorites.includes(id)?state.favorites.filter(item=>item!==id):[...state.favorites,id]; return render(false); }
    if(action==='category') { state.category=id || 'food'; return setRoute('category'); }
    if(action==='report' || action==='my') return setRoute(action);
    if(action==='product') { state.previous=state.route; state.product=id; return setRoute('detail'); }
    if(action==='back') return setRoute(state.route==='detail'?state.previous:(state.route==='guide'?'my':'home'));
    if(action==='add') return addItem(id);
    if(action==='add-detail') return addItem(state.product);
    if(action==='remove') { state.report=state.report.filter(item=>item!==id); return render(false); }
    if(action==='guide') return setRoute('guide');
    if(action==='demo') return notify('界面预览');
  });
  document.addEventListener('submit', event=>{
    if(!event.target.matches('[data-search-form]')) return;
    event.preventDefault();
    state.query=new FormData(event.target).get('query').toString();
    setRoute('search');
  });
  render();
})();
