import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  FileText,
  Github,
  Linkedin,
  Mail,
  Terminal
} from 'lucide-react';

// ============================================================================
// CONTENT DATA (British English, zero numbers/metrics, no hobbies or phone)
// ============================================================================

const EMAIL_ADDRESS = 'gabrieliusuosis@proton.me';
const GITHUB_URL = 'https://github.com/GabrieliusUosis';
const LINKEDIN_URL = 'https://linkedin.com/in/gabrielius-uo';
const CV_URL = './gabrielius_uosis_cv.pdf';
const ASH_LANG_REPO = 'https://github.com/GabrieliusUosis/ash-lang';
const ASH_ONLINE_URL = 'https://gabrieliusuosis.github.io/ash-online/';

interface ProjectCardItem {
  id: string;
  title: string;
  tag: string;
  summary: string;
  stack: string;
  repoUrl?: string;
  repoPlaceholder?: string;
  cardBg: string;
  accentColor: string;
}

const PROJECTS: ProjectCardItem[] = [
  {
    id: 'greenplants',
    title: 'GreenPlants',
    tag: 'Mobile App',
    summary:
      'A mobile app I built in Android Studio to track and look after houseplants, managing watering schedules and care routines.',
    stack: 'Kotlin · Android Studio',
    repoPlaceholder: 'Repo coming soon',
    cardBg: '#D1FAE5',
    accentColor: '#065F46'
  },
  {
    id: 'pulselan',
    title: 'PulseLAN',
    tag: 'Local Networking',
    summary:
      'A peer-to-peer file sharing and video streaming app over local Wi-Fi. Drop a video into one browser and another device on the same network can start watching and scrubbing through the timeline straight away using WebRTC and a Service Worker without uploading files to the cloud.',
    stack: 'JavaScript · WebRTC · Service Workers · Node.js',
    repoUrl: 'https://github.com/GabrieliusUosis/pulseLAN',
    cardBg: '#E0F2FE',
    accentColor: '#075985'
  },
  {
    id: 'dashboard',
    title: 'Project Management Dashboard',
    tag: 'Full-Stack Web',
    summary:
      'A full-stack web application for organising team projects and tasks, built with a React frontend, a Node.js backend API, and a PostgreSQL database hosted on a Google Cloud Linux VM.',
    stack: 'React · Node.js · PostgreSQL · Google Cloud Platform',
    repoPlaceholder: 'University Project',
    cardBg: '#F3E8FF',
    accentColor: '#6B21A8'
  },
  {
    id: 'voice-edi',
    title: 'Voice-Changing Interview Tool',
    tag: 'Loughborough Hackathon',
    summary:
      "Built for the Loughborough Hackathon to help reduce unconscious bias during remote interviews. It takes live microphone audio and transforms the speaker's voice in real time using the ElevenLabs API.",
    stack: 'Python · ElevenLabs API · WebSockets',
    repoUrl: 'https://github.com/GabrieliusUosis/Included-Without-Limitations',
    cardBg: '#FEF3C7',
    accentColor: '#92400E'
  },
  {
    id: 'meta-math',
    title: 'Algorithmic Math Solver',
    tag: 'Meta Hackathon UK',
    summary:
      'Built for the Meta Hackathon UK, using Python algorithms and dynamic programming to solve timed mathematical challenges.',
    stack: 'Python · Algorithms',
    repoPlaceholder: 'Hackathon Project',
    cardBg: '#FFE4E6',
    accentColor: '#9F1239'
  },
  {
    id: 'adapt',
    title: 'Adapt Student Revision App',
    tag: 'Software Internship',
    summary:
      'Built cross-platform React Native screens, reusable UI components, and interactive revision quiz flows for a student mobile app in London.',
    stack: 'JavaScript · React Native',
    repoPlaceholder: 'Internship Project',
    cardBg: '#CCFBF1',
    accentColor: '#115E59'
  }
];

interface ExperienceEntry {
  role: string;
  org: string;
  detail: string;
}

const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'BSc (Hons) Computer Science',
    org: 'Loughborough University',
    detail:
      'Modules include Software Engineering, Algorithms Analysis, Formal Methods, Theory of Computation, Distributed Systems, Databases, Cloud Computing, and Robotics.'
  },
  {
    role: 'Waiter',
    org: "Gordon's Wine Bar, London",
    detail:
      'Managing busy floor service and customer transactions at a central London wine bar.'
  },
  {
    role: 'Software Intern',
    org: 'Adapt, London',
    detail:
      'Collaborated with the product and engineering team in London to deliver mobile features and quiz workflows in React Native and JavaScript.'
  },
  {
    role: 'Work Experience',
    org: 'Ministry of Justice, London',
    detail:
      'Reviewed internal HR frameworks to improve accessibility compliance and helped run cross-department workshops.'
  }
];

// ============================================================================
// ASH-LANG DFA SIMULATOR DEFINITIONS (Exact models from demo.ash)
// ============================================================================

type AshMachineKey = 'DivisibleByThree' | 'EndsWithZero' | 'EvenZeros';

interface AshTransition {
  from: string;
  to: string;
  sym: string;
  type: 'loop' | 'top' | 'bot';
  lineIdx: number;
}

interface AshMachine {
  desc: string;
  start: string;
  accept: string[];
  states: { id: string; x: number; y: number }[];
  transitions: AshTransition[];
  codeLines: string[];
}

const ASH_MACHINES: Record<AshMachineKey, AshMachine> = {
  DivisibleByThree: {
    desc: 'Accepts binary strings divisible by three (states track remainder).',
    start: 'r0',
    accept: ['r0'],
    states: [
      { id: 'r0', x: 70, y: 82 },
      { id: 'r1', x: 180, y: 82 },
      { id: 'r2', x: 290, y: 82 }
    ],
    transitions: [
      { from: 'r0', to: 'r0', sym: '0', type: 'loop', lineIdx: 6 },
      { from: 'r0', to: 'r1', sym: '1', type: 'top', lineIdx: 7 },
      { from: 'r1', to: 'r2', sym: '0', type: 'top', lineIdx: 8 },
      { from: 'r1', to: 'r0', sym: '1', type: 'bot', lineIdx: 9 },
      { from: 'r2', to: 'r1', sym: '0', type: 'bot', lineIdx: 10 },
      { from: 'r2', to: 'r2', sym: '1', type: 'loop', lineIdx: 11 }
    ],
    codeLines: [
      'dfa DivisibleByThree {',
      '    states: r0, r1, r2',
      '    alphabet: "0", "1"',
      '    start: r0',
      '    accept: r0',
      '    transitions: {',
      '        r0 -> r0: "0"',
      '        r0 -> r1: "1"',
      '        r1 -> r2: "0"',
      '        r1 -> r0: "1"',
      '        r2 -> r1: "0"',
      '        r2 -> r2: "1"',
      '    }',
      '}'
    ]
  },
  EndsWithZero: {
    desc: 'Accepts binary strings ending in "0".',
    start: 's0',
    accept: ['s1'],
    states: [
      { id: 's0', x: 115, y: 82 },
      { id: 's1', x: 250, y: 82 }
    ],
    transitions: [
      { from: 's0', to: 's1', sym: '0', type: 'top', lineIdx: 6 },
      { from: 's0', to: 's0', sym: '1', type: 'loop', lineIdx: 7 },
      { from: 's1', to: 's1', sym: '0', type: 'loop', lineIdx: 8 },
      { from: 's1', to: 's0', sym: '1', type: 'bot', lineIdx: 9 }
    ],
    codeLines: [
      'dfa EndsWithZero {',
      '    states: s0, s1',
      '    alphabet: "0", "1"',
      '    start: s0',
      '    accept: s1',
      '    transitions: {',
      '        s0 -> s1: "0"',
      '        s0 -> s0: "1"',
      '        s1 -> s1: "0"',
      '        s1 -> s0: "1"',
      '    }',
      '}'
    ]
  },
  EvenZeros: {
    desc: 'Accepts binary strings containing an even count of "0"s.',
    start: 'q_even',
    accept: ['q_even'],
    states: [
      { id: 'q_even', x: 115, y: 82 },
      { id: 'q_odd', x: 250, y: 82 }
    ],
    transitions: [
      { from: 'q_even', to: 'q_odd', sym: '0', type: 'top', lineIdx: 6 },
      { from: 'q_even', to: 'q_even', sym: '1', type: 'loop', lineIdx: 7 },
      { from: 'q_odd', to: 'q_even', sym: '0', type: 'bot', lineIdx: 8 },
      { from: 'q_odd', to: 'q_odd', sym: '1', type: 'loop', lineIdx: 9 }
    ],
    codeLines: [
      'dfa EvenZeros {',
      '    states: q_even, q_odd',
      '    alphabet: "0", "1"',
      '    start: q_even',
      '    accept: q_even',
      '    transitions: {',
      '        q_even -> q_odd: "0"',
      '        q_even -> q_even: "1"',
      '        q_odd -> q_even: "0"',
      '        q_odd -> q_odd: "1"',
      '    }',
      '}'
    ]
  }
};

const CHAPTERS = [
  { id: 0, slug: 'intro', label: 'Intro', shortLabel: 'Intro', nextLabel: 'ash-lang Demo' },
  { id: 1, slug: 'ash-lang', label: 'ash-lang Demo', shortLabel: 'ash-lang', nextLabel: 'Projects' },
  { id: 2, slug: 'projects', label: 'Projects', shortLabel: 'Projects', nextLabel: 'Experience & Contact' },
  { id: 3, slug: 'experience', label: 'Experience & Contact', shortLabel: 'Experience', nextLabel: '' }
];

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const chapterRefs = useRef<(HTMLElement | null)[]>([]);
  const activeChapterRef = useRef<number>(0);
  const wheelLockRef = useRef<boolean>(false);

  const [activeChapter, setActiveChapter] = useState<number>(0);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);

  // ash-lang interactive DFA state
  const [ashKey, setAshKey] = useState<AshMachineKey>('DivisibleByThree');
  const [ashInput, setAshInput] = useState<string>('110');
  const [ashStep, setAshStep] = useState<number>(0);
  const [ashState, setAshState] = useState<string>('r0');
  const [ashLastEdge, setAshLastEdge] = useState<AshTransition | null>(null);
  const [ashSteps, setAshSteps] = useState<AshTransition[]>([]);
  const [ashEmptyNote, setAshEmptyNote] = useState<string | null>(null);
  const [ashStarted, setAshStarted] = useState<boolean>(false);
  const [ashError, setAshError] = useState<string | null>(null);

  const isDesktopHorizontal = () =>
    typeof window !== 'undefined' && window.innerWidth >= 768;

  const jumpToChapter = useCallback(
    (idx: number, updateHash = true, instant = false) => {
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
      activeChapterRef.current = clamped;
      setActiveChapter(clamped);

      if (updateHash) {
        const targetHash = `#${CHAPTERS[clamped].slug}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, '', targetHash);
        }
      }

      const el = chapterRefs.current[clamped];
      if (el) {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const behavior: ScrollBehavior = instant || prefersReduced ? 'auto' : 'smooth';
        if (isDesktopHorizontal()) {
          el.scrollIntoView({ behavior, inline: 'start', block: 'nearest' });
        } else {
          el.scrollIntoView({ behavior, block: 'start' });
        }
      }
    },
    []
  );

  // Sync URL hash on initial load and browser hashchange
  useEffect(() => {
    const syncFromHash = (instant: boolean) => {
      const slug = window.location.hash.replace('#', '').toLowerCase();
      if (!slug) return;
      const match = CHAPTERS.find((c) => c.slug === slug);
      if (match) {
        jumpToChapter(match.id, false, instant);
      }
    };

    syncFromHash(true);
    const onHashChange = () => syncFromHash(false);
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [jumpToChapter]);

  // Track active chapter on horizontal scroll (desktop) and vertical scroll (mobile)
  useEffect(() => {
    const track = trackRef.current;

    const handleHorizontalScroll = () => {
      if (!track || !isDesktopHorizontal() || wheelLockRef.current) return;
      const width = track.clientWidth || 1;
      const idx = Math.max(0, Math.min(CHAPTERS.length - 1, Math.round(track.scrollLeft / width)));
      if (idx !== activeChapterRef.current) {
        activeChapterRef.current = idx;
        setActiveChapter(idx);
        const targetHash = `#${CHAPTERS[idx].slug}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, '', targetHash);
        }
      }
    };

    const handleVerticalScroll = () => {
      if (isDesktopHorizontal()) return;
      const anchorY = 120;
      let currentIdx = 0;
      for (let i = 0; i < chapterRefs.current.length; i++) {
        const el = chapterRefs.current[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentIdx = i;
        }
      }
      if (currentIdx !== activeChapterRef.current) {
        activeChapterRef.current = currentIdx;
        setActiveChapter(currentIdx);
        const targetHash = `#${CHAPTERS[currentIdx].slug}`;
        if (window.location.hash !== targetHash) {
          window.history.replaceState(null, '', targetHash);
        }
      }
    };

    track?.addEventListener('scroll', handleHorizontalScroll, { passive: true });
    window.addEventListener('scroll', handleVerticalScroll, { passive: true });
    return () => {
      track?.removeEventListener('scroll', handleHorizontalScroll);
      window.removeEventListener('scroll', handleVerticalScroll);
    };
  }, []);

  // Sticky single-flick wheel navigation across horizontal chapters (desktop md+ only)
  // Allows native vertical scrolling when an active chapter overflows vertically
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleWheel = (e: WheelEvent) => {
      if (!isDesktopHorizontal()) return;

      const section = chapterRefs.current[activeChapterRef.current];
      const isVerticalGesture = Math.abs(e.deltaY) > Math.abs(e.deltaX);

      if (isVerticalGesture && section && section.scrollHeight > section.clientHeight + 2) {
        const canScrollDown =
          e.deltaY > 0 && section.scrollTop + section.clientHeight < section.scrollHeight - 2;
        const canScrollUp = e.deltaY < 0 && section.scrollTop > 2;
        if (canScrollDown || canScrollUp) {
          return;
        }
      }

      e.preventDefault();
      const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(delta) < 18) return;
      if (wheelLockRef.current) return;

      wheelLockRef.current = true;
      const nextIdx = delta > 0 ? activeChapterRef.current + 1 : activeChapterRef.current - 1;
      jumpToChapter(nextIdx);
      window.setTimeout(() => {
        wheelLockRef.current = false;
      }, 550);
    };

    track.addEventListener('wheel', handleWheel, { passive: false });
    return () => track.removeEventListener('wheel', handleWheel);
  }, [jumpToChapter]);

  // Keyboard Left / Right arrow navigation across chapters (desktop md+ only)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isDesktopHorizontal()) return;
      const tag = (document.activeElement?.tagName || '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (e.key === 'ArrowRight') {
        e.preventDefault();
        jumpToChapter(activeChapter + 1);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        jumpToChapter(activeChapter - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeChapter, jumpToChapter]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL_ADDRESS;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2400);
  };

  // ============================================================================
  // ASH-LANG SIMULATOR CONTROLS
  // ============================================================================

  const resetAsh = useCallback(
    (machineOverride?: AshMachineKey) => {
      const key = machineOverride ?? ashKey;
      const m = ASH_MACHINES[key];
      setAshStep(0);
      setAshState(m.start);
      setAshLastEdge(null);
      setAshSteps([]);
      setAshEmptyNote(null);
      setAshStarted(false);
      setAshError(null);
    },
    [ashKey]
  );

  const handleSelectMachine = (key: AshMachineKey) => {
    setAshKey(key);
    resetAsh(key);
  };

  const handleInputChange = (val: string) => {
    setAshInput(val);
    resetAsh();
  };

  const stepAsh = () => {
    const m = ASH_MACHINES[ashKey];
    const str = ashInput.trim();
    if (str.length === 0 || ashError || (ashStarted && ashStep >= str.length)) return;
    const sym = str[ashStep];
    if (sym !== '0' && sym !== '1') {
      setAshError(`Symbol '${sym}' is not in the alphabet {"0", "1"}`);
      return;
    }
    const edge = m.transitions.find((t) => t.from === ashState && t.sym === sym);
    if (!edge) return;
    setAshStarted(true);
    setAshEmptyNote(null);
    setAshLastEdge(edge);
    setAshSteps((prev) => [...prev, edge]);
    setAshState(edge.to);
    setAshStep((prev) => prev + 1);
  };

  const runAsh = () => {
    const m = ASH_MACHINES[ashKey];
    const str = ashInput.trim();

    if (str.length === 0) {
      if (ashKey === 'DivisibleByThree') {
        setAshStarted(false);
        setAshStep(0);
        setAshState(m.start);
        setAshLastEdge(null);
        setAshSteps([]);
        setAshEmptyNote(null);
        setAshError('Enter a binary string (0s and 1s)');
        return;
      }
      setAshStarted(true);
      setAshStep(0);
      setAshState(m.start);
      setAshLastEdge(null);
      setAshSteps([]);
      setAshError(null);
      setAshEmptyNote(`Empty string (ε): stayed in start state ${m.start}`);
      return;
    }

    let curState = m.start;
    let lastEdge: AshTransition | null = null;
    const recordedSteps: AshTransition[] = [];
    let err: string | null = null;
    let completedSteps = 0;

    for (let i = 0; i < str.length; i++) {
      const sym = str[i];
      if (sym !== '0' && sym !== '1') {
        err = `Symbol '${sym}' is not in the alphabet {"0", "1"}`;
        break;
      }
      const edge = m.transitions.find((t) => t.from === curState && t.sym === sym);
      if (!edge) break;
      lastEdge = edge;
      recordedSteps.push(edge);
      curState = edge.to;
      completedSteps++;
    }

    setAshStarted(true);
    setAshEmptyNote(null);
    setAshStep(completedSteps);
    setAshState(curState);
    setAshLastEdge(lastEdge);
    setAshSteps(recordedSteps);
    setAshError(err);
  };

  const currentMachine = ASH_MACHINES[ashKey];
  const trimmedInput = ashInput.trim();
  const isFinished = ashStarted && !ashError && ashStep >= trimmedInput.length;
  const isAccepted = currentMachine.accept.includes(ashState);
  const stepDisabled = isFinished || Boolean(ashError) || trimmedInput.length === 0;

  const continuousTrace =
    ashSteps.length > 0
      ? ashSteps[0].from + ashSteps.map((s) => ` --(${s.sym})--> ${s.to}`).join('')
      : null;

  const editorStatus = ashError
    ? { text: 'alphabet error', cls: 'text-rose-400 font-semibold' }
    : isFinished
      ? {
          text: isAccepted ? 'accepted' : 'rejected',
          cls: isAccepted ? 'text-emerald-400 font-semibold' : 'text-rose-400 font-semibold'
        }
      : ashLastEdge
        ? { text: 'active rule', cls: 'text-emerald-400' }
        : { text: 'ready', cls: 'text-zinc-400' };

  const stateMap: Record<string, { id: string; x: number; y: number }> = {};
  currentMachine.states.forEach((s) => {
    stateMap[s.id] = s;
  });

  const R = 22;

  return (
    <div className="min-h-[100dvh] md:h-[100dvh] w-full md:overflow-hidden flex flex-col bg-zinc-950 text-zinc-900">
      {/* =====================================================================
          TOP NAVIGATION BAR
      ===================================================================== */}
      <header className="sticky top-0 md:static shrink-0 z-40 h-14 bg-zinc-950 text-white border-b border-zinc-800 px-3 sm:px-6 flex items-center justify-between gap-2 sm:gap-3">
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => jumpToChapter(0)}
            className="font-bold text-xs sm:text-sm tracking-tight whitespace-nowrap shrink-0 hover:text-[#FACC15] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] rounded"
          >
            Gabrielius Uosis
          </button>
          <span className="hidden xl:inline whitespace-nowrap text-xs text-zinc-400">
            · Scroll sideways or pick a page
          </span>
        </div>

        <nav
          className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar"
          aria-label="Page chapters"
        >
          {CHAPTERS.map((ch) => {
            const active = activeChapter === ch.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpToChapter(ch.id)}
                className={`px-2 sm:px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                  active
                    ? 'bg-white text-zinc-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span className="sm:hidden">{ch.shortLabel}</span>
                <span className="hidden sm:inline">{ch.label}</span>
              </button>
            );
          })}
          <a
            href={CV_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-0.5 sm:ml-2 px-2.5 sm:px-3 py-1 rounded-full text-xs font-bold bg-[#FACC15] text-zinc-950 hover:opacity-90 whitespace-nowrap shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <span className="sm:hidden">CV ↗</span>
            <span className="hidden sm:inline">CV (PDF) ↗</span>
          </a>
        </nav>
      </header>

      {/* =====================================================================
          FLOATING HCI DIRECTIONAL EDGE ARROWS (Desktop xl+, symmetric circles)
      ===================================================================== */}
      {activeChapter > 0 && (
        <button
          type="button"
          onClick={() => jumpToChapter(activeChapter - 1)}
          title={`Previous: ${CHAPTERS[activeChapter - 1].label}`}
          aria-label={`Scroll left to ${CHAPTERS[activeChapter - 1].label}`}
          className="group hidden xl:flex fixed left-4 top-1/2 -translate-y-1/2 z-30 items-center justify-center w-11 h-11 rounded-full bg-zinc-950/85 text-white border border-white/25 shadow-lg hover:bg-zinc-950 hover:scale-105 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
          <span className="pointer-events-none absolute left-full ml-2.5 px-2.5 py-1 rounded-lg bg-zinc-950 text-white text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md border border-white/15">
            {CHAPTERS[activeChapter - 1].label}
          </span>
        </button>
      )}

      {activeChapter < CHAPTERS.length - 1 && (
        <button
          type="button"
          onClick={() => jumpToChapter(activeChapter + 1)}
          title={`Next: ${CHAPTERS[activeChapter].nextLabel}`}
          aria-label={`Scroll right to ${CHAPTERS[activeChapter].nextLabel}`}
          className="group hidden xl:flex fixed right-4 top-1/2 -translate-y-1/2 z-30 items-center justify-center w-11 h-11 rounded-full bg-zinc-950/90 text-[#FACC15] border border-white/25 shadow-lg hover:bg-zinc-950 hover:scale-105 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
        >
          <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          <span className="pointer-events-none absolute right-full mr-2.5 px-2.5 py-1 rounded-lg bg-zinc-950 text-[#FACC15] text-xs font-semibold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-md border border-white/15">
            {CHAPTERS[activeChapter].nextLabel}
          </span>
        </button>
      )}

      {/* =====================================================================
          CHAPTER TRACK (Vertical stack on mobile, horizontal snap on md+)
      ===================================================================== */}
      <main
        ref={trackRef}
        className="flex-1 flex flex-col md:flex-row md:h-[calc(100dvh-56px)] md:overflow-x-auto md:overflow-y-hidden md:snap-x md:snap-mandatory md:scroll-smooth no-scrollbar"
      >
        {/* -----------------------------------------------------------------
            PAGE 1: INTRO (Electric Cobalt Blue + Sunny Yellow)
        ----------------------------------------------------------------- */}
        <section
          ref={(el) => {
            chapterRefs.current[0] = el;
          }}
          className="w-full min-h-[calc(100dvh-56px)] md:min-h-0 md:w-screen md:min-w-full md:h-full md:overflow-y-auto md:no-scrollbar md:snap-start md:snap-always shrink-0 bg-[#1D4ED8] text-white px-5 sm:px-14 xl:px-20 py-12 md:py-12 flex flex-col justify-center md:justify-between"
        >
          <div className="my-auto max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-center">
            <div className="md:col-span-4 flex justify-center md:justify-start">
              <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-3xl overflow-hidden border-4 border-[#FACC15] shadow-2xl bg-white shrink-0">
                <img
                  src="./avatar.jpg"
                  alt="Gabrielius Uosis"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.src = 'https://avatars.githubusercontent.com/u/209792310?v=4';
                  }}
                />
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <div className="inline-block px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[#FACC15] text-zinc-950 text-xs font-bold">
                Computer Science Student · Loughborough University
              </div>

              <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-none">
                Gabrielius Uosis
              </h1>

              <p className="text-base sm:text-lg text-blue-50 leading-relaxed">
                I&apos;m a Computer Science student at Loughborough University, splitting my time between Loughborough and London. Currently I&apos;m working on my final year project,{' '}
                <a
                  href={ASH_LANG_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-2 underline-offset-4 font-bold text-white hover:text-[#FACC15] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] rounded"
                >
                  ash-lang
                </a>
                . I&apos;m looking for graduate software engineering roles and internships.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => jumpToChapter(1)}
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FACC15] text-zinc-950 text-xs font-bold hover:opacity-95 transition-opacity shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Try ash-lang Demo</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                <a
                  href={CV_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white text-zinc-950 text-xs font-bold hover:bg-blue-50 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open CV (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={GITHUB_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-white/60 text-white text-xs font-bold hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>GitHub</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={LINKEDIN_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border-2 border-white/60 text-white text-xs font-bold hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                    copiedEmail
                      ? 'bg-[#10B981] text-white border-2 border-[#10B981]'
                      : 'border-2 border-white/60 text-white hover:bg-white/10'
                  }`}
                >
                  {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedEmail ? 'Email copied!' : 'Copy Email'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Horizontal Scroll Cue (Tablet/Laptop md..lg only; xl+ uses edge arrows, mobile scrolls vertically) */}
          <div className="hidden md:flex xl:hidden max-w-4xl mx-auto w-full pt-6 items-center justify-end">
            <button
              type="button"
              onClick={() => jumpToChapter(1)}
              className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/15 hover:bg-white/25 border border-white/30 text-white text-xs font-bold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>Scroll sideways to explore · Next: ash-lang Demo</span>
              <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-[#FACC15] text-zinc-950 shrink-0">
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </button>
          </div>
        </section>

        {/* -----------------------------------------------------------------
            PAGE 2: DEDICATED ASH-LANG INTERACTIVE DFA PAGE (Mint Emerald)
        ----------------------------------------------------------------- */}
        <section
          ref={(el) => {
            chapterRefs.current[1] = el;
          }}
          className="w-full md:w-screen md:min-w-full md:h-full md:overflow-y-auto md:no-scrollbar md:snap-start md:snap-always shrink-0 bg-[#ECFDF5] text-zinc-900 px-5 sm:px-14 xl:px-20 py-12 md:py-10 flex flex-col justify-between"
        >
          <div className="my-auto max-w-5xl mx-auto w-full space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#059669] text-white text-xs font-bold mb-2">
                  Final Year Project
                </span>
                <h2 className="text-3xl font-black tracking-tight">
                  ash-lang: Interactive Finite Automata
                </h2>
                <p className="text-sm text-zinc-700 mt-1.5 max-w-2xl leading-relaxed">
                  A domain-specific language in Python for defining and testing finite state machines and regular expressions, built with an ANTLR grammar, a static semantic analyser that catches invalid states or non-deterministic transitions before running, and a Python simulator.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <a
                  href={ASH_ONLINE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FACC15] text-zinc-950 border-2 border-zinc-900 text-xs font-bold hover:bg-[#FDE047] transition-colors shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Open Online IDE</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={ASH_LANG_REPO}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-zinc-900 text-white border-2 border-zinc-900 text-xs font-bold hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#059669]"
                >
                  <Github className="w-3.5 h-3.5" />
                  <span>View Repo</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Interactive ash-lang DFA Simulator Card */}
            <div className="bg-white text-zinc-900 border-2 border-zinc-900 rounded-2xl shadow-lg overflow-hidden">
              {/* Controls Header */}
              <div className="px-4 py-3 border-b-2 border-zinc-900 bg-[#A7F3D0] flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-1.5" role="tablist" aria-label="Select DFA Machine">
                  {(Object.keys(ASH_MACHINES) as AshMachineKey[]).map((key) => {
                    const active = key === ashKey;
                    return (
                      <button
                        key={key}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => handleSelectMachine(key)}
                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border-2 border-zinc-900 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-900 ${
                          active
                            ? 'bg-zinc-900 text-white'
                            : 'bg-white text-zinc-900 hover:bg-zinc-100'
                        }`}
                      >
                        {key}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  <label className="text-xs font-mono font-semibold text-zinc-900 flex items-center gap-1.5">
                    <span>Input:</span>
                    <input
                      type="text"
                      value={ashInput}
                      maxLength={14}
                      onChange={(e) => handleInputChange(e.target.value)}
                      className="w-24 px-2 py-1 rounded-lg text-xs font-mono border-2 border-zinc-900 bg-white text-zinc-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#059669] focus-visible:ring-offset-1"
                    />
                  </label>
                  <button
                    type="button"
                    disabled={stepDisabled}
                    onClick={stepAsh}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold border-2 border-zinc-900 bg-white text-zinc-900 hover:bg-zinc-100 disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-900"
                  >
                    Step
                  </button>
                  <button
                    type="button"
                    onClick={runAsh}
                    className="px-3 py-1 rounded-lg text-xs font-bold border-2 border-zinc-900 bg-zinc-900 text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-900"
                  >
                    Run
                  </button>
                  <button
                    type="button"
                    onClick={() => resetAsh()}
                    className="px-2.5 py-1 rounded-lg text-xs font-bold border-2 border-zinc-900 bg-transparent text-zinc-900 hover:bg-white/60 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-zinc-900"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Side-by-side .ash Source Code & SVG State Graph */}
              <div className="grid grid-cols-1 md:grid-cols-12 divide-y-2 md:divide-y-0 md:divide-x-2 divide-zinc-900">
                <div className="md:col-span-5 bg-zinc-950 text-zinc-100 p-4 font-mono text-xs overflow-x-auto flex flex-col justify-between">
                  <div>
                    <div className="text-zinc-400 pb-2 mb-2 border-b border-zinc-800 flex justify-between">
                      <span>demo.ash</span>
                      <span className={editorStatus.cls}>{editorStatus.text}</span>
                    </div>
                    <div className="leading-relaxed">
                      {currentMachine.codeLines.map((line, idx) => {
                        const isHit = ashLastEdge?.lineIdx === idx;
                        return (
                          <div
                            key={idx}
                            className={`px-1.5 rounded whitespace-pre ${
                              isHit ? 'bg-emerald-500/25 text-emerald-300 font-bold' : ''
                            }`}
                          >
                            {line}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="pt-2.5 mt-3 border-t border-zinc-800 flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-zinc-500">Preset preview</span>
                    <a
                      href={ASH_ONLINE_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-emerald-400 hover:text-[#FACC15] font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] rounded"
                    >
                      <span>Test custom code in IDE</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </a>
                  </div>
                </div>

                <div className="md:col-span-7 p-4 flex flex-col justify-between gap-3 bg-white">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-zinc-700 font-medium">{currentMachine.desc}</span>
                    {ashError ? (
                      <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-800 font-mono font-bold shrink-0">
                        ERROR
                      </span>
                    ) : isFinished ? (
                      <span
                        className={`px-2 py-0.5 rounded font-mono font-bold shrink-0 ${
                          isAccepted
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {isAccepted ? 'ACCEPT' : 'REJECT'}
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded bg-zinc-100 text-zinc-900 font-mono font-bold shrink-0">
                        {ashStarted ? `state: ${ashState}` : `ready (${ashState})`}
                      </span>
                    )}
                  </div>

                  {/* SVG State Diagram */}
                  <div className="border-2 border-zinc-200 rounded-lg bg-zinc-50 p-2">
                    <svg
                      viewBox="0 0 360 156"
                      className="w-full h-[156px] block select-none"
                      aria-label="DFA State Diagram"
                    >
                      <defs>
                        <marker
                          id="arr-base"
                          viewBox="0 0 10 10"
                          refX="8.5"
                          refY="5"
                          markerWidth="5.5"
                          markerHeight="5.5"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#52525b" />
                        </marker>
                        <marker
                          id="arr-hit"
                          viewBox="0 0 10 10"
                          refX="8.5"
                          refY="5"
                          markerWidth="6.5"
                          markerHeight="6.5"
                          orient="auto-start-reverse"
                        >
                          <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669" />
                        </marker>
                      </defs>

                      {/* Start arrow */}
                      <line
                        x1={stateMap[currentMachine.start].x - 42}
                        y1={stateMap[currentMachine.start].y}
                        x2={stateMap[currentMachine.start].x - R - 4}
                        y2={stateMap[currentMachine.start].y}
                        stroke="#52525b"
                        strokeWidth={1.5}
                        markerEnd="url(#arr-base)"
                      />

                      {/* Transition paths */}
                      {currentMachine.transitions.map((t, idx) => {
                        const s1 = stateMap[t.from];
                        const s2 = stateMap[t.to];
                        const act =
                          ashLastEdge &&
                          ashLastEdge.from === t.from &&
                          ashLastEdge.to === t.to &&
                          ashLastEdge.sym === t.sym;
                        const stroke = act ? '#059669' : '#71717a';
                        const width = act ? 2.6 : 1.4;
                        const marker = act ? 'url(#arr-hit)' : 'url(#arr-base)';

                        if (t.type === 'loop') {
                          const d = `M ${s1.x - 9} ${s1.y - 20} C ${s1.x - 20} ${s1.y - 55}, ${s1.x + 20} ${s1.y - 55}, ${s1.x + 9} ${s1.y - 24}`;
                          return (
                            <g key={idx}>
                              <path
                                d={d}
                                fill="none"
                                stroke={stroke}
                                strokeWidth={width}
                                markerEnd={marker}
                              />
                              <text
                                x={s1.x}
                                y={s1.y - 51}
                                textAnchor="middle"
                                fill={act ? '#059669' : '#18181b'}
                                fontSize={11}
                                fontWeight={act ? 800 : 500}
                                fontFamily="monospace"
                              >
                                &quot;{t.sym}&quot;
                              </text>
                            </g>
                          );
                        }

                        if (t.type === 'top') {
                          const mx = (s1.x + s2.x) / 2;
                          const cy = s1.y - 44;
                          const d = `M ${s1.x + 14} ${s1.y - 17} Q ${mx} ${cy} ${s2.x - 16} ${s2.y - 19}`;
                          return (
                            <g key={idx}>
                              <path
                                d={d}
                                fill="none"
                                stroke={stroke}
                                strokeWidth={width}
                                markerEnd={marker}
                              />
                              <text
                                x={mx}
                                y={cy + 3}
                                textAnchor="middle"
                                fill={act ? '#059669' : '#18181b'}
                                fontSize={11}
                                fontWeight={act ? 800 : 500}
                                fontFamily="monospace"
                              >
                                &quot;{t.sym}&quot;
                              </text>
                            </g>
                          );
                        }

                        const mx = (s1.x + s2.x) / 2;
                        const cy = s1.y + 50;
                        const d = `M ${s1.x - 14} ${s1.y + 17} Q ${mx} ${cy} ${s2.x + 16} ${s2.y + 19}`;
                        return (
                          <g key={idx}>
                            <path
                              d={d}
                              fill="none"
                              stroke={stroke}
                              strokeWidth={width}
                              markerEnd={marker}
                            />
                            <text
                              x={mx}
                              y={cy + 5}
                              textAnchor="middle"
                              fill={act ? '#059669' : '#18181b'}
                              fontSize={11}
                              fontWeight={act ? 800 : 500}
                              fontFamily="monospace"
                            >
                              &quot;{t.sym}&quot;
                            </text>
                          </g>
                        );
                      })}

                      {/* State circles */}
                      {currentMachine.states.map((s) => {
                        const cur = s.id === ashState;
                        const acc = currentMachine.accept.includes(s.id);
                        return (
                          <g key={s.id}>
                            <circle
                              cx={s.x}
                              cy={s.y}
                              r={R}
                              fill={cur ? '#059669' : '#ffffff'}
                              stroke="#18181b"
                              strokeWidth={cur ? 2.5 : 1.75}
                            />
                            {acc && (
                              <circle
                                cx={s.x}
                                cy={s.y}
                                r={R - 4}
                                fill="none"
                                stroke={cur ? '#ffffff' : '#18181b'}
                                strokeWidth={1.3}
                              />
                            )}
                            <text
                              x={s.x}
                              y={s.y + 3.5}
                              textAnchor="middle"
                              fill={cur ? '#ffffff' : '#18181b'}
                              fontSize={s.id.length > 4 ? 8.5 : 11}
                              letterSpacing={s.id.length > 4 ? '-0.03em' : undefined}
                              fontWeight={700}
                              fontFamily="monospace"
                            >
                              {s.id}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Trace & Character Tape */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-zinc-200 text-xs font-mono">
                    <div className="text-zinc-700 break-all">
                      {ashError
                        ? ashError
                        : ashEmptyNote
                          ? ashEmptyNote
                          : continuousTrace
                            ? continuousTrace
                            : `Start state: ${currentMachine.start}. Click Step or Run.`}
                    </div>
                    <div className="flex gap-1">
                      {trimmedInput.split('').map((ch, idx) => {
                        const isCur = idx === ashStep;
                        return (
                          <span
                            key={idx}
                            className={`w-6 h-6 inline-flex items-center justify-center rounded border text-xs ${
                              isCur
                                ? 'bg-zinc-900 text-white border-zinc-900 font-bold'
                                : idx < ashStep
                                  ? 'bg-zinc-200 text-zinc-500 border-zinc-300'
                                  : 'bg-white text-zinc-900 border-zinc-300'
                            }`}
                          >
                            {ch}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:flex xl:hidden max-w-5xl mx-auto w-full pt-5 items-center justify-between text-xs font-bold text-zinc-800">
            <button
              type="button"
              onClick={() => jumpToChapter(0)}
              className="group inline-flex items-center gap-1.5 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 rounded"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Intro</span>
            </button>

            <button
              type="button"
              onClick={() => jumpToChapter(2)}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-zinc-900 text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
            >
              <span>Next: Projects</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </section>

        {/* -----------------------------------------------------------------
            PAGE 3: OTHER PROJECTS & HACKATHONS (Vibrant Coral)
        ----------------------------------------------------------------- */}
        <section
          ref={(el) => {
            chapterRefs.current[2] = el;
          }}
          className="w-full md:w-screen md:min-w-full md:h-full md:overflow-y-auto md:no-scrollbar md:snap-start md:snap-always shrink-0 bg-[#EA580C] text-white px-5 sm:px-14 xl:px-20 py-12 md:py-10 flex flex-col justify-between"
        >
          <div className="my-auto max-w-5xl mx-auto w-full space-y-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-3xl font-black tracking-tight">
                Other Projects &amp; Hackathons
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {PROJECTS.map((p) => (
                <article
                  key={p.id}
                  className="rounded-2xl p-5 text-zinc-900 flex flex-col justify-between shadow-lg"
                  style={{ backgroundColor: p.cardBg }}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white"
                        style={{ color: p.accentColor }}
                      >
                        {p.tag}
                      </span>
                      {p.repoUrl ? (
                        <a
                          href={p.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 rounded"
                          style={{ color: p.accentColor }}
                        >
                          GitHub ↗
                        </a>
                      ) : p.repoPlaceholder ? (
                        <span
                          className="text-xs font-semibold opacity-80"
                          style={{ color: p.accentColor }}
                        >
                          {p.repoPlaceholder}
                        </span>
                      ) : null}
                    </div>
                    <h3 className="text-lg font-extrabold">{p.title}</h3>
                    <p className="text-xs text-zinc-800 leading-relaxed">{p.summary}</p>
                  </div>
                  <div
                    className="pt-3 mt-3 border-t border-black/10 text-xs font-mono font-semibold"
                    style={{ color: p.accentColor }}
                  >
                    {p.stack}
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className="hidden md:flex xl:hidden max-w-5xl mx-auto w-full pt-5 items-center justify-between gap-2 text-xs font-bold">
            <button
              type="button"
              onClick={() => jumpToChapter(1)}
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950/30 hover:bg-zinc-950/45 border border-white/40 text-white transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to ash-lang Demo</span>
            </button>

            <button
              type="button"
              onClick={() => jumpToChapter(3)}
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-zinc-950 hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Next: Experience &amp; Contact</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        </section>

        {/* -----------------------------------------------------------------
            PAGE 4: EDUCATION, EXPERIENCE & CONTACT (Sunny Yellow + Deep Navy)
        ----------------------------------------------------------------- */}
        <section
          ref={(el) => {
            chapterRefs.current[3] = el;
          }}
          className="w-full md:w-screen md:min-w-full md:h-full md:overflow-y-auto md:no-scrollbar md:snap-start md:snap-always shrink-0 bg-[#FACC15] text-zinc-950 px-5 sm:px-14 xl:px-20 py-12 pb-16 md:py-10 flex flex-col justify-between"
        >
          <div className="my-auto max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 space-y-4">
              <h2 className="text-3xl font-black tracking-tight">
                Education &amp; Experience
              </h2>
              <div className="space-y-3">
                {EXPERIENCE.map((e) => (
                  <div
                    key={e.org}
                    className="p-4 rounded-2xl bg-white border-2 border-zinc-950 space-y-1"
                  >
                    <div className="font-extrabold text-sm">
                      {e.role} — <span className="font-semibold text-zinc-600">{e.org}</span>
                    </div>
                    <p className="text-xs text-zinc-700 leading-relaxed">{e.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 p-7 rounded-3xl bg-[#0F172A] text-white space-y-5 shadow-xl">
              <h2 className="text-2xl font-black">Get in Touch</h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Always happy to chat about graduate software engineering roles, internships, or any of the projects here.
              </p>

              <div className="p-3.5 rounded-xl bg-white/10 font-mono text-xs sm:text-sm font-bold text-[#FACC15] break-all">
                {EMAIL_ADDRESS}
              </div>

              <div className="flex flex-col gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                    copiedEmail
                      ? 'bg-[#10B981] text-white'
                      : 'bg-[#FACC15] text-zinc-950 hover:opacity-95'
                  }`}
                >
                  {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedEmail ? 'Email copied!' : 'Copy Email'}</span>
                </button>

                <a
                  href={`mailto:${EMAIL_ADDRESS}`}
                  className="w-full py-2.5 rounded-xl border border-white/25 text-white text-xs font-bold inline-flex items-center justify-center gap-2 hover:bg-white/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                >
                  <Mail className="w-4 h-4" />
                  <span>Open Mail Client ↗</span>
                </a>

                <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold pt-1">
                  <a
                    href={CV_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 rounded-xl bg-white text-zinc-950 hover:bg-zinc-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                  >
                    CV (PDF)
                  </a>
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 rounded-xl border border-white/30 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                  >
                    GitHub
                  </a>
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 rounded-xl border border-white/30 hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden md:flex xl:hidden max-w-5xl mx-auto w-full pt-5 items-center justify-between text-xs font-bold text-zinc-900">
            <button
              type="button"
              onClick={() => jumpToChapter(2)}
              className="group inline-flex items-center gap-1.5 hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 rounded"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Projects</span>
            </button>

            <button
              type="button"
              onClick={() => jumpToChapter(0)}
              className="group inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-zinc-950 text-white hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
              <span>Back to Intro</span>
            </button>
          </div>
        </section>
      </main>
    </div>
  );
}
