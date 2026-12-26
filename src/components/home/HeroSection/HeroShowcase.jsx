"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap, MQ, ScrollTrigger, useGSAP } from "@/lib/animations";
import { images } from "@/data/images";
import { cx } from "@/lib/utils";
import Icon from "@/components/ui/Icon";
import "./HeroShowcase.scss";

/**
 * "Code → product" studio window for the hero.
 * Editor tabs (Web / Mobile / AI / Cloud) auto-rotate; for each one the code
 * types itself on the left while the matching product builds up on the right.
 * Everything shown is illustrative UI, not client data.
 */

const SLIDE_SECONDS = 8;

const TABS = [
  {
    id: "web",
    label: "Web",
    file: "app/page.tsx",
    icon: "nextjs",
    lang: "TypeScript",
    status: "Deployed in 38s",
    code: [
      "export default async function Home() {",
      "  const projects = await getProjects();",
      "",
      "  return (",
      '    <Layout theme="dark">',
      '      <Hero title="Built to scale" />',
      "      <Projects items={projects} />",
      "    </Layout>",
      "  );",
      "}",
    ],
  },
  {
    id: "mobile",
    label: "Mobile",
    file: "mobile/App.tsx",
    icon: "react",
    lang: "React Native",
    status: "iOS & Android build ready",
    code: [
      "export default function App() {",
      "  const { user } = useAuth();",
      "",
      "  return (",
      "    <NavigationContainer>",
      '      <Tab.Screen name="Home" component={Home} />',
      '      <Tab.Screen name="Orders" component={Orders} />',
      "    </NavigationContainer>",
      "  );",
      "}",
    ],
  },
  {
    id: "ai",
    label: "AI",
    file: "ai/assistant.py",
    icon: "python",
    lang: "Python",
    status: "Assistant online",
    code: [
      "from app.ai import Assistant",
      "from app.tools import search_docs, create_ticket",
      "",
      "assistant = Assistant(",
      "    tools=[search_docs, create_ticket],",
      "    guardrails=True,",
      ")",
      "",
      'answer = assistant.ask("Summarise open tickets")',
    ],
  },
  {
    id: "cloud",
    label: "Cloud",
    file: ".github/deploy.yml",
    icon: "aws",
    lang: "YAML",
    status: "Production healthy",
    code: [
      "name: deploy",
      "on: [push]",
      "jobs:",
      "  ship:",
      "    runs-on: ubuntu-latest",
      "    steps:",
      "      - run: npm ci && npm test",
      "      - run: npm run build",
      "      - run: ./deploy.sh --env production",
    ],
  },
];

// ---------- Tiny syntax highlighter (enough for the snippets above) ----------
const TOKEN =
  /(#.*$)|("[^"]*"|'[^']*')|(<\/?[A-Z][\w.]*|\/?>)|\b(export|default|async|function|const|return|await|from|import|True|False|on|jobs|steps)\b|(\b[A-Za-z_]\w*(?=\())|(\b[A-Za-z_-]+(?==|:\s))|(\b\d+\b)/g;
const KINDS = ["com", "str", "tag", "kw", "fn", "prop", "num"];

function highlight(line) {
  const out = [];
  let last = 0;
  for (const m of line.matchAll(TOKEN)) {
    if (m.index > last) out.push({ t: line.slice(last, m.index) });
    const kind = KINDS[m.slice(1).findIndex((g) => g !== undefined)];
    out.push({ t: m[0], c: kind });
    last = m.index + m[0].length;
  }
  if (last < line.length) out.push({ t: line.slice(last) });
  return out;
}

// ---------- Right-hand previews ----------
function WebPreview() {
  return (
    <div className="sc-web">
      <div className="sc-web__nav" data-pv="">
        <span className="sc-web__logo" />
        <span className="sc-web__links">
          <i />
          <i />
          <i />
        </span>
        <span className="sc-web__pill">Contact</span>
      </div>
      <div className="sc-web__hero" data-pv="">
        <p className="sc-web__eyebrow">Built to scale</p>
        <p className="sc-web__title">Ship faster with a product team that cares.</p>
        <span className="sc-web__cta">Get started</span>
      </div>
      <div className="sc-web__img" data-pv="">
        <Image src={images.teamPresentation.src} alt="" fill placeholder="blur" sizes="320px" />
      </div>
      <div className="sc-web__cards">
        {[0, 1, 2].map((i) => (
          <span key={i} className="sc-web__card" data-pv="">
            <i />
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

function MobilePreview() {
  return (
    <div className="sc-phone" data-pv="">
      <span className="sc-phone__notch" />
      <p className="sc-phone__hello">Good morning</p>
      <p className="sc-phone__title">Your orders</p>
      <div className="sc-phone__card" data-pv="">
        <div>
          <p className="sc-phone__num">1,284</p>
          <p className="sc-phone__delta">+12% this week</p>
        </div>
        <svg viewBox="0 0 120 44" className="sc-phone__spark" aria-hidden="true">
          <path className="sc-spark-line" d="M2 38 L20 30 L36 33 L52 20 L68 24 L84 12 L100 15 L118 4" />
        </svg>
      </div>
      {["Electronics", "Apparel", "Home"].map((t, i) => (
        <div key={t} className="sc-phone__row" data-pv="">
          <span className="sc-phone__dot" />
          <span className="sc-phone__row-text">{t}</span>
          <span className="sc-phone__row-val">{["₹48k", "₹31k", "₹19k"][i]}</span>
        </div>
      ))}
      <div className="sc-phone__tabs">
        <i className="is-on" />
        <i />
        <i />
      </div>
    </div>
  );
}

function AiPreview() {
  return (
    <div className="sc-chat">
      <p className="sc-chat__user" data-pv="">
        Summarise open tickets
      </p>
      <div className="sc-chat__bot" data-pv="">
        <span className="sc-chat__avatar">
          <Icon name="sparkles" />
        </span>
        <div>
          <p className="sc-chat__tools">
            <span>search_docs</span>
            <span>create_ticket</span>
          </p>
          <p className="sc-chat__answer">
            There are <strong>12 open tickets</strong> — 3 are high priority. I&apos;ve drafted replies for the 5
            oldest.
          </p>
        </div>
      </div>
      <div className="sc-chat__input" data-pv="">
        <span>Ask anything…</span>
        <Icon name="send" />
      </div>
    </div>
  );
}

const PIPELINE = [
  { label: "Install dependencies", time: "8s" },
  { label: "Run tests", time: "14s" },
  { label: "Build", time: "11s" },
  { label: "Deploy to production", time: "5s" },
];

function CloudPreview() {
  return (
    <div className="sc-pipe">
      <ol className="sc-pipe__steps">
        {PIPELINE.map((s) => (
          <li key={s.label} className="sc-pipe__step" data-pv="">
            <span className="sc-pipe__mark">
              <Icon name="check" />
            </span>
            <span className="sc-pipe__label">{s.label}</span>
            <span className="sc-pipe__time">{s.time}</span>
          </li>
        ))}
      </ol>
      <div className="sc-pipe__live" data-pv="">
        <p className="sc-pipe__live-title">
          <span className="sc-pipe__pulse" />
          Production is live
        </p>
        <p className="sc-pipe__regions">
          {["Mumbai", "Frankfurt", "Virginia"].map((r) => (
            <span key={r}>{r}</span>
          ))}
        </p>
      </div>
    </div>
  );
}

const PREVIEWS = { web: WebPreview, mobile: MobilePreview, ai: AiPreview, cloud: CloudPreview };

export default function HeroShowcase() {
  const [active, setActive] = useState(0);
  const root = useRef(null);
  const seen = useRef(false);
  const progress = useRef(null);
  const state = useRef({ inView: false, hover: false });
  const tab = TABS[active];
  const Preview = PREVIEWS[tab.id];

  const sync = () => {
    const p = progress.current;
    if (!p) return;
    const { inView, hover } = state.current;
    inView && !hover ? p.play() : p.pause();
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        const q = gsap.utils.selector(root);
        const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.out" } });

        // Code types in line by line
        q(".sc-line").forEach((line, i) => {
          const len = line.textContent.length;
          tl.fromTo(
            line,
            { clipPath: "inset(0 100% 0 0)" },
            { clipPath: "inset(0 0% 0 0)", duration: Math.max(0.1, len * 0.011), ease: "steps(" + Math.max(1, len) + ")" },
            i === 0 ? 0.15 : ">"
          );
        });
        // Product builds up alongside
        tl.fromTo(q("[data-pv]"), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.12 }, 0.35);
        if (tab.id === "mobile") {
          tl.fromTo(q(".sc-spark-line"), { strokeDashoffset: 200 }, { strokeDashoffset: 0, duration: 1.4 }, 0.9);
        }
        if (tab.id === "cloud") {
          tl.fromTo(
            q(".sc-pipe__mark"),
            { scale: 0.4, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.45, ease: "back.out(2.5)" },
            0.7
          );
        }
        if (tab.id === "ai") {
          tl.fromTo(q(".sc-chat__answer"), { clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)", duration: 1.2 }, 1);
        }

        // Tab progress → auto-advance
        const bar = q(".sc-tab.is-active .sc-tab__bar");
        progress.current = gsap.fromTo(
          bar,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: SLIDE_SECONDS,
            ease: "none",
            paused: true,
            onComplete: () => setActive((i) => (i + 1) % TABS.length),
          }
        );

        const st = ScrollTrigger.create({
          trigger: root.current,
          start: "top 85%",
          end: "bottom top",
          onToggle: (self) => {
            state.current.inView = self.isActive;
            if (self.isActive && !seen.current) {
              seen.current = true;
              tl.play();
            }
            sync();
          },
        });
        // Switching tabs while visible plays right away
        if (seen.current) tl.play();
        state.current.inView = st.isActive;
        sync();

        return () => {
          progress.current = null;
        };
      });
      return () => mm.revert();
    },
    // revertOnUpdate: kill the previous tab's timeline + auto-advance timer
    { scope: root, dependencies: [active], revertOnUpdate: true }
  );

  const onKeyDown = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (i + step + TABS.length) % TABS.length;
    setActive(next);
    root.current.querySelectorAll(".sc-tab")[next]?.focus();
  };

  return (
    <div
      ref={root}
      className="sc"
      onMouseEnter={() => {
        state.current.hover = true;
        sync();
      }}
      onMouseLeave={() => {
        state.current.hover = false;
        sync();
      }}
    >
      {/* Editor tab bar */}
      <div className="sc-bar">
        <span className="sc-lights" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
        <div className="sc-tabs" role="tablist" aria-label="What we build">
          {TABS.map((t, i) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              id={`sc-tab-${t.id}`}
              aria-selected={i === active}
              aria-controls="sc-panel"
              tabIndex={i === active ? 0 : -1}
              className={cx("sc-tab", i === active && "is-active")}
              onClick={() => setActive(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              <Icon name={t.icon} />
              <span className="sc-tab__label">{t.label}</span>
              <span className="sc-tab__file">{t.file}</span>
              <span className="sc-tab__bar" aria-hidden="true" />
            </button>
          ))}
        </div>
      </div>

      {/* Body */}
      <div id="sc-panel" role="tabpanel" aria-labelledby={`sc-tab-${tab.id}`} className="sc-body" key={tab.id}>
        <div className="sc-code" aria-hidden="true">
          {tab.code.map((line, i) => (
            <div className="sc-row" key={i}>
              <span className="sc-ln">{i + 1}</span>
              <span className={cx("sc-line", i === tab.code.length - 1 && "is-last")}>
                {line ? highlight(line).map((tk, j) => (tk.c ? <span key={j} className={`tk-${tk.c}`}>{tk.t}</span> : tk.t)) : " "}
              </span>
            </div>
          ))}
        </div>
        <div className="sc-preview">
          <span className="sc-preview__label">
            <span className="sc-preview__dot" />
            Preview
          </span>
          <Preview />
        </div>
      </div>

      {/* Status bar */}
      <div className="sc-status" aria-hidden="true">
        <span className="sc-status__branch">
          <Icon name="code" />
          main
        </span>
        <span className="sc-status__ok">
          <Icon name="check" />
          {tab.status}
        </span>
        <span className="sc-status__lang">{tab.lang}</span>
      </div>
    </div>
  );
}
