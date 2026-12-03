'use client';
/* eslint-disable */
/* Generated from the design canvas (StoryAbout.dc.html). */
import React from 'react';
import Nav from './Nav';
import '../../lib/gsap-global';
import './StoryAbout.css';

class StoryAbout extends React.Component {
  constructor(...a) {
    super(...a);
    this.state = { navFloat: false, menu: false };
    this.setRoot = (el) => { this.root = el; };
    this.onImg = (ev) => { if (ev && ev.target && ev.target.classList) ev.target.classList.add('is-loaded'); };
    this.toggleMenu = () => this.setState((s) => ({ menu: !s.menu }));
    this.closeMenu = () => this.setState({ menu: false });
  }

  componentDidMount() {
    this._alive = true;
    setTimeout(() => this.bindNav(), 0);
    this.markImgs();
    this._imgTimer = setTimeout(() => { if (this.root) this.root.querySelectorAll('img.fade').forEach((im) => im.classList.add('is-loaded')); }, 2500);
    this.bootMotion();
  }

  componentDidUpdate() { this.markImgs(); }

  componentWillUnmount() { this._alive = false; clearTimeout(this._imgTimer); if (this._navSc && this._onNav) this._navSc.removeEventListener('scroll', this._onNav); if (this.ctx) this.ctx.revert(); }

  markImgs() { if (this.root) this.root.querySelectorAll('img.fade').forEach((im) => { if (im.complete && im.naturalWidth > 0) im.classList.add('is-loaded'); }); }

  findScroller() {
    let el = this.root && this.root.parentElement;
    while (el && el !== document.body && el !== document.documentElement) {
      const s = getComputedStyle(el);
      if (/(auto|scroll)/.test(s.overflowY) && el.scrollHeight > el.clientHeight + 20) return el;
      el = el.parentElement;
    }
    return window;
  }

  bindNav() {
    if (!this._alive) return;
    const sc = this.findScroller();
    this._navSc = sc;
    this._onNav = () => { const y = sc === window ? (window.scrollY || 0) : sc.scrollTop; const f = y > 40; if (f !== !!this.state.navFloat) this.setState({ navFloat: f }); };
    sc.addEventListener('scroll', this._onNav, { passive: true });
    this._onNav();
  }

  bootMotion() {
    let tries = 0;
    const go = () => {
      if (!this._alive) return;
      const g = window.gsap, ST = window.ScrollTrigger;
      if (!g || !ST) { if (tries++ < 40) setTimeout(go, 100); return; }
      let reduce = false;
      try { reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) {}
      const sc = this.findScroller();
      const sh = sc === window ? document.documentElement.scrollHeight : sc.scrollHeight;
      const vh = sc === window ? window.innerHeight : sc.clientHeight;
      if (reduce || !(sh > vh * 1.3) || !this.root) return;
      g.registerPlugin(ST);
      if (sc !== window) ST.defaults({ scroller: sc });
      const root = this.root;
      this.ctx = g.context(() => {
        const img = root.querySelector('.px-img');
        if (img) g.fromTo(img, { scale: 1.12, yPercent: -4 }, { scale: 1, yPercent: 4, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
        root.querySelectorAll('.gs-up').forEach((el) => g.from(el, { y: 40, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
      }, root);
      ST.refresh();
    };
    go();
  }

  renderVals() {
    return {
      setRoot: this.setRoot, onImg: this.onImg,
      toggleMenu: this.toggleMenu, closeMenu: this.closeMenu, menu: this.state.menu,
      hdrCls: this.state.navFloat ? 'hdr float' : 'hdr',
      navCls: this.state.navFloat ? 'nav float lgl' : 'nav'
    };
  }

  render() {
    const v = this.renderVals();
    return (<><div className="story-about" ref={v.setRoot} style={{position: "relative", minHeight: "100%", overflowX: "clip", background: "#F4F7FA"}}>

<Nav active={"about"} cta={"#contact"} preview={false} />

<main>
<section aria-labelledby="ab-title" style={{position: "relative", minHeight: "780px", display: "flex", alignItems: "flex-end", background: "#2b3a1c", overflow: "hidden"}}>
<img className="fade" onLoad={v.onImg} src="/img/lignite-rocks.jpg" alt="" style={{opacity: 0.8, position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover"}} />
<div style={{position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(4,22,44,.35) 0%, rgba(4,22,44,.2) 35%, rgba(4,22,44,.86) 100%), linear-gradient(90deg, rgba(4,22,44,.55) 0%, rgba(4,22,44,0) 65%)"}}></div>
<div className="wrap in" style={{position: "relative", width: "100%", padding: "160px 24px 72px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 480px), 1fr))", gap: "32px 80px", alignItems: "end"}}>
<div style={{display: "flex", flexDirection: "column", gap: "26px"}}>
<p className="eb lt">About Humatindo</p>
<h1 id="ab-title" style={{margin: "0", fontSize: "clamp(44px, 6.4vw, 100px)", lineHeight: ".98", letterSpacing: "-.04em", fontWeight: "300", color: "#fff"}}>Harnessing Sumatran lignite <span style={{fontWeight: "600"}}>for the future of regenerative agriculture.</span></h1>
</div>
<div style={{display: "flex", flexDirection: "column", gap: "28px"}}>
<p style={{margin: "0", maxWidth: "520px", fontSize: "clamp(17px, 1.4vw, 19px)", lineHeight: "1.65", color: "rgba(255,255,255,.88)"}}>PT Artha Prima Humatindo is an Indonesian private company producing complete biostimulant formulations, for farming that gives back to the soil.</p>
<div style={{display: "flex", alignItems: "center", gap: "12px", alignSelf: "flex-start", padding: "8px 18px 8px 8px", borderRadius: "16px", background: "#fff"}}><img src="/img/iso-sgs.webp" alt="SGS ISO 9001 system certification" style={{width: "48px", height: "48px", objectFit: "contain"}} /><span style={{display: "flex", flexDirection: "column", gap: "2px"}}><span style={{fontSize: "14px", fontWeight: "600", color: "#06254F"}}>ISO 9001:2015 certified</span><span style={{fontSize: "12.5px", color: "#57504D"}}>Quality management · SGS</span></span></div>
</div>
</div>
</section>

<section id="commitment" aria-labelledby="vision-title" style={{background: "#fff", padding: "130px 0", scrollMarginTop: "80px", marginLeft: "auto", marginRight: "auto"}}>
<section aria-labelledby="who-title" className="wrap" style={{padding: "130px 24px 120px", display: "flex", flexDirection: "column", gap: "72px", paddingTop: "50px", paddingBottom: "50px"}}>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "20px", maxWidth: "860px", marginBottom: "-24px"}}>


</div>
<h2 className="gs-up" style={{margin: "0 0 -32px", fontSize: "clamp(32px, 3.4vw, 48px)", lineHeight: "1.1", letterSpacing: "-.025em", fontWeight: "300", color: "#06254F"}}>Humatindo <span style={{fontWeight: "600"}}>at a glance</span></h2>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 260px), 1fr))", gap: "40px 32px"}}>
<div className="stat gs-up"><span className="tnum" style={{fontSize: "clamp(40px, 4vw, 56px)", lineHeight: "1", fontWeight: "300", letterSpacing: "-.035em", color: "#06254F"}}>2016</span><span style={{fontSize: "15px", lineHeight: "1.55", color: "#342C2A"}}>Established in Riau, Indonesia</span></div>
<div className="stat gs-up"><span className="tnum" style={{fontSize: "clamp(40px, 4vw, 56px)", lineHeight: "1", fontWeight: "300", letterSpacing: "-.035em", color: "#06254F"}}>5,000,000 L</span><span style={{fontSize: "15px", lineHeight: "1.55", color: "#342C2A"}}>Biostimulant production capacity each year</span></div>
<div className="stat gs-up"><span className="tnum" style={{fontSize: "clamp(40px, 4vw, 56px)", lineHeight: "1", fontWeight: "300", letterSpacing: "-.035em", color: "#06254F"}}>9+</span><span style={{fontSize: "15px", lineHeight: "1.55", color: "#342C2A"}}>Biostimulant formulations across two product lines</span></div>
<div className="stat gs-up"><span className="tnum" style={{fontSize: "clamp(40px, 4vw, 56px)", lineHeight: "1", fontWeight: "300", letterSpacing: "-.035em", color: "#06254F"}}>5+</span><span style={{fontSize: "15px", lineHeight: "1.55", color: "#342C2A"}}>Business segments, from government projects to export</span></div>
</div>
</section><div className="wrap" style={{padding: "0 24px", display: "flex", flexDirection: "column", gap: "88px"}}>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "28px"}}>
<p className="eb">Our vision</p>
<h2 id="vision-title" style={{margin: "0", maxWidth: "1180px", fontSize: "clamp(30px, 3.6vw, 52px)", lineHeight: "1.2", letterSpacing: "-.025em", fontWeight: "300", color: "#06254F"}}>To become a leading company in developing and providing high-quality, consistent, innovative and competitive biostimulants, <span style={{fontWeight: "600"}}>supporting regenerative agriculture across the Asian region.</span></h2>
</div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "40px 88px", alignItems: "start"}}>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<p className="eb">Mission</p>
<h3 style={{margin: "0", fontSize: "clamp(28px, 2.8vw, 40px)", lineHeight: "1.12", letterSpacing: "-.025em", fontWeight: "300", color: "#06254F"}}>Concrete steps taken by the company</h3>
<figure style={{margin: "16px 0 0", display: "flex", flexDirection: "column", gap: "12px"}}>
<div style={{position: "relative", height: "clamp(280px, 30vw, 440px)", borderRadius: "24px", overflow: "hidden", background: "#b9c8a4"}}>
<img className="fade" onLoad={v.onImg} src="/img/farmer-tree.jpg" alt="A smiling farmer reaching up to tend the branches of a fruit tree" style={{position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 60%"}} />
</div>
<figcaption style={{fontSize: "13px", color: "#57504D"}}>Healthy soil starts with the people who work it.</figcaption>
</figure>
</div>
<ol style={{listStyle: "none", margin: "0", padding: "0"}}>
<li className="row gs-up"><span className="tnum" style={{fontSize: "30px", fontWeight: "300", color: "#0070AC", lineHeight: "1.1"}}>01</span><p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#342C2A", alignSelf: "center"}}>Producing premium-quality <b style={{fontWeight: "700"}}>BIOSTIMULANTS</b> and <b style={{fontWeight: "700"}}>ORGANIC FERTILIZERS</b> with guaranteed quality standards and competitive prices to support regenerative agricultural practices.</p></li>
<li className="row gs-up"><span className="tnum" style={{fontSize: "30px", fontWeight: "300", color: "#0070AC", lineHeight: "1.1"}}>02</span><p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#342C2A", alignSelf: "center"}}>Becoming part of the regenerative agriculture solution by restoring, repairing, and improving soil quality, while reducing reliance on synthetic fertilizers.</p></li>
<li className="row gs-up"><span className="tnum" style={{fontSize: "30px", fontWeight: "300", color: "#0070AC", lineHeight: "1.1"}}>03</span><p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#342C2A", alignSelf: "center"}}>Providing education and empowerment to customers regarding sustainable agricultural practices that are effective, efficient, and environmentally friendly.</p></li>
<li className="row gs-up" style={{borderBottom: "1px solid rgba(6,37,79,.12)"}}><span className="tnum" style={{fontSize: "30px", fontWeight: "300", color: "#0070AC", lineHeight: "1.1"}}>04</span><p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#342C2A", alignSelf: "center"}}>Ensuring that products and services comply with government regulations, as part of a commitment to producing agricultural products that are safe and responsible.</p></li>
</ol>
</div>
</div>
</section>





<section id="science" aria-labelledby="bf-title" style={{background: "#06254F", color: "#fff", padding: "130px 0", marginTop: "120px", scrollMarginTop: "80px"}}>
<div className="wrap" style={{padding: "0 24px", display: "flex", flexDirection: "column", gap: "64px"}}>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<p className="eb lt">APH</p>
<h2 id="bf-title" style={{margin: "0", fontSize: "clamp(36px, 4.4vw, 64px)", lineHeight: "1.04", letterSpacing: "-.035em", fontWeight: "300", color: "#fff"}}><span style={{fontWeight: "600"}}>Business Foundation</span></h2>
</div>
<ol style={{listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: "48px 40px"}}>
<li className="gs-up" style={{display: "flex", flexDirection: "column", gap: "16px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,.25)"}}><span className="tnum" style={{fontSize: "44px", fontWeight: "300", lineHeight: "1", color: "#7FD3FF"}}>01</span><h3 style={{margin: "0", fontSize: "24px", lineHeight: "1.2", fontWeight: "500", color: "#fff"}}>Business integration</h3><p style={{margin: "0", fontSize: "15.5px", lineHeight: "1.7", color: "rgba(255,255,255,.8)"}}>Regenerative agriculture requires more than just quality products. It demands innovation, partnerships, and distribution systems capable of consistently delivering solutions to consumers. Driven by this conviction, PT Artha Prima Humatindo (APH) has built a business foundation that integrates research, production, distribution, and technical services to support agriculture in Indonesia and around the world.</p><span style={{display: "inline-flex", alignSelf: "flex-start", alignItems: "center", minHeight: "32px", padding: "0 14px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(127,211,255,.5)", fontSize: "13px", fontWeight: "500", color: "#9FE0FF", marginTop: "auto"}}>Business integration</span></li>
<li className="gs-up" style={{display: "flex", flexDirection: "column", gap: "16px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,.25)"}}><span className="tnum" style={{fontSize: "44px", fontWeight: "300", lineHeight: "1", color: "#7FD3FF"}}>02</span><h3 style={{margin: "0", fontSize: "24px", lineHeight: "1.2", fontWeight: "500", color: "#fff"}}>Market Segments and Reach</h3><p style={{margin: "0", fontSize: "15.5px", lineHeight: "1.7", color: "rgba(255,255,255,.8)"}}>APH operates through five main business segments: Government Projects, Business-to-Business (B2B), Retail/Free Market, Plantation, and Export. APH has established partnerships with various agribusiness and agrochemical companies. Our products are distributed throughout Indonesia—spanning Sumatra, Java, Kalimantan, Sulawesi, and Nusa Tenggara—and are expanding into Asian markets such as Malaysia, Thailand, Vietnam, the Philippines, Bangladesh, Sri Lanka, Taiwan, and Japan.</p><span style={{display: "inline-flex", alignSelf: "flex-start", alignItems: "center", minHeight: "32px", padding: "0 14px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(127,211,255,.5)", fontSize: "13px", fontWeight: "500", color: "#9FE0FF", marginTop: "auto"}}>Partnerships and expansion</span></li>
<li className="gs-up" style={{display: "flex", flexDirection: "column", gap: "16px", paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,.25)"}}><span className="tnum" style={{fontSize: "44px", fontWeight: "300", lineHeight: "1", color: "#7FD3FF"}}>03</span><h3 style={{margin: "0", fontSize: "24px", lineHeight: "1.2", fontWeight: "500", color: "#fff"}}>Portfolio and Product Development</h3><p style={{margin: "0", fontSize: "15.5px", lineHeight: "1.7", color: "rgba(255,255,255,.8)"}}>Through an ever-evolving product portfolio, APH provides comprehensive solutions for a wide range of crop cultivation needs. Our <b style={{fontWeight: "700"}}>BIOSTIMULANT</b> range includes both Premium and Standard Formulations, alongside <b style={{fontWeight: "700"}}>ORGANIC FERTILIZERS</b>. Every product is developed to enhance fertilizer use efficiency, support soil and plant health, and help boost agricultural productivity.</p><span style={{display: "inline-flex", alignSelf: "flex-start", alignItems: "center", minHeight: "32px", padding: "0 14px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(127,211,255,.5)", fontSize: "13px", fontWeight: "500", color: "#9FE0FF", marginTop: "auto"}}>Agricultural product innovation</span></li>
</ol>
</div>
</section>



<section aria-labelledby="quality-title" className="wrap" style={{padding: "130px 24px", display: "flex", flexDirection: "column", gap: "64px"}}>
<div className="gs-up" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: "32px 80px", alignItems: "end"}}>
<div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<p className="eb">Quality and innovation</p>
<h2 id="quality-title" style={{margin: "0", fontSize: "clamp(36px, 4.4vw, 64px)", lineHeight: "1.04", letterSpacing: "-.035em", fontWeight: "300", color: "#06254F"}}>Certified quality, <span style={{fontWeight: "600"}}>local innovation.</span></h2>
</div>
<div style={{display: "flex", alignItems: "center", gap: "20px"}}>
<img src="/img/iso-sgs.webp" alt="SGS ISO 9001 system certification" style={{width: "80px", height: "80px", objectFit: "contain", display: "block", flex: "none"}} />
<p style={{margin: "0", fontSize: "17px", lineHeight: "1.65", color: "#342C2A"}}>Our quality management system is certified to ISO 9001:2015 by SGS.</p>
</div>
</div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "48px 80px"}}>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "18px"}}>
<h3 style={{margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "#57504D"}}>Commitment to quality</h3>
<ul style={{listStyle: "none", margin: "0", padding: "0"}}>
<li className="tick"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>ISO 9001:2015 quality management</li>
<li className="tick"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Product quality control</li>
<li className="tick"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>A consistent production process</li>
<li className="tick" style={{borderBottom: "1px solid rgba(6,37,79,.12)"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>A focus on what agriculture actually needs</li>
</ul>
</div>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "18px"}}>
<h3 style={{margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "#57504D"}}>Innovation in local raw materials</h3>
<ul style={{listStyle: "none", margin: "0", padding: "0"}}>
<li className="tick"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Local raw materials from Sumatra</li>
<li className="tick"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Solutions for agricultural challenges</li>
<li className="tick"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Greater efficiency for growers</li>
<li className="tick" style={{borderBottom: "1px solid rgba(6,37,79,.12)"}}><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0070AC" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{flex: "none", marginTop: "2px"}}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>Support for regenerative agriculture</li>
</ul>
</div>
</div>
<figure className="gs-up" style={{margin: "0", padding: "0 16px"}}>
<div className="wrap" style={{position: "relative", height: "clamp(360px, 46vw, 680px)", borderRadius: "32px", overflow: "hidden", background: "#cbd9e3"}}>
<img className="fade px-img" onLoad={v.onImg} src="/img/factory.webp" alt="Humatindo factory grounds in Pekanbaru" style={{position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 40%"}} />
</div>
<figcaption className="wrap" style={{padding: "14px 8px 0", fontSize: "13px", color: "#57504D"}}>Factory and production grounds, Pekanbaru, Riau.</figcaption>
</figure></section>

<section id="reach" aria-labelledby="reach-title" className="wrap" style={{padding: "0 24px 130px", scrollMarginTop: "80px", display: "flex", flexDirection: "column", gap: "64px"}}>
<div className="gs-up" style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 460px), 1fr))", gap: "32px 80px", alignItems: "end"}}>
<div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<p className="eb">Our reach</p>
<h2 id="reach-title" style={{margin: "0", fontSize: "clamp(40px, 5vw, 76px)", lineHeight: "1.02", letterSpacing: "-.035em", fontWeight: "300", color: "#06254F"}}>From Riau <span style={{fontWeight: "600"}}>to the rest of Asia.</span></h2>
</div>
<p style={{margin: "0", fontSize: "17px", lineHeight: "1.7", color: "#342C2A"}}>Our products are used across Indonesia's main islands and travel to growers in eight export markets, through partnerships with agribusiness and agrochemical companies.</p>
</div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 400px), 1fr))", gap: "48px 80px"}}>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "18px"}}>
<h3 style={{margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "#57504D"}}>Across Indonesia</h3>
<p className="place" style={{margin: "0", color: "#06254F"}}>Sumatra · Java · Kalimantan · Sulawesi · Nusa Tenggara</p>
</div>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "18px"}}>
<h3 style={{margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "#57504D"}}>Export markets</h3>
<p className="place" style={{margin: "0", color: "#0070AC"}}>Malaysia · Thailand · Vietnam · the Philippines · Bangladesh · Sri Lanka · Taiwan · Japan</p>
</div>
</div>
<div className="gs-up" style={{display: "flex", flexDirection: "column", gap: "18px", paddingTop: "32px", borderTop: "1px solid rgba(6,37,79,.12)"}}>
<h3 style={{margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "#57504D"}}>Who we work with</h3>
<ul style={{listStyle: "none", margin: "0", padding: "0", display: "flex", flexWrap: "wrap", gap: "10px"}}>
<li style={{display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(6,37,79,.2)", fontSize: "15px", fontWeight: "500", color: "#06254F"}}>Government projects</li>
<li style={{display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(6,37,79,.2)", fontSize: "15px", fontWeight: "500", color: "#06254F"}}>Business-to-business</li>
<li style={{display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(6,37,79,.2)", fontSize: "15px", fontWeight: "500", color: "#06254F"}}>Retail and open market</li>
<li style={{display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(6,37,79,.2)", fontSize: "15px", fontWeight: "500", color: "#06254F"}}>Plantations</li>
<li style={{display: "inline-flex", alignItems: "center", minHeight: "44px", padding: "0 18px", borderRadius: "999px", boxShadow: "inset 0 0 0 1px rgba(6,37,79,.2)", fontSize: "15px", fontWeight: "500", color: "#06254F"}}>Export partners</li>
</ul>
</div>
</section>

<section aria-labelledby="apri-title" style={{padding: "0 16px 120px"}}>

</section>

<section id="contact" aria-labelledby="cta-title" style={{padding: "0 16px 16px", scrollMarginTop: "80px"}}>
<div className="wrap gs-up" style={{borderRadius: "32px", background: "#30318C", color: "#fff", padding: "clamp(36px, 5vw, 80px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "48px 80px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "24px"}}>
<p className="eb lt">Where to find us</p>
<h2 id="cta-title" style={{margin: "0", fontSize: "clamp(36px, 4.4vw, 64px)", lineHeight: "1.04", letterSpacing: "-.035em", fontWeight: "300", color: "#fff"}}>From Riau to Banten, <span style={{fontWeight: "600"}}>and beyond.</span></h2>
<p style={{margin: "0", maxWidth: "520px", fontSize: "17px", lineHeight: "1.7", color: "rgba(255,255,255,.86)"}}>For partnerships, distribution and export enquiries, our team is ready to talk.</p>
<div style={{display: "flex", flexWrap: "wrap", gap: "12px"}}>
<a className="btn btn-w" href="mailto:digitalbranding@humatindo.com">Contact our team</a>
<a className="btn btn-o" href="https://wa.me/6287783863777" target="_blank" rel="noopener">WhatsApp</a><a className="btn btn-o" href="https://line.me/R/ti/p/~humatindo" target="_blank" rel="noopener">LINE</a>
</div>
</div>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 220px), 1fr))", gap: "32px", alignContent: "end"}}>
<div style={{display: "flex", flexDirection: "column", gap: "10px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,.3)"}}><h3 style={{margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "#9FE0FF"}}>Head office</h3><p style={{margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#fff"}}>Jl. Riau No. 18, Kel. Air Hitam, Kec. Payung Sekaki, Pekanbaru, Riau 28291</p><a className="mlink" href="https://maps.app.goo.gl/YcrkyjtnGGWVeqXS7" target="_blank" rel="noopener" style={{color: "#fff"}}>Open in Google Maps</a></div>
<div style={{display: "flex", flexDirection: "column", gap: "10px", paddingTop: "20px", borderTop: "1px solid rgba(255,255,255,.3)"}}><h3 style={{margin: "0", fontSize: "13px", fontWeight: "600", letterSpacing: ".14em", textTransform: "uppercase", color: "#9FE0FF"}}>Branch office</h3><p style={{margin: "0", fontSize: "15px", lineHeight: "1.6", color: "#fff"}}>Pergudangan Tunas Bitung, Blok C2 No. 7, Pasir Jaya, Cikupa, Tangerang, Banten 15710</p><a className="mlink" href="https://maps.app.goo.gl/swH9nxKgBSsAaCen6" target="_blank" rel="noopener" style={{color: "#fff"}}>Open in Google Maps</a></div>
</div>
</div>
</section>
</main>

<footer style={{background: "#fff", padding: "80px 24px 32px"}}>
<div className="wrap" style={{display: "flex", flexDirection: "column", gap: "56px"}}>
<div style={{display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "40px"}}>
<div style={{display: "flex", flexDirection: "column", gap: "16px"}}>
<img src="/img/logo-full.webp" alt="PT Artha Prima Humatindo — Leading in biostimulant and organic fertilizer" style={{width: "190px", height: "auto", display: "block"}} />
<p style={{margin: "0", fontSize: "14px", lineHeight: "1.6", color: "#57504D", maxWidth: "260px"}}>Leading in biostimulant and organic fertilizer, from Riau since 2016.</p>
</div>
<nav aria-label="Company" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Company</h3><a className="fl" href="/about">About us</a><a className="fl" href="/">Our story</a><a className="fl" href="#vision-title">Vision and mission</a><a className="fl" href="#quality-title">Quality and ISO</a></nav>
<nav aria-label="Products" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Products</h3><a className="fl" href="/products">Premium biostimulant</a><a className="fl" href="/products">Advanced biostimulant</a></nav>
<nav aria-label="Contact" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Contact</h3><a className="fl" href="mailto:digitalbranding@humatindo.com">digitalbranding@humatindo.com</a><a className="fl tnum" href="tel:+6287783863777">+62 877 8386 3777</a><a className="fl" href="https://wa.me/6287783863777" target="_blank" rel="noopener">WhatsApp</a></nav>
<nav aria-label="Follow us" style={{display: "flex", flexDirection: "column", gap: "4px"}}><h3 style={{margin: "0 0 8px", fontSize: "13px", fontWeight: "600", letterSpacing: ".1em", textTransform: "uppercase", color: "#06254F"}}>Follow us</h3><a className="fl" href="https://www.instagram.com/bio_stimulant" target="_blank" rel="noopener">Instagram</a><a className="fl" href="https://www.youtube.com/@humatindo" target="_blank" rel="noopener">YouTube</a><a className="fl" href="https://www.facebook.com/share/1EuycTwTWW/" target="_blank" rel="noopener">Facebook</a><a className="fl" href="https://www.tiktok.com/@aph.humatindo" target="_blank" rel="noopener">TikTok</a></nav>
</div>
<div style={{paddingTop: "24px", borderTop: "1px solid rgba(6,37,79,.12)", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "16px", fontSize: "13px", color: "#57504D"}}>
<span>© 2026 PT Artha Prima Humatindo. All rights reserved.</span>
<span style={{display: "flex", alignItems: "center", gap: "10px"}}><img src="/img/iso-sgs.webp" alt="SGS ISO 9001 system certification" style={{width: "40px", height: "40px", objectFit: "contain"}} />ISO 9001:2015 · SGS</span>
<a href="#contact" style={{color: "#57504D"}}>Privacy policy</a>
</div>
</div>
</footer>
</div></>);
  }
}

export default StoryAbout;
