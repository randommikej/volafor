import { useState, useEffect, useRef } from 'react'

// ── Volafor SVG Logo ─────────────────────────────────────────────────────────
function VolaforLogo({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Volafor">
      {/* Hexagon forge shape */}
      <path d="M20 2L36 11V29L20 38L4 29V11L20 2Z" fill="#13121A" stroke="#F0A020" strokeWidth="1.5"/>
      {/* Inner glow ring */}
      <path d="M20 6L32 13V27L20 34L8 27V13L20 6Z" fill="none" stroke="rgba(240,160,32,0.25)" strokeWidth="1"/>
      {/* V letterform — forge-sharp */}
      <path d="M13 13L18.5 27H21.5L27 13H24L20 23.5L16 13H13Z" fill="#F0A020"/>
      {/* Forge spark at top of V */}
      <circle cx="20" cy="11" r="1.5" fill="#FFD060"/>
    </svg>
  )
}

// ── Company logos for scrolling strip ────────────────────────────────────────
const COMPANIES = [
  'NVIDIA','Microsoft','Google','Anthropic','OpenAI','Meta',
  'Apple','Amazon','Salesforce','Adobe','Databricks','Snowflake',
  'Palantir','Oracle','Intel','AMD','IBM','Qualcomm','SAP','Stripe',
  'Cloudflare','Figma','Notion','Linear','Vercel','GitHub',
]

function LogoScroll() {
  // Duplicate for seamless loop
  const items = [...COMPANIES, ...COMPANIES]
  return (
    <div style={{
      borderTop: '1px solid var(--border)',
      borderBottom: '1px solid var(--border)',
      background: 'var(--panel)',
      padding: '20px 0',
      overflow: 'hidden',
      position: 'relative',
    }}>
      <div style={{
        position: 'absolute', left: 0, top: 0, bottom: 0,
        width: 80,
        background: 'linear-gradient(90deg, var(--panel), transparent)',
        zIndex: 2,
        pointerEvents: 'none',
      }}/>
      <div style={{
        position: 'absolute', right: 0, top: 0, bottom: 0,
        width: 80,
        background: 'linear-gradient(270deg, var(--panel), transparent)',
        zIndex: 2,
        pointerEvents: 'none',
      }}/>
      <div style={{
        display: 'flex', gap: 56, width: 'max-content',
        animation: 'scroll-logos 38s linear infinite',
      }}>
        {items.map((name, i) => (
          <span key={i} style={{
            fontSize: 13, fontWeight: 700, color: 'var(--sub)',
            letterSpacing: '.04em', textTransform: 'uppercase',
            whiteSpace: 'nowrap', userSelect: 'none',
          }}>{name}</span>
        ))}
      </div>
      <style>{`
        @keyframes scroll-logos {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  )
}

// ── Nav ───────────────────────────────────────────────────────────────────────
function Nav({ onOpenWaitlist }) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <nav style={{
      position: 'sticky', top: 0, zIndex: 200,
      background: scrolled ? 'rgba(12,11,15,0.92)' : 'transparent',
      backdropFilter: scrolled ? 'blur(14px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      transition: 'background .25s, border-color .25s, backdrop-filter .25s',
    }}>
      <div className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        height: 62,
      }}>
        <a href="#" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <VolaforLogo size={34}/>
          <span style={{ fontSize: 18, fontWeight: 800, color: 'var(--white)', letterSpacing: '-.01em' }}>
            Volafor
          </span>
        </a>

        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          {['How It Works','Markets','Enterprise','Pricing'].map(label => (
            <a key={label} href={`#${label.toLowerCase().replace(/ /g,'-')}`} style={{
              fontSize: 14, fontWeight: 500, color: 'var(--sub)',
              transition: 'color .15s',
              display: window.innerWidth < 768 ? 'none' : 'block',
            }}
            onMouseEnter={e => e.target.style.color='var(--text)'}
            onMouseLeave={e => e.target.style.color='var(--sub)'}
            >{label}</a>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button className="btn-ghost" style={{ padding: '8px 18px', fontSize: 13 }}
            onClick={onOpenWaitlist}>Log in</button>
          <button className="btn-primary" style={{ padding: '9px 20px', fontSize: 13 }}
            onClick={onOpenWaitlist}>Get early access →</button>
        </div>
      </div>
    </nav>
  )
}

// ── Hero ──────────────────────────────────────────────────────────────────────
function Hero({ onOpenWaitlist }) {
  return (
    <section style={{
      position: 'relative', overflow: 'hidden',
      padding: '110px 0 80px', textAlign: 'center',
    }}>
      {/* Radial gold glow — center top */}
      <div style={{
        position: 'absolute', top: -120, left: '50%', transform: 'translateX(-50%)',
        width: 700, height: 500,
        background: 'radial-gradient(ellipse at 50% 0%, rgba(240,160,32,0.13) 0%, transparent 68%)',
        pointerEvents: 'none',
      }}/>
      {/* Subtle grid texture */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
        opacity: 0.18,
        pointerEvents: 'none',
      }}/>

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="badge">World's First P2P AI Token Exchange</div>

        <h1 style={{
          fontSize: 'clamp(36px, 6vw, 72px)',
          fontWeight: 900, lineHeight: 1.08,
          color: 'var(--white)', marginBottom: 24,
          letterSpacing: '-.025em',
        }}>
          The exchange for<br/>
          <span style={{
            background: 'linear-gradient(90deg, #F0A020, #FFD060)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>AI token compensation.</span>
        </h1>

        <p style={{
          fontSize: 18, color: 'var(--sub)', maxWidth: 560,
          margin: '0 auto 44px', lineHeight: 1.75,
        }}>
          40%+ of tech companies now include AI credits in employee pay.
          Volafor is the first peer-to-peer marketplace to trade, pool,
          and unlock those tokens — at fair market price.
        </p>

        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 52 }}>
          <button className="btn-primary" style={{ fontSize: 15, padding: '13px 30px' }}
            onClick={onOpenWaitlist}>
            Request early access →
          </button>
          <button className="btn-ghost" style={{ fontSize: 15, padding: '12px 28px' }}
            onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
            See how it works
          </button>
        </div>

        {/* Proof bar */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          background: 'rgba(255,255,255,.05)', border: '1px solid var(--border)',
          borderRadius: 100, padding: '10px 20px',
          fontSize: 13, color: 'var(--sub)',
        }}>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
          }}>
            <span style={{ color: 'var(--gold)', fontWeight: 700 }}>Jensen Huang, NVIDIA CEO:</span>
            &nbsp;"Engineers will earn ~50% of base salary on top — in tokens."&nbsp;·&nbsp;
            <span style={{ color: 'var(--muted)' }}>GTC 2026</span>
          </span>
        </div>
      </div>
    </section>
  )
}

// ── Logo scroll section ───────────────────────────────────────────────────────
function CompanyStrip() {
  return (
    <div>
      <div className="container" style={{ textAlign: 'center', paddingBottom: 18 }}>
        <p style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', color: 'var(--muted)', textTransform: 'uppercase' }}>
          AI token compensation programs launched or announced at
        </p>
      </div>
      <LogoScroll/>
    </div>
  )
}

// ── Stats bar ─────────────────────────────────────────────────────────────────
function StatsBar() {
  const stats = [
    { val: '>40%', label: 'of tech companies include AI credits in benefits', src: 'TechCrunch, Mar 2026' },
    { val: '62%',  label: 'of engineers say AI tool access is a must-have on offer', src: 'Levels.fyi, Feb 2026' },
    { val: '~50%', label: 'of base salary in tokens proposed by Jensen Huang', src: 'NVIDIA GTC 2026' },
    { val: '$37B', label: 'enterprise AI spend in 2025 — 3.2× year-on-year', src: 'Industry data, 2025' },
  ]
  return (
    <section style={{ background: 'var(--panel)', borderTop: '1px solid var(--border)', padding: '64px 0' }}>
      <div className="container">
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: 48, textAlign: 'center',
        }}>
          {stats.map((s, i) => (
            <div key={i}>
              <div style={{
                fontSize: 44, fontWeight: 900, color: 'var(--gold)',
                lineHeight: 1, letterSpacing: '-.02em', marginBottom: 10,
              }}>{s.val}</div>
              <div style={{ fontSize: 13, color: 'var(--sub)', lineHeight: 1.55 }}>{s.label}</div>
              <div style={{ fontSize: 11, color: 'var(--muted)', marginTop: 6 }}>{s.src}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── How It Works ──────────────────────────────────────────────────────────────
function HowItWorks() {
  const steps = [
    {
      n: '01', title: 'List or Browse',
      desc: 'Post surplus AI credits or browse available supply across OpenAI, Anthropic, NVIDIA NIM, Google Gemini, and more. Pricing is transparent and market-driven.',
    },
    {
      n: '02', title: 'Match & Transact',
      desc: "Volafor's matching engine connects buyers and sellers at fair market prices. No brokers, no lock-in, no waiting on new contracts. Transactions clear in real time.",
    },
    {
      n: '03', title: 'Pool & Optimize',
      desc: 'Enterprise teams consolidate token budgets across departments, projects, and geographies — and set internal transfer prices to eliminate waste.',
    },
    {
      n: '04', title: 'Get Paid or Get Compute',
      desc: 'Sellers receive funds. Buyers receive credits. Volafor handles compliance, KYC/AML, and platform logistics so you never have to.',
    },
  ]
  return (
    <section className="section" id="how-it-works">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <div className="badge">How It Works</div>
          <h2 className="section-title">Four steps. Any platform. Any credit.</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            The first neutral, compliance-ready exchange for AI tokens — across every major vendor.
          </p>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: 2,
        }}>
          {steps.map((s, i) => (
            <div key={i} style={{
              background: 'var(--panel)', border: '1px solid var(--border)',
              borderRadius: i === 0 ? '10px 0 0 10px' : i === steps.length-1 ? '0 10px 10px 0' : 0,
              padding: '36px 30px', position: 'relative', overflow: 'hidden',
              transition: 'border-color .2s',
            }}
            onMouseEnter={e => e.currentTarget.style.borderColor='var(--gold)'}
            onMouseLeave={e => e.currentTarget.style.borderColor='var(--border)'}
            >
              <div style={{
                position: 'absolute', top: 18, right: 22,
                fontSize: 48, fontWeight: 900, color: 'var(--border)',
                lineHeight: 1, userSelect: 'none',
              }}>{s.n}</div>
              <div style={{
                width: 40, height: 40, borderRadius: '50%',
                background: 'var(--gold-glow)', border: '1.5px solid var(--gold)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 15, fontWeight: 800, color: 'var(--gold)',
                marginBottom: 20,
              }}>{parseInt(s.n)}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--white)', marginBottom: 10 }}>{s.title}</div>
              <div style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.7 }}>{s.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Audience cards ────────────────────────────────────────────────────────────
function Markets() {
  const cards = [
    {
      icon: '⚙️', title: 'Engineers & AI Practitioners',
      desc: 'Receive token budgets as compensation. Trade surplus credits or top up when you\'re running hot — without waiting for a new allocation.',
    },
    {
      icon: '🚀', title: 'AI-First Teams & Startups',
      desc: 'Hit your token limit mid-sprint? Buy exactly the compute you need, instantly — no new contract, no procurement delay.',
    },
    {
      icon: '🧑‍💻', title: 'Freelancers & Contractors',
      desc: 'Purchased an annual plan and have credits left over? List them on Volafor. Turn a sunk cost into cash in minutes.',
    },
    {
      icon: '🏢', title: 'Enterprise & FinOps Teams',
      desc: 'Dynamic token pooling, internal transfer pricing, and waste elimination. Manage your AI budget the way you manage headcount.',
    },
  ]
  return (
    <section className="section" id="markets" style={{ background: 'var(--panel)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge">Who It's For</div>
          <h2 className="section-title">One exchange. Every player in the token economy.</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Whether you're sitting on surplus or running short, Volafor is the marketplace that solves it.
          </p>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 20,
        }}>
          {cards.map((c, i) => (
            <div key={i} style={{
              background: 'var(--surface)', border: '1px solid var(--border)',
              borderRadius: 14, padding: '32px 26px',
              transition: 'border-color .2s, transform .2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--gold)'; e.currentTarget.style.transform='translateY(-3px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='none'; }}
            >
              <div style={{ fontSize: 28, marginBottom: 16 }}>{c.icon}</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: 'var(--white)', marginBottom: 10 }}>{c.title}</div>
              <div style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.65 }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Comparison table ──────────────────────────────────────────────────────────
function Comparison() {
  const rows = [
    'Resell unused credits',
    'Cross-platform exchange',
    'Team token pooling',
    'Market-rate price discovery',
    'Compliance-ready transfers',
    'Mid-sprint top-ups',
    'ACU Index benchmark pricing',
  ]
  return (
    <section className="section" id="pricing">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <div className="badge">Volafor vs. Direct</div>
          <h2 className="section-title">Stop leaving value on the table.</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Vendor platforms lock you in. Volafor sets you free.
          </p>
        </div>
        <div style={{
          maxWidth: 760, margin: '0 auto',
          background: 'var(--panel)', border: '1px solid var(--border)',
          borderRadius: 14, overflow: 'hidden',
        }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ background: 'var(--surface)' }}>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: 13, fontWeight: 700, color: 'var(--sub)', borderBottom: '1px solid var(--border)' }}>Feature</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: 13, fontWeight: 700, color: 'var(--sub)', borderBottom: '1px solid var(--border)' }}>Vendor Direct</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: 13, fontWeight: 700, color: 'var(--gold)', borderBottom: '1px solid var(--border)' }}>Volafor</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} style={{ borderBottom: i < rows.length-1 ? '1px solid var(--border)' : 'none' }}>
                  <td style={{ padding: '14px 24px', fontSize: 14, color: 'var(--text)' }}>{row}</td>
                  <td style={{ padding: '14px 24px', textAlign: 'center', color: 'var(--red)', fontSize: 17 }}>✗</td>
                  <td style={{ padding: '14px 24px', textAlign: 'center', color: 'var(--green)', fontSize: 17, fontWeight: 700 }}>✓</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

// ── Quote block + benefits ────────────────────────────────────────────────────
function WhyItMatters() {
  const benefits = [
    { title: 'Liquidity', desc: 'Turn idle credits into capital. Stop letting token allocations expire unused every quarter.' },
    { title: 'Flexibility', desc: 'Buy exactly the compute you need, when you need it. No more overcommitting to annual plans.' },
    { title: 'Future-Proofing', desc: 'As AI token compensation becomes standard on offer letters, Volafor is where your workforce manages it.' },
    { title: 'Platform-Agnostic', desc: 'One marketplace. Every major AI platform. Your portfolio of compute — finally unified.' },
  ]
  return (
    <section className="section" style={{ background: 'var(--panel)', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
      <div className="container">
        {/* Pull quote */}
        <div style={{
          background: 'var(--surface)', border: '1px solid var(--border)',
          borderLeft: '4px solid var(--gold)',
          borderRadius: 14, padding: '40px 48px', marginBottom: 64,
        }}>
          <p style={{ fontSize: 20, fontStyle: 'italic', color: 'var(--white)', lineHeight: 1.7, marginBottom: 14 }}>
            "Engineers would make a few hundred thousand dollars a year as base pay. We're going to give them probably half of that on top as tokens."
          </p>
          <p style={{ fontSize: 13, color: 'var(--gold)', fontWeight: 600 }}>
            — Jensen Huang, NVIDIA CEO · GTC 2026 (via CNBC)
          </p>
        </div>

        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="badge">Why It Matters</div>
          <h2 className="section-title">AI tokens are the new compensation.<br/>Make sure yours work for you.</h2>
          <p className="section-sub" style={{ margin: '0 auto' }}>
            Theory Ventures predicts AI inference will be the <strong style={{ color: 'var(--text)' }}>fourth pillar</strong> of engineering compensation.
            Volafor is the exchange that makes your AI compensation as flexible as cash.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 20,
        }}>
          {benefits.map((b, i) => (
            <div key={i} style={{
              borderTop: '2px solid var(--gold)',
              background: 'var(--surface)', borderRadius: 12,
              padding: '26px 22px',
            }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--white)', marginBottom: 8 }}>{b.title}</div>
              <div style={{ fontSize: 14, color: 'var(--sub)', lineHeight: 1.65 }}>{b.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── Testimonials ──────────────────────────────────────────────────────────────
function Testimonials() {
  const quotes = [
    {
      q: '"Volafor is the stock exchange for the agentic workforce. Every great economy needs a place where its currency can be priced, transferred, and traded."',
      attr: 'Volafor Co-Founder',
    },
    {
      q: '"In 2026, you likely will start to be paid in tokens."',
      attr: 'Tomasz Tunguz, Theory Ventures',
    },
    {
      q: '"There is a multi-billion-dollar inefficiency sitting inside every tech company\'s benefits ledger right now. Volafor turns that waste into liquidity."',
      attr: 'Volafor Co-Founder',
    },
  ]
  return (
    <section className="section">
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="badge">What the Market Is Saying</div>
          <h2 className="section-title">The exchange the agentic economy needs.</h2>
        </div>
        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20,
        }}>
          {quotes.map((q, i) => (
            <div key={i} style={{
              background: 'var(--panel)', border: '1px solid var(--border)',
              borderLeft: '3px solid var(--gold)',
              borderRadius: 12, padding: '28px 26px',
            }}>
              <p style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--text)', lineHeight: 1.75, marginBottom: 14 }}>{q.q}</p>
              <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--gold)' }}>{q.attr}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── CTA / Waitlist section ────────────────────────────────────────────────────
function CTASection({ onOpenWaitlist }) {
  return (
    <section style={{
      background: 'var(--panel)', borderTop: '1px solid var(--border)',
      padding: '100px 0', textAlign: 'center', position: 'relative', overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%,-50%)',
        width: 600, height: 400,
        background: 'radial-gradient(ellipse, rgba(240,160,32,0.10) 0%, transparent 70%)',
        pointerEvents: 'none',
      }}/>
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div className="badge" style={{ marginBottom: 24 }}>Why Now</div>
        <h2 style={{
          fontSize: 'clamp(28px, 4vw, 52px)', fontWeight: 900,
          color: 'var(--white)', lineHeight: 1.12, marginBottom: 18,
          letterSpacing: '-.02em',
        }}>
          The agentic economy is here.<br/>
          <span style={{
            background: 'linear-gradient(90deg, #F0A020, #FFD060)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
          }}>The exchange starts now.</span>
        </h2>
        <p style={{ fontSize: 16, color: 'var(--sub)', maxWidth: 520, margin: '0 auto 44px', lineHeight: 1.75 }}>
          Every week that passes, more token compensation accumulates with no place to go.
          The infrastructure is ready. The demand is live. Be first.
        </p>
        <button className="btn-primary" style={{ fontSize: 16, padding: '14px 36px' }} onClick={onOpenWaitlist}>
          Request early access →
        </button>
        <p style={{ marginTop: 14, fontSize: 13, color: 'var(--muted)' }}>
          No spam. Unsubscribe anytime.&nbsp;·&nbsp;
          <a href="mailto:hello@volafor.io" style={{ color: 'var(--gold)' }}>hello@volafor.io</a>
        </p>
      </div>
    </section>
  )
}

// ── Footer ────────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{
      background: 'var(--void)', borderTop: '1px solid var(--border)',
      padding: '36px 0',
    }}>
      <div className="container" style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        flexWrap: 'wrap', gap: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
          <VolaforLogo size={24}/>
          <span style={{ fontSize: 14, fontWeight: 700, color: 'var(--text)' }}>Volafor</span>
        </div>
        <div style={{ display: 'flex', gap: 24 }}>
          {['About','Blog','Careers','Privacy','Terms'].map(l => (
            <a key={l} href="#" style={{ fontSize: 13, color: 'var(--muted)', transition: 'color .15s' }}
              onMouseEnter={e => e.target.style.color='var(--gold)'}
              onMouseLeave={e => e.target.style.color='var(--muted)'}
            >{l}</a>
          ))}
        </div>
        <span style={{ fontSize: 12, color: 'var(--muted)' }}>© 2026 Volafor, Inc. All rights reserved.</span>
      </div>
    </footer>
  )
}

// ── Waitlist Modal ────────────────────────────────────────────────────────────
function WaitlistModal({ isOpen, onClose }) {
  const [form, setForm] = useState({ name: '', email: '', company: '', role: '' })
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(false)
  const [ref, setRef] = useState('')

  function generateRef() {
    return 'VLF-' + Math.random().toString(36).substr(2, 6).toUpperCase()
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.name.trim()) { setError('Please enter your name.'); return }
    if (!form.email.includes('@')) { setError('Please enter a valid email.'); return }
    setError('')
    const r = generateRef()
    setRef(r)
    const entry = { ...form, ref: r, ts: new Date().toISOString() }
    console.log('[Volafor Waitlist]', entry)
    if (!window.__volaforWaitlist) window.__volaforWaitlist = []
    window.__volaforWaitlist.push(entry)
    setSuccess(true)
  }

  function handleClose() {
    onClose()
    setTimeout(() => { setSuccess(false); setForm({ name:'',email:'',company:'',role:'' }); setError('') }, 300)
  }

  useEffect(() => {
    const fn = e => { if (e.key === 'Escape') handleClose() }
    document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  })

  if (!isOpen) return null

  return (
    <div onClick={e => e.target === e.currentTarget && handleClose()} style={{
      position: 'fixed', inset: 0, zIndex: 500,
      background: 'rgba(12,11,15,0.85)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem',
    }}>
      <div style={{
        background: 'var(--panel)', border: '1px solid var(--border-l)',
        borderRadius: 18, padding: '44px 40px', maxWidth: 440, width: '100%',
        position: 'relative', boxShadow: '0 32px 80px rgba(0,0,0,.6)',
      }}>
        <button onClick={handleClose} style={{
          position: 'absolute', top: 16, right: 18,
          background: 'none', color: 'var(--sub)', fontSize: 22, lineHeight: 1,
        }}>&times;</button>

        {!success ? (
          <>
            <div style={{ textAlign: 'center', marginBottom: 28 }}>
              <VolaforLogo size={44}/>
            </div>
            <h2 style={{ fontSize: 22, fontWeight: 800, color: 'var(--white)', marginBottom: 8, textAlign: 'center' }}>
              Join the Volafor Waitlist
            </h2>
            <p style={{ fontSize: 14, color: 'var(--sub)', textAlign: 'center', marginBottom: 28, lineHeight: 1.6 }}>
              Be first to trade, pool, and unlock the AI credits you've earned. Early access opens Q2 2026.
            </p>
            <form onSubmit={handleSubmit} noValidate>
              {[
                { id:'name', label:'Full Name', type:'text', placeholder:'Your full name' },
                { id:'email', label:'Work Email', type:'email', placeholder:'you@company.com' },
                { id:'company', label:'Company (Optional)', type:'text', placeholder:'Your company' },
              ].map(f => (
                <div key={f.id} style={{ marginBottom: 16 }}>
                  <label style={{ display:'block', fontSize:11, fontWeight:700, color:'var(--sub)', letterSpacing:'.04em', marginBottom:6 }}>{f.label}</label>
                  <input type={f.type} value={form[f.id]}
                    onChange={e => setForm(p => ({ ...p, [f.id]: e.target.value }))}
                    placeholder={f.placeholder}
                    style={{
                      width:'100%', background:'var(--surface)', border:'1.5px solid var(--border-l)',
                      borderRadius:8, padding:'11px 14px', fontSize:14, color:'var(--white)',
                      outline:'none', transition:'border-color .2s',
                    }}
                    onFocus={e => e.target.style.borderColor='var(--gold)'}
                    onBlur={e => e.target.style.borderColor='var(--border-l)'}
                  />
                </div>
              ))}
              <div style={{ marginBottom: 16 }}>
                <label style={{ display:'block', fontSize:11, fontWeight:700, color:'var(--sub)', letterSpacing:'.04em', marginBottom:6 }}>I'm joining as a…</label>
                <select value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}
                  style={{
                    width:'100%', background:'var(--surface)', border:'1.5px solid var(--border-l)',
                    borderRadius:8, padding:'11px 14px', fontSize:14, color: form.role ? 'var(--white)' : 'var(--muted)',
                    appearance:'none', outline:'none', cursor:'pointer',
                  }}>
                  <option value="">Select your role</option>
                  <option value="engineer">Engineer / AI Practitioner</option>
                  <option value="team">Team / Startup</option>
                  <option value="freelancer">Freelancer / Contractor</option>
                  <option value="enterprise">Enterprise / FinOps</option>
                  <option value="investor">Investor</option>
                </select>
              </div>
              {error && <p style={{ color:'#ff7c5c', fontSize:13, marginBottom:10 }}>{error}</p>}
              <button type="submit" className="btn-primary" style={{ width:'100%', justifyContent:'center', fontSize:15, padding:14, marginTop:4 }}>
                Request Early Access →
              </button>
            </form>
            <p style={{ fontSize:11, color:'var(--muted)', textAlign:'center', marginTop:12 }}>No spam. Your data is never sold.</p>
          </>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 52, marginBottom: 18 }}>🎉</div>
            <h3 style={{ fontSize: 24, fontWeight: 800, color: 'var(--white)', marginBottom: 10 }}>You're on the list!</h3>
            <p style={{ fontSize: 15, color: 'var(--sub)', lineHeight: 1.65, marginBottom: 18 }}>
              We'll send early access details to <strong style={{ color: 'var(--text)' }}>{form.email}</strong> when Volafor opens for Q2 2026.
            </p>
            <div style={{
              display:'inline-block', background:'rgba(240,160,32,.10)', border:'1px solid var(--gold)',
              borderRadius:8, padding:'6px 14px', fontSize:13, fontWeight:700, color:'var(--gold)',
            }}>{ref}</div>
          </div>
        )}
      </div>
    </div>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────
export default function App() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Nav onOpenWaitlist={() => setModalOpen(true)}/>
      <main>
        <Hero onOpenWaitlist={() => setModalOpen(true)}/>
        <CompanyStrip/>
        <StatsBar/>
        <HowItWorks/>
        <Markets/>
        <WhyItMatters/>
        <Comparison/>
        <Testimonials/>
        <CTASection onOpenWaitlist={() => setModalOpen(true)}/>
      </main>
      <Footer/>
      <WaitlistModal isOpen={modalOpen} onClose={() => setModalOpen(false)}/>
    </>
  )
}
