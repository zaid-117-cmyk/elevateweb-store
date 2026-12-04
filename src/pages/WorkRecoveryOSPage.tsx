import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, ArrowUpRight } from 'lucide-react';
import '../styles/work-recovery-tokens.css';
import '../styles/work-recovery-os.css';

interface ProtocolItem {
  id: string;
  name: string;
  time: string;
  when: string;
  sequence: string;
  fallback: string;
  caution: string;
}

interface EditionItem {
  id: string;
  title: string;
  price: string;
  billing: string;
  summary: string;
  coverSrc: string;
  coverAlt: string;
  checkoutUrl: string;
  storeUrl: string;
  ctaLabel: string;
  featured?: boolean;
  includes: string[];
}

interface ComparisonRow {
  deliverable: string;
  free: string;
  core: string;
  complete: string;
  team: string;
}

interface FaqItem {
  question: string;
  answer: string;
}

const PROTOCOLS: ProtocolItem[] = [
  {
    id: 'stealth-reset',
    name: '90-Second Stealth Reset',
    time: '01:30',
    when: 'Right before a 1:1, client pitch, or performance review when heart rate spikes and recall drops.',
    sequence:
      'Keep camera off. Run three physiological sighs (two nasal inhales, one slow mouth exhale), drop shoulders, and write a three-word sticky-note anchor: Purpose, Key Point, Next Step.',
    fallback:
      'If double-inhale sighs trigger lightheadedness, skip the second inhale and breathe in softly through the nose with a relaxed exhale.',
    caution:
      'Educational arousal regulation only; do not use cold-water face immersion if you have cold urticaria, Raynaud’s, or cardiac/vagal syncope history.'
  },
  {
    id: 'off-switch',
    name: '7-Minute Off-Switch',
    time: '07:00',
    when: 'At the end of your workday when unfinished threads keep looping after your laptop shuts.',
    sequence:
      'Write tomorrow’s top three tasks on paper and turn the sheet face down. Shut open tabs, physically step out of your chair, and play Track 02 (7:00) during your home transition.',
    fallback:
      'If a manager demands late coverage, move the shutdown trigger to your first pause after that message instead of skipping closure completely.',
    caution:
      'Never ignore active safety-critical monitoring or urgent escalation duties solely to finish an evening transition ritual.'
  },
  {
    id: 'burnout-test',
    name: '10-Minute Burnout Test',
    time: '10:00',
    when: 'Mid-afternoon stalled on a task, unsure whether you are avoiding discomfort or genuinely depleted.',
    sequence:
      'Set a quiet 10-minute timer for one concrete micro-step. If friction drops once you start, continue for one block. If cognitive heaviness deepens after 10 minutes, stop and switch to Red Day triage.',
    fallback:
      'If ten minutes feels impossible, cut the window to three minutes on the Web Companion timer before making the call.',
    caution:
      'Persistent exhaustion, chest pain, or multi-week functional decline warrants clinical evaluation—use the five clinician lab questions in the manual.'
  },
  {
    id: 'energy-budget',
    name: 'Red / Yellow / Green Budget',
    time: 'Daily',
    when: 'Every morning before opening Slack or email, so output matches real capacity instead of wishful planning.',
    sequence:
      'Pick Red (survival cap: 3 essentials only, park everything else), Yellow (steady pace: core block + boundaries), or Green (full bandwidth). Log non-essential requests on the Later Parking Lot.',
    fallback:
      'If workplace culture penalizes visible workload cuts, keep Red Day triage private while using Complete-tier boundary phrasing.',
    caution:
      'In Team / EAP deployments, managers must never collect or score individual Red/Yellow/Green statuses.'
  }
];

const EDITIONS: EditionItem[] = [
  {
    id: 'free',
    title: 'Free 90-Second Stealth Reset',
    price: '$0',
    billing: 'Free download',
    summary: 'Emergency desk card and guided pre-meeting audio—no login, no subscription.',
    coverSrc: '/work-recovery-os/cover-free-90s.png',
    coverAlt: 'Cover preview for Work Recovery OS Free 90-Second Stealth Reset starter kit',
    checkoutUrl: 'https://whop.com/checkout/plan_82A3w9yM0ZCn0',
    storeUrl: 'https://whop.com/elevateweb-b83f/work-recovery-os-free-90-second-stealth-reset',
    ctaLabel: 'Start free',
    includes: [
      '1-page Pre-Meeting Emergency Card (PDF)',
      'Track 01: 90-Second Stealth Reset (1:30 MP3)',
      'Plain-text word-for-word transcript in ZIP'
    ]
  },
  {
    id: 'core',
    title: 'Core Kit',
    price: '$29',
    billing: 'One-time USD',
    summary: 'Complete four-tool personal system in print PDFs, four MP3 tracks, and an offline HTML app.',
    coverSrc: '/work-recovery-os/cover-core-29.png',
    coverAlt: 'Cover preview for Work Recovery OS Core Kit ($29)',
    checkoutUrl: 'https://whop.com/checkout/plan_LYTAozn5tm2W4',
    storeUrl: 'https://whop.com/elevateweb-b83f/work-recovery-os-core-kit',
    ctaLabel: 'Get Core ($29)',
    featured: true,
    includes: [
      '14-page Clickable Field Manual (Color + B&W PDFs)',
      '3 Printable Desk Cards + 3-page Fillable Templates',
      '4 Audio MP3s (1:30, 7:00, 3:00, 5:00) + .vtt captions',
      'Offline Adaptive Web Companion (quiz, timers, export)'
    ]
  },
  {
    id: 'complete',
    title: 'Complete Kit',
    price: '$49',
    billing: 'One-time USD',
    summary: 'Everything in Core plus copy-paste manager scripts, niche role cards, and peer group rules.',
    coverSrc: '/work-recovery-os/cover-complete-49.png',
    coverAlt: 'Cover preview for Work Recovery OS Complete Kit ($49)',
    checkoutUrl: 'https://whop.com/checkout/plan_w258Ck71cyWIR',
    storeUrl: 'https://whop.com/elevateweb-b83f/work-recovery-ostm-complete-kit',
    ctaLabel: 'Get Complete ($49)',
    includes: [
      'All Core Kit PDFs, audio tracks, and Web Companion',
      '6 Copy-Paste Workplace Boundary Scripts (Color + B&W)',
      '4 Niche Role Overlays (ADHD/Autistic, Healthcare, Sales, Caregivers)',
      'Quiet Co-Regulation Group Charter (zero streak guilt)'
    ]
  },
  {
    id: 'team',
    title: 'Team / EAP Edition',
    price: '$199',
    billing: 'Up to 15 seats',
    summary: 'Static, zero-telemetry burnout kit for teams—no SSO, no admin dashboard, no employee tracking.',
    coverSrc: '/work-recovery-os/cover-team-199.png',
    coverAlt: 'Cover preview for Work Recovery OS Team and EAP Edition ($199)',
    checkoutUrl: 'https://whop.com/checkout/plan_G1YpLuZmiyMCZ',
    storeUrl: 'https://whop.com/elevateweb-b83f/work-recovery-ostm-team-eap-edition/',
    ctaLabel: 'Get Team ($199)',
    includes: [
      'Full Core + Complete bundle licensed for 15 team members',
      'Manager 1:1 Scripts & neurodivergent accommodation wording',
      'Non-Surveillance HR policy & 30-minute workshop outline',
      'Zero SaaS login or employee PII collection'
    ]
  }
];

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    deliverable: 'Pre-Meeting Emergency Card & Track 01 (1:30 MP3)',
    free: 'Included',
    core: 'Included',
    complete: 'Included',
    team: '15 seats'
  },
  {
    deliverable: '14-Page Field Manual (Color + B&W Print PDFs)',
    free: '—',
    core: 'Included',
    complete: 'Included',
    team: '15 seats'
  },
  {
    deliverable: '3 Desk Cards + 3-Page Fillable Templates',
    free: '—',
    core: 'Included',
    complete: 'Included',
    team: '15 seats'
  },
  {
    deliverable: 'All 4 MP3 Audio Tracks + .vtt Captions',
    free: 'Track 01 only',
    core: 'All 4 tracks',
    complete: 'All 4 tracks',
    team: '15 seats'
  },
  {
    deliverable: 'Offline Adaptive Web Companion (HTML, localStorage)',
    free: '—',
    core: 'Included',
    complete: 'Included',
    team: '15 seats'
  },
  {
    deliverable: '6 Boundary Scripts, 4 Niche Overlays & Group Charter',
    free: '—',
    core: '—',
    complete: 'Included',
    team: '15 seats'
  },
  {
    deliverable: 'Manager 1:1 Scripts, HR Non-Surveillance Guide & Workshop',
    free: '—',
    core: '—',
    complete: '—',
    team: 'Included'
  }
];

const FAQS: FaqItem[] = [
  {
    question: 'Do any editions auto-renew or require a monthly subscription?',
    answer:
      'No. Every tier is a one-time download hosted through Whop (`Free` at $0, `Core` at $29, `Complete` at $49, and `Team / EAP` at $199 for up to 15 seats). There are no recurring charges.'
  },
  {
    question: 'What is your refund policy? Are refunds available?',
    answer:
      'No refunds are available—all purchases are final. Because every paid edition delivers immediate, permanent access to downloadable PDFs, MP3 audio tracks, and ZIP bundles, we cannot accept returns or process refunds once purchased. Try the Free 90-Second Stealth Reset ($0) first if you want to preview the format before buying.'
  },
  {
    question: 'Why are both Color and B&W Ink-Saver PDFs included?',
    answer:
      'Many people print the 3-task cap sheets and bedside night-worry strips on an office black-and-white printer. The B&W files remove heavy background fills so cards stay crisp without wasting toner.'
  },
  {
    question: 'How does the Offline Web Companion protect privacy?',
    answer:
      'The companion is a standalone local HTML file (`index.html`) inside the ZIP. You open it directly in any browser—no accounts, no cloud sync, no push notifications, and all quiz or Day 1 vs. Day 14 notes remain inside your browser’s `localStorage`.'
  },
  {
    question: 'What happens if I miss days in the 14-day protocol?',
    answer:
      'There are zero streaks or reset penalties. Both the Field Manual and Web Companion include a “Missed a Day? Resume Cleanly” flow so you simply continue from where you paused.'
  },
  {
    question: 'Who is the Complete Kit ($49) worth it for vs. Core ($29)?',
    answer:
      'Pick Core if you mainly need the four nervous-system tools, printable cards, audio tracks, and offline tracker for yourself. Pick Complete if you also want ready-to-paste manager boundary scripts (late Slack messages, post-freeze recovery, low-capacity sick days) or work in healthcare, sales, caregiving, or ADHD/autistic workflows.'
  },
  {
    question: 'Is this clinical therapy or medical care?',
    answer:
      'No. Work Recovery OS™ is an educational workplace pacing and self-management system. It includes five medical rule-out lab discussion questions for your clinician (Ferritin, B12/Folate, Vitamin D, Thyroid/TSH, BP/HR) and crisis helpline references, but it does not diagnose or treat medical conditions.'
  }
];

export const WorkRecoveryOSPage: React.FC = () => {
  const [activeProtocolId, setActiveProtocolId] = useState<string>(PROTOCOLS[0].id);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'Work Recovery OS™ — ElevateWeb';
    window.scrollTo(0, 0);
    return () => {
      document.title = prevTitle;
    };
  }, []);

  const activeProtocol = PROTOCOLS.find((p) => p.id === activeProtocolId) ?? PROTOCOLS[0];

  return (
    <div className="wro-page">
      <div className="wro-wrap">
        {/* N9 · Edge-aligned minimal navigation */}
        <header className="wro-nav">
          <a href="#top" className="wro-wordmark">
            <span>Work Recovery OS™</span>
            <span className="wro-wordmark__brand">ElevateWeb</span>
          </a>
          <a
            href="https://whop.com/checkout/plan_82A3w9yM0ZCn0"
            target="_blank"
            rel="noopener noreferrer"
            className="wro-btn-outline"
          >
            <span>Start free</span>
            <ArrowRight size={16} aria-hidden="true" />
          </a>
        </header>

        <main id="top">
          {/* H2 · Split Diptych Hero */}
          <section className="wro-hero" aria-labelledby="wro-hero-title">
            <div className="wro-hero__copy">
              <h1 id="wro-hero-title" className="wro-h1">
                End meeting freeze. Leave work at 5 PM.
              </h1>
              <p className="wro-lede">
                Four offline protocols under ten minutes each—built for high-responsibility professionals who cannot quit their job, ignore real deadlines, or maintain another productivity app.
              </p>
              <div className="wro-hero__actions">
                <a
                  href="https://whop.com/checkout/plan_LYTAozn5tm2W4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="wro-btn"
                >
                  <span>Get Core ($29)</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </a>
                <a href="#editions" className="wro-link-arrow">
                  <span>Compare editions</span>
                  <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </div>

            <figure className="wro-figure">
              <img
                src="/work-recovery-os/banner-main-16x9.png"
                alt="Work Recovery OS field manual, printable emergency desk cards, and offline web companion"
                width={1600}
                height={900}
                fetchPriority="high"
              />
              <figcaption className="wro-figure__cap">
                v2.1 Kit — Color &amp; B&amp;W PDFs, 4 produced MP3s, and local-only HTML companion.
              </figcaption>
            </figure>
          </section>

          {/* Split Row 1 · Interactive 4-Protocol Inspector */}
          <section className="wro-section" aria-labelledby="wro-protocols-title">
            <div className="wro-split">
              <div className="wro-split__head">
                <h2 id="wro-protocols-title" className="wro-h2">
                  Four tools locked under ten minutes
                </h2>
                <p className="wro-prose">
                  High arousal pushes working memory offline, making long workbooks unusable right when you need help. Select any protocol to read its exact steps and safety fallback.
                </p>

                <div className="wro-tabs" role="tablist" aria-label="Work Recovery OS protocols">
                  {PROTOCOLS.map((protocol) => {
                    const isSelected = protocol.id === activeProtocol.id;
                    return (
                      <button
                        key={protocol.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-controls={`panel-${protocol.id}`}
                        id={`tab-${protocol.id}`}
                        className="wro-tab"
                        onClick={() => setActiveProtocolId(protocol.id)}
                      >
                        <span>{protocol.name}</span>
                        <span className="wro-tab__time">{protocol.time}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                key={activeProtocol.id}
                role="tabpanel"
                id={`panel-${activeProtocol.id}`}
                aria-labelledby={`tab-${activeProtocol.id}`}
                className="wro-panel"
              >
                <h3 className="wro-h3">{activeProtocol.name}</h3>
                <dl className="wro-panel__dl">
                  <div className="wro-panel__row">
                    <dt className="wro-panel__dt">When to use</dt>
                    <dd className="wro-panel__dd">{activeProtocol.when}</dd>
                  </div>
                  <div className="wro-panel__row">
                    <dt className="wro-panel__dt">Sequence</dt>
                    <dd className="wro-panel__dd">{activeProtocol.sequence}</dd>
                  </div>
                  <div className="wro-panel__row">
                    <dt className="wro-panel__dt">Fallback</dt>
                    <dd className="wro-panel__dd">{activeProtocol.fallback}</dd>
                  </div>
                  <div className="wro-panel__row">
                    <dt className="wro-panel__dt">Do not use if</dt>
                    <dd className="wro-panel__dd">{activeProtocol.caution}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          {/* F6 · Shop Floor Product Editions Grid */}
          <section id="editions" className="wro-section wro-section--spacious" aria-labelledby="wro-editions-title">
            <div className="wro-head-hang">
              <h2 id="wro-editions-title" className="wro-h2">
                Editions connected to Whop checkout
              </h2>
              <p className="wro-prose">
                Every purchase is a single one-time download hosted in isolated Whop Files drawers with immediate offline access.
              </p>
            </div>

            <div className="wro-editions">
              {EDITIONS.map((edition) => (
                <article
                  key={edition.id}
                  className={edition.featured ? 'wro-card wro-card--featured' : 'wro-card'}
                >
                  <div>
                    <a
                      href={edition.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wro-card__media"
                      aria-label={`View ${edition.title} on Whop`}
                    >
                      <img
                        src={edition.coverSrc}
                        alt={edition.coverAlt}
                        width={1280}
                        height={720}
                        loading="lazy"
                      />
                    </a>
                    <div className="wro-card__body">
                      <div className="wro-card__top">
                        <h3 className="wro-h3">{edition.title}</h3>
                        <span className="wro-card__price">{edition.price}</span>
                      </div>
                      <p className="wro-card__summary">
                        {edition.summary} ({edition.billing})
                      </p>
                      <ul className="wro-card__list">
                        {edition.includes.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="wro-card__foot">
                    <a
                      href={edition.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={edition.featured ? 'wro-btn' : 'wro-btn-outline'}
                    >
                      <span>{edition.ctaLabel}</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </a>
                    <a
                      href={edition.storeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wro-link-arrow"
                    >
                      <span>Whop page</span>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* F3 · Tabular Spec Sheet Comparison */}
          <section className="wro-section" aria-labelledby="wro-compare-title">
            <div className="wro-head-hang">
              <h2 id="wro-compare-title" className="wro-h2">
                Exact file comparison across editions
              </h2>
            </div>

            <table className="wro-spec">
              <thead>
                <tr>
                  <th scope="col">Deliverable</th>
                  <th scope="col">Free ($0)</th>
                  <th scope="col">Core ($29)</th>
                  <th scope="col">Complete ($49)</th>
                  <th scope="col">Team ($199)</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.deliverable}>
                    <th scope="row">{row.deliverable}</th>
                    <td data-label="Free ($0)">{row.free}</td>
                    <td data-label="Core ($29)">{row.core}</td>
                    <td data-label="Complete ($49)">{row.complete}</td>
                    <td data-label="Team ($199)">{row.team}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>

          {/* Split Row 2 · Disclosures & Collapsible FAQ */}
          <section id="faq" className="wro-section" aria-labelledby="wro-faq-title">
            <div className="wro-split wro-split--equal">
              <div className="wro-split__head">
                <h2 id="wro-faq-title" className="wro-h2">
                  Honest scope &amp; technical notes
                </h2>
                <p className="wro-prose">
                  Work Recovery OS™ is an educational workplace pacing toolkit—not medical advice, diagnosis, or clinical treatment.
                </p>
                <p className="wro-prose">
                  Included MP3 tracks use calibrated neural voice synthesis (en-US-AndrewNeural) timed at 1:30, 7:00, 3:00, and 5:00 with room-tone pauses and matching .vtt captions. The HTML companion stores notes strictly in localStorage with zero accounts or analytics beacons.
                </p>
                <p className="wro-prose">
                  If you are experiencing acute distress or crisis thoughts, reach free 24/7 support immediately: 988 Lifeline (US/Canada), text HOME to 741741, or KIRAN 1800-599-0019 (India).
                </p>
              </div>

              <div className="wro-faq">
                {FAQS.map((faq, idx) => {
                  const isOpen = openFaqIdx === idx;
                  return (
                    <div key={faq.question} className="wro-faq__item">
                      <button
                        type="button"
                        className="wro-faq__trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          size={18}
                          aria-hidden="true"
                          style={{
                            flexShrink: 0,
                            transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                            transition: 'transform var(--wro-dur-short) var(--wro-ease-out)'
                          }}
                        />
                      </button>
                      <div className="wro-faq__panel" data-open={isOpen}>
                        <div className="wro-faq__inner">
                          <p>{faq.answer}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </main>

        {/* Ft1 · Mast-headed Footer */}
        <footer className="wro-footer">
          <div className="wro-wordmark">Work Recovery OS™</div>
          <p className="wro-footer__note">
            Zero-setup workplace pacing &amp; off-switch protocols published by ElevateWeb.
          </p>
          <div className="wro-footer__links">
            <a
              href="https://whop.com/elevateweb-b83f/products/"
              target="_blank"
              rel="noopener noreferrer"
              className="wro-footer__link"
            >
              Whop Storefront
            </a>
            <Link to="/" className="wro-footer__link">
              Self-Trust Protocol
            </Link>
            <a href="#editions" className="wro-footer__link">
              Editions
            </a>
            <a href="#faq" className="wro-footer__link">
              Questions
            </a>
          </div>
          <p className="wro-footer__note">
            © 2026 ElevateWeb. Educational self-management kit — not clinical care.
          </p>
        </footer>
      </div>
    </div>
  );
};

export default WorkRecoveryOSPage;
