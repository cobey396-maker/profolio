"use client";

import { useState } from "react";

type CardKey = "sched" | "bot" | "shield" | "town" | "edge";

export default function Home() {
  const [open, setOpen] = useState<Record<CardKey, boolean>>({
    sched: false, bot: false, shield: false, town: false, edge: false,
  });
  const accent = "#00C3FF";
  const mk = (k: CardKey) => ({
    open: open[k],
    label: open[k] ? "Hide details" : "See details",
    toggle: () => setOpen((o) => ({ ...o, [k]: !o[k] })),
  });
  const v = {
    accent,
    accentInk: accent,
    accentTint: accent + "1A",
    sched: mk("sched"),
    bot: mk("bot"),
    shield: mk("shield"),
    town: mk("town"),
    edge: mk("edge"),
  };

  return (
<div style={{"--accent":`${v.accent}`,"--accent-ink":`${v.accentInk}`,"--tint":`${v.accentTint}`,"--ink":"#F5F5F7","--muted":"#A1A1A6","--paper":"#0A0A0C","--sand":"#141418","--card":"#1C1C21","--on-accent":"#0A0A0C","fontFamily":"Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',system-ui,sans-serif","color":"var(--ink)","background":"var(--paper)","WebkitFontSmoothing":"antialiased"}}>

<header style={{"background":"#000","padding":"12px max(40px,calc((100% - 1120px)/2))","boxSizing":"border-box","display":"flex","flexWrap":"wrap","alignItems":"center","justifyContent":"space-between","gap":"16px"}}>
<a href="#top" style={{"fontSize":"19px","fontWeight":"700","letterSpacing":"-0.02em","color":"#F5F5F7","textDecoration":"none"}}>Cobey</a>
<nav aria-label="Sections" style={{"display":"flex","flexWrap":"wrap","gap":"28px"}}>
<a href="#projects" style={{"fontSize":"15px","fontWeight":"500","color":"#F5F5F7","textDecoration":"none","display":"inline-flex","alignItems":"center","minHeight":"44px"}}>Projects</a>
<a href="#toolkit" style={{"fontSize":"15px","fontWeight":"500","color":"#F5F5F7","textDecoration":"none","display":"inline-flex","alignItems":"center","minHeight":"44px"}}>Toolkit</a>
<a href="#contact" style={{"fontSize":"15px","fontWeight":"500","color":"#F5F5F7","textDecoration":"none","display":"inline-flex","alignItems":"center","minHeight":"44px"}}>Contact</a>
</nav>
</header>

<main id="top">
<section style={{"position":"relative","overflow":"hidden"}}>
<div style={{"position":"relative","maxWidth":"1320px","margin":"0 auto","padding":"44px 24px 0","boxSizing":"border-box","height":"clamp(600px,62vw,880px)","display":"flex","flexDirection":"column","alignItems":"center","textAlign":"center"}}>
<div aria-hidden="true" style={{"position":"absolute","left":"50%","bottom":"-10%","width":"min(900px,110%)","aspectRatio":"1 / 1","translate":"-50% 0","borderRadius":"50%","background":"radial-gradient(closest-side,rgba(255,255,255,.09),rgba(255,255,255,0))"}}></div>
<p className="in" style={{"position":"relative","zIndex":"4","margin":"0 0 10px","fontSize":"clamp(17px,1.8vw,24px)","color":"var(--ink)"}}>Hi, my name is Cobey and I'm a</p>
<div style={{"display":"grid","width":"100%"}}>
<h1 className="big in d1" style={{"gridArea":"1 / 1","position":"relative","zIndex":"1"}}><span className="solid">Software</span><span className="ghost">Developer</span></h1>
<p className="big in d1" aria-hidden="true" style={{"gridArea":"1 / 1","position":"relative","zIndex":"3","pointerEvents":"none"}}><span className="ghost">Software</span><span style={{"visibility":"hidden"}}>Developer</span></p>
</div>
<img className="photo" src="/img/cobey.webp" alt="Cobey smiling, wearing a black tee and silver cross chain" style={{"position":"absolute","zIndex":"2","left":"50%","bottom":"0","transform":"translateX(-50%)","height":"83%","width":"auto","maxWidth":"none","display":"block","WebkitMaskImage":"linear-gradient(to bottom,#000 72%,transparent 99%)","maskImage":"linear-gradient(to bottom,#000 72%,transparent 99%)"}} />
<div className="in d3" style={{"position":"absolute","zIndex":"4","left":"0","right":"0","bottom":"44px","padding":"0 40px","boxSizing":"border-box","display":"flex","flexWrap":"wrap","alignItems":"flex-end","justifyContent":"space-between","gap":"20px"}}>
<p style={{"margin":"0","flex":"1 1 220px","textAlign":"left","fontSize":"clamp(18px,2vw,28px)","lineHeight":"1.25","color":"var(--ink)"}}>I build <span className="rot" style={{"display":"inline-block","verticalAlign":"top","height":"1.25em","color":"var(--accent)"}}><span className="sizer">websites.</span><span className="w w1">apps.</span><span className="w w2">AI tools.</span><span className="w w3">websites.</span><span className="w w4">bots.</span></span></p>
<div style={{"display":"flex","flexWrap":"wrap","justifyContent":"center","gap":"12px"}}>
<a href="#projects" className="btn" style={{"display":"inline-flex","alignItems":"center","gap":"10px","minHeight":"52px","padding":"0 28px","borderRadius":"980px","background":"var(--accent)","color":"var(--on-accent)","fontSize":"16px","fontWeight":"600","textDecoration":"none"}}>See my work<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6" /></svg></a>
<a href="#contact" className="btn" style={{"display":"inline-flex","alignItems":"center","minHeight":"52px","padding":"0 28px","borderRadius":"980px","border":"1.5px solid var(--ink)","background":"rgba(10,10,12,.55)","color":"var(--ink)","fontSize":"16px","fontWeight":"600","textDecoration":"none"}}>Get in touch</a>
</div>
<p style={{"margin":"0","flex":"1 1 220px","textAlign":"right","fontSize":"15px","lineHeight":"1.5","color":"var(--muted)"}}>Computer science<br />NC A&amp;T · Class of 2030</p>
</div>
</div>
</section>

<section id="about" style={{"borderTop":"1px solid #1F1F24"}}>
<div style={{"maxWidth":"1200px","margin":"0 auto","padding":"112px 40px","boxSizing":"border-box","display":"flex","flexWrap":"wrap","gap":"48px 64px"}}>
<h2 className="rv" style={{"margin":"0","flex":"1 1 320px","fontSize":"clamp(40px,6vw,76px)","lineHeight":"1","fontWeight":"800","letterSpacing":"-0.045em"}}>A little <em className="serif">about me.</em></h2>
<div className="rv" style={{"flex":"1 1 520px","display":"flex","flexDirection":"column","gap":"18px"}}>
<p style={{"margin":"0","fontSize":"18px","lineHeight":"1.6","color":"var(--muted)","textWrap":"pretty"}}>I taught myself to code and started building before I had a single CS class. Before college I shipped BudgetLock, a budgeting app I designed and built from front to back.</p><p style={{"margin":"0","fontSize":"18px","lineHeight":"1.6","color":"var(--muted)","textWrap":"pretty"}}>Now I'm a first-year computer science student at North Carolina A&amp;T in Greensboro. I spend my time on projects like the ones below, and this fall I took on HackNCAT 10.0 with team Syntax.</p><p style={{"margin":"0","fontSize":"18px","lineHeight":"1.6","color":"var(--muted)","textWrap":"pretty"}}>In my free time outside of coding, I like to play basketball and plan things out, pretty much anything.</p>
<span style={{"display":"inline-flex","alignItems":"center","gap":"10px","fontSize":"15px","color":"var(--muted)","marginTop":"6px"}}><span className="pulse" style={{"width":"10px","height":"10px","borderRadius":"50%","background":"#1F9D55","display":"inline-block"}}></span>Open to Summer 2027 internships</span>
</div>
</div>
</section>

<section id="projects" style={{"background":"var(--sand)"}}>
<div style={{"maxWidth":"1200px","margin":"0 auto","padding":"96px 40px 112px","boxSizing":"border-box","display":"flex","flexDirection":"column","gap":"48px"}}>
<div className="rv" style={{"display":"flex","flexDirection":"column","gap":"12px"}}>
<h2 style={{"margin":"0","fontSize":"clamp(40px,6vw,76px)","lineHeight":"1","fontWeight":"800","letterSpacing":"-0.045em"}}>Selected <em className="serif">work.</em></h2>
<p style={{"margin":"0","fontSize":"19px","lineHeight":"1.45","color":"var(--muted)","maxWidth":"560px"}}>Five projects. Open any card to see how it works.</p>
</div>
<div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(420px,100%),1fr))","gap":"24px"}}>
<article className="card rv" style={{"gridColumn":"1 / -1","display":"flex","flexWrap":"wrap","background":"var(--card)","borderRadius":"32px","overflow":"hidden"}}><div className="shot" style={{"flex":"1 1 440px","minHeight":"340px","aspectRatio":"16 / 10","position":"relative","overflow":"hidden","background":"#000"}}><img className="shot-img" src="/img/schedule-planner.webp" alt="The Schedule Planner friends screen, showing a weekly leaderboard and shared free time" style={{"position":"absolute","top":"0","left":"0","width":"100%","height":"100%","objectFit":"cover","objectPosition":"50% 0%","display":"block"}} /></div><div style={{"flex":"1 1 440px","display":"flex","flexDirection":"column","justifyContent":"center","gap":"18px","padding":"48px","boxSizing":"border-box","minWidth":"0"}}>
<div style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"10px"}}><span style={{"fontSize":"14px","fontWeight":"600","color":"var(--accent-ink)"}}>Featured · App</span><span style={{"fontSize":"13px","fontWeight":"600","lineHeight":"18px","padding":"4px 10px","borderRadius":"980px","background":"var(--accent)","color":"var(--on-accent)"}}>In development</span></div>
<h3 style={{"margin":"0","fontSize":"40px","lineHeight":"1.1","fontWeight":"700","letterSpacing":"-0.03em","color":"var(--ink)"}}>Schedule Planner</h3>
<p style={{"margin":"0","fontSize":"17px","lineHeight":"1.5","color":"var(--muted)","textWrap":"pretty"}}>A scheduling app for teens and young adults that plans your day for you. Add what you need to do, and it fills the open gaps in your calendar and reschedules anything you miss.</p>
<div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Auto-planner</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Great for college students</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Plain-English input</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Streaks and points</span></div>
{v.sched.open && (<>
<div style={{"display":"flex","flexDirection":"column","gap":"18px","borderTop":"1px solid #2C2C33","paddingTop":"24px","marginTop":"4px"}}>
<h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>What it does</h4><ul style={{"margin":"0","padding":"0 0 0 20px","display":"flex","flexDirection":"column","gap":"8px","fontSize":"16px","lineHeight":"1.5","color":"#C7C7CC"}}><li style={{"margin":"0","padding":"0"}}>The auto-planner fits your tasks into open gaps and moves missed blocks to the next free slot.</li><li style={{"margin":"0","padding":"0"}}>Friend overlap shows when your schedule and a friend's are both free.</li><li style={{"margin":"0","padding":"0"}}>Plain-English input lets you type a task the way you would say it.</li><li style={{"margin":"0","padding":"0"}}>Streaks and points reward you for completing the blocks you planned.</li></ul><h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>Built with</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}><span style={{"background":"#FFF4CC","color":"#5C4400","padding":"1px 8px","borderRadius":"6px"}}>[ADD STACK]</span></p>
</div>
</>)}
<div style={{"display":"flex","marginTop":"auto"}}><button className="more" onClick={v.sched.toggle} aria-expanded={v.sched.open} style={{"font":"inherit","fontSize":"16px","fontWeight":"600","color":"var(--accent-ink)","background":"transparent","border":"0","padding":"0 4px 0 0","minHeight":"44px","cursor":"pointer"}}>{v.sched.label}</button></div>
</div></article>
<article className="card rv" style={{"display":"flex","flexDirection":"column","background":"var(--card)","borderRadius":"32px","overflow":"hidden"}}><div className="shot" style={{"width":"100%","aspectRatio":"16 / 10","position":"relative","overflow":"hidden","background":"#0d1117"}}><img className="shot-img" src="/img/trading-dashboard.webp" alt="The trading bot performance dashboard with net P&L, drawdown and open positions" style={{"position":"absolute","top":"0","left":"0","width":"100%","height":"100%","objectFit":"contain","objectPosition":"50% 50%","display":"block"}} /></div><div style={{"flex":"1 1 auto","display":"flex","flexDirection":"column","justifyContent":"flex-start","gap":"18px","padding":"32px","boxSizing":"border-box","minWidth":"0"}}>
<div style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"10px"}}><span style={{"fontSize":"14px","fontWeight":"600","color":"var(--accent-ink)"}}>Automation · Trading</span></div>
<h3 style={{"margin":"0","fontSize":"32px","lineHeight":"1.1","fontWeight":"700","letterSpacing":"-0.03em","color":"var(--ink)"}}>Automated Trading Bot</h3>
<p style={{"margin":"0","fontSize":"17px","lineHeight":"1.5","color":"var(--muted)","textWrap":"pretty"}}>A bot that trades prop firm evaluation accounts. Strategies are written in Pine Script on TradingView and sent to Tradovate through TradersPost webhooks.</p>
<div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Pine Script</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>TradingView</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>TradersPost</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Tradovate</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Next.js</span></div>
{v.bot.open && (<>
<div style={{"display":"flex","flexDirection":"column","gap":"18px","borderTop":"1px solid #2C2C33","paddingTop":"24px","marginTop":"4px"}}>
<h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>How each strategy ships</h4><div style={{"display":"flex","flexWrap":"wrap","gap":"10px"}}><div style={{"flex":"1 1 140px","display":"flex","flexDirection":"column","gap":"4px","padding":"14px 16px","borderRadius":"16px","background":"var(--sand)"}}><span style={{"fontSize":"13px","color":"var(--muted)","fontWeight":"500"}}>Stage 1</span><span style={{"fontSize":"17px","fontWeight":"600","color":"var(--ink)"}}>Backtest</span></div><div style={{"flex":"1 1 140px","display":"flex","flexDirection":"column","gap":"4px","padding":"14px 16px","borderRadius":"16px","background":"var(--sand)"}}><span style={{"fontSize":"13px","color":"var(--muted)","fontWeight":"500"}}>Stage 2</span><span style={{"fontSize":"17px","fontWeight":"600","color":"var(--ink)"}}>Paper trade</span></div><div style={{"flex":"1 1 140px","display":"flex","flexDirection":"column","gap":"4px","padding":"14px 16px","borderRadius":"16px","background":"var(--sand)"}}><span style={{"fontSize":"13px","color":"var(--muted)","fontWeight":"500"}}>Stage 3</span><span style={{"fontSize":"17px","fontWeight":"600","color":"var(--ink)"}}>Live</span></div></div><h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>Performance dashboard</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}>A Next.js, TypeScript and Tailwind dashboard reads the Tradovate API and shows P&amp;L, win rate, drawdown and a trade log. It falls back to demo data when no API credentials are set.</p><h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>Code</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}><span style={{"background":"#FFF4CC","color":"#5C4400","padding":"1px 8px","borderRadius":"6px"}}>[ADD GITHUB LINK]</span></p>
</div>
</>)}
<div style={{"display":"flex","marginTop":"auto"}}><button className="more" onClick={v.bot.toggle} aria-expanded={v.bot.open} style={{"font":"inherit","fontSize":"16px","fontWeight":"600","color":"var(--accent-ink)","background":"transparent","border":"0","padding":"0 4px 0 0","minHeight":"44px","cursor":"pointer"}}>{v.bot.label}</button></div>
</div></article>
<article className="card rv" style={{"display":"flex","flexDirection":"column","background":"var(--card)","borderRadius":"32px","overflow":"hidden"}}><div className="shot" style={{"width":"100%","aspectRatio":"16 / 10","position":"relative","overflow":"hidden","background":"#0a1a2e"}}><img className="shot-img" src="/img/shield-ops.webp" alt="The Shield Ops overview showing a login passing through the AI Shield to the firewall and company network" style={{"position":"absolute","top":"0","left":"0","width":"100%","height":"100%","objectFit":"cover","objectPosition":"50% 0%","display":"block"}} /></div><div style={{"flex":"1 1 auto","display":"flex","flexDirection":"column","justifyContent":"flex-start","gap":"18px","padding":"32px","boxSizing":"border-box","minWidth":"0"}}>
<div style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"10px"}}><span style={{"fontSize":"14px","fontWeight":"600","color":"var(--accent-ink)"}}>Hackathon · Security</span></div>
<h3 style={{"margin":"0","fontSize":"32px","lineHeight":"1.1","fontWeight":"700","letterSpacing":"-0.03em","color":"var(--ink)"}}>Shield Ops</h3>
<p style={{"margin":"0","fontSize":"17px","lineHeight":"1.5","color":"var(--muted)","textWrap":"pretty"}}>An AI shield that sits at the edge of Cisco's VPN. It proposes virtual patches, and a human approves each one before it is applied.</p>
<div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Cisco track</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>AI</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Virtual patching</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Human approval</span></div>
{v.shield.open && (<>
<div style={{"display":"flex","flexDirection":"column","gap":"18px","borderTop":"1px solid #2C2C33","paddingTop":"24px","marginTop":"4px"}}>
<h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>The event</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}>Built with team Syntax at HackNCAT 10.0 for Track 01, Operation Digital Shield. The hackathon is run by the NC A&amp;T College of Engineering and sponsored by Cisco. We presented it as an 8-minute pitch with a live demo.</p><h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>Code</h4><a href="https://github.com/cobey396-maker/Hackathon-Syntax" style={{"color":"var(--accent-ink)","fontSize":"16px","fontWeight":"500","textDecoration":"none"}}>Hackathon-Syntax on GitHub ↗</a>
</div>
</>)}
<div style={{"display":"flex","marginTop":"auto"}}><button className="more" onClick={v.shield.toggle} aria-expanded={v.shield.open} style={{"font":"inherit","fontSize":"16px","fontWeight":"600","color":"var(--accent-ink)","background":"transparent","border":"0","padding":"0 4px 0 0","minHeight":"44px","cursor":"pointer"}}>{v.shield.label}</button></div>
</div></article>
<article className="card rv" style={{"display":"flex","flexDirection":"column","background":"var(--card)","borderRadius":"32px","overflow":"hidden"}}><div data-picture-slot="" style={{"width":"100%","aspectRatio":"16 / 10","background":"oklch(94% 0.03 70)","display":"flex","alignItems":"center","justifyContent":"center","fontSize":"14px","color":"var(--muted)","textAlign":"center","padding":"16px","boxSizing":"border-box"}}>Screenshot of AI Town</div><div style={{"flex":"1 1 auto","display":"flex","flexDirection":"column","justifyContent":"flex-start","gap":"18px","padding":"32px","boxSizing":"border-box","minWidth":"0"}}>
<div style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"10px"}}><span style={{"fontSize":"14px","fontWeight":"600","color":"var(--accent-ink)"}}>Project</span></div>
<h3 style={{"margin":"0","fontSize":"32px","lineHeight":"1.1","fontWeight":"700","letterSpacing":"-0.03em","color":"var(--ink)"}}>AI Town</h3>
<p style={{"margin":"0","fontSize":"17px","lineHeight":"1.5","color":"var(--muted)","textWrap":"pretty"}}>A business run by AI agents inside an online office. The agents work together like a team to complete tasks.</p>
<div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Claude Platform API</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Python</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>TypeScript</span></div>
{v.town.open && (<>
<div style={{"display":"flex","flexDirection":"column","gap":"18px","borderTop":"1px solid #2C2C33","paddingTop":"24px","marginTop":"4px"}}>
<h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>How it works</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}><span style={{"background":"#FFF4CC","color":"#5C4400","padding":"1px 8px","borderRadius":"6px"}}>[ADD: how it works, your role, what you learned]</span></p><h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>Code</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}><span style={{"background":"#FFF4CC","color":"#5C4400","padding":"1px 8px","borderRadius":"6px"}}>[ADD GITHUB LINK]</span></p>
</div>
</>)}
<div style={{"display":"flex","marginTop":"auto"}}><button className="more" onClick={v.town.toggle} aria-expanded={v.town.open} style={{"font":"inherit","fontSize":"16px","fontWeight":"600","color":"var(--accent-ink)","background":"transparent","border":"0","padding":"0 4px 0 0","minHeight":"44px","cursor":"pointer"}}>{v.town.label}</button></div>
</div></article>
<article className="card rv" style={{"display":"flex","flexDirection":"column","background":"var(--card)","borderRadius":"32px","overflow":"hidden"}}><div className="shot" style={{"width":"100%","aspectRatio":"16 / 10","position":"relative","overflow":"hidden","background":"#0d1016"}}><img className="shot-img" src="/img/sports-edge.webp" alt="The Sports Edge Today's picks page with ranked NFL and NBA player props" style={{"position":"absolute","top":"0","left":"0","width":"100%","height":"100%","objectFit":"contain","objectPosition":"50% 50%","display":"block"}} /></div><div style={{"flex":"1 1 auto","display":"flex","flexDirection":"column","justifyContent":"flex-start","gap":"18px","padding":"32px","boxSizing":"border-box","minWidth":"0"}}>
<div style={{"display":"flex","flexWrap":"wrap","alignItems":"center","gap":"10px"}}><span style={{"fontSize":"14px","fontWeight":"600","color":"var(--accent-ink)"}}>Product · Media</span></div>
<h3 style={{"margin":"0","fontSize":"32px","lineHeight":"1.1","fontWeight":"700","letterSpacing":"-0.03em","color":"var(--ink)"}}>Sports Edge</h3>
<p style={{"margin":"0","fontSize":"17px","lineHeight":"1.5","color":"var(--muted)","textWrap":"pretty"}}>An NFL and NBA brand with a paid subscription. AI-generated videos go out daily on TikTok and Instagram.</p>
<div style={{"display":"flex","flexWrap":"wrap","gap":"8px"}}><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>NFL</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>NBA</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>AI video</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>TikTok</span><span style={{"fontSize":"14px","fontWeight":"500","lineHeight":"20px","padding":"6px 14px","borderRadius":"980px","background":"var(--sand)","color":"var(--ink)"}}>Instagram</span></div>
{v.edge.open && (<>
<div style={{"display":"flex","flexDirection":"column","gap":"18px","borderTop":"1px solid #2C2C33","paddingTop":"24px","marginTop":"4px"}}>
<h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>What subscribers get</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}><span style={{"background":"#FFF4CC","color":"#5C4400","padding":"1px 8px","borderRadius":"6px"}}>[ADD: what the subscription includes and what is automated]</span></p><h4 style={{"margin":"0","fontSize":"14px","fontWeight":"600","letterSpacing":".02em","color":"var(--ink)"}}>Link</h4><p style={{"margin":"0","fontSize":"16px","lineHeight":"1.55","color":"#C7C7CC","textWrap":"pretty"}}><span style={{"background":"#FFF4CC","color":"#5C4400","padding":"1px 8px","borderRadius":"6px"}}>[ADD LINK]</span></p>
</div>
</>)}
<div style={{"display":"flex","marginTop":"auto"}}><button className="more" onClick={v.edge.toggle} aria-expanded={v.edge.open} style={{"font":"inherit","fontSize":"16px","fontWeight":"600","color":"var(--accent-ink)","background":"transparent","border":"0","padding":"0 4px 0 0","minHeight":"44px","cursor":"pointer"}}>{v.edge.label}</button></div>
</div></article>
</div>
</div>
</section>

<section id="toolkit">
<div style={{"maxWidth":"1200px","margin":"0 auto","padding":"96px 40px 112px","boxSizing":"border-box","display":"flex","flexDirection":"column","gap":"40px"}}>
<h2 className="rv" style={{"margin":"0","fontSize":"clamp(40px,6vw,76px)","lineHeight":"1","fontWeight":"800","letterSpacing":"-0.045em","textAlign":"center"}}>What I <em className="serif">build with.</em></h2>
<div style={{"display":"grid","gridTemplateColumns":"repeat(auto-fit,minmax(min(240px,100%),1fr))","gap":"24px"}}>
<div className="tk rv" style={{"display":"flex","flexDirection":"column","gap":"14px","padding":"28px","borderRadius":"28px","background":"var(--sand)"}}><h3 style={{"margin":"0","fontSize":"15px","fontWeight":"600","color":"var(--muted)"}}>Frontend</h3><div style={{"display":"flex","flexDirection":"column","gap":"6px"}}><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>React</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Next.js</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>TypeScript</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Tailwind CSS</span></div></div><div className="tk rv" style={{"display":"flex","flexDirection":"column","gap":"14px","padding":"28px","borderRadius":"28px","background":"var(--sand)"}}><h3 style={{"margin":"0","fontSize":"15px","fontWeight":"600","color":"var(--muted)"}}>Backend and data</h3><div style={{"display":"flex","flexDirection":"column","gap":"6px"}}><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Supabase</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>PostgreSQL</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Prisma</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Python</span></div></div><div className="tk rv" style={{"display":"flex","flexDirection":"column","gap":"14px","padding":"28px","borderRadius":"28px","background":"var(--sand)"}}><h3 style={{"margin":"0","fontSize":"15px","fontWeight":"600","color":"var(--muted)"}}>Tools and deploy</h3><div style={{"display":"flex","flexDirection":"column","gap":"6px"}}><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Git and GitHub</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Vercel</span><span style={{"fontSize":"21px","fontWeight":"600","letterSpacing":"-0.01em","color":"var(--ink)"}}>Netlify</span></div></div>
</div>
</div>
</section>
</main>

<footer id="contact" style={{"background":"#000","color":"#F5F5F7"}}>
<div style={{"maxWidth":"1200px","margin":"0 auto","padding":"120px 40px 48px","boxSizing":"border-box","display":"flex","flexDirection":"column","gap":"72px"}}>
<div className="rv" style={{"display":"flex","flexDirection":"column","alignItems":"center","textAlign":"center","gap":"22px","maxWidth":"860px","width":"100%","margin":"0 auto"}}>
<h2 style={{"margin":"0","fontSize":"clamp(40px,6vw,76px)","lineHeight":"1","fontWeight":"800","letterSpacing":"-0.045em","textWrap":"balance"}}>Looking for your next <em className="serif" style={{"color":"var(--accent)"}}>developer?</em></h2>
<p style={{"margin":"0","fontSize":"20px","lineHeight":"1.5","color":"#F5F5F7"}}>If you are hiring, I would like to hear from you.</p>
<div style={{"display":"flex","flexWrap":"wrap","justifyContent":"center","gap":"12px","marginTop":"14px"}}>
<a href="mailto:Cobeydelapp87@gmail.com" className="btn" style={{"display":"inline-flex","alignItems":"center","minHeight":"54px","padding":"0 30px","borderRadius":"980px","background":"var(--accent)","color":"var(--on-accent)","fontSize":"17px","fontWeight":"600","textDecoration":"none"}}>Cobeydelapp87@gmail.com</a>
<a href="https://github.com/cobey396-maker/Hackathon-Syntax" className="btn" style={{"display":"inline-flex","alignItems":"center","minHeight":"54px","padding":"0 30px","borderRadius":"980px","border":"1.5px solid #F5F5F7","color":"#F5F5F7","fontSize":"17px","fontWeight":"600","textDecoration":"none"}}>GitHub</a>
<a href="https://www.linkedin.com/in/cobey-delapp-105340414/" className="btn" style={{"display":"inline-flex","alignItems":"center","minHeight":"54px","padding":"0 30px","borderRadius":"980px","border":"1.5px solid #F5F5F7","color":"#F5F5F7","fontSize":"17px","fontWeight":"600","textDecoration":"none"}}>LinkedIn</a>
</div>
</div>
<p style={{"margin":"0","fontSize":"14px","color":"#F5F5F7","borderTop":"1px solid rgba(250,248,244,.25)","paddingTop":"24px","textAlign":"left"}}>Cobey · North Carolina A&amp;T State University · Greensboro, NC</p>
</div>
</footer>
</div>
  );
}
