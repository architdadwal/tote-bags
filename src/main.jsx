import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

// Add the brand's WhatsApp number here in international format, without + or spaces.
// Example for India: 919876543210. Leave blank to open WhatsApp's contact picker.
const WHATSAPP_NUMBER = '';
const waLink = (message) => `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

const products = [
  {id:1,name:'The Classic Black Duffle',category:'Duffle Bags',price:3490,tag:'Bestseller',image:'/products/black-leather-duffle.webp',desc:'A timeless weekender with a clean silhouette and considered details.'},
  {id:2,name:'Midnight Blue Duffle',category:'Duffle Bags',price:3790,tag:'New colour',image:'/products/blue-leather-duffle.webp',desc:'A polished everyday travel companion in deep blue.'},
  {id:3,name:'Chocolate Weekender',category:'Duffle Bags',price:3990,tag:'Limited edit',image:'/products/chocolate-duffle.webp',desc:'Rich tones, spacious form and an understated finish.'},
  {id:4,name:'Soft Black Weekender',category:'Duffle Bags',price:3290,tag:'Everyday',image:'/products/black-soft-duffle.webp',desc:'Lightweight, easy-going and ready for a quick escape.'},
  {id:5,name:'The Contrast Carryall',category:'Duffle Bags',price:3590,tag:'Customer favourite',image:'/products/two-tone-weekender.webp',desc:'A little contrast makes this roomy carryall stand out.'},
  {id:6,name:'Everyday Brown Tote',category:'Tote Bags',price:2290,tag:'Easy essential',image:'/products/brown-everyday-tote.webp',desc:'A relaxed everyday shape for all the little things.'},
  {id:7,name:'Denim Sidekick',category:'Handbags',price:2490,tag:'Casual classic',image:'/products/denim-crossbody.webp',desc:'A hands-free denim companion for days on the move.'},
  {id:8,name:'Canvas Travel Tote',category:'Tote Bags',price:2990,tag:'Versatile',image:'/products/canvas-weekender.webp',desc:'A roomy canvas carryall for everyday plans and getaways.'},
  {id:9,name:'Indigo Denim Shopper',category:'Tote Bags',price:2790,tag:'New drop',image:'/products/denim-shopper.webp',desc:'A structured denim shopper with a beautifully simple look.'},
  {id:10,name:'Cherry Hobo',category:'Handbags',price:2190,tag:'Pop of colour',image:'/products/red-hobo-tote.webp',desc:'A bold red carry-all that does the talking.'},
  {id:11,name:'No Rain, No Flowers Tote',category:'Tote Bags',price:2090,tag:'Printed edit',image:'/products/botanical-print-tote.webp',desc:'A little reminder to take the bright side with you.'},
  {id:12,name:'The Character Club Totes',category:'Tote Bags',price:2390,tag:'Playful pick',image:'/products/character-canvas-totes.webp',desc:'Fun illustrated canvas totes for your everyday rotation.'},
  {id:13,name:'Mum Stuff Tote',category:'Tote Bags',price:2290,tag:'Gift-worthy',image:'/products/mum-stuff-tote.webp',desc:'A cheerful carryall made for all the important stuff.'},
  {id:14,name:'Illustration Canvas Tote',category:'Tote Bags',price:2490,tag:'Personal style',image:'/products/illustration-tote.webp',desc:'Art-inspired everyday carry with a clean canvas finish.'},
];
const categories = ['All pieces','Duffle Bags','Tote Bags','Handbags'];
const money = n => `₹${n.toLocaleString('en-IN')}`;

function App(){
  const [category,setCategory]=useState('All pieces');
  const [query,setQuery]=useState('');
  const [cart,setCart]=useState([]);
  const [cartOpen,setCartOpen]=useState(false);
  const [mobileMenu,setMobileMenu]=useState(false);
  const [toast,setToast]=useState('');
  const [sort,setSort]=useState('featured');
  const filtered=useMemo(()=>{
    let list=products.filter(p=>(category==='All pieces'||p.category===category)&&`${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()));
    if(sort==='low') list=[...list].sort((a,b)=>a.price-b.price);
    if(sort==='high') list=[...list].sort((a,b)=>b.price-a.price);
    return list;
  },[category,query,sort]);
  const count=cart.reduce((s,x)=>s+x.qty,0);
  const total=cart.reduce((s,x)=>s+x.price*x.qty,0);
  const notify=(msg)=>{setToast(msg);window.clearTimeout(notify.timer);notify.timer=window.setTimeout(()=>setToast(''),2200)};
  const add=(p)=>{setCart(old=>{const found=old.find(x=>x.id===p.id);return found?old.map(x=>x.id===p.id?{...x,qty:x.qty+1}:x):[...old,{...p,qty:1}]});notify(`${p.name} added to bag`)};
  const update=(id,delta)=>setCart(old=>old.map(x=>x.id===id?{...x,qty:x.qty+delta}:x).filter(x=>x.qty>0));
  const checkoutMessage=()=>`Hello The Tote Spot! I'd like to enquire about my bag:\n${cart.map(x=>`${x.name} × ${x.qty} — ${money(x.price*x.qty)}`).join('\n')}\nTotal: ${money(total)}\nPlease share the next steps.`;
  const orderOne=(p)=>window.open(waLink(`Hello The Tote Spot! I'm interested in ${p.name} (${money(p.price)}). Please share more details.`),'_blank','noopener,noreferrer');
  return <>
    <div className="announcement">Thoughtfully made. Made to go places. <span>✳</span> Bulk enquiries welcome on WhatsApp</div>
    <header className="header">
      <button className="menu-toggle" onClick={()=>setMobileMenu(!mobileMenu)} aria-label="Toggle menu">☰</button>
      <a className="wordmark" href="#home">the<span>.</span>tote<span>.</span>spot<small>UNBRANDED YET WORTHY</small></a>
      <nav className={mobileMenu?'nav open':'nav'}><a href="#shop" onClick={()=>setMobileMenu(false)}>Shop all</a><a href="#story" onClick={()=>setMobileMenu(false)}>Our story</a><a href="#promise" onClick={()=>setMobileMenu(false)}>The details</a></nav>
      <div className="header-actions"><button className="search-trigger" onClick={()=>document.getElementById('search')?.focus()} aria-label="Search">⌕</button><button className="bag-button" onClick={()=>setCartOpen(true)}>Bag <span>{count}</span></button></div>
    </header>
    <main>
      <section className="hero" id="home">
        <div className="hero-copy"><p className="eyebrow">THE EVERYDAY CARRY EDIT · 01</p><h1>Carry your<br/><em>everyday.</em></h1><p className="hero-text">Good bags. Great details. A little something for wherever the day takes you.</p><a className="dark-button" href="#shop">Explore the collection <span>↗</span></a><div className="hero-note"><span className="star">✳</span><span>Designed & crafted in-house<br/>Minimal silhouettes. Zero shortcuts.</span></div></div>
        <div className="hero-visual"><div className="hero-image-frame"><img src="/products/black-leather-duffle.webp" alt="Classic black duffle bag"/><div className="image-stamp">THE<br/>WEEKENDER<br/><b>№ 01</b></div></div><div className="hero-caption"><span>01 / THE DUFFLE EDIT</span><span>Made for the long way round.</span></div></div>
        <div className="hero-side">A GOOD BAG GOES A LONG WAY —</div>
      </section>
      <section className="ticker"><div>DUFFLES <i>✳</i> TOTES <i>✳</i> HANDBAGS <i>✳</i> EVERYDAY FAVOURITES <i>✳</i> DUFFLES <i>✳</i> TOTES <i>✳</i> HANDBAGS <i>✳</i></div></section>
      <section className="shop-section" id="shop">
        <div className="section-heading"><div><p className="eyebrow">A LITTLE SOMETHING FOR EVERY DAY</p><h2>Find your <em>carry-all.</em></h2></div><p className="section-intro">Designed to be reached for, again and again.<br/>Meet the pieces in our current edit.</p></div>
        <div className="shop-toolbar"><div className="category-tabs">{categories.map(c=><button key={c} className={category===c?'active':''} onClick={()=>setCategory(c)}>{c}</button>)}</div><div className="shop-tools"><label className="search-box"><span>⌕</span><input id="search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Find your bag"/></label><select aria-label="Sort products" value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select></div></div>
        <div className="product-count">SHOWING {filtered.length} PIECES <span>·</span> THE TOTE SPOT COLLECTION</div>
        <div className="product-grid">{filtered.map((p,i)=><article className="product-card" key={p.id}><div className="product-image"><img src={p.image} alt={p.name} loading={i>3?'lazy':'eager'}/><span className="product-tag">{p.tag}</span><button className="quick-add" onClick={()=>add(p)} aria-label={`Add ${p.name} to bag`}>＋</button></div><div className="product-info"><div><p className="product-category">{p.category}</p><h3>{p.name}</h3></div><strong>{money(p.price)}</strong></div><p className="product-desc">{p.desc}</p><div className="product-actions"><button onClick={()=>add(p)} className="add-button">Add to bag <span>＋</span></button><button className="wa-product" onClick={()=>orderOne(p)} aria-label={`Enquire about ${p.name} on WhatsApp`}>WhatsApp ↗</button></div></article>)}</div>
        {filtered.length===0&&<div className="empty-state">No bags found. Try another search.</div>}
      </section>
      <section className="manifesto" id="story"><div className="manifesto-top"><span>THE TOTE SPOT / EST. WITH INTENTION</span><span>DESIGNED & CRAFTED IN-HOUSE</span></div><div className="manifesto-body"><p className="eyebrow">NOT JUST ANOTHER BAG</p><h2>Unbranded yet<br/><em>worthy.</em></h2><p>We believe the best pieces don't need to shout. Thoughtful shapes, considered details and everyday functionality — made to become part of your story.</p><a href="#shop" className="text-link">Meet your next everyday bag <span>↗</span></a></div><div className="manifesto-orbit">TTS<br/><span>✳</span></div></section>
      <section className="promise" id="promise"><div className="promise-item"><span>01</span><h3>Made in-house</h3><p>Designed and crafted with care, right from the start.</p></div><div className="promise-item"><span>02</span><h3>Minimal by design</h3><p>Easy silhouettes and details that do just enough.</p></div><div className="promise-item"><span>03</span><h3>Made for real life</h3><p>Pieces to carry through plans, places and everyday moments.</p></div></section>
      <section className="closing"><p className="eyebrow">YOUR EVERYDAY, RECONSIDERED</p><h2>Ready when<br/><em>you are.</em></h2><a className="light-button" href="#shop">Shop the collection ↗</a><div className="closing-scribble">✳</div></section>
    </main>
    <footer><div className="footer-top"><a className="wordmark footer-mark" href="#home">the<span>.</span>tote<span>.</span>spot<small>UNBRANDED YET WORTHY</small></a><p>Minimal silhouettes.<br/>Zero shortcuts.</p><a className="instagram-link" href="https://www.instagram.com/the.tote.spot/" target="_blank" rel="noreferrer">Follow along on Instagram ↗</a></div><div className="footer-bottom"><span>© 2026 THE TOTE SPOT</span><span>DUFFLE BAGS · TOTES · HANDBAGS</span><a href={waLink('Hello The Tote Spot! I have a question about your collection.')} target="_blank" rel="noreferrer">CONTACT / WHATSAPP ↗</a></div></footer>
    {cartOpen&&<div className="overlay" onMouseDown={e=>{if(e.target===e.currentTarget)setCartOpen(false)}}><aside className="cart-drawer"><div className="cart-head"><div><p className="eyebrow">YOUR PICKS</p><h2>Your bag <span>({count})</span></h2></div><button className="close" onClick={()=>setCartOpen(false)}>×</button></div>{cart.length===0?<div className="cart-empty"><span>✳</span><h3>Your bag is taking a breather.</h3><p>Find a piece that feels like you.</p><button className="dark-button" onClick={()=>setCartOpen(false)}>Explore the collection ↗</button></div>:<><div className="cart-items">{cart.map(p=><div className="cart-line" key={p.id}><img src={p.image} alt=""/><div className="cart-line-info"><h3>{p.name}</h3><span>{money(p.price)}</span><div className="qty"><button onClick={()=>update(p.id,-1)}>−</button><span>{p.qty}</span><button onClick={()=>update(p.id,1)}>＋</button></div></div><button className="remove" onClick={()=>setCart(old=>old.filter(x=>x.id!==p.id))}>Remove</button></div>)}</div><div className="cart-foot"><div className="subtotal"><span>Subtotal</span><strong>{money(total)}</strong></div><p>Shipping and final order details can be confirmed on WhatsApp.</p><a className="checkout-button" href={waLink(checkoutMessage())} target="_blank" rel="noreferrer">Continue on WhatsApp ↗</a><button className="continue" onClick={()=>setCartOpen(false)}>Continue shopping</button></div></>}</aside></div>}
    {toast&&<div className="toast">✓ &nbsp;{toast}</div>}
    <a className="floating-wa" href={waLink('Hello The Tote Spot! I would like to know more about your bags.')} target="_blank" rel="noreferrer" aria-label="Chat with The Tote Spot on WhatsApp"><span>◉</span><b>Chat with us</b></a>
  </>;
}

createRoot(document.getElementById('root')).render(<App/>);
