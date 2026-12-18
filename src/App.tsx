import { useEffect, useRef, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'

const icons: Record<string, ReactNode> = {
  logo: <><path d="m12 2 9 5v10l-9 5-9-5V7z"/><path d="m3 7 9 5 9-5M12 12v10M7.5 4.5l9 5v5"/></>,
  arrow: <path d="M4 12h15m-6-6 6 6-6 6"/>,
  chevron: <path d="m9 18 6-6-6-6"/>,
  play: <path d="m9 5 12 7-12 7z"/>,
  brain: <><path d="M9 3a3 3 0 0 0-3 3v1a4 4 0 0 0-2 7 4 4 0 0 0 3 5 2.5 2.5 0 0 0 5-1V6a3 3 0 0 0-3-3Zm6 0a3 3 0 0 1 3 3v1a4 4 0 0 1 2 7 4 4 0 0 1-3 5 2.5 2.5 0 0 1-5-1V6a3 3 0 0 1 3-3Z"/><path d="M6 7c0 2 1 3 3 3m9-3c0 2-1 3-3 3M7 19c0-2 1-3 2-3m8 3c0-2-1-3-2-3"/></>,
  blocks: <><path d="m12 2 4 2.5v5L12 12 8 9.5v-5zM6 12l4 2.5v5L6 22l-4-2.5v-5zM18 12l4 2.5v5L18 22l-4-2.5v-5z"/><path d="m8 4.5 4 2.5 4-2.5M12 7v5m-10 2.5L6 17l4-2.5M6 17v5m8-7.5 4 2.5 4-2.5M18 17v5"/></>,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3m-4 4v3"/></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></>,
  file: <><path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/></>,
  wallet: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M21 10h-6v4h6m-4-2h.1"/></>,
  clock: <><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  plus: <path d="M12 5v14M5 12h14"/>,
  users: <><circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 4v2"/></>,
  upload: <path d="M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5"/>,
  exit: <path d="M10 3H4v18h6m4-14 5 5-5 5m-5-5h10"/>,
  x: <path d="m6 6 12 12M18 6 6 18"/>,
  menu: <path d="M4 6h16M4 12h16M4 18h16"/>,
}

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">{icons[name]}</svg>
}

const buttonStyle = 'inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60'
const tones = {
  primary: 'bg-royal text-white hover:bg-[#2045b6]',
  cyan: 'bg-electric text-ink hover:bg-[#57def1]',
  light: 'border border-slate-300 bg-white text-ink hover:bg-slate-100',
  ghost: 'border border-[#405171] text-white hover:bg-white/10',
  danger: 'bg-red-700 text-white hover:bg-red-800',
}
function Button({ children, onClick, tone = 'primary', type = 'button', disabled = false }: { children: ReactNode; onClick?: () => void; tone?: keyof typeof tones; type?: 'button' | 'submit'; disabled?: boolean }) {
  return <button type={type} onClick={onClick} disabled={disabled} className={`${buttonStyle} ${tones[tone]}`}>{children}</button>
}
function Brand({ light = false, onClick }: { light?: boolean; onClick: () => void }) {
  return <button onClick={onClick} className={`inline-flex min-h-11 items-center gap-2.5 text-left ${light ? 'text-white' : 'text-ink'}`} aria-label="FinChain Forge home">
    <span className={`grid size-9 place-items-center rounded-[10px] ${light ? 'bg-[#162d50] text-electric ring-1 ring-inset ring-cyan-400/30' : 'bg-ink text-electric'}`}><Icon name="logo" size={22}/></span>
    <span className="font-display text-[22px] leading-none font-bold tracking-tight whitespace-nowrap">FinChain <span className={light ? 'text-electric' : 'text-royal'}>Forge</span></span>
  </button>
}

function ForgeArt() {
  return <svg viewBox="0 0 600 440" className="h-auto w-full" aria-hidden="true">
    <defs>
      <radialGradient id="aura"><stop stopColor="#1170ad" stopOpacity=".53"/><stop offset="1" stopColor="#0b1630" stopOpacity="0"/></radialGradient>
      <linearGradient id="top" x2="0.8" y2="1"><stop stopColor="#163e7d"/><stop offset="1" stopColor="#16698a"/></linearGradient>
      <linearGradient id="left" x2="1" y2="1"><stop stopColor="#10274f"/><stop offset="1" stopColor="#164888"/></linearGradient>
      <linearGradient id="right" x2="0" y2="1"><stop stopColor="#155c84"/><stop offset="1" stopColor="#10254d"/></linearGradient>
      <linearGradient id="edge" x2="1" y2="1"><stop stopColor="#5e8dff"/><stop offset=".54" stopColor="#23e0f6"/><stop offset="1" stopColor="#335dd9"/></linearGradient>
      <pattern id="dots" width="21" height="21" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#66b5ff" opacity=".18"/></pattern>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <g id="satellite"><path d="M0-30 32-13V20L0 38-32 20V-13Z" fill="#102951" stroke="#3973bc"/><path d="m0-30 32 17L0 5l-32-18Z" fill="#1c4278" stroke="#528bd3"/><path d="M0 5v33m-32-51L0 5l32-18" fill="none" stroke="#3d7db8"/><path d="m-12-13 12-7 12 7-12 7Z" fill="#2bbbd8" fillOpacity=".42" stroke="#51e1f3"/></g>
    </defs>
    <ellipse cx="308" cy="222" rx="295" ry="212" fill="url(#aura)"/>
    <path d="M36 45h525v364H36z" fill="url(#dots)"/>
    <g fill="none" stroke="#38609d" strokeWidth="1">
      <path d="M43 302 299 167l253 135-256 133zM81 302l217-114 216 114-217 112zM128 302l171-90 170 90-172 89zM170 302l128-67 127 67-128 67z" opacity=".62"/>
      <path d="m95 275 253 133m-200-161 252 134m-200-161 253 134m-201-161 254 134M94 328l255-133M145 354l255-132M196 381l255-132m-204 159 255-132" opacity=".42"/>
      <path d="M97 258v-51l76-42m258 34 62-33v-41m-81 152 63 33v45m-266-83-73 38v32" stroke="#34b8df" strokeDasharray="4 5" opacity=".8"/>
    </g>
    <g fill="#54e3f6" filter="url(#glow)"><circle cx="97" cy="207" r="3"/><circle cx="493" cy="125" r="3"/><circle cx="475" cy="355" r="3"/><circle cx="136" cy="342" r="3"/><circle cx="523" cy="265" r="2.5"/><circle cx="194" cy="75" r="2.5"/></g>
    <use href="#satellite" x="105" y="245"/><use href="#satellite" x="491" y="168"/><use href="#satellite" x="454" y="312" transform="translate(96 67) scale(.79)"/><use href="#satellite" x="180" y="103" transform="translate(44 25) scale(.75)"/>
    <g opacity=".65"><path d="M299 257 420 322 299 388 178 322Z" fill="#102750" stroke="#2a74c7"/><path d="m178 322 121 66 121-66v13l-121 66-121-66z" fill="#102348" stroke="#295c9c"/><path d="m207 322 92-50 92 50-92 50z" fill="none" stroke="#39c7e7" strokeDasharray="5 6"/></g>
    <g>
      <path d="M299 59 412 120v124l-113 62-113-62V120Z" fill="#113368" stroke="url(#edge)" strokeWidth="2" filter="url(#glow)"/>
      <path d="M186 120 299 181v125l-113-62Z" fill="url(#left)" stroke="url(#edge)"/>
      <path d="M299 181 412 120v124l-113 62Z" fill="url(#right)" stroke="url(#edge)"/>
      <path d="M299 59 412 120l-113 61-113-61Z" fill="url(#top)" stroke="url(#edge)"/>
      <path d="M299 75 383 120l-84 45-84-45Zm0 10 65 35-65 35-65-35Z" fill="none" stroke="#57d7ff" strokeOpacity=".55"/>
      <path d="m228 120 71-38 70 38-70 38z" fill="#1e587d" fillOpacity=".65"/>
      <path d="m299 96 25 13v24l-25 13-25-13v-24Zm-25 13 25 13 25-13m-25 13v24m-12-43 25 13v12" stroke="#89f8ff" strokeWidth="2.3" fill="none" filter="url(#glow)"/>
      <path d="M199 148l87 47v94l-87-47zM312 195l87-47v94l-87 47z" fill="none" stroke="#65b5ee" strokeOpacity=".25"/>
      <path d="m210 179 25 14v19l40 22m-65-26 13 7v21l53 29m48-32 32-17v-18l30-16m-61 77 51-27v-15l12-7" fill="none" stroke="#51c6f1" strokeOpacity=".63"/>
      <g fill="#77edff"><circle cx="210" cy="179" r="3"/><circle cx="275" cy="234" r="3"/><circle cx="276" cy="265" r="3"/><circle cx="324" cy="233" r="3"/><circle cx="386" cy="182" r="3"/><circle cx="325" cy="259" r="3"/></g>
    </g>
    <g fontFamily="Inter, sans-serif" fontSize="12" letterSpacing="1.1" fontWeight="600">
      <rect x="383" y="55" width="166" height="33" rx="7" fill="#101f3e" stroke="#2d557c"/><circle cx="399" cy="71.5" r="3" fill="#4ae6cc"/><text x="410" y="76" fill="#c0e9ff">LEDGER VERIFIED</text>
      <rect x="62" y="362" width="145" height="33" rx="7" fill="#101f3e" stroke="#2d557c"/><circle cx="78" cy="378.5" r="3" fill="#50c8ff"/><text x="89" y="383" fill="#c0e9ff">AI RISK ENGINE</text>
    </g>
  </svg>
}

const features = [
  { icon: 'brain', tag: '01 / INTELLIGENCE', title: 'AI-Powered Credit Assessment', detail: 'Understand lending risk with explainable scores and a clear breakdown of the factors behind each prediction.', color: 'bg-blue-50 text-royal', page: 'assessment' },
  { icon: 'blocks', tag: '02 / TRANSPARENCY', title: 'Blockchain-Verified Transactions', detail: 'Follow every decision and repayment through a verifiable ledger, with a clear record at each step.', color: 'bg-cyan-50 text-cyan-800', page: 'ledger' },
  { icon: 'shield', tag: '03 / SECURITY', title: 'Secure Decentralized Documents', detail: 'Explore content-addressed document storage and verify loan agreements with unique IPFS identifiers.', color: 'bg-violet-50 text-violet-700', page: 'documents' },
] as const

const roles = ['Borrower', 'Lender', 'Admin'] as const
type Role = typeof roles[number]
const pages = ['home','login','register','dashboard','apply','assessment','lender','decision','ledger','contracts','documents','admin','system'] as const
type Page = typeof pages[number]
type Navigate = (page: Page) => void
const roleHome: Record<Role, Page> = { Borrower: 'dashboard', Lender: 'lender', Admin: 'admin' }

function Landing({ go, launch }: { go: Navigate; launch: () => void }) {
  return <>
    <header className="relative z-10 border-b border-slate-200 bg-white">
      <div className="mx-auto flex min-h-[76px] max-w-[1280px] flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-2 sm:px-9 lg:px-12">
        <Brand onClick={() => go('home')}/>
        <nav aria-label="Main navigation" className="order-3 mx-auto flex items-center gap-7 text-sm font-medium text-slate-700 sm:order-none">
          <a className="inline-flex min-h-11 items-center hover:text-royal" href="#features">Features</a><a className="inline-flex min-h-11 items-center hover:text-royal" href="#how-it-works">How it works</a>
        </nav>
        <div className="flex items-center gap-1 sm:gap-3"><button className={`${buttonStyle} hover:bg-slate-100`} onClick={() => go('login')}>Log in</button><span className="hidden sm:inline-flex"><Button onClick={launch}>Launch demo <Icon name="arrow" size={16}/></Button></span></div>
      </div>
    </header>
    <main>
      <section className="relative overflow-hidden bg-[#0b152c] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_77%_44%,#132e5c_0%,transparent_55%)]"/>
        <div className="relative mx-auto grid max-w-[1280px] items-center gap-4 px-5 pt-14 pb-10 sm:px-9 md:grid-cols-[1.02fr_1fr] md:py-12 lg:min-h-[492px] lg:px-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-[#2c5271] bg-[#112b47] px-3.5 py-1.5 text-xs font-semibold tracking-[.13em] text-[#a8effa]"><span className="size-1.5 rounded-full bg-electric shadow-[0_0_9px_#12cbea]"/> AI + BLOCKCHAIN LENDING</span>
            <h1 className="mt-6 font-display text-[clamp(2.65rem,5.45vw,5rem)] leading-[.99] font-bold tracking-[-.065em]">Smarter Lending.<br/><span className="text-electric">Transparent Trust.</span></h1>
            <p className="mt-6 max-w-[495px] text-base leading-[1.75] text-[#c1cde2] sm:text-lg">An AI-powered smart lending platform with explainable credit risk, blockchain-verified records, and secure decentralized documents.</p>
            <div className="mt-8 flex flex-wrap gap-3"><Button tone="cyan" onClick={launch}>Get started <Icon name="arrow" size={17}/></Button><a href="#how-it-works" className={`${buttonStyle} ${tones.ghost}`}><Icon name="play" size={15}/> How it works</a></div>
          </div>
          <div className="mx-auto w-full max-w-[610px] md:scale-[1.08]"><ForgeArt/></div>
        </div>
        <div className="relative border-t border-[#273853] bg-[#101c35]/90">
          <div className="mx-auto grid max-w-[1280px] gap-3 px-5 py-4 sm:grid-cols-3 sm:gap-5 sm:px-9 lg:px-12">
            {[['brain','Explainable AI','Know what drives the score'],['blocks','On-chain audit trail','Trace every loan event'],['lock','Digital identity','Demo-verified participants']].map(([icon,title,desc]) => <div key={title} className="flex items-center gap-3.5 sm:justify-center"><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-[#182e4e] text-electric"><Icon name={icon} size={19}/></span><div><p className="text-sm font-semibold">{title}</p><p className="mt-0.5 text-sm text-[#b0bfd8]">{desc}</p></div></div>)}
          </div>
        </div>
      </section>
      <section id="features" className="mx-auto max-w-[1280px] scroll-mt-4 px-5 py-14 sm:px-9 lg:px-12 lg:py-[60px]">
        <Intro label="THE PLATFORM" title="Built for better lending" detail="Three technologies working together to make lending clearer, safer, and easier to verify."/>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {features.map(f => <article key={f.title} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_4px_16px_#101c3a06]"><div className="flex items-center justify-between gap-3"><span className={`grid size-11 place-items-center rounded-xl ${f.color}`}><Icon name={f.icon} size={23}/></span><span className="text-xs font-bold tracking-widest text-slate-600">{f.tag}</span></div><h3 className="mt-5 font-display text-xl leading-tight font-bold">{f.title}</h3><p className="mt-2 grow text-sm leading-6 text-slate-600">{f.detail}</p><button onClick={() => go(f.page)} className="mt-3 inline-flex min-h-11 items-center gap-2 self-start text-sm font-semibold text-royal hover:underline">Explore feature <Icon name="arrow" size={16}/></button></article>)}
        </div>
      </section>
      <section id="how-it-works" className="scroll-mt-4 border-y border-slate-200 bg-white py-14"><div className="mx-auto max-w-[1280px] px-5 sm:px-9 lg:px-12">
        <Intro label="HOW IT WORKS" title="From application to audit trail" detail="Follow a synthetic loan through the full lending lifecycle."/>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[['Submit an application','Enter sample financial details and add a supporting document.'],['Explore the AI assessment','See a demonstration score and the factors that influenced it.'],['Review and decide','Switch to the lender workspace and record a decision.'],['Verify the record','Inspect the ledger and simulate a smart contract repayment.']].map(([title, desc],i) => <div key={title} className="rounded-xl border border-slate-200 bg-canvas p-5"><span className="font-display text-3xl font-bold text-royal">0{i+1}</span><h3 className="mt-3 font-semibold">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{desc}</p></div>)}</div>
        <div className="mt-8 text-center"><Button onClick={launch}>Launch demo <Icon name="arrow" size={16}/></Button></div>
      </div></section>
    </main>
    <footer className="bg-ink text-white"><div className="mx-auto flex max-w-[1280px] flex-wrap items-center justify-between gap-4 px-5 py-6 sm:px-9 lg:px-12"><Brand light onClick={() => go('home')}/><p className="text-sm text-slate-300">Hackathon prototype · Synthetic data only</p><button onClick={() => go('system')} className="min-h-11 text-sm font-semibold text-[#a8effa] hover:underline">Design system</button></div></footer>
  </>
}

function Intro({ label, title, detail }: { label: string; title: string; detail: string }) {
  return <div className="text-center"><p className="text-xs font-bold tracking-[.19em] text-royal">{label}</p><h2 className="mt-2.5 font-display text-4xl font-bold tracking-[-.045em] sm:text-[42px]">{title}</h2><p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">{detail}</p></div>
}

const control = 'min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-ink placeholder:text-slate-500 focus:border-royal focus:outline-royal'
function Field({ label, children }: { label: string; children: ReactNode }) {
  return <label className="grid content-start gap-2 text-sm font-semibold">{label}{children}</label>
}
function Auth({ page, go, role, setRole, launch }: { page: 'login'|'register'; go: Navigate; role: Role; setRole: (role: Role) => void; launch: (name?: string) => void }) {
  const register = page === 'register'
  return <main className="min-h-screen lg:grid lg:grid-cols-[.9fr_1.1fr]">
    <div className="flex flex-col bg-[#0b152c] p-6 text-white sm:p-10 lg:p-12">
      <Brand light onClick={() => go('home')}/>
      <div className="mx-auto my-auto max-w-[570px] py-8 lg:py-12"><p className="text-xs font-bold tracking-[.18em] text-electric">FINCHAIN FORGE DEMO</p><h1 className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">A clearer way to lend.</h1><p className="mt-3 text-sm leading-6 text-slate-300">Choose a workspace and explore an end-to-end lending workflow with synthetic data.</p><div className="hidden lg:block"><ForgeArt/></div></div>
    </div>
    <div className="grid place-items-center px-5 py-10 sm:px-10"><section className="w-full max-w-[480px] rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="font-display text-3xl font-bold">{register ? 'Create a demo profile' : 'Log in to the demo'}</h2><p className="mt-2 text-sm leading-6 text-slate-600">Use fictional details only. No credentials are stored.</p>
      <form key={page} className="mt-5 space-y-4" onSubmit={e => { e.preventDefault(); launch(String(new FormData(e.currentTarget).get('displayName') || '').trim() || undefined) }}>
        <fieldset><legend className="mb-2 text-sm font-semibold">Workspace role</legend><div className="grid grid-cols-3 gap-2">{roles.map(r => <label key={r} className="relative cursor-pointer"><input className="peer sr-only" type="radio" name="role" value={r} checked={role === r} onChange={() => setRole(r)}/><span className="grid min-h-11 place-items-center rounded-lg border border-slate-300 px-1 text-sm font-semibold peer-checked:border-royal peer-checked:bg-blue-50 peer-checked:text-royal peer-focus-visible:ring-2 peer-focus-visible:ring-royal">{r}</span></label>)}</div></fieldset>
        {register && <Field label="Demo display name"><input className={control} name="displayName" placeholder="Alex Morgan" maxLength={60} required /></Field>}
        <Field label="Email"><input className={control} type="email" autoComplete="off" defaultValue={register ? '' : 'alex@example.test'} required/></Field>
        <Field label="Password"><input className={control} type="password" autoComplete="off" defaultValue={register ? '' : 'demo-forge'} minLength={6} required/></Field>
        <div className="flex items-center gap-2 rounded-lg bg-emerald-50 p-3 text-sm font-medium text-emerald-800"><Icon name="shield" size={18}/> Demo identity verification: simulated</div>
        <div className="grid"><Button type="submit">{register ? 'Register' : 'Log in'} <Icon name="arrow" size={16}/></Button></div>
      </form>
      <p className="mt-2 text-sm text-slate-600">{register ? 'Already have a demo profile?' : 'New to FinChain Forge?'} <button className="min-h-11 font-semibold text-royal hover:underline" onClick={() => go(register ? 'login' : 'register')}>{register ? 'Log in' : 'Register'}</button></p>
    </section></div>
  </main>
}

type Status = 'Pending'|'Approved'|'Rejected'
type Risk = 'Low'|'Medium'|'High'
type Loan = { id: string; borrower: string; purpose: string; amount: number; date: number; status: Status; income: number; employment: string; tenure: number; history: string; obligations: number; document?: string; reason?: string; paid: number }
type LedgerEvent = { loan: string; type: string; date: number; hash: string; block: number; outcome: 'Verified'|'Failed' }
type Doc = { name: string; cid: string; date: number; data?: File }
const day = 86400000
const now = Date.now()
const money = (amount: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2, minimumFractionDigits: 0 }).format(amount)
const date = (time: number) => new Intl.DateTimeFormat('en-US',{ month: 'short', day: 'numeric', year: 'numeric' }).format(time)
const stamp = (time: number) => `${date(time)} · ${new Intl.DateTimeFormat('en-US',{hour:'numeric', minute:'2-digit'}).format(time)}`
const seedLoans: Loan[] = [
  { id:'FC-1043', borrower:'Alex Morgan', purpose:'Business expansion', amount:12000, date:now-day*2, status:'Pending', income:6500, employment:'Self-employed', tenure:24, history:'Always on time', obligations:750, paid:0 },
  { id:'FC-1042', borrower:'Jordan Lee', purpose:'Equipment financing', amount:18000, date:now-day*4, status:'Pending', income:4200, employment:'Full-time', tenure:12, history:'Occasional late payments', obligations:1500, paid:0 },
  { id:'FC-1041', borrower:'Alex Morgan', purpose:'Home improvement', amount:8500, date:now-day*8, status:'Approved', income:6200, employment:'Self-employed', tenure:18, history:'Always on time', obligations:625, paid:1750 },
  { id:'FC-1040', borrower:'Alex Morgan', purpose:'Education', amount:4500, date:now-day*12, status:'Approved', income:6200, employment:'Full-time', tenure:12, history:'Always on time', obligations:500, paid:1500 },
  { id:'FC-1039', borrower:'Alex Morgan', purpose:'Debt consolidation', amount:24000, date:now-day*16, status:'Rejected', income:4200, employment:'Contract', tenure:12, history:'Missed payments', obligations:1800, reason:'Existing obligations were too high in this simulated review.', paid:0 },
]
const hash = () => [...crypto.getRandomValues(new Uint8Array(32))].map(n => n.toString(16).padStart(2,'0')).join('')
const sampleEvents: LedgerEvent[] = [
  { loan:'FC-1043', type:'Application submitted', date:now-day*2, hash:'0x3de8a2dfd4cc43a4854c78d47e09b11ca032f4d49590f3df6102c885a2b3a811', block:48291, outcome:'Verified' },
  { loan:'FC-1041', type:'Repayment failed', date:now-day*3, hash:'0x46bf2e51943ac26636ab56bc729ff264440623e9eacd7107a5e44db6cedaa096', block:48290, outcome:'Failed' },
  { loan:'FC-1041', type:'Repayment confirmed', date:now-day*6, hash:'0x8a31fcedc3326b25dbc3ceb35a14e103526ffa83528439545b8dfbea6f3d1dae', block:48289, outcome:'Verified' },
  { loan:'FC-1041', type:'Loan disbursed', date:now-day*7, hash:'0x9273e82682d02b56819207215631bf9b36fe03cc2596f1280b9b7f365c2a9d44', block:48288, outcome:'Verified' },
  { loan:'FC-1041', type:'Loan approved', date:now-day*8, hash:'0x9af5b017b531cbc94cbb1ce1084c444c4395c8c248a8f06f697d023cccdbbbe2', block:48287, outcome:'Verified' },
  { loan:'FC-1040', type:'Repayment confirmed', date:now-day*9, hash:'0x214bbd07fa42a43ae3c978e3e09fff2a3093f2973fa0d04577d252afa4876dba', block:48286, outcome:'Verified' },
  { loan:'FC-1039', type:'Loan rejected', date:now-day*15, hash:'0x2bf39bf03f7dfa8d4833377768d41b5c6e9e77c75df8a87c53f287de4612a2f6', block:48285, outcome:'Verified' },
]
const seedDocs: Doc[] = [{ name:'FC-1041 Loan Agreement.txt', cid:'bafkreif7p4nq6hwdxp42x3qk5gq6n2btydzvy6rzszyotp4hq64akxwvuy', date:now-day*7 }, { name:'FC-1040 Disbursement Record.txt', cid:'bafkreia3up45mhwzgaq2kqqpz6ft2wa6v62i52caf74k3o4z5nbwffctmu', date:now-day*10 }]

function score(loan: Loan) {
  const impacts = [
    { name:'Monthly income', value:Math.min(100, Math.round(loan.income/75)), weight:35, detail:`${money(loan.income)} per month` },
    { name:'Requested amount', value:Math.max(0, Math.round(100-(loan.amount/loan.tenure)/loan.income*180)), weight:30, detail:`${money(loan.amount)} over ${loan.tenure} months` },
    { name:'Repayment history', value:loan.history === 'Always on time' ? 98 : loan.history === 'Occasional late payments' ? 60 : loan.history === 'No prior history' ? 55 : 25, weight:25, detail:loan.history },
    { name:'Existing obligations', value:Math.max(0, Math.round(100-loan.obligations/loan.income*180)), weight:10, detail:`${money(loan.obligations)} per month` },
  ]
  const value = Math.round(impacts.reduce((sum, f) => sum+f.value*f.weight/100, 0))
  const risk: Risk = value >= 75 ? 'Low' : value >= 50 ? 'Medium' : 'High'
  return { value, risk, impacts }
}

const badgeTone: Record<string,string> = {
  Approved:'bg-emerald-50 text-emerald-800', Verified:'bg-emerald-50 text-emerald-800', Online:'bg-emerald-50 text-emerald-800', Low:'bg-emerald-50 text-emerald-800', Confirmed:'bg-emerald-50 text-emerald-800',
  Pending:'bg-amber-50 text-amber-900', Medium:'bg-amber-50 text-amber-900', Rejected:'bg-red-50 text-red-800', High:'bg-red-50 text-red-800', Failed:'bg-red-50 text-red-800',
}
function Badge({ children }: { children: string }) {
  return <span className={`inline-flex w-fit items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ${badgeTone[children] || 'bg-blue-50 text-blue-900'}`}><span className="size-1.5 rounded-full bg-current"/>{children}</span>
}
function Card({ title, detail, children }: { title?: string; detail?: string; children: ReactNode }) {
  return <section className="min-w-0 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_3px_10px_#101c3a05] sm:p-6">{title && <h2 className="font-display text-xl font-bold tracking-tight">{title}</h2>}{detail && <p className="mt-1 text-sm leading-6 text-slate-600">{detail}</p>}<div className={title || detail ? 'mt-4' : ''}>{children}</div></section>
}
function Head({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return <div className="flex flex-wrap items-end justify-between gap-4"><div><h1 className="font-display text-3xl font-bold tracking-[-.045em] sm:text-[42px] sm:leading-tight">{title}</h1><p className="mt-1.5 max-w-[70ch] text-sm leading-6 text-slate-600">{detail}</p></div>{action}</div>
}
function Metrics({ items }: { items: [string, ReactNode, string][] }) {
  return <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{items.map(([label, value, icon]) => <Card key={label}><div className="flex items-start justify-between gap-2"><div><p className="text-sm font-medium text-slate-600">{label}</p><p className="mt-2 font-display text-3xl font-bold tracking-tight">{value}</p></div><span className="grid size-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-royal"><Icon name={icon} size={19}/></span></div></Card>)}</div>
}
function Table({ headers, rows, label }: { headers: string[]; rows: ReactNode[][]; label: string }) {
  return <div className="overflow-x-auto rounded-xl border border-slate-200 focus-visible:outline-royal" tabIndex={0} role="region" aria-label={label}><table className="w-full text-left text-sm"><thead className="bg-canvas text-slate-700"><tr>{headers.map(h => <th key={h} scope="col" className="px-3 py-3 font-semibold whitespace-nowrap">{h}</th>)}</tr></thead><tbody className="divide-y divide-slate-200">{rows.length ? rows.map((row,i) => <tr key={i} className="hover:bg-slate-50">{row.map((cell,j) => <td key={j} className="px-3 py-2.5">{cell}</td>)}</tr>) : <tr><td colSpan={headers.length} className="px-3 py-5 text-slate-600">No records match this view.</td></tr>}</tbody></table></div>
}
const textAction = 'inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-royal hover:underline'
function LoanTable({ loans, lender = false, open }: { loans: Loan[]; lender?: boolean; open: (loan: Loan) => void }) {
  return <Table label="Loan applications" headers={['Loan ID', lender ? 'Borrower' : 'Purpose','Amount','Submitted','Status',...(lender ? ['AI risk'] : []),'Action']} rows={loans.map(l => [<span className="font-semibold whitespace-nowrap">{l.id}</span>, lender ? <div className="whitespace-nowrap"><strong className="font-semibold">{l.borrower}</strong><p className="text-slate-600">{l.purpose}</p></div> : l.purpose, money(l.amount), <span className="whitespace-nowrap">{date(l.date)}</span>, <Badge>{l.status}</Badge>,...(lender ? [<Badge>{score(l).risk}</Badge>] : []), <button className={textAction} onClick={() => open(l)}>{lender ? 'Review application' : 'View assessment'} <Icon name="chevron" size={15}/></button>])}/>
}
function Timeline({ items }: { items: { title: string; detail: string; value?: string }[] }) {
  return <ol className="divide-y divide-slate-100">{items.map((item,i) => <li key={i} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0"><span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue-50 text-royal"><Icon name={i === 0 ? 'clock' : 'check'} size={16}/></span><div className="min-w-0 flex-1"><p className="text-sm font-semibold">{item.title}</p><p className="mt-0.5 text-sm text-slate-600">{item.detail}</p></div>{item.value && <span className="shrink-0 text-sm font-semibold">{item.value}</span>}</li>)}</ol>
}

const navigation: { label: string; page: Page; icon: string; hint?: Page[] }[][] = [
  [{label:'Borrower overview', page:'dashboard', icon:'grid'}, {label:'New application', page:'apply', icon:'plus'}, {label:'AI assessment', page:'assessment', icon:'brain'}, {label:'Lender review', page:'lender', icon:'users', hint:['decision']}],
  [{label:'Blockchain ledger', page:'ledger', icon:'blocks'}, {label:'Smart contracts', page:'contracts', icon:'wallet'}, {label:'IPFS documents', page:'documents', icon:'file'}, {label:'Admin & audit', page:'admin', icon:'shield'}],
]
function Workspace({ page, go, role, changeRole, children }: { page: Page; go: Navigate; role: Role; changeRole: (role: Role) => void; children: ReactNode }) {
  const [showNav, setShowNav] = useState(false)
  const navButton = useRef<HTMLButtonElement>(null)
  const title = navigation.flat().find(n => n.page === page || n.hint?.includes(page))?.label || 'Design system'
  return <div className="min-h-screen lg:grid lg:grid-cols-[244px_minmax(0,1fr)]">
    <aside className="bg-[#101c35] px-4 py-4 text-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:overflow-y-auto lg:py-6">
      <div className="flex items-center justify-between gap-3 lg:px-2"><Brand light onClick={() => go('home')}/><button ref={navButton} type="button" className="grid size-11 place-items-center rounded-lg border border-slate-600 lg:hidden" aria-label={showNav ? 'Close menu' : 'Open menu'} aria-expanded={showNav} aria-controls="workspace-nav" onClick={() => setShowNav(!showNav)}><Icon name={showNav ? 'x' : 'menu'}/></button></div>
      <nav id="workspace-nav" aria-label="Workspace" className={`${showNav ? 'block' : 'hidden'} mt-5 lg:block`}>
        {navigation.map((group,i) => <div key={i} className="mb-5"><p className="mb-2 px-3 text-xs font-bold tracking-widest text-slate-300">{i === 0 ? 'WORKSPACES' : 'TRUST INFRASTRUCTURE'}</p>{group.map(n => { const active = n.page === page || n.hint?.includes(page); return <button key={n.page} aria-current={active ? 'page' : undefined} className={`flex min-h-11 w-full items-center gap-3 rounded-lg px-3 text-left text-sm font-medium ${active ? 'bg-[#25466e] text-[#b3f4ff]' : 'text-slate-200 hover:bg-[#223657]'}`} onClick={() => { go(n.page); setShowNav(false); if (showNav) navButton.current?.focus() }}><Icon name={n.icon} size={18}/>{n.label}</button> })}</div>)}
      </nav>
      <div className="mt-auto hidden lg:block"><div className="rounded-lg border border-slate-600 p-3 text-sm text-slate-200"><div className="flex items-center gap-2 font-semibold text-[#a8effa]"><span className="size-2 rounded-full bg-electric"/> Demo environment</div><p className="mt-1 leading-5">Changes reset on refresh.</p></div><button className="mt-2 flex min-h-11 items-center gap-2 px-2 text-sm text-slate-200 hover:text-white" onClick={() => go('home')}><Icon name="exit" size={18}/> Back to landing</button></div>
    </aside>
    <div className="min-w-0">
      <header className="border-b border-slate-200 bg-white"><div className="mx-auto flex min-h-[68px] max-w-[1440px] flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-7 lg:px-9"><p className="text-sm font-semibold"><span className="hidden text-slate-600 sm:inline">Demo workspace / </span>{title}</p><label className="flex items-center gap-2 text-sm font-medium text-slate-700"><span className="hidden sm:inline">Switch role</span><select aria-label="Switch demo role" className={`${control} w-auto`} value={role} onChange={e => changeRole(e.target.value as Role)}>{roles.map(r => <option key={r}>{r}</option>)}</select></label></div></header>
      <main className="mx-auto grid max-w-[1440px] min-w-0 content-start gap-5 px-4 py-6 sm:px-7 lg:px-9 lg:py-8">{children}<p className="py-2 text-sm text-slate-600">Synthetic data · Browser-session prototype · No real financial or network activity</p></main>
    </div>
  </div>
}

function Borrower({ loans, open, go, name }: { loans: Loan[]; open: (loan: Loan) => void; go: Navigate; name: string }) {
  const approved = loans.filter(l => l.status === 'Approved')
  return <>
    <Head title={`Welcome, ${name.split(' ')[0]}`} detail="Track your loan applications, review your demo assessments, and stay on top of repayments." action={<Button onClick={() => go('apply')}><Icon name="plus" size={18}/> Apply for a loan</Button>}/>
    <Metrics items={[['Total applications',loans.length,'file'],['Pending applications',loans.filter(l => l.status==='Pending').length,'clock'],['Approved loans',approved.length,'check'],['Outstanding repayment',money(approved.reduce((a,l) => a+l.amount-l.paid,0)),'wallet']]}/>
    <Card title="Recent applications"><LoanTable loans={loans} open={open}/></Card>
    <Card title="Repayment timeline" detail="Illustrative upcoming installments for active loans."><Timeline items={approved.filter(l => l.amount > l.paid).map((l,i) => ({title:`${l.id} · ${l.purpose}`,detail:`Due ${date(Date.now()+day*(7+i*7))}`,value:money(Math.min(l.amount-l.paid,Math.round(l.amount/l.tenure*100)/100))}))}/>{!approved.some(l => l.amount > l.paid) && <p className="text-sm text-slate-600">No upcoming repayments.</p>}<button className={`mt-2 ${textAction}`} onClick={() => go('contracts')}>Go to smart contracts <Icon name="arrow" size={16}/></button></Card>
  </>
}

function Application({ submit, go }: { submit: (loan: Omit<Loan,'id'|'borrower'|'date'|'status'|'paid'>) => void; go: Navigate }) {
  function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const f = new FormData(e.currentTarget)
    const file = f.get('document') as File | null
    submit({income:Number(f.get('income')), employment:String(f.get('employment')), amount:Number(f.get('amount')), tenure:Number(f.get('tenure')), history:String(f.get('history')), obligations:Number(f.get('obligations')), purpose:String(f.get('purpose')), document:file?.name || undefined})
  }
  return <><Head title="Apply for a loan" detail="Submit a synthetic application to see how the demo assesses risk."/><Card title="Loan and financial details" detail="Example values are prefilled for a quick demo. Use fictional information and sample files only.">
    <form onSubmit={save} className="grid gap-5 sm:grid-cols-2">
      <Field label="Loan purpose"><input name="purpose" className={control} defaultValue="Business equipment" required maxLength={80}/></Field>
      <Field label="Employment type"><select name="employment" className={control}>{['Full-time','Part-time','Self-employed','Contract','Unemployed'].map(i => <option key={i}>{i}</option>)}</select></Field>
      <Field label="Monthly income (USD)"><input name="income" type="number" min="1" max="1000000" step=".01" className={control} defaultValue="6500" required/></Field>
      <Field label="Requested loan amount (USD)"><input name="amount" type="number" min="100" max="1000000" step=".01" className={control} defaultValue="12000" required/></Field>
      <Field label="Loan tenure"><select name="tenure" className={control} defaultValue="24">{[6,12,18,24,36,48,60].map(i => <option key={i} value={i}>{i} months</option>)}</select></Field>
      <Field label="Previous repayment history"><select name="history" className={control}>{['Always on time','Occasional late payments','Missed payments','No prior history'].map(i => <option key={i}>{i}</option>)}</select></Field>
      <Field label="Existing monthly financial obligations (USD)"><input name="obligations" type="number" min="0" max="1000000" step=".01" className={control} defaultValue="750" required/></Field>
      <Field label="Supporting document (optional)"><input name="document" type="file" accept=".pdf,.txt,.jpg,.png" className={`${control} file:mr-2 file:font-semibold file:text-royal`}/><span className="font-normal text-slate-600">Only the filename is added to this application.</span></Field>
      <div className="flex flex-wrap gap-2 sm:col-span-2"><Button type="submit">Submit application <Icon name="arrow" size={16}/></Button><Button tone="light" onClick={() => go('dashboard')}>Cancel</Button></div>
    </form>
  </Card></>
}

function Gauge({ loan }: { loan: Loan }) {
  const { value, risk } = score(loan)
  const color = risk === 'Low' ? '#087b64' : risk === 'Medium' ? '#98611a' : '#b91c1c'
  return <div className="mx-auto max-w-[310px] text-center">
    <svg viewBox="0 0 260 151" className="w-full" role="img" aria-label={`Credit-risk score ${value} out of 100, ${risk} risk`}><path d="M27 124a103 103 0 0 1 206 0" pathLength="100" stroke="#e3eaf4" strokeWidth="14" strokeLinecap="round" fill="none"/><path d="M27 124a103 103 0 0 1 206 0" pathLength="100" stroke={color} strokeWidth="14" strokeLinecap="round" strokeDasharray={`${value} 100`} fill="none"/><text x="130" y="100" textAnchor="middle" fill="#101c3a" fontSize="50" fontWeight="700" fontFamily="Space Grotesk, sans-serif">{value}</text><text x="130" y="124" textAnchor="middle" fill="#475569" fontSize="14">out of 100</text><text x="27" y="148" textAnchor="middle" fill="#475569" fontSize="12">0</text><text x="233" y="148" textAnchor="middle" fill="#475569" fontSize="12">100</text></svg>
    <div className="mt-2 flex items-center justify-center gap-2"><Badge>{risk}</Badge><span className="text-sm font-medium">risk category</span></div>
  </div>
}
function Assessment({ loan, go, select, loans }: { loan: Loan; go: Navigate; select: (id: string) => void; loans: Loan[] }) {
  const { value, impacts } = score(loan)
  const drivers = [...impacts].sort((a,b) => b.value-a.value)
  return <>
    <Head title="AI credit-risk assessment" detail="Explore what influenced the synthetic score. Higher scores indicate lower simulated lending risk." action={<label className="flex items-center gap-2 text-sm font-semibold">Loan<select value={loan.id} onChange={e => select(e.target.value)} className={`${control} w-auto`}>{loans.map(l => <option key={l.id}>{l.id}</option>)}</select></label>}/>
    <div className="flex gap-2 rounded-xl border border-blue-200 bg-blue-50 p-3 text-sm font-medium text-blue-900"><Icon name="brain" size={19}/> Demonstration prediction · Not a real credit decision. This score uses a fixed demo formula, not a live AI model.</div>
    <div className="grid gap-5 xl:grid-cols-[.8fr_1.2fr]">
      <Card title="Credit-risk score" detail={`${loan.id} · ${loan.borrower}`}><Gauge loan={loan}/><p className="mt-4 text-center text-sm text-slate-600">Assessment timestamp: {stamp(loan.date)}</p></Card>
      <Card title="Feature importance" detail="Each bar shows the factor’s weight in the demo scoring formula."><div className="grid gap-4">{impacts.map(f => <div key={f.name}><div className="mb-1.5 flex justify-between gap-2 text-sm font-semibold"><span>{f.name}</span><span>{f.weight}%</span></div><div className="h-2 rounded-full bg-slate-100"><div className="h-full rounded-full bg-royal" style={{width:`${f.weight}%`}}/></div><p className="mt-1 text-sm text-slate-600">{f.detail} · Factor score {f.value}/100</p></div>)}</div></Card>
    </div>
    <Card title="AI explanation"><p className="text-sm leading-6 text-slate-700">{drivers[0].name} had the strongest factor score ({drivers[0].value}/100). {drivers[3].name} had the weakest ({drivers[3].value}/100). Together with the feature weights, these inputs produced a demo score of {value}/100. The lender reviews the application separately and records a reason for the decision.</p><button className={`mt-2 ${textAction}`} onClick={() => go('decision')}>Open lender review <Icon name="arrow" size={16}/></button></Card>
  </>
}

function Lender({ loans, open }: { loans: Loan[]; open: (loan: Loan) => void }) {
  const [filter,setFilter] = useState('All statuses')
  const visible = loans.filter(l => filter === 'All statuses' || l.status === filter)
  return <><Head title="Lender dashboard" detail="Review borrower information, see demo risk signals, and record loan decisions."/>
    <Metrics items={[['Total applications',loans.length,'file'],['Pending reviews',loans.filter(l=>l.status==='Pending').length,'clock'],['Approved loans',loans.filter(l=>l.status==='Approved').length,'check'],['Rejected loans',loans.filter(l=>l.status==='Rejected').length,'x']]}/>
    <Card title="Application queue"><div className="mb-4 flex flex-wrap items-center justify-between gap-2"><p className="text-sm text-slate-600">{visible.length} of {loans.length} applications</p><select aria-label="Filter applications by status" value={filter} onChange={e=>setFilter(e.target.value)} className={`${control} w-auto`}>{['All statuses','Pending','Approved','Rejected'].map(s=><option key={s}>{s}</option>)}</select></div><LoanTable loans={visible} lender open={open}/></Card>
  </>
}

function Decision({ loan, decide, go }: { loan: Loan; decide: (status: 'Approved'|'Rejected', reason: string) => void; go: Navigate }) {
  const [reason,setReason] = useState('')
  const [choice,setChoice] = useState<'Approved'|'Rejected'>('Approved')
  const dialog = useRef<HTMLDialogElement>(null)
  function confirm(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!reason.trim()) return
    const action = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    setChoice(action?.value === 'Rejected' ? 'Rejected' : 'Approved')
    dialog.current?.showModal()
  }
  return <><Head title={`Review ${loan.id}`} detail={`${loan.borrower} · ${loan.purpose}`} action={<Button tone="light" onClick={() => go('lender')}>Back to review queue</Button>}/>
    <div className="grid gap-5 xl:grid-cols-2"><Card title="Loan details"><dl className="grid grid-cols-2 gap-x-4 gap-y-3">{[['Status',<Badge>{loan.status}</Badge>],['Requested amount',money(loan.amount)],['Monthly income',money(loan.income)],['Employment type',loan.employment],['Tenure',`${loan.tenure} months`],['Repayment history',loan.history],['Monthly obligations',money(loan.obligations)],['Supporting document',loan.document || 'Not provided']].map(([label,val])=><div key={String(label)} className="min-w-0 text-sm"><dt className="text-slate-600">{label}</dt><dd className="mt-1 font-semibold break-words">{val}</dd></div>)}</dl></Card>
    <Card title="AI risk assessment" detail="Demonstration prediction only."><Gauge loan={loan}/><button className={`mt-2 ${textAction}`} onClick={() => go('assessment')}>See factor breakdown <Icon name="arrow" size={16}/></button></Card></div>
    <Card title="Loan decision">{loan.status === 'Pending' ? <form className="grid gap-4" onSubmit={confirm}><Field label="Decision reason"><textarea className={`${control} min-h-24`} value={reason} onChange={e=>setReason(e.target.value)} placeholder="Record the reason for your decision…" maxLength={500} required/></Field><div className="flex flex-wrap gap-2"><button type="submit" value="Approved" className={`${buttonStyle} ${tones.primary}`} disabled={!reason.trim()}>Approve</button><button type="submit" value="Rejected" className={`${buttonStyle} ${tones.danger}`} disabled={!reason.trim()}>Reject</button></div></form> : <p className="text-sm leading-6 text-slate-700"><Badge>{loan.status}</Badge> <span className="ml-1">{loan.reason || 'Seeded decision for this demo loan.'}</span></p>}</Card>
    <dialog ref={dialog} aria-labelledby="decision-title" className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-ink shadow-xl backdrop:bg-ink/60"><h2 id="decision-title" className="font-display text-2xl font-bold">Confirm {choice === 'Approved' ? 'approval' : 'rejection'}</h2><p className="mt-2 text-sm leading-6 text-slate-600">Record your decision for {loan.id} in the simulated ledger?</p><div className="mt-5 flex flex-wrap justify-end gap-2"><Button tone="light" onClick={() => dialog.current?.close()}>Cancel</Button><Button tone={choice === 'Rejected' ? 'danger' : 'primary'} onClick={() => { dialog.current?.close(); decide(choice,reason.trim()) }}>Confirm decision</Button></div></dialog>
  </>
}

function LedgerTable({ events }: { events: LedgerEvent[] }) {
  return <Table label="Ledger events" headers={['Transaction hash','Loan ID','Event type','Timestamp','Block','Verification']} rows={events.map(e=>[<code title={e.hash} className="whitespace-nowrap text-royal">{e.hash.slice(0,10)}…{e.hash.slice(-6)}</code>,e.loan,e.type,<span className="whitespace-nowrap">{stamp(e.date)}</span>,`#${e.block.toLocaleString('en-US')}`,<Badge>{e.outcome}</Badge>])}/>
}
function Integrity({ checked, check, events }: { checked: boolean; check: () => void; events: LedgerEvent[] }) {
  const valid = events.every((e,i) => /^0x[0-9a-f]{64}$/.test(e.hash) && (i === 0 || events[i-1].block > e.block))
  return <Card title="Ledger integrity" detail="Check transaction hash format and block ordering in the local demo ledger. This does not contact a blockchain."><div className="flex flex-wrap items-center gap-3"><Button onClick={check}><Icon name="shield" size={17}/> Verify ledger integrity</Button><p role="status" className="text-sm font-medium text-slate-700">{checked ? valid ? 'Integrity verified · No tampering detected in demo checks.' : 'Tamper detection alert · A demo integrity check failed.' : 'Tamper detection: not yet run.'}</p></div></Card>
}
function Ledger({ events, checked, check }: { events: LedgerEvent[]; checked: boolean; check: () => void }) {
  return <><Head title="Blockchain transaction ledger" detail="Inspect the simulated audit trail for loan activity, decisions, and repayments."/>
    <Metrics items={[['Network status',<Badge>Online</Badge>,'blocks'],['Total recorded events',events.length,'file'],['Verified transactions',events.filter(e=>e.outcome==='Verified').length,'shield'],['Latest block',events[0]?.block.toLocaleString('en-US') || '—','grid']]}/>
    <Integrity checked={checked} check={check} events={events}/><Card title="Transaction history" detail="Hover over a shortened hash to see the full synthetic identifier."><LedgerTable events={events}/></Card>
  </>
}

function Contracts({ loans, events, repay }: { loans: Loan[]; events: LedgerEvent[]; repay: (loan: Loan, amount: number, fail: boolean) => void }) {
  const [id,setId] = useState('FC-1041')
  const [message,setMessage] = useState('')
  const [fail,setFail] = useState(false)
  const loan = loans.find(l => l.id === id) || loans[0]
  const outstanding = loan ? Math.round((loan.amount-loan.paid)*100)/100 : 0
  function pay(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (!loan) return
    const form = e.currentTarget
    const amount = Number(new FormData(form).get('amount'))
    if (!Number.isFinite(amount) || amount <= 0 || amount > outstanding) { setMessage('Enter a positive amount no greater than the outstanding balance.'); return }
    repay(loan,amount,fail)
    setMessage(fail ? 'Transaction failed in the simulation. Your balance did not change.' : `Transaction confirmed: ${money(amount)} repaid.`)
    if (!fail) form.reset()
  }
  return <><Head title="Smart contracts" detail="View disbursement status and simulate repayments without a wallet or real funds."/>
    {loan ? <><Metrics items={[['Approved loan',loan.id,'file'],['Disbursement',<Badge>Confirmed</Badge>,'check'],['Approved amount',money(loan.amount),'wallet'],['Outstanding amount',money(outstanding),'clock']]}/>
    <Card title="Simulate a repayment" detail={`${loan.borrower} · ${loan.purpose} · ${loan.tenure} months`}><form key={loan.id} onSubmit={pay} className="grid max-w-2xl gap-4"><div className="grid gap-4 sm:grid-cols-2"><Field label="Approved loan"><select value={loan.id} onChange={e=>{ setId(e.target.value); setMessage('') }} className={control}>{loans.map(l=><option key={l.id}>{l.id}</option>)}</select></Field><Field label="Repayment amount (USD)"><input name="amount" type="number" className={control} min=".01" max={outstanding} step=".01" defaultValue={outstanding ? Math.min(250,outstanding) : ''} required disabled={!outstanding}/></Field></div>
    <label className="flex min-h-11 items-center gap-2 text-sm font-medium"><input type="checkbox" className="size-5 accent-royal" checked={fail} onChange={e=>setFail(e.target.checked)}/> Simulate a failed transaction</label><div><Button type="submit" disabled={!outstanding}>Make repayment <Icon name="arrow" size={16}/></Button></div><p role="status" className="text-sm text-slate-700">{message || (!outstanding ? 'This loan has been fully repaid.' : 'No repayment submitted in this view yet.')}</p></form></Card></> : <Card><p className="text-sm text-slate-600">Approve a loan to enable simulated repayments.</p></Card>}
    <Card title="Repayment transaction history" detail="Includes seeded successful and failed examples."><LedgerTable events={events.filter(e=>e.type.startsWith('Repayment'))}/></Card>
  </>
}

async function fileCid(file: File) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', await file.arrayBuffer()))
  const bytes = [1, 0x55, 0x12, 0x20, ...digest]
  const alphabet = 'abcdefghijklmnopqrstuvwxyz234567'
  let bits = 0, value = 0, result = 'b'
  for (const byte of bytes) {
    value = (value << 8) | byte
    bits += 8
    while (bits >= 5) { bits -= 5; result += alphabet[(value >> bits) & 31] }
  }
  if (bits) result += alphabet[(value << (5-bits)) & 31]
  return result
}
function DocTable({ docs, retrieve }: { docs: Doc[]; retrieve?: (doc: Doc) => void }) {
  return <Table label="Document records" headers={['Document name','IPFS CID','Upload status','Verification',...(retrieve ? ['Action'] : [])]} rows={docs.map(d=>[<span className="font-semibold">{d.name}</span>,<code className="block min-w-36 max-w-64 break-all text-royal">{d.cid}</code>,<span className="whitespace-nowrap">Local · {date(d.date)}</span>,<Badge>{d.data ? 'CID generated' : 'Demo verified'}</Badge>,...(retrieve ? [<button className={textAction} onClick={()=>retrieve(d)}>Retrieve document</button>] : [])])}/>
}
function Documents({ docs, add }: { docs: Doc[]; add: (doc: Doc) => void }) {
  const [message,setMessage] = useState('')
  const [busy,setBusy] = useState(false)
  async function upload(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const file = new FormData(form).get('agreement') as File | null
    if (!file?.size) { setMessage('Select a non-empty sample file.'); return }
    if (file.size > 10*1024*1024) { setMessage('Use a sample file smaller than 10 MB.'); return }
    setBusy(true)
    try { const cid = await fileCid(file); add({ name:file.name, cid, date:Date.now(), data:file }); setMessage(`${file.name} added to the local demo with a content-derived CID.`); form.reset() }
    catch { setMessage('The demo could not generate a CID for this file.') }
    finally { setBusy(false) }
  }
  async function retrieve(doc: Doc) {
    try {
      if (doc.data && await fileCid(doc.data) !== doc.cid) { setMessage('Document verification failed: the local CID did not match.'); return }
      const url = URL.createObjectURL(doc.data || new Blob([`FinChain Forge — Synthetic demo record\n\n${doc.name}\nExample CID: ${doc.cid}\n\nThis is a fictional record, not a binding agreement.`], {type:'text/plain'}))
      const a = document.createElement('a'); a.href=url; a.download=doc.name; a.click(); window.setTimeout(()=>URL.revokeObjectURL(url),1000)
      setMessage(doc.data ? `CID verified against local file. Retrieved ${doc.name}.` : `Retrieved ${doc.name}. Its listed CID is a demo identifier.`)
    } catch { setMessage('The local document could not be retrieved.') }
  }
  return <><Head title="IPFS document management" detail="Explore content-addressed storage. Files stay in this browser session and are never sent to IPFS."/>
    <Card title="Upload a loan agreement" detail="Use a fictional file up to 10 MB. The demo computes a CID locally from its contents."><form className="flex max-w-2xl flex-wrap items-end gap-3" onSubmit={upload}><div className="min-w-0 flex-1 basis-64"><Field label="Sample agreement"><input name="agreement" className={`${control} file:mr-2 file:font-semibold file:text-royal`} type="file" accept=".pdf,.txt,.jpg,.png" required/></Field></div><Button disabled={busy} type="submit"><Icon name="upload" size={17}/>{busy ? 'Generating CID…' : 'Upload agreement'}</Button></form></Card>
    <Card title="Document records"><p role="status" className="mb-3 text-sm text-slate-700">{message || 'Retrieve a sample record or verify a local upload.'}</p><DocTable docs={docs} retrieve={retrieve}/></Card>
  </>
}

function Admin({ loans, events, docs, checked, check, profiles }: { loans: Loan[]; events: LedgerEvent[]; docs: Doc[]; checked: boolean; check: () => void; profiles: number }) {
  const [id,setId] = useState('FC-1041')
  const loan = loans.find(l=>l.id === id) || loans[0]
  const lifecycle = events.filter(e=>e.loan === loan.id).sort((a,b)=>a.date-b.date || a.block-b.block)
  return <><Head title="Admin & auditor dashboard" detail="Monitor the synthetic lending portfolio, audit the ledger, and inspect document records."/>
    <Metrics items={[['Registered demo users',profiles,'users'],['Total loans',loans.length,'wallet'],['Blockchain events',events.length,'blocks'],['Document records',docs.length,'file']]}/>
    <Integrity checked={checked} check={check} events={events}/>
    <Card title="Loan lifecycle timeline"><label className="mb-4 flex w-fit items-center gap-2 text-sm font-semibold">Loan<select className={`${control} w-auto`} value={loan.id} onChange={e=>setId(e.target.value)}>{loans.map(l=><option key={l.id}>{l.id}</option>)}</select></label><Timeline items={[{title:'Application submitted',detail:stamp(loan.date)},...lifecycle.filter(e=>e.type!=='Application submitted').map(e=>({title:e.type,detail:stamp(e.date),value:e.outcome}))]}/></Card>
    <Card title="Blockchain event history"><LedgerTable events={events}/></Card><Card title="Document storage records"><DocTable docs={docs}/></Card>
  </>
}

function DesignSystem() {
  return <><Head title="FinChain Forge design system" detail="The palette, typography, and reusable components used throughout the lending demo."/>
    <Card title="Color tokens"><div className="grid grid-cols-[repeat(auto-fit,minmax(130px,1fr))] gap-3">{[['Navy','#101C3A'],['Royal blue','#2855D9'],['Cyan','#12CBEA'],['Canvas','#F5F7FB'],['White','#FFFFFF'],['Success','#087B64'],['Warning','#98611A'],['High risk','#B91C1C']].map(([name,hex])=><div key={name} className="overflow-hidden rounded-lg border border-slate-200"><div className="h-16" style={{background:hex}}/><div className="p-3 text-sm font-semibold">{name}<p className="mt-1 font-normal text-slate-600">{hex}</p></div></div>)}</div></Card>
    <Card title="Typography"><p className="font-display text-4xl font-bold tracking-tight">Space Grotesk · Display</p><p className="mt-2 font-display text-xl font-bold">Space Grotesk · Section title</p><p className="mt-2 text-sm leading-6">Inter · Body, controls, and table values</p></Card>
    <Card title="Buttons and inputs"><div className="flex flex-wrap gap-2">{(['primary','cyan','light','danger'] as const).map(t=><span key={t} className="capitalize"><Button tone={t}>{t}</Button></span>)}</div><div className="mt-5 max-w-sm"><Field label="Sample input"><input className={control} placeholder="Enter a value"/></Field></div></Card>
    <Card title="Badges and tables"><Table label="Sample status badges" headers={['Usage','Variants']} rows={[['Loan decision',<div className="flex flex-wrap gap-2"><Badge>Pending</Badge><Badge>Approved</Badge><Badge>Rejected</Badge></div>],['Risk',<div className="flex flex-wrap gap-2"><Badge>Low</Badge><Badge>Medium</Badge><Badge>High</Badge></div>],['Ledger',<div className="flex flex-wrap gap-2"><Badge>Verified</Badge><Badge>Failed</Badge></div>]]}/></Card>
    <Metrics items={[['Metric card','24','file'],['Network status',<Badge>Online</Badge>,'blocks']]}/>
  </>
}

function currentPage(): Page {
  const key = window.location.hash.slice(1)
  return pages.includes(key as Page) ? key as Page : 'home'
}
export default function App() {
  const [page, setPage] = useState<Page>(currentPage)
  const [role,setRole] = useState<Role>('Borrower')
  const [loans,setLoans] = useState(seedLoans)
  const [events,setEvents] = useState(sampleEvents)
  const [docs,setDocs] = useState(seedDocs)
  const [selected,setSelected] = useState(seedLoans[0].id)
  const [checked,setChecked] = useState(false)
  const [name,setName] = useState('Alex Morgan')
  const [profiles,setProfiles] = useState(4)
  const loan = loans.find(l=>l.id===selected) || loans[0]

  useEffect(() => {
    const sync = () => setPage(currentPage())
    window.addEventListener('hashchange',sync)
    return () => window.removeEventListener('hashchange',sync)
  }, [])

  const go: Navigate = next => {
    const url = next === 'home' ? window.location.pathname + window.location.search : `#${next}`
    if ((next === 'home' ? Boolean(window.location.hash) : window.location.hash !== url)) window.history.pushState(null,'',url)
    setPage(next)
    window.scrollTo(0,0)
  }
  function log(id: string, values: { type: string; outcome?: LedgerEvent['outcome'] }[]) {
    const records = values.map(v=>({loan:id,type:v.type,date:Date.now(),hash:`0x${hash()}`,outcome:v.outcome || 'Verified' as const}))
    setChecked(false)
    setEvents(prev=>[...records.map((r,i)=>({...r,block:(prev[0]?.block || 48284)+records.length-i})),...prev])
  }
  function submit(fields: Omit<Loan,'id'|'borrower'|'date'|'status'|'paid'>) {
    const id = `FC-${1044+loans.length-seedLoans.length}`
    setLoans(prev=>[{...fields,id,borrower:name,date:Date.now(),status:'Pending',paid:0},...prev])
    log(id,[{type:'Application submitted'}]); setSelected(id); go('assessment')
  }
  function decide(status: 'Approved'|'Rejected', reason: string) {
    setLoans(prev=>prev.map(l=>l.id===loan.id ? {...l,status,reason} : l))
    log(loan.id,status==='Approved' ? [{type:'Loan disbursed'},{type:'Loan approved'}] : [{type:'Loan rejected'}])
  }
  function repay(target: Loan, amount: number, fail: boolean) {
    if (!fail) setLoans(prev=>prev.map(l=>l.id===target.id ? {...l,paid:Math.round((l.paid+amount)*100)/100} : l))
    log(target.id,[{type:fail ? 'Repayment failed' : 'Repayment confirmed',outcome:fail ? 'Failed' : 'Verified'}])
  }
  if (page === 'home') return <Landing go={go} launch={()=>{setRole('Borrower');go('dashboard')}}/>
  if (page === 'login' || page === 'register') return <Auth page={page} go={go} role={role} setRole={setRole} launch={demoName=>{if(demoName){setLoans(prev=>prev.map(l=>l.borrower===name ? {...l,borrower:demoName} : l));setName(demoName);setProfiles(n=>n+1)}go(roleHome[role])}}/>
  const open = (l: Loan, view: Page) => { setSelected(l.id); go(view) }
  const check = () => setChecked(true)
  return <Workspace page={page} go={go} role={role} changeRole={r=>{setRole(r);go(roleHome[r])}}>
    {page === 'dashboard' && <Borrower loans={loans.filter(l=>l.borrower===name)} name={name} go={go} open={l=>open(l,'assessment')}/>}
    {page === 'apply' && <Application go={go} submit={submit}/>}
    {page === 'assessment' && <Assessment loan={loan} loans={loans} select={setSelected} go={go}/>}
    {page === 'lender' && <Lender loans={loans} open={l=>open(l,'decision')}/>}
    {page === 'decision' && <Decision key={loan.id} loan={loan} go={go} decide={decide}/>}
    {page === 'ledger' && <Ledger events={events} checked={checked} check={check}/>}
    {page === 'contracts' && <Contracts loans={loans.filter(l=>l.status==='Approved')} events={events} repay={repay}/>}
    {page === 'documents' && <Documents docs={docs} add={doc=>setDocs(prev=>[doc,...prev])}/>}
    {page === 'admin' && <Admin loans={loans} docs={docs} events={events} profiles={profiles} checked={checked} check={check}/>}
    {page === 'system' && <DesignSystem/>}
  </Workspace>
}
