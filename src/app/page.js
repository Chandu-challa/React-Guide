"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { 
  Star, Bookmark, Award, CheckCircle, RotateCcw, Search, 
  ArrowLeft, ArrowRight, ChevronDown, ChevronUp, Share2, 
  Flame, BookOpen, Menu, X, Shuffle, Timer, HelpCircle, 
  Activity, Filter, Sparkles, CheckSquare, RefreshCw, Download,
  Calendar, Check, Layers, Code, ClipboardList, Info, ListFilter,
  TrendingUp, Terminal, Edit3, MessageSquare
} from "lucide-react";
import { QUESTIONS } from "./questions";

// Topic Config with total counts from our dataset (including React 19 questions)
const TOPICS = [
  { name: "Core React", total: 84, color: "text-blue-500", strokeColor: "stroke-blue-500", bg: "bg-blue-500/10", border: "border-blue-500/20" },
  { name: "React Router", total: 12, color: "text-purple-500", strokeColor: "stroke-purple-500", bg: "bg-purple-500/10", border: "border-purple-500/20" },
  { name: "React Redux", total: 35, color: "text-pink-500", strokeColor: "stroke-pink-500", bg: "bg-pink-500/10", border: "border-pink-500/20" },
  { name: "React Hooks", total: 155, color: "text-teal-500", strokeColor: "stroke-teal-500", bg: "bg-teal-500/10", border: "border-teal-500/20" },
  { name: "React Testing", total: 7, color: "text-green-500", strokeColor: "stroke-green-500", bg: "bg-green-500/10", border: "border-green-500/20" },
  { name: "React Native", total: 5, color: "text-indigo-500", strokeColor: "stroke-indigo-500", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
  { name: "Internationalization", total: 7, color: "text-amber-500", strokeColor: "stroke-amber-500", bg: "bg-amber-500/10", border: "border-amber-500/20" },
  { name: "Libraries & Integration", total: 14, color: "text-orange-500", strokeColor: "stroke-orange-500", bg: "bg-orange-500/10", border: "border-orange-500/20" },
  { name: "Miscellaneous", total: 51, color: "text-gray-500", strokeColor: "stroke-gray-500", bg: "bg-gray-500/10", border: "border-gray-500/20" }
];

const TOPIC_COLOR_MAP = {
  "Core React": { text: "text-blue-400", border: "border-blue-500/30", bg: "bg-blue-500/10", accent: "#3b82f6" },
  "React Router": { text: "text-purple-400", border: "border-purple-500/30", bg: "bg-purple-500/10", accent: "#8b5cf6" },
  "React Redux": { text: "text-pink-400", border: "border-pink-500/30", bg: "bg-pink-500/10", accent: "#ec4899" },
  "React Hooks": { text: "text-teal-400", border: "border-teal-500/30", bg: "bg-teal-500/10", accent: "#14b8a6" },
  "React Testing": { text: "text-green-400", border: "border-green-500/30", bg: "bg-green-500/10", accent: "#22c55e" },
  "React Native": { text: "text-indigo-400", border: "border-indigo-500/30", bg: "bg-indigo-500/10", accent: "#6366f1" },
  "Internationalization": { text: "text-amber-400", border: "border-amber-500/30", bg: "bg-amber-500/10", accent: "#f59e0b" },
  "Libraries & Integration": { text: "text-orange-400", border: "border-orange-500/30", bg: "bg-orange-500/10", accent: "#f97316" },
  "Miscellaneous": { text: "text-gray-400", border: "border-gray-500/30", bg: "bg-gray-500/10", accent: "#6b7280" }
};

// Topic Masterclass descriptive entries
const TOPIC_MASTERCLASSES = {
  "Core React": {
    title: "Core React Masterclass",
    intro: "Master reconciliation, JSX compilation, Virtual DOM structures, component lifecycles, and fiber architecture. These concepts form the bedrock of React interviews.",
    concepts: [
      "Component vs Element: Plain descriptive JS objects vs stateful rendering blueprints.",
      "Virtual DOM & Reconciliation: Key matching algorithms and tree restructuring checks.",
      "React Fiber Engine: Single thread time-slicing scheduler, interruption lifecycle, and work loops."
    ],
    strategy: "Focus on describing state rendering loops. Be prepared to draw comparisons on how key prop indexes affect layout thrashing."
  },
  "React Router": {
    title: "React Router Architecture",
    intro: "Understand routing contexts, pushState navigation stacks, lazy routes, and protective URL guards in React Router v6.",
    concepts: [
      "Nested Routes & Outlet Layouts: Sharing common layouts without child re-renders.",
      "Dynamic Route Guarding: Enforcing authentication parameters via standard route wrappers.",
      "History API integration: Synchronizing DOM history stacks and navigation routes client-side."
    ],
    strategy: "Highlight client-side navigation security tradeoffs. Discuss dynamic bundling parameters and NotFound page boundaries."
  },
  "React Redux": {
    title: "Enterprise Redux & RTK Query",
    intro: "Learn global unidirectional store updates, caching pipelines, selectors memoization, and offline sync mechanics.",
    concepts: [
      "Unidirectional Store Loop: Action -> Middleware -> Reducer -> Store Update.",
      "RTK Query: Direct API caching, automatic revalidation tags, and state deduplication.",
      "Reselect selectors: Memoizing state queries to avoid parent re-renders."
    ],
    strategy: "Interviewers look for understanding of Redux vs Context API. Discuss memory leakage risks and state hydration structures."
  },
  "React Hooks": {
    title: "React Hooks Masterclass",
    intro: "Explore custom hooks, hook closure traps, dependency arrays comparison engine, and state tracking structures.",
    concepts: [
      "Rule of Hooks: Order-of-calls array indexing in React fiber structures.",
      "Side Effect Cleanup: Clearing intervals, event listeners, and dynamic network streams.",
      "Performance Hooks: useMemo vs useCallback and the new React 19 transition hooks."
    ],
    strategy: "Always discuss state closures and stale references. Explain how useMemo keeps reference identities stable across render frames."
  },
  "React Testing": {
    title: "Testing & RTL Integration",
    intro: "Verify React interfaces using Jest, MSW API handlers, and React Testing Library event simulations.",
    concepts: [
      "React Testing Library: User-centric DOM assertions without leaking internals.",
      "Mock Service Worker (MSW): Intercepting HTTP queries at browser levels.",
      "userEvent vs fireEvent: Synchronous DOM fires vs full natural user interaction chains."
    ],
    strategy: "Prioritize userEvent. Discuss testing async transitions and loading skeletons."
  },
  "React Native": {
    title: "React Native Mobile Engine",
    intro: "Master Native-to-JS bridge architectures, list optimization, responsive styling, and fast native threads.",
    concepts: [
      "Bridge serialization: Minimizing rendering blocking between JS and native main threads.",
      "FlatList optimization: Pre-calculating item offsets using getItemLayout.",
      "Fast Image Caching: Downloading and resizing pictures directly on native threads."
    ],
    strategy: "Stress JS bridge overhead limits. Detail layout performance and native drivers execution."
  },
  "Internationalization": {
    title: "React Internationalization (i18n)",
    intro: "Configure dynamic localization, Right-to-Left (RTL) text flows, and lazy-loading translation bundles.",
    concepts: [
      "IntlProvider Wrapper: Injecting localized dictionaries and number templates.",
      "Dynamic bundle splitting: Fetching locales JSON files dynamically.",
      "RTL document updates: Altering root dir elements dynamically."
    ],
    strategy: "Focus on application package size. Discuss dynamic imports and fallback layouts."
  },
  "Libraries & Integration": {
    title: "CSS-in-JS & Third-Party Library Integration",
    intro: "Integrate styled components, dynamic theme togglers, and optimize global layouts calculation.",
    concepts: [
      "Styled Components: Scoped CSS, runtime class generation, and transient props.",
      "Performance: Using CSS custom variables to bypass style injection overheads.",
      "Design systems: Injecting theme contexts across nested layout boundaries."
    ],
    strategy: "Explain transient props ($) and performance bottlenecks of dynamic class parsing."
  },
  "Miscellaneous": {
    title: "Hybrid Rendering & App Router",
    intro: "Deep dive into Next.js App Router, dynamic server streaming, hydrations, and metadata hosting.",
    concepts: [
      "Server vs Client Components: Server rendering with zero JS bundle footprint.",
      "Dynamic Streaming: Streaming HTML blocks wrapped in Suspense boundaries.",
      "Hydration: Merging server-generated HTML markup with browser interactive scripts."
    ],
    strategy: "Explain progressive hydration. Prepare to discuss parallel data prefetching."
  }
};

// 4 complete Frontend System Design Case Studies
const SYSTEM_DESIGNS = [
  {
    id: "infinite-scroll",
    title: "Infinite Scroll News Feed (e.g., Facebook Feed)",
    description: "Design a client-side layout that renders thousands of mixed-media feed posts smoothly without crashing the browser's memory, optimizing layouts and prefetching assets.",
    requirements: {
      functional: [
        "Continuous scroll loading feed posts of various heights.",
        "Support text, image, and video dynamic blocks.",
        "React immediately to action triggers like bookmark, save, and updates."
      ],
      nonFunctional: [
        "Maintain 60 FPS scroll performance on low-end mobile devices.",
        "Minimize DOM node count via element windowing recycling.",
        "Deduplicate asset requests and lazy load layout content."
      ]
    },
    architecture: `
┌────────────────────────────────────────────────────────┐
│                     USER VIEWPORT                      │
│   ┌────────────────────────────────────────────────┐   │
│   │  Visible Post 1  (Active DOM wrapper)          │   │
│   │  Visible Post 2  (Active DOM wrapper)          │   │
│   └────────────────────────────────────────────────┘   │
└────────────────────────────────────────────────────────┘
                    ▲                │
                    │ translates     │ triggers loading
                    │                ▼
┌────────────────────────────────────────────────────────┐
│                 VIRTUALIZATION ENGINE                  │
│  - Tracks scroll position and computes viewport ranges │
│  - Mounts current active nodes; replaces others with   │
│    empty height-preserving boundary spacer blocks      │
└────────────────────────────────────────────────────────┘
                    ▲                │
        fetches ref │                │ updates local db
                    ▼                ▼
┌────────────────────────────────────────────────────────┐
│                   STATE STORE & CACHE                  │
│  - IndexedDB stores client records for offline view    │
│  - Redux slice manages actions synchronization queues  │
└────────────────────────────────────────────────────────┘
`,
    stateShape: `interface FeedState {
  posts: Record<string, Post>;
  visibleIds: string[];
  scrollTop: number;
  isLoading: boolean;
  hasMore: boolean;
  offlineQueue: SyncAction[];
}`,
    api: `POST /api/v1/feed
Headers: Authorization: Bearer <Token>
Payload: {
  cursor: string; // Pagination anchor id
  limit: number;  // Batch count limit, e.g. 10
  connectionType: 'wifi' | 'cellular'
}
Response: {
  items: Post[];
  nextCursor: string;
  hasMore: boolean;
}`,
    optimizations: [
      "DOM Recycler: Render only active visible rows + 3 buffer margins. Replaces off-screen boxes with spacers containing calculated heights.",
      "IntersectionObserver sentinel: Trigger dynamic network page loads when scroll position reaches 2 viewports before bottom.",
      "Image Decoupler: Unload images from elements outside the visible viewport buffer to free GPU texture memory."
    ]
  },
  {
    id: "collab-editor",
    title: "Real-Time Collaborative Document Editor (e.g., Google Docs)",
    description: "Design a collaborative text editing environment that handles concurrent key entries, matches sync states across users, and prevents conflict overlaps.",
    requirements: {
      functional: [
        "Simultaneous live text edits by multiple active users.",
        "Display user cursors with name badges dynamically.",
        "Local edits updates persist immediately with online sync."
      ],
      nonFunctional: [
        "Sync updates with latency under 100ms.",
        "Resolve concurrency collision race conditions automatically.",
        "Offline editing support with auto-recovery reconciliation."
      ]
    },
    architecture: `
┌───────────────────────────┐         ┌───────────────────────────┐
│     CLIENT A WORKSPACE    │         │     CLIENT B WORKSPACE    │
│  - Local Edit Changes     │         │  - Local Edit Changes     │
│  - Optimistic Render      │         │  - Optimistic Render      │
└─────────────┬─────────────┘         └─────────────┬─────────────┘
              │ Local operation                     │ Local operation
              ▼                                     ▼
      [OT / CRDT Engine]                    [OT / CRDT Engine]
              │                                     │
              ▼                                     ▼
┌───────────────────────────┐         ┌───────────────────────────┐
│     WEBSOCKET ROUTER      │◄───────►│     WEBSOCKET ROUTER      │
│  - Keepalive heartbeats   │         │  - Keepalive heartbeats   │
│  - local sync queue state │         │  - local sync queue state │
└─────────────▲─────────────┘         └─────────────▲─────────────┘
              │                                     │
              └──────────────────┬──────────────────┘
                                 │ Sync operations
                                 ▼
                    ┌───────────────────────────┐
                    │     CENTRAL SYNC SERVER   │
                    │  - Operations sequencing  │
                    │  - Document history tree  │
                    └───────────────────────────┘
`,
    stateShape: `interface CollabDocState {
  docId: string;
  content: string;
  version: number;
  activeUsers: Array<{ userId: string; cursorIndex: number; color: string }>;
  pendingOperations: Operation[];
  isSyncing: boolean;
}`,
    api: `WS /api/v1/doc/connect
Protocol: WebSocket
Connection Payload: { token: string; docId: string }
Outbound Message: {
  type: 'edit_op',
  version: number,
  operation: { type: 'insert' | 'delete', index: number; text: string }
}
Inbound Broadcast: {
  type: 'sync_broadcast',
  user: string,
  cursor: number,
  operation: Operation
}`,
    optimizations: [
      "Operational Transformation (OT): Transforms indices of incoming remote operations based on locally unacknowledged edits to prevent character shift errors.",
      "Connection Heartbeat: Send ping packets every 30s. If lost, switch to REST fallback polling immediately.",
      "Debounced Input Buffering: Buffer keystrokes locally and flush them as single batch operations every 80ms to avoid overloading socket connections."
    ]
  },
  {
    id: "music-player",
    title: "Offline-First Music Streaming Player (e.g., Spotify Web Player)",
    description: "Design a music playback streaming application that manages cache databases, plays media offline, and updates playback synchronization states securely.",
    requirements: {
      functional: [
        "Stream audio files with smooth playback switches.",
        "Pre-download playlists for full offline functionality.",
        "Track queue playback progress and active duration states."
      ],
      nonFunctional: [
        "Minimize data usage through progressive audio caching.",
        "Seamless offline audio recovery transitions.",
        "Limit database storage blocks sizes dynamically."
      ]
    },
    architecture: `
┌────────────────────────────────────────────────────────┐
│                      UI CONTROLS                       │
│    [ Play / Pause ]  [ Next ]  [ Offline Toggle ]      │
└───────────────────────────┬────────────────────────────┘
                            │ triggers
                            ▼
┌────────────────────────────────────────────────────────┐
│                   AUDIO ENGINE CONTROLLER              │
│  - Tracks active audio progress streams buffers        │
│  - Connects to service worker caching system           │
└─────────────────────────────┬──────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌───────────────────────────┐   ┌───────────────────────────┐
│      SERVICE WORKER       │   │         INDEXEDDB         │
│  - Cache-first strategies │   │  - Tracks offline binary  │
│  - Stale-while-revalidate │   │  - Playlists JSON states  │
└───────────────────────────┘   └───────────────────────────┘
`,
    stateShape: `interface AudioPlayerState {
  currentTrack: Track | null;
  playbackState: 'playing' | 'paused' | 'stopped';
  volume: number;
  progress: number;
  downloadedTracks: string[];
  queue: Track[];
}`,
    api: `GET /api/v1/tracks/{trackId}/stream
Range Request Header: Bytes=0-1024576
Response: 206 Partial Content (Audio buffer stream)

POST /api/v1/sync/progress
Payload: { trackId: string; position: number; timestamp: number }
Response: { status: 'synced' }`,
    optimizations: [
      "Service Worker Audio Cache: Cache the first 15 seconds of the next track in the queue to provide instant track switching (zero latency).",
      "IndexedDB Storage: Store full audio files as binary Blobs in IndexedDB for offline play, with an LRU (Least Recently Used) cache eviction mechanism.",
      "Audio Context Buffer management: Adjust buffer load sizes dynamically based on network speeds (e.g. download 256kbps for Wi-Fi vs 96kbps for 3G connection)."
    ]
  },
  {
    id: "search-box",
    title: "High-Throughput Search Auto-complete (e.g., Google Search Box)",
    description: "Design a high-frequency search autocomplete component that throttles API calls, caches searches, and maintains accessible keyboard controls.",
    requirements: {
      functional: [
        "Show query suggestions dynamically on key entries.",
        "Aria keyboard support (Arrow keys, Escape, Enter).",
        "Recent searches history lists panel options."
      ],
      nonFunctional: [
        "Throttled debounce limits to save backend requests.",
        "Cache API suggestions locally to avoid duplicates.",
        "Support rapid typing updates (cancel stale requests)."
      ]
    },
    architecture: `
┌────────────────────────────────────────────────────────┐
│                      SEARCH BOX INPUT                  │
│       [ React search text input field ]                │
└───────────────────────────┬────────────────────────────┘
                            │ keypress event
                            ▼
┌────────────────────────────────────────────────────────┐
│                    DEBOUNCE CONTROLLER                 │
│  - Delays API calls by 150ms                           │
│  - Cancels current query via AbortController           │
└───────────────────────────┬────────────────────────────┘
                            │ query execution
                            ▼
┌────────────────────────────────────────────────────────┐
│                   SUGGESTION CACHE ENGINE              │
│  - Checks local JS Map cache memory first              │
│  - Fetches network API if cache lookup misses          │
└───────────────────────────┬────────────────────────────┘
                            │ returns suggestion list
                            ▼
┌────────────────────────────────────────────────────────┐
│                     SUGGESTIONS DROPDOWN               │
│  - Accessible navigation items                         │
│  - Layout shift prevention height spacer wrappers      │
└────────────────────────────────────────────────────────┘
`,
    stateShape: `interface AutocompleteState {
  query: string;
  suggestions: string[];
  selectedIndex: number;
  cache: Record<string, string[]>;
  isOpen: boolean;
  isLoading: boolean;
}`,
    api: `GET /api/v1/search/suggest?q={query}&limit=8
Response: {
  suggestions: string[];
  timestamp: number;
}`,
    optimizations: [
      "AbortController Integration: Instantly cancel outstanding network queries if the user continues typing, preventing stale network responses from rendering.",
      "Memory Map Cache: Keep query response lists stored in a client-side JS Map wrapper. Avoids loading identical queries twice in a single session.",
      "CSS height preservation wrapper: Keep suggestion box container dimensions stable during loading skeletons to prevent cumulative layout shifts (CLS)."
    ]
  }
];

// 5 premium STAR behavioral questions
const STAR_QUESTIONS = [
  {
    id: 1,
    question: "Optimize Page Performance",
    prompt: "Tell me about a time you had to optimize a slow application page. What was your strategy and the final outcome?",
    keywords: ["optimized", "measured", "profiler", "lighthouse", "virtualization", "lazy", "reduced", "cls", "lcp", "fps"]
  },
  {
    id: 2,
    question: "Technical Disagreement",
    prompt: "Describe a situation where you had a strong technical disagreement with a colleague. How did you handle and resolve it?",
    keywords: ["resolved", "collaborated", "consensus", "compromise", "data-driven", "prototyped", "benchmarks", "discussed"]
  },
  {
    id: 3,
    question: "Debugging Under Pressure",
    prompt: "Tell me about a critical production bug you had to debug and fix under intense pressure.",
    keywords: ["debugged", "monitored", "logs", "reproduced", "hotfix", "mitigated", "rollback", "root-cause", "post-mortem"]
  },
  {
    id: 4,
    question: "Managing Technical Debt",
    prompt: "How do you handle technical debt when building new features on a tight project deadline?",
    keywords: ["refactored", "prioritized", "backlog", "incremental", "modular", "debt", "documentation", "trade-offs"]
  },
  {
    id: 5,
    question: "Architecting Complex Features",
    prompt: "Describe a complex frontend feature you designed from scratch. What architectural choices did you make?",
    keywords: ["designed", "architected", "scalability", "modular", "custom hooks", "caching", "state machine", "decoupled"]
  }
];

// Interactive Dry-run simulation steps config for Q&A component lifecycles
const SIMULATION_STEPS = [
  {
    phase: "Mount Init",
    title: "1. Component Mount Initialization",
    desc: "React initializes the component instance in memory. State is set to its default value using the useState hook.",
    log: "[Fiber]: Mounting instance. useState(initialValue) registered in Hook state index array.",
    state: "{ currentVal: 'Initial state' }"
  },
  {
    phase: "Render Phase",
    title: "2. Render Execution Phase",
    desc: "React runs the component function body. It generates the Virtual DOM tree (React Elements) from your returned JSX.",
    log: "[Reconciler]: Render function called. Compiled Virtual DOM elements outputted successfully.",
    state: "{ currentVal: 'Initial state' }"
  },
  {
    phase: "Commit Phase",
    title: "3. Commit & DOM Paint",
    desc: "React updates the actual browser DOM to match the Virtual DOM tree. The browser paints this output to the user's screen.",
    log: "[DOM]: DOM mutated. First Contentful Paint (FCP) completed. Layout shifts calculated.",
    state: "{ currentVal: 'Initial state' }"
  },
  {
    phase: "Effect Mount",
    title: "4. Effects Mount Trigger",
    desc: "React executes any registered useEffect hooks after the DOM paints. Subscriptions, timers, or event listeners are registered.",
    log: "[Effects]: useEffect dependency checker passed. Callback triggered. Active event listener mounted.",
    state: "{ currentVal: 'Initial state', effectStatus: 'active' }"
  },
  {
    phase: "User Trigger",
    title: "5. User Interaction & Action",
    desc: "A user interacts with the UI (e.g. clicks a button), which triggers a state updater callback function.",
    log: "[User]: Click event received. State setter called with new value. Transition phase scheduled.",
    state: "{ currentVal: 'Initial state', pendingUpdate: 'New State' }"
  },
  {
    phase: "Fiber Queue",
    title: "6. Fiber Queue Prioritization",
    desc: "React Fiber schedules the state update. If concurrent features are active, React prioritizes high-priority updates (clicks) over low-priority updates (data loading).",
    log: "[Fiber]: Task scheduled. Task priority level: Interactive (High). Queue execution scheduled.",
    state: "{ currentVal: 'Initial state', pendingUpdate: 'New State' }"
  },
  {
    phase: "Re-Render Phase",
    title: "7. Re-Render & Diffing checks",
    desc: "React re-runs the component function. The newly returned JSX is compared with the previous Virtual DOM tree using a shallow comparison (diffing).",
    log: "[Reconciler]: Re-render executed. Diffing check results: element node text property modified.",
    state: "{ currentVal: 'New State' }"
  },
  {
    phase: "Cleanup & Effect Update",
    title: "8. Cleanup & Effect Re-run",
    desc: "Before running the effect again or unmounting, React executes the cleanup function returned by the previous effect to prevent memory leaks.",
    log: "[Effects]: Old effect cleanup function executed. Running new effect callback.",
    state: "{ currentVal: 'New State', effectStatus: 'cleaned & re-run' }"
  }
];

// Custom syntax highlighting tokens helper
const highlightCode = (code) => {
  if (!code) return "";
  let html = code
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

  // Strings
  html = html.replace(/(&quot;[\s\S]*?&quot;|'[\s\S]*?'|`[\s\S]*?`)/g, '<span class="text-emerald-400">$1</span>');
  // Comments
  html = html.replace(/(\/\/.*)/g, '<span class="text-zinc-500 font-normal">$1</span>');
  html = html.replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="text-zinc-500 font-normal">$1</span>');
  // Keywords
  const keywords = [
    "const", "let", "var", "function", "return", "import", "export",
    "default", "class", "extends", "from", "if", "else", "new", "this", "true", "false", "null", "undefined"
  ];
  const keywordRegex = new RegExp(`\\b(${keywords.join("|")})\\b`, "g");
  html = html.replace(keywordRegex, '<span class="text-rose-400 font-semibold">$1</span>');
  // React Hooks
  const hooks = [
    "useState", "useEffect", "useRef", "useMemo", "useCallback", "useContext", "useReducer", "useLayoutEffect", "useActionState", "useFormStatus", "useOptimistic", "use"
  ];
  const hookRegex = new RegExp(`\\b(${hooks.join("|")})\\b`, "g");
  html = html.replace(hookRegex, '<span class="text-cyan-400 font-medium">$1</span>');
  // JSX Tags
  html = html.replace(/(&lt;\/?[a-zA-Z0-9_]+)/g, '<span class="text-sky-400">$1</span>');
  html = html.replace(/(\/?&gt;)/g, '<span class="text-sky-400">$1</span>');

  return html;
};

// Circular Progress Ring Component
const ProgressRing = ({ percent, size = 32, stroke = 3, colorClass = "stroke-blue-500" }) => {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percent / 100) * circumference;

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        className="stroke-zinc-850"
        strokeWidth={stroke}
        fill="transparent"
      />
      {percent > 0 && (
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          className={`${colorClass} transition-all duration-500 ease-out`}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="transparent"
        />
      )}
    </svg>
  );
};

// Animated Count Up Component
const CountUp = ({ end, duration = 800 }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const endVal = parseInt(end) || 0;
    if (endVal === 0) {
      setCount(0);
      return;
    }
    
    let animationFrameId;
    
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * endVal));
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      } else {
        setCount(endVal);
      }
    };
    
    animationFrameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(animationFrameId);
  }, [end, duration]);

  return <span>{count}</span>;
};

// Formatter function to split detailedAnswer into Basic, Advanced, and Interview Playbook
const formatExplanation = (q) => {
  if (!q) return { basic: "", advanced: "", interview: "" };
  
  const detailed = q.detailedAnswer || "";
  
  // Custom split for React 19 questions containing headings
  if (detailed.includes("### Layman/Basic Explanation")) {
    const parts = detailed.split("### Layman/Basic Explanation");
    const intro = parts[0].trim();
    const rest = parts[1] || "";
    
    const advParts = rest.split("### Advanced Deep-Dive");
    const basic = advParts[0].trim();
    const rest2 = advParts[1] || "";
    
    const pitchParts = rest2.split("### Interview Playbook & FAANG Pitch");
    const advanced = pitchParts[0].trim();
    const interview = pitchParts[1] ? pitchParts[1].trim() : "";
    
    return {
      basic: intro + "\n\n" + basic,
      advanced,
      interview: interview || q.interviewTip
    };
  }
  
  // Fallback for standard README questions
  const paragraphs = detailed.split(/\n\n+/);
  const basic = paragraphs.slice(0, 2).join("\n\n");
  const advanced = paragraphs.slice(2).join("\n\n") || "No additional deep-dive content available for this concept. Study the core definition and code example.";
  const interview = q.interviewTip || "Focus on describing real-world trade-offs, re-rendering bottlenecks, and how this fits within state lifecycle.";
  
  return { basic, advanced, interview };
};

export default function Home() {
  // --- Navigation & Sidebar States ---
  const [appMode, setAppMode] = useState("study"); // "study" | "plan" | "design" | "star"
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [showTopicOverview, setShowTopicOverview] = useState(true);

  // --- Persistent States ---
  const [currentQuestionId, setCurrentQuestionId] = useState(1);
  const [selectedTopic, setSelectedTopic] = useState("All Topics");
  const [viewMode, setViewMode] = useState("card"); // "card" | "list"
  
  const [masteredIds, setMasteredIds] = useState(new Set());
  const [reviewIds, setReviewIds] = useState(new Set());
  const [bookmarkIds, setBookmarkIds] = useState(new Set());
  const [seenIds, setSeenIds] = useState(new Set());

  // --- Checkbox Selection State for custom PDF ---
  const [selectedPdfIds, setSelectedPdfIds] = useState(new Set());

  // --- Q&A Tab State ---
  const [activeExplainTab, setActiveExplainTab] = useState("basic"); // "basic" | "advanced" | "interview" | "code"
  const [dailyStats, setDailyStats] = useState({ date: "", viewedIds: [], streak: 0 });

  // --- Code execution Dry-Run simulator states ---
  const [simActive, setSimActive] = useState(false);
  const [simStepIdx, setSimStepIdx] = useState(0);

  // --- System Design active case study state ---
  const [selectedDesignId, setSelectedDesignId] = useState("infinite-scroll");

  // --- STAR Workbook states ---
  const [selectedStarId, setSelectedStarId] = useState(1);
  const [starAnswers, setStarAnswers] = useState({}); // { [questionId]: { situation: '', task: '', action: '', result: '' } }

  // --- Filtering / Searching ---
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [difficultyFilter, setDifficultyFilter] = useState([]);
  const [statusFilter, setStatusFilter] = useState("All");

  // --- Utility States ---
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const searchTimeoutRef = useRef(null);

  // --- Quiz Mode State ---
  const [quizActive, setQuizActive] = useState(false);
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [quizReveal, setQuizReveal] = useState(false);
  const [quizTimer, setQuizTimer] = useState(4);
  const [quizRatings, setQuizRatings] = useState([]);

  // --- Prep Planner States ---
  const [planDays, setPlanDays] = useState(30); // 15 | 30 | 60 | 90
  const [planTopics, setPlanTopics] = useState(TOPICS.map(t => t.name));
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [completedPlanQuestionIds, setCompletedPlanQuestionIds] = useState(new Set());
  const [theme, setTheme] = useState("indigo"); // "indigo" | "charcoal" | "cyberpunk"

  // --- PDF Export States ---
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportTopic, setExportTopic] = useState("All Topics");
  const [exportCount, setExportCount] = useState("All");
  const [printQuestions, setPrintQuestions] = useState([]);
  const [exportSourceType, setExportSourceType] = useState("filter"); // "filter" | "selected"

  // --- Refs ---
  const listContainerRef = useRef(null);
  const quizTimerRef = useRef(null);

  // --- Load Stats and Progress on Mount ---
  useEffect(() => {
    try {
      const storage = window.storage || window.localStorage;
      const m = storage.getItem("reactprep_mastered");
      const r = storage.getItem("reactprep_review");
      const b = storage.getItem("reactprep_bookmark");
      const s = storage.getItem("reactprep_seen");
      const st = storage.getItem("reactprep_stats");
      const q = storage.getItem("reactprep_curr_q");
      const plan = storage.getItem("reactprep_gen_plan");
      const compD = storage.getItem("reactprep_comp_days");
      const star = storage.getItem("reactprep_star_answers");

      if (m) setMasteredIds(new Set(JSON.parse(m)));
      if (r) setReviewIds(new Set(JSON.parse(r)));
      if (b) setBookmarkIds(new Set(JSON.parse(b)));
      if (s) setSeenIds(new Set(JSON.parse(s)));
      if (st) setDailyStats(JSON.parse(st));
      const parsedPlan = plan ? JSON.parse(plan) : null;
      if (parsedPlan) setGeneratedPlan(parsedPlan);
      
      const compQ = storage.getItem("reactprep_comp_plan_questions");
      if (compQ) {
        setCompletedPlanQuestionIds(new Set(JSON.parse(compQ)));
      } else if (compD && parsedPlan) {
        // Migration logic from day-based to question-based
        const parsedDays = JSON.parse(compD);
        const migratedIds = new Set();
        parsedPlan.forEach(dayObj => {
          if (parsedDays.includes(dayObj.day)) {
            (dayObj.questions || []).forEach(q => migratedIds.add(q.id));
          }
        });
        setCompletedPlanQuestionIds(migratedIds);
      }
      if (star) setStarAnswers(JSON.parse(star));
      const savedTheme = storage.getItem("reactprep_theme");
      if (savedTheme) setTheme(savedTheme);
      if (q) {
        const parsedQ = parseInt(q);
        if (QUESTIONS.some(x => x.id === parsedQ)) {
          setCurrentQuestionId(parsedQ);
        }
      }
    } catch (e) {
      console.error("Failed loading data from local storage", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // --- Save Trigger on State Changes ---
  const triggerSave = (key, value) => {
    try {
      const storage = window.storage || window.localStorage;
      storage.setItem(key, JSON.stringify(value));
      setIsSaving(true);
      setTimeout(() => setIsSaving(false), 400);
    } catch (e) {
      console.error(`Failed saving state for ${key}`, e);
    }
  };

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_mastered", Array.from(masteredIds));
  }, [masteredIds, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_review", Array.from(reviewIds));
  }, [reviewIds, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_bookmark", Array.from(bookmarkIds));
  }, [bookmarkIds, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_seen", Array.from(seenIds));
  }, [seenIds, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_stats", dailyStats);
  }, [dailyStats, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_curr_q", currentQuestionId);
  }, [currentQuestionId, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_comp_plan_questions", Array.from(completedPlanQuestionIds));
  }, [completedPlanQuestionIds, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_star_answers", starAnswers);
  }, [starAnswers, isLoaded]);

  useEffect(() => {
    if (!isLoaded) return;
    triggerSave("reactprep_theme", theme);
    document.body.classList.remove("theme-indigo", "theme-charcoal", "theme-cyberpunk");
    document.body.classList.add("theme-" + theme);
  }, [theme, isLoaded]);

  // --- Activity Track & Streak Calculation ---
  const recordActivity = () => {
    const today = new Date().toISOString().split("T")[0];
    setDailyStats(prev => {
      let currentStreak = prev.streak || 0;
      const lastActive = prev.date;

      if (lastActive !== today) {
        if (lastActive) {
          const lastDate = new Date(lastActive);
          const todayDate = new Date(today);
          const diffTime = Math.abs(todayDate - lastDate);
          const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
          if (diffDays === 1) {
            currentStreak += 1;
          } else if (diffDays > 1) {
            currentStreak = 1;
          }
        } else {
          currentStreak = 1;
        }
      }

      const updatedViewed = new Set(prev.viewedIds || []);
      updatedViewed.add(currentQuestionId);

      return {
        date: today,
        streak: currentStreak === 0 ? 1 : currentStreak,
        viewedIds: Array.from(updatedViewed)
      };
    });

    setSeenIds(prev => {
      const copy = new Set(prev);
      copy.add(currentQuestionId);
      return copy;
    });
  };

  useEffect(() => {
    if (isLoaded && appMode === "study") {
      recordActivity();
    }
  }, [currentQuestionId, isLoaded, appMode]);

  // --- Debounced Search ---
  const handleSearchChange = (val) => {
    setSearchInput(val);
    if (searchTimeoutRef.current) {
      clearTimeout(searchTimeoutRef.current);
    }
    searchTimeoutRef.current = setTimeout(() => {
      setSearchQuery(val);
    }, 300);
  };

  // --- Keyboard Shortcuts ---
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") {
        return;
      }
      if (quizActive || isExportModalOpen || appMode !== "study" || showTopicOverview) return;

      switch (e.key) {
        case "ArrowRight":
          navigateQuestion(1);
          break;
        case "ArrowLeft":
          navigateQuestion(-1);
          break;
        case "m":
        case "M":
          toggleStatus("mastered");
          break;
        case "b":
        case "B":
          toggleStatus("bookmark");
          break;
        case "q":
        case "Q":
          startQuizMode();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentQuestionId, isLoaded, quizActive, isExportModalOpen, appMode, showTopicOverview]);

  // --- Memoized Filters ---
  const filteredQuestions = useMemo(() => {
    return QUESTIONS.filter(q => {
      if (selectedTopic !== "All Topics" && q.topic !== selectedTopic) return false;
      if (difficultyFilter.length > 0 && !difficultyFilter.includes(q.difficulty)) return false;

      if (statusFilter === "Mastered" && !masteredIds.has(q.id)) return false;
      if (statusFilter === "Needs Review" && !reviewIds.has(q.id)) return false;
      if (statusFilter === "Bookmarked" && !bookmarkIds.has(q.id)) return false;
      if (statusFilter === "Unseen" && seenIds.has(q.id)) return false;

      if (searchQuery.trim()) {
        const term = searchQuery.toLowerCase();
        const inQ = q.question.toLowerCase().includes(term);
        const inShort = q.shortAnswer.toLowerCase().includes(term);
        const inDetail = q.detailedAnswer.toLowerCase().includes(term);
        if (!inQ && !inShort && !inDetail) return false;
      }

      return true;
    });
  }, [selectedTopic, difficultyFilter, statusFilter, masteredIds, reviewIds, bookmarkIds, seenIds, searchQuery]);

  // Current selected question object
  const currentQuestion = useMemo(() => {
    return QUESTIONS.find(q => q.id === currentQuestionId) || QUESTIONS[0];
  }, [currentQuestionId]);

  // Index of current question in filtered list
  const filteredIndex = useMemo(() => {
    return filteredQuestions.findIndex(q => q.id === currentQuestionId);
  }, [filteredQuestions, currentQuestionId]);

  // Current tiered explanations
  const tieredExplanations = useMemo(() => {
    return formatExplanation(currentQuestion);
  }, [currentQuestion]);

  // Reset tab and simulator on question change
  useEffect(() => {
    setActiveExplainTab("basic");
    setSimActive(false);
    setSimStepIdx(0);
  }, [currentQuestionId]);

  // --- Question Nav ---
  const navigateQuestion = (dir) => {
    if (filteredQuestions.length === 0) return;
    let nextIdx = filteredIndex + dir;
    if (nextIdx >= filteredQuestions.length) nextIdx = 0;
    if (nextIdx < 0) nextIdx = filteredQuestions.length - 1;
    setCurrentQuestionId(filteredQuestions[nextIdx].id);
  };

  const jumpToQuestion = (id) => {
    const q = QUESTIONS.find(x => x.id === id);
    if (q) {
      setCurrentQuestionId(id);
      setSelectedTopic("All Topics");
      setShowTopicOverview(false);
      setViewMode("card");
      setAppMode("study");
    }
  };

  const loadRandomQuestion = () => {
    if (QUESTIONS.length === 0) return;
    const randomIdx = Math.floor(Math.random() * QUESTIONS.length);
    setCurrentQuestionId(QUESTIONS[randomIdx].id);
    setShowTopicOverview(false);
  };

  const nextUnseenQuestion = () => {
    const unseen = QUESTIONS.filter(q => !masteredIds.has(q.id));
    if (unseen.length > 0) {
      const randomIdx = Math.floor(Math.random() * unseen.length);
      setCurrentQuestionId(unseen[randomIdx].id);
      setShowTopicOverview(false);
    }
  };

  // --- Toggle Status tags ---
  const toggleStatus = (type) => {
    if (type === "mastered") {
      setMasteredIds(prev => {
        const copy = new Set(prev);
        if (copy.has(currentQuestionId)) {
          copy.delete(currentQuestionId);
        } else {
          copy.add(currentQuestionId);
          setReviewIds(r => {
            const rc = new Set(r);
            rc.delete(currentQuestionId);
            return rc;
          });
        }
        return copy;
      });
    } else if (type === "review") {
      setReviewIds(prev => {
        const copy = new Set(prev);
        if (copy.has(currentQuestionId)) {
          copy.delete(currentQuestionId);
        } else {
          copy.add(currentQuestionId);
          setMasteredIds(m => {
            const mc = new Set(m);
            mc.delete(currentQuestionId);
            return mc;
          });
        }
        return copy;
      });
    } else if (type === "bookmark") {
      setBookmarkIds(prev => {
        const copy = new Set(prev);
        if (copy.has(currentQuestionId)) {
          copy.delete(currentQuestionId);
        } else {
          copy.add(currentQuestionId);
        }
        return copy;
      });
    }
  };

  // --- Circular Progress per topic values ---
  const getTopicProgress = (topicName) => {
    const topicQs = QUESTIONS.filter(q => q.topic === topicName);
    if (topicQs.length === 0) return 0;
    const mastered = topicQs.filter(q => masteredIds.has(q.id)).length;
    return Math.round((mastered / topicQs.length) * 100);
  };

  // --- Quiz Mode Controllers ---
  const startQuizMode = (customPool = null) => {
    const pool = customPool || (filteredQuestions.length > 0 ? filteredQuestions : QUESTIONS);
    const shuffled = [...pool].sort(() => 0.5 - Math.random()).slice(0, 10);
    setQuizQuestions(shuffled);
    setQuizIndex(0);
    setQuizReveal(false);
    setQuizRatings([]);
    setQuizActive(true);
    resetQuizTimer();
  };

  const resetQuizTimer = () => {
    setQuizTimer(4);
    if (quizTimerRef.current) clearInterval(quizTimerRef.current);
    quizTimerRef.current = setInterval(() => {
      setQuizTimer(prev => {
        if (prev <= 1) {
          clearInterval(quizTimerRef.current);
          setQuizReveal(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleRevealQuizAnswer = () => {
    if (quizTimerRef.current) clearInterval(quizTimerRef.current);
    setQuizTimer(0);
    setQuizReveal(true);
  };

  const handleSelfRate = (rating) => {
    const currentQ = quizQuestions[quizIndex];
    setQuizRatings(prev => [...prev, { id: currentQ.id, rating }]);

    if (rating === "got-it") {
      setMasteredIds(prev => new Set([...prev, currentQ.id]));
      setReviewIds(prev => {
        const copy = new Set(prev);
        copy.delete(currentQ.id);
        return copy;
      });
    } else {
      setReviewIds(prev => new Set([...prev, currentQ.id]));
      setMasteredIds(prev => {
        const copy = new Set(prev);
        copy.delete(currentQ.id);
        return copy;
      });
    }

    if (quizIndex + 1 < quizQuestions.length) {
      setQuizIndex(quizIndex + 1);
      setQuizReveal(false);
      resetQuizTimer();
    } else {
      setQuizIndex(quizIndex + 1);
    }
  };

  const exitQuizMode = () => {
    if (quizTimerRef.current) clearInterval(quizTimerRef.current);
    setQuizActive(false);
  };

  // --- Planner Generation Logic ---
  const handleGeneratePlan = () => {
    if (planTopics.length === 0) return;
    
    const pool = QUESTIONS.filter(q => planTopics.includes(q.topic));
    if (pool.length === 0) return;

    const totalQs = pool.length;
    const qPerDay = Math.ceil(totalQs / planDays);
    const plan = [];

    for (let d = 0; d < planDays; d++) {
      const sliceQs = pool.slice(d * qPerDay, (d + 1) * qPerDay);
      if (sliceQs.length === 0) continue;

      // Determine main focus topic for the day
      const counts = {};
      sliceQs.forEach(q => counts[q.topic] = (counts[q.topic] || 0) + 1);
      const focus = Object.keys(counts).reduce((a, b) => counts[a] > counts[b] ? a : b);

      plan.push({
        day: d + 1,
        focusTopic: focus,
        concepts: `Study ${sliceQs.length} custom interview questions on ${focus}. Dive deep into implementation mechanics and typical project applications.`,
        questions: sliceQs.map(q => ({ id: q.id, question: q.question, topic: q.topic, difficulty: q.difficulty }))
      });
    }

    setGeneratedPlan(plan);
    setCompletedPlanQuestionIds(new Set());
    triggerSave("reactprep_gen_plan", plan);
  };

  const togglePlanQuestionCompleted = (qId) => {
    setCompletedPlanQuestionIds(prev => {
      const copy = new Set(prev);
      if (copy.has(qId)) {
        copy.delete(qId);
      } else {
        copy.add(qId);
      }
      return copy;
    });
  };

  // --- STAR Story Scoring engine ---
  const handleStarTextChange = (field, text) => {
    setStarAnswers(prev => {
      const current = prev[selectedStarId] || { situation: '', task: '', action: '', result: '' };
      return {
        ...prev,
        [selectedStarId]: {
          ...current,
          [field]: text
        }
      };
    });
  };

  const currentStarStory = useMemo(() => {
    return starAnswers[selectedStarId] || { situation: '', task: '', action: '', result: '' };
  }, [starAnswers, selectedStarId]);

  const starStoryStats = useMemo(() => {
    const q = STAR_QUESTIONS.find(x => x.id === selectedStarId);
    if (!q) return { score: 0, matchedKeywords: [], feedback: [] };

    let score = 0;
    const feedback = [];
    const matchedKeywords = [];

    // 1. Length checks
    const sLen = currentStarStory.situation.split(/\s+/).filter(Boolean).length;
    const tLen = currentStarStory.task.split(/\s+/).filter(Boolean).length;
    const aLen = currentStarStory.action.split(/\s+/).filter(Boolean).length;
    const rLen = currentStarStory.result.split(/\s+/).filter(Boolean).length;

    if (sLen >= 15) score += 15; else feedback.push("Expand Situation details (aim for 15+ words).");
    if (tLen >= 15) score += 15; else feedback.push("Detail the Task objective (aim for 15+ words).");
    if (aLen >= 30) score += 20; else feedback.push("Clarify your specific Actions in detail (aim for 30+ words).");
    if (rLen >= 20) score += 20; else feedback.push("Quantify the Result outcome (aim for 20+ words).");

    // 2. Keyword check
    const fullText = `${currentStarStory.situation} ${currentStarStory.task} ${currentStarStory.action} ${currentStarStory.result}`.toLowerCase();
    q.keywords.forEach(kw => {
      if (fullText.includes(kw)) {
        matchedKeywords.push(kw);
      }
    });

    const keywordScore = Math.min(30, matchedKeywords.length * 5);
    score += keywordScore;

    if (matchedKeywords.length < 3) {
      feedback.push(`Integrate more active verbs (e.g. ${q.keywords.slice(0, 4).join(', ')}).`);
    }
    if (!/\b(\d+|%)\b/.test(currentStarStory.result)) {
      feedback.push("Add a numeric metric in the Result (e.g. 30% performance boost).");
    } else {
      score = Math.min(100, score + 10); // Bonus for numbers
    }

    return {
      score: Math.min(100, score),
      matchedKeywords,
      feedback: feedback.length > 0 ? feedback : ["Perfect story format! Ready to pitch to FAANG interviewers."]
    };
  }, [currentStarStory, selectedStarId]);

  // --- PDF Export Logic ---
  const handleOpenExport = () => {
    setExportTopic(selectedTopic === "All Topics" ? "All Topics" : selectedTopic);
    setExportCount("All");
    setExportSourceType(selectedPdfIds.size > 0 ? "selected" : "filter");
    setIsExportModalOpen(true);
  };

  const handleGeneratePdf = () => {
    let pool = [];

    if (exportSourceType === "selected") {
      pool = QUESTIONS.filter(q => selectedPdfIds.has(q.id));
    } else {
      pool = QUESTIONS;
      if (exportTopic !== "All Topics") {
        pool = pool.filter(q => q.topic === exportTopic);
      }
      if (exportCount !== "All") {
        pool = pool.slice(0, parseInt(exportCount));
      }
    }
    
    if (pool.length === 0) {
      alert("No questions selected to export.");
      return;
    }

    setPrintQuestions(pool);
    setIsExportModalOpen(false);
    
    setTimeout(() => {
      window.print();
    }, 300);
  };

  // --- Virtual Scrolling list calculations ---
  const [listScrollTop, setListScrollTop] = useState(0);
  const handleListScroll = (e) => {
    setListScrollTop(e.currentTarget.scrollTop);
  };

  const listItemsHeight = 64;
  const maxVisibleCount = 10;
  const listStartIndex = Math.max(0, Math.floor(listScrollTop / listItemsHeight) - 3);
  const listEndIndex = Math.min(filteredQuestions.length, listStartIndex + maxVisibleCount + 6);
  const topSpacer = listStartIndex * listItemsHeight;

  const visibleListItems = useMemo(() => {
    return filteredQuestions.slice(listStartIndex, listEndIndex);
  }, [filteredQuestions, listStartIndex, listEndIndex]);

  // Topic specific questions array helper
  const activeTopicQuestions = useMemo(() => {
    if (selectedTopic === "All Topics") return QUESTIONS;
    return QUESTIONS.filter(q => q.topic === selectedTopic);
  }, [selectedTopic]);

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#090d16] text-zinc-100 font-sans relative">
      
      {/* SAVING INDICATOR */}
      {isSaving && (
        <div className="fixed top-4 right-4 z-40 flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-500/40 text-blue-400 text-xs backdrop-blur-md transition-opacity duration-300 pointer-events-none">
          <RefreshCw className="w-3.5 h-3.5 animate-spin" />
          <span>Saving...</span>
        </div>
      )}

      {/* MOBILE HEADER BAR */}
      <header className="lg:hidden w-full h-[60px] border-b border-zinc-850 px-4 flex items-center justify-between z-30 no-print absolute top-0 left-0" style={{ backgroundColor: 'var(--card-bg)', backdropFilter: 'blur(12px)' }}>
        <div className="flex items-center gap-2.5">
          <button 
            onClick={() => setMobileSidebarOpen(true)}
            className="p-1.5 rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-300"
          >
            <Menu className="w-5 h-5" />
          </button>
          <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5">
            ReactPrep <span className="text-[9px] uppercase tracking-widest bg-blue-500/20 text-blue-400 px-1 py-0.5 rounded font-mono">19</span>
          </h1>
        </div>
        <div className="flex gap-1.5">
          <button 
            onClick={() => {
              setAppMode("study");
              setShowTopicOverview(true);
            }}
            className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold flex items-center gap-1 ${
              appMode === "study" ? "bg-blue-600 border-blue-500 text-white" : "border-zinc-800 bg-zinc-900 text-zinc-400"
            }`}
          >
            Study
          </button>
          <button 
            onClick={() => setAppMode("design")}
            className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold flex items-center gap-1 ${
              appMode === "design" ? "bg-blue-600 border-blue-500 text-white" : "border-zinc-800 bg-zinc-900 text-zinc-400"
            }`}
          >
            Design
          </button>
          <button 
            onClick={() => setAppMode("star")}
            className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-semibold flex items-center gap-1 ${
              appMode === "star" ? "bg-blue-600 border-blue-500 text-white" : "border-zinc-800 bg-zinc-900 text-zinc-400"
            }`}
          >
            STAR
          </button>
        </div>
      </header>

      {/* LEFT SIDEBAR (RESPONSIVE DRAWER) */}
      <aside className={`fixed lg:relative top-0 bottom-0 left-0 w-[260px] z-40 flex-shrink-0 border-r border-zinc-800 flex flex-col justify-between p-5 no-print transition-transform duration-300 lg:translate-x-0 ${
        mobileSidebarOpen ? "translate-x-0 shadow-2xl shadow-black/80" : "-translate-x-full"
      }`} style={{ backgroundColor: 'var(--card-bg)', backdropFilter: 'blur(12px)' }}>
        <div className="flex flex-col gap-5 overflow-y-auto max-h-[85%] pr-1">
          {/* Logo & Close */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
                <Sparkles className="w-5 h-5 text-white floating-icon" />
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white flex items-center gap-1">
                  ReactPrep <span className="text-[9px] uppercase tracking-widest bg-blue-500/20 text-blue-400 px-1 py-0.5 rounded font-mono">19</span>
                </h1>
                <p className="text-[10px] text-zinc-550">Interview Masterclass</p>
              </div>
            </div>
            <button 
              onClick={() => setMobileSidebarOpen(false)}
              className="lg:hidden w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center"
            >
              <X className="w-4 h-4 text-zinc-400" />
            </button>
          </div>

          {/* APP MODULE TOGGLER */}
          <div className="flex flex-col gap-1.5 bg-zinc-950 p-2 border border-zinc-850 rounded-2xl">
            <span className="text-[8px] uppercase tracking-widest text-zinc-550 font-bold px-1 mb-0.5">Study Modules</span>
            <button
              onClick={() => { setAppMode("study"); setMobileSidebarOpen(false); }}
              className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                appMode === "study" ? "bg-blue-600 text-white font-bold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Q&A Study Board</span>
            </button>
            <button
              onClick={() => { setAppMode("plan"); setMobileSidebarOpen(false); }}
              className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                appMode === "plan" ? "bg-blue-600 text-white font-bold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Syllabus Planner</span>
            </button>
            <button
              onClick={() => { setAppMode("design"); setMobileSidebarOpen(false); }}
              className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                appMode === "design" ? "bg-blue-600 text-white font-bold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>System Design (4 Cases)</span>
            </button>
            <button
              onClick={() => { setAppMode("star"); setMobileSidebarOpen(false); }}
              className={`w-full py-2 px-3 rounded-xl text-xs font-semibold flex items-center gap-2 transition-all ${
                appMode === "star" ? "bg-blue-600 text-white font-bold" : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              <MessageSquare className="w-4 h-4" />
              <span>STAR Workbook</span>
            </button>
          </div>

          {/* Daily Goal / Streak */}
          <div className="bg-zinc-900/50 rounded-2xl border border-zinc-800/80 p-3.5 flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Flame className="w-4 h-4 text-orange-500 fill-orange-500" />
                <span className="text-xs font-semibold"><CountUp end={dailyStats.streak || 0} /> Day Streak</span>
              </div>
              <span className="text-[10px] text-zinc-555 font-mono">
                <CountUp end={dailyStats.viewedIds?.length || 0} />/10 Today
              </span>
            </div>
            <div className="w-full bg-zinc-850 rounded-full h-1.5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-orange-500 to-yellow-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${Math.min(100, ((dailyStats.viewedIds?.length || 0) / 10) * 100)}%` }}
              />
            </div>
          </div>

          {/* STUDY TOPICS LIST */}
          {appMode === "study" && (
            <div className="flex flex-col gap-2">
              <h2 className="text-[9px] font-bold text-zinc-550 uppercase tracking-widest px-1">Study Topics</h2>
              <div className="flex flex-col gap-1">
                <button 
                  onClick={() => {
                    setSelectedTopic("All Topics");
                    setShowTopicOverview(true);
                    setMobileSidebarOpen(false);
                  }}
                  className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                    selectedTopic === "All Topics" 
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-500/15" 
                      : "text-zinc-400 hover:text-white hover:bg-zinc-900"
                  }`}
                >
                  <span>All Topics</span>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-mono ${selectedTopic === "All Topics" ? "bg-white/20" : "bg-zinc-800 text-zinc-400"}`}>
                    {QUESTIONS.length}
                  </span>
                </button>

                {TOPICS.map(t => {
                  const available = QUESTIONS.filter(q => q.topic === t.name).length;
                  const progress = getTopicProgress(t.name);
                  
                  return (
                    <button 
                      key={t.name}
                      onClick={() => {
                        setSelectedTopic(t.name);
                        setShowTopicOverview(true);
                        setMobileSidebarOpen(false);
                      }}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-all ${
                        selectedTopic === t.name 
                          ? "bg-zinc-850 text-white border border-zinc-750" 
                          : "text-zinc-400 hover:text-white hover:bg-zinc-900 border border-transparent"
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ProgressRing percent={progress} size={16} stroke={2} colorClass={t.strokeColor} />
                        <span className="truncate max-w-[120px]">{t.name}</span>
                      </div>
                      <span className="text-[9px] px-1.5 py-0.5 rounded font-mono bg-zinc-900 text-zinc-550 border border-zinc-800">
                        {available}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Left footer buttons */}
        <div className="flex flex-col gap-1.5 pt-3 border-t border-zinc-800/60">
          {/* Theme Switcher Row */}
          <div className="flex items-center justify-between px-3 py-1.5 mb-2.5 bg-zinc-950/40 border border-zinc-900 rounded-xl">
            <span className="text-[9px] uppercase tracking-wider text-zinc-500 font-bold">Theme</span>
            <div className="flex gap-2">
              <button 
                onClick={() => setTheme("indigo")}
                title="Midnight Indigo"
                className={`w-4 h-4 rounded-full bg-blue-600 border ${theme === 'indigo' ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'} transition-all cursor-pointer`}
              />
              <button 
                onClick={() => setTheme("charcoal")}
                title="Obsidian Charcoal"
                className={`w-4 h-4 rounded-full bg-zinc-400 border ${theme === 'charcoal' ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'} transition-all cursor-pointer`}
              />
              <button 
                onClick={() => setTheme("cyberpunk")}
                title="Cyberpunk Emerald"
                className={`w-4 h-4 rounded-full bg-emerald-500 border ${theme === 'cyberpunk' ? 'border-white scale-110' : 'border-transparent opacity-60 hover:opacity-100'} transition-all cursor-pointer`}
              />
            </div>
          </div>

          <button 
            onClick={() => {
              nextUnseenQuestion();
              setMobileSidebarOpen(false);
            }}
            className="w-full py-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 text-white font-semibold text-xs border border-zinc-800 flex items-center justify-center gap-2 transition-all"
          >
            <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
            <span>Next Unseen</span>
          </button>
          <button 
            onClick={() => {
              loadRandomQuestion();
              setMobileSidebarOpen(false);
            }}
            className="w-full py-2 rounded-xl bg-zinc-900 hover:bg-zinc-855 text-white font-semibold text-xs border border-zinc-800 flex items-center justify-center gap-2 transition-all"
          >
            <Shuffle className="w-3.5 h-3.5 text-purple-400" />
            <span>Random Shuffle</span>
          </button>
        </div>
      </aside>

      {/* MOBILE SIDEBAR BACKDROP */}
      {mobileSidebarOpen && (
        <div 
          onClick={() => setMobileSidebarOpen(false)}
          className="fixed inset-0 z-35 bg-black/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* MAIN VIEW CONTENT CONTAINER */}
      <main className="flex-1 flex flex-col min-w-0 bg-transparent no-print mt-[60px] lg:mt-0">
        
        {/* TOP TOOLBAR HEADER */}
        <header className="hidden lg:flex h-[64px] border-b border-zinc-800 px-6 items-center justify-between flex-shrink-0">
          <div className="flex items-center gap-4">
            <span className="text-sm font-bold text-zinc-200">
              {appMode === "study" ? `Study: ${selectedTopic}` 
                : appMode === "plan" ? "Syllabus Prep Planner"
                : appMode === "design" ? "Frontend System Design Challenges"
                : "STAR Method Behavioral Workbook"}
            </span>
            {appMode === "study" && (
              <>
                <div className="h-4 w-px bg-zinc-850" />
                <span className="text-xs text-zinc-550 font-mono">
                  Active filter list: <CountUp end={filteredQuestions.length} /> questions
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Back to Study Plan Button */}
            {generatedPlan && appMode === "study" && (
              <button
                onClick={() => setAppMode("plan")}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 border border-zinc-800 text-xs font-semibold transition-all"
              >
                <Calendar className="w-3.5 h-3.5 text-blue-400" />
                <span>Back to Study Plan</span>
              </button>
            )}

            {/* PDF Export Trigger */}
            <button
              onClick={handleOpenExport}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600/10 hover:bg-blue-600/20 text-blue-400 border border-blue-500/20 text-xs font-semibold transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Export PDF {selectedPdfIds.size > 0 && `(${selectedPdfIds.size})`}</span>
            </button>

            {appMode === "study" && (
              <div className="flex items-center gap-1.5 bg-zinc-900/60 p-1 border border-zinc-855 rounded-xl">
                <button 
                  onClick={() => {
                    setViewMode("card");
                    setShowTopicOverview(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    viewMode === "card" && !showTopicOverview
                      ? "bg-zinc-800 text-white shadow" 
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  Card View
                </button>
                <button 
                  onClick={() => {
                    setViewMode("list");
                    setShowTopicOverview(false);
                  }}
                  className={`px-3 py-1 rounded-lg text-xs font-medium transition-all ${
                    viewMode === "list" && !showTopicOverview
                      ? "bg-zinc-800 text-white shadow" 
                      : "text-zinc-400 hover:text-zinc-200"
                  }`}
                >
                  List View
                </button>
              </div>
            )}
          </div>
        </header>

        {/* CONTAINER SCROLLER */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          
          {/* ========================================================
              1. STUDY MODE
             ======================================================== */}
          {appMode === "study" && (
            <>
              {/* TOPIC MASTERCLASS OVERVIEW FIRST */}
              {showTopicOverview ? (
                <div className="max-w-3xl mx-auto flex flex-col gap-6">
                  {/* Masterclass card */}
                  <div className="glass rounded-3xl border border-zinc-850 p-6 md:p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />
                    
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <div className="flex flex-col gap-2">
                        <span className="text-[10px] font-bold tracking-widest text-blue-400 uppercase bg-blue-500/10 px-3 py-1 rounded-full w-max">
                          Topic masterclass syllabus
                        </span>
                        <h2 className="text-2xl md:text-3xl font-extrabold text-white">
                          {selectedTopic === "All Topics" ? "Comprehensive React Interview Guide" : TOPIC_MASTERCLASSES[selectedTopic]?.title}
                        </h2>
                      </div>
                      <Award className="w-10 h-10 text-blue-500 flex-shrink-0 animate-pulse hidden sm:block" />
                    </div>

                    <p className="text-zinc-350 text-sm md:text-base leading-relaxed mb-6">
                      {selectedTopic === "All Topics" 
                        ? "Prepare for standard FAANG-level React interviews with all 335 concept-targeted and project-based questions in the syllabus. Before you check Q&As, review the core conceptual layouts."
                        : TOPIC_MASTERCLASSES[selectedTopic]?.intro}
                    </p>

                    {/* Masterclass concepts grid */}
                    <div className="grid grid-cols-1 gap-4 mb-6">
                      <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                        <Info className="w-4 h-4 text-blue-400" />
                        <span>Core interview pillars in this topic</span>
                      </h3>
                      <div className="flex flex-col gap-2.5">
                        {selectedTopic === "All Topics" ? (
                          <>
                            <div className="flex gap-3 bg-zinc-900/40 p-3.5 rounded-2xl border border-zinc-850">
                              <div className="w-5 h-5 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs font-bold font-mono">1</div>
                              <p className="text-xs text-zinc-355 leading-relaxed">
                                <strong>Basic-to-Advanced concepts</strong>: We support layered viewings. Select LAYMAN, ADVANCED, or PITCH modes for every single topic.
                              </p>
                            </div>
                            <div className="flex gap-3 bg-zinc-900/40 p-3.5 rounded-2xl border border-zinc-850">
                              <div className="w-5 h-5 rounded-lg bg-teal-500/10 flex items-center justify-center text-teal-400 text-xs font-bold font-mono">2</div>
                              <p className="text-xs text-zinc-355 leading-relaxed">
                                <strong>Project cases integration</strong>: IDs 320 to 328 are case studies mimicking high-performance production designs.
                              </p>
                            </div>
                          </>
                        ) : (
                          TOPIC_MASTERCLASSES[selectedTopic]?.concepts.map((concept, cIdx) => (
                            <div key={cIdx} className="flex gap-3 bg-zinc-900/40 p-3.5 rounded-2xl border border-zinc-850">
                              <div className="w-5 h-5 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs font-bold font-mono">
                                {cIdx + 1}
                              </div>
                              <p className="text-xs text-zinc-355 leading-relaxed">{concept}</p>
                            </div>
                          ))
                        )}
                      </div>
                    </div>

                    {/* Tactics */}
                    {selectedTopic !== "All Topics" && (
                      <div className="bg-indigo-500/5 border border-indigo-500/20 p-4 rounded-2xl mb-8 flex gap-3">
                        <Sparkles className="w-5 h-5 text-indigo-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <strong className="text-indigo-200 text-xs uppercase tracking-wider block mb-1">FAANG interview strategy</strong>
                          <p className="text-xs text-indigo-300 leading-relaxed">
                            {TOPIC_MASTERCLASSES[selectedTopic]?.strategy}
                          </p>
                        </div>
                      </div>
                    )}

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button 
                        onClick={() => {
                          setViewMode("card");
                          setShowTopicOverview(false);
                          if (activeTopicQuestions.length > 0) {
                            setCurrentQuestionId(activeTopicQuestions[0].id);
                          }
                        }}
                        className="flex-1 py-3 px-4 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-lg shadow-blue-500/20 flex items-center justify-center gap-2 transition-all"
                      >
                        <BookOpen className="w-4 h-4" />
                        <span>Study Topic Questions ({activeTopicQuestions.length})</span>
                      </button>
                      
                      <button 
                        onClick={() => {
                          setViewMode("list");
                          setShowTopicOverview(false);
                        }}
                        className="px-6 py-3 rounded-2xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-850 text-zinc-300 text-xs font-semibold flex items-center justify-center gap-2"
                      >
                        <ListFilter className="w-4 h-4" />
                        <span>Browse List View</span>
                      </button>
                    </div>

                  </div>
                </div>
              ) : (
                /* ACTUAL QUESTIONS RENDER */
                <>
                  {filteredQuestions.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center p-8 bg-[#0c1222]/30 border border-zinc-855 rounded-3xl">
                      <BookOpen className="w-12 h-12 text-zinc-650 mb-4 animate-pulse" />
                      <h3 className="text-base font-bold text-white mb-2">No Matching Questions Found</h3>
                      <p className="text-xs text-zinc-550 max-w-sm mb-6">
                        Adjust search strings or filter criteria to match your active targets.
                      </p>
                      <button 
                        onClick={() => {
                          setSelectedTopic("All Topics");
                          setSearchInput("");
                          setSearchQuery("");
                          setDifficultyFilter([]);
                          setStatusFilter("All");
                          setShowTopicOverview(true);
                        }}
                        className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-semibold shadow transition-all"
                      >
                        Reset All Filters
                      </button>
                    </div>
                  ) : viewMode === "card" ? (
                    /* CARD DETAIL VIEW */
                    <div className="max-w-3xl mx-auto flex flex-col gap-5">
                      
                      {/* MAIN QUESTION DISPLAY CARD */}
                      <div 
                        className="glass rounded-3xl p-5 md:p-6 border-l-4 relative overflow-hidden transition-all duration-300"
                        style={{ borderLeftColor: TOPIC_COLOR_MAP[currentQuestion.topic]?.accent || '#3b82f6' }}
                      >
                        <div className="flex items-center justify-between mb-4 gap-2">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded-full ${TOPIC_COLOR_MAP[currentQuestion.topic]?.text} ${TOPIC_COLOR_MAP[currentQuestion.topic]?.bg}`}>
                              {currentQuestion.topic}
                            </span>
                            <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                              currentQuestion.difficulty === "Beginner" 
                                ? "bg-emerald-500/10 text-emerald-400" 
                                : currentQuestion.difficulty === "Intermediate" 
                                ? "bg-amber-500/10 text-amber-400" 
                                : "bg-rose-500/10 text-rose-400"
                            }`}>
                              {currentQuestion.difficulty}
                            </span>
                            {currentQuestion.id >= 320 && currentQuestion.id <= 328 && (
                              <span className="text-[9px] font-bold px-2 py-0.5 bg-indigo-500/20 text-indigo-300 rounded-full flex items-center gap-1 border border-indigo-500/20">
                                <Sparkles className="w-2.5 h-2.5 text-indigo-400" />
                                <span>Project-Based Case</span>
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2 flex-shrink-0">
                            {generatedPlan && (
                              <button
                                onClick={() => setAppMode("plan")}
                                className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-zinc-400 hover:text-zinc-200 transition-colors"
                              >
                                <Calendar className="w-3 h-3 text-blue-450" />
                                <span>Back to Plan</span>
                              </button>
                            )}
                            <span className="text-[10px] font-mono text-zinc-555">
                              #{currentQuestion.id} (Q{filteredIndex + 1}/{filteredQuestions.length})
                            </span>
                            <div className="flex items-center gap-1">
                              <button 
                                disabled={filteredQuestions.length <= 1}
                                onClick={() => navigateQuestion(-1)}
                                className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors disabled:opacity-30"
                              >
                                <ArrowLeft className="w-3.5 h-3.5 text-zinc-300" />
                              </button>
                              <button 
                                disabled={filteredQuestions.length <= 1}
                                onClick={() => navigateQuestion(1)}
                                className="w-7 h-7 rounded-lg bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors disabled:opacity-30"
                              >
                                <ArrowRight className="w-3.5 h-3.5 text-zinc-300" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <h2 className="text-lg md:text-xl font-bold leading-snug text-white mb-5">
                          {currentQuestion.question}
                        </h2>

                        {/* Status buttons */}
                        <div className="flex flex-wrap items-center gap-2 border-t border-zinc-850 pt-4">
                          <button 
                            onClick={() => toggleStatus("mastered")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-semibold border transition-all duration-200 ${
                              masteredIds.has(currentQuestion.id)
                                ? "bg-emerald-600 border-emerald-500 text-white hover:bg-emerald-700"
                                : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
                            }`}
                          >
                            <CheckSquare className="w-3.5 h-3.5" />
                            <span>{masteredIds.has(currentQuestion.id) ? "Mastered ✓" : "Mark Mastered"}</span>
                          </button>
                          <button 
                            onClick={() => toggleStatus("review")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-semibold border transition-all duration-200 ${
                              reviewIds.has(currentQuestion.id)
                                ? "bg-amber-600 border-amber-500 text-white hover:bg-amber-700"
                                : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
                            }`}
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>{reviewIds.has(currentQuestion.id) ? "Needs Review ↺" : "Mark Review"}</span>
                          </button>
                          <button 
                            onClick={() => toggleStatus("bookmark")}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-semibold border transition-all duration-200 ${
                              bookmarkIds.has(currentQuestion.id)
                                ? "bg-blue-600 border-blue-500 text-white hover:bg-blue-700"
                                : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-850"
                            }`}
                          >
                            <Bookmark className="w-3.5 h-3.5" />
                            <span>{bookmarkIds.has(currentQuestion.id) ? "Bookmarked 🔖" : "Bookmark"}</span>
                          </button>

                          {/* PDF select checkbox indicator */}
                          <button 
                            onClick={() => {
                              setSelectedPdfIds(prev => {
                                const copy = new Set(prev);
                                if (copy.has(currentQuestion.id)) {
                                  copy.delete(currentQuestion.id);
                                } else {
                                  copy.add(currentQuestion.id);
                                }
                                return copy;
                              });
                            }}
                            className={`ml-auto flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[10px] font-semibold border transition-all duration-200 ${
                              selectedPdfIds.has(currentQuestion.id)
                                ? "bg-blue-600/20 border-blue-500/40 text-blue-400"
                                : "bg-zinc-900 border-zinc-800 text-zinc-550 hover:text-zinc-300"
                            }`}
                          >
                            <span>{selectedPdfIds.has(currentQuestion.id) ? "Export Queue: Selected ✓" : "Queue for PDF Export"}</span>
                          </button>
                        </div>
                      </div>

                      {/* TIERED TABS EXPLANATION CONTAINER */}
                      <div className="bg-[#0c1222]/30 border border-zinc-850 rounded-3xl overflow-hidden flex flex-col">
                        
                        {/* Tab header buttons */}
                        <div className="flex bg-zinc-950/45 p-1.5 border-b border-zinc-850 overflow-x-auto gap-1">
                          <button
                            onClick={() => { setActiveExplainTab("basic"); setSimActive(false); }}
                            className={`flex-grow py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all min-w-[90px] ${
                              activeExplainTab === "basic" 
                                ? "bg-blue-600/20 text-blue-400 border border-blue-500/25 shadow" 
                                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent"
                            }`}
                          >
                            <Info className="w-3.5 h-3.5" />
                            <span>Basic</span>
                          </button>
                          <button
                            onClick={() => { setActiveExplainTab("advanced"); setSimActive(false); }}
                            className={`flex-grow py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all min-w-[105px] ${
                              activeExplainTab === "advanced" 
                                ? "bg-purple-600/20 text-purple-400 border border-purple-500/25 shadow" 
                                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent"
                            }`}
                          >
                            <Layers className="w-3.5 h-3.5" />
                            <span>Tech/Advanced</span>
                          </button>
                          <button
                            onClick={() => { setActiveExplainTab("interview"); setSimActive(false); }}
                            className={`flex-grow py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all min-w-[105px] ${
                              activeExplainTab === "interview" 
                                ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/25 shadow" 
                                : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent"
                            }`}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Pitch</span>
                          </button>
                          {currentQuestion.codeExample && (
                            <button
                              onClick={() => { setActiveExplainTab("code"); }}
                              className={`flex-grow py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all min-w-[95px] ${
                                activeExplainTab === "code" 
                                  ? "bg-emerald-600/20 text-emerald-400 border border-emerald-500/25 shadow" 
                                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900 border border-transparent"
                              }`}
                            >
                              <Code className="w-3.5 h-3.5" />
                              <span>Code</span>
                            </button>
                          )}
                        </div>

                        {/* Tab Content Display */}
                        <div className="p-5 select-text min-h-[220px]">
                          {activeExplainTab === "basic" && (
                            <div className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap animate-fade-in font-sans">
                              {tieredExplanations.basic}
                            </div>
                          )}

                          {activeExplainTab === "advanced" && (
                            <div className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap animate-fade-in font-sans">
                              {tieredExplanations.advanced}
                            </div>
                          )}

                          {activeExplainTab === "interview" && (
                            <div className="bg-indigo-500/5 border border-indigo-500/10 p-4 rounded-2xl text-indigo-300 text-sm leading-relaxed animate-fade-in">
                              <strong className="text-[10px] text-indigo-200 font-bold uppercase tracking-widest block mb-2">Verbal Response Pitch (FAANG Standard)</strong>
                              <p className="whitespace-pre-wrap">{tieredExplanations.interview}</p>
                            </div>
                          )}

                          {activeExplainTab === "code" && currentQuestion.codeExample && (
                            <div className="flex flex-col gap-4 animate-fade-in">
                              {/* Simulator Toggle */}
                              <div className="flex items-center justify-between bg-zinc-900/60 border border-zinc-850 p-3 rounded-2xl">
                                <div>
                                  <span className="text-xs font-bold text-white flex items-center gap-1.5">
                                    <Terminal className="w-4 h-4 text-emerald-400" />
                                    <span>React Lifecycle Dry-Run Simulator</span>
                                  </span>
                                  <p className="text-[10px] text-zinc-500">Trace mount operations, state updates, and hook cleanup steps line-by-line.</p>
                                </div>
                                <button
                                  onClick={() => {
                                    setSimActive(!simActive);
                                    setSimStepIdx(0);
                                  }}
                                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                                    simActive 
                                      ? "bg-rose-500/25 border border-rose-500/30 text-rose-400" 
                                      : "bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-600/30"
                                  }`}
                                >
                                  {simActive ? "Close Simulator" : "Launch Simulator"}
                                </button>
                              </div>

                              {simActive ? (
                                /* DRY RUN SIMULATOR PANEL */
                                <div className="border border-zinc-800 rounded-2xl bg-[#070b12] p-4 flex flex-col gap-4">
                                  {/* Progress tracker */}
                                  <div className="flex items-center justify-between text-xs font-mono border-b border-zinc-900 pb-3">
                                    <span className="text-blue-400 font-bold uppercase tracking-wider">{SIMULATION_STEPS[simStepIdx].phase}</span>
                                    <span className="text-zinc-550">Step {simStepIdx + 1} of {SIMULATION_STEPS.length}</span>
                                  </div>

                                  {/* Step details */}
                                  <div className="flex flex-col gap-2">
                                    <h4 className="text-sm font-bold text-white">{SIMULATION_STEPS[simStepIdx].title}</h4>
                                    <p className="text-xs text-zinc-350 leading-relaxed">{SIMULATION_STEPS[simStepIdx].desc}</p>
                                  </div>

                                  {/* Heap inspection console */}
                                  <div className="grid grid-cols-2 gap-3 bg-zinc-950/80 p-3 rounded-xl border border-zinc-900 font-mono text-[11px]">
                                    <div>
                                      <span className="text-zinc-550 uppercase tracking-widest text-[9px] block mb-1">State / Scope Registry</span>
                                      <pre className="text-sky-400 overflow-x-auto">{SIMULATION_STEPS[simStepIdx].state}</pre>
                                    </div>
                                    <div>
                                      <span className="text-zinc-550 uppercase tracking-widest text-[9px] block mb-1">Terminal Execution Log</span>
                                      <p className="text-zinc-300 break-words">{SIMULATION_STEPS[simStepIdx].log}</p>
                                    </div>
                                  </div>

                                  {/* Simulator steps controller */}
                                  <div className="flex gap-2">
                                    <button
                                      disabled={simStepIdx === 0}
                                      onClick={() => setSimStepIdx(simStepIdx - 1)}
                                      className="flex-1 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-850 disabled:opacity-30 border border-zinc-800 text-zinc-400 text-xs font-semibold"
                                    >
                                      Prev Step
                                    </button>
                                    <button
                                      disabled={simStepIdx === SIMULATION_STEPS.length - 1}
                                      onClick={() => setSimStepIdx(simStepIdx + 1)}
                                      className="flex-1 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-30 text-white text-xs font-bold"
                                    >
                                      Next Step
                                    </button>
                                  </div>
                                </div>
                              ) : (
                                /* RAW CODE DEMO */
                                <div className="bg-[#0c1222] border border-zinc-850 rounded-2xl overflow-hidden font-mono text-[13px] leading-relaxed max-w-full overflow-x-auto p-4 select-text max-h-[360px]">
                                  <pre><code dangerouslySetInnerHTML={{ __html: highlightCode(currentQuestion.codeExample) }} /></pre>
                                </div>
                              )}
                            </div>
                          )}
                        </div>

                      </div>

                      {/* Related Questions */}
                      {currentQuestion.relatedQuestions && currentQuestion.relatedQuestions.length > 0 && (
                        <div className="bg-zinc-900/30 border border-zinc-850 p-4 rounded-2xl">
                          <span className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest block mb-3">Linked syllabus concepts</span>
                          <div className="flex flex-wrap gap-2">
                            {currentQuestion.relatedQuestions.map(rqId => {
                              const rq = QUESTIONS.find(x => x.id === rqId);
                              if (!rq) return null;
                              return (
                                <button
                                  key={rqId}
                                  onClick={() => jumpToQuestion(rqId)}
                                  className="px-3 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 text-[11px] text-zinc-300 hover:text-white flex items-center gap-1.5 transition-all"
                                >
                                  <BookOpen className="w-3 h-3 text-blue-400" />
                                  <span>Q{rqId}: {rq.question}</span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                    </div>
                  ) : (
                    /* LIST VIEW WITH CHECKBOXES */
                    <div className="max-w-4xl mx-auto flex flex-col gap-4">
                      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-zinc-550 font-mono mb-2">
                        <span>Showing {filteredQuestions.length} questions. Check boxes to choose specific PDF prints.</span>
                        <div className="flex gap-2">
                          <button 
                            onClick={() => {
                              const newChecked = new Set(selectedPdfIds);
                              filteredQuestions.forEach(q => newChecked.add(q.id));
                              setSelectedPdfIds(newChecked);
                            }}
                            className="text-blue-400 hover:underline bg-transparent"
                          >
                            Check All Page ({filteredQuestions.length})
                          </button>
                          <span className="text-zinc-700">|</span>
                          <button 
                            onClick={() => {
                              const newChecked = new Set(selectedPdfIds);
                              filteredQuestions.forEach(q => newChecked.delete(q.id));
                              setSelectedPdfIds(newChecked);
                            }}
                            className="text-zinc-450 hover:underline bg-transparent"
                          >
                            Uncheck All Page
                          </button>
                        </div>
                      </div>

                      {/* Scroll container */}
                      <div 
                        ref={listContainerRef}
                        onScroll={handleListScroll}
                        className="overflow-y-auto border border-zinc-800 rounded-2xl bg-[#0c1222]/30"
                        style={{ height: `${maxVisibleCount * listItemsHeight}px` }}
                      >
                        <div style={{ height: `${filteredQuestions.length * listItemsHeight}px`, position: "relative" }}>
                          <div style={{ transform: `translateY(${topSpacer}px)` }}>
                            {visibleListItems.map((q) => {
                              const isSelected = q.id === currentQuestionId;
                              const isMastered = masteredIds.has(q.id);
                              const isNeedsReview = reviewIds.has(q.id);
                              const isBookmarked = bookmarkIds.has(q.id);

                              return (
                                <div
                                  key={q.id}
                                  onClick={() => {
                                    setCurrentQuestionId(q.id);
                                    setViewMode("card");
                                  }}
                                  style={{ height: `${listItemsHeight}px` }}
                                  className={`flex items-center justify-between px-4 border-b border-zinc-850/65 cursor-pointer transition-all ${
                                    isSelected 
                                      ? "bg-zinc-800/80 text-white font-medium" 
                                      : "hover:bg-zinc-900/60 text-zinc-300"
                                  }`}
                                >
                                  <div className="flex items-center gap-3 min-w-0 pr-4">
                                    {/* Checklist checkbox */}
                                    <input 
                                      type="checkbox"
                                      checked={selectedPdfIds.has(q.id)}
                                      onClick={(e) => e.stopPropagation()}
                                      onChange={() => {
                                        setSelectedPdfIds(prev => {
                                          const copy = new Set(prev);
                                          if (copy.has(q.id)) {
                                            copy.delete(q.id);
                                          } else {
                                            copy.add(q.id);
                                          }
                                          return copy;
                                        });
                                      }}
                                      className="w-4 h-4 rounded border-zinc-800 bg-zinc-900 text-blue-600 focus:ring-blue-600 focus:ring-offset-zinc-900 focus:ring-2 accent-blue-600 cursor-pointer flex-shrink-0"
                                    />

                                    <span className="text-[10px] font-mono text-zinc-550 w-7 flex-shrink-0">
                                      #{q.id}
                                    </span>
                                    <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded flex-shrink-0 ${TOPIC_COLOR_MAP[q.topic]?.text} ${TOPIC_COLOR_MAP[q.topic]?.bg}`}>
                                      {q.topic}
                                    </span>
                                    <span className="text-xs md:text-sm truncate select-none">
                                      {q.question}
                                    </span>
                                  </div>

                                  <div className="flex items-center gap-2.5 flex-shrink-0">
                                    {isMastered && <CheckCircle className="w-3.5 h-3.5 text-emerald-500" />}
                                    {isNeedsReview && <RotateCcw className="w-3.5 h-3.5 text-amber-500" />}
                                    {isBookmarked && <Bookmark className="w-3.5 h-3.5 text-blue-500 fill-blue-500" />}
                                    <span className={`text-[9px] font-semibold px-2 py-0.5 rounded-full ${
                                      q.difficulty === "Beginner" 
                                        ? "bg-emerald-500/10 text-emerald-400" 
                                        : q.difficulty === "Intermediate" 
                                        ? "bg-amber-500/10 text-amber-400" 
                                        : "bg-rose-500/10 text-rose-400"
                                    }`}>
                                      {q.difficulty}
                                    </span>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* ========================================================
              2. DEDICATED PREP PLANNER VIEW
             ======================================================== */}
          {appMode === "plan" && (
            <div className="max-w-4xl mx-auto flex flex-col gap-6">
              
              {/* PLAN CONFIGURATION FORM */}
              <div className="glass rounded-3xl border border-zinc-850 p-5 md:p-6">
                <div className="flex items-center gap-3 mb-4">
                  <Calendar className="w-6 h-6 text-blue-500" />
                  <div>
                    <h2 className="text-lg font-bold text-white">Custom Preparation Plan Generator</h2>
                    <p className="text-xs text-zinc-555">Configure target topics and duration to distribute your studying.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-4">
                  {/* Select Timeline days */}
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold text-zinc-550 uppercase tracking-widest">Duration Timeline</label>
                    <div className="grid grid-cols-4 gap-2">
                      {[15, 30, 60, 90].map(d => (
                        <button
                          key={d}
                          onClick={() => setPlanDays(d)}
                          className={`py-2.5 rounded-xl text-xs font-semibold border transition-all ${
                            planDays === d 
                              ? "bg-blue-600 border-blue-500 text-white font-bold" 
                              : "bg-zinc-900 border-zinc-800 text-zinc-450 hover:text-zinc-250"
                          }`}
                        >
                          {d} Days
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Daily workload estimation info */}
                  <div className="bg-zinc-900/40 border border-zinc-855 p-4 rounded-2xl flex items-center justify-between">
                    <div>
                      <span className="text-[10px] text-zinc-555 uppercase font-bold tracking-widest block mb-1">Workload Estimates</span>
                      <p className="text-xs text-zinc-400">
                        Targeting <strong>{planTopics.length} topics</strong> containing approximately{" "}
                        {QUESTIONS.filter(q => planTopics.includes(q.topic)).length} questions.
                      </p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <span className="text-xl font-bold text-blue-400">
                        {Math.ceil(QUESTIONS.filter(q => planTopics.includes(q.topic)).length / planDays)}
                      </span>
                      <span className="text-[9px] text-zinc-550 uppercase block">Qs / Day</span>
                    </div>
                  </div>
                </div>

                {/* Topics selection checkboxes */}
                <div className="flex flex-col gap-2 mt-5">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] font-bold text-zinc-555 uppercase tracking-widest">Selected Study Scope</label>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setPlanTopics(TOPICS.map(t => t.name))}
                        className="text-[10px] text-blue-400 hover:underline bg-transparent"
                      >
                        All
                      </button>
                      <span className="text-zinc-800 text-[10px]">|</span>
                      <button 
                        onClick={() => setPlanTopics([])}
                        className="text-[10px] text-zinc-550 hover:underline bg-transparent"
                      >
                        None
                      </button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {TOPICS.map(t => {
                      const active = planTopics.includes(t.name);
                      return (
                        <button
                          key={t.name}
                          onClick={() => {
                            setPlanTopics(prev => {
                              if (prev.includes(t.name)) {
                                return prev.filter(x => x !== t.name);
                              } else {
                                return [...prev, t.name];
                              }
                            });
                          }}
                          className={`flex items-center justify-between p-2.5 rounded-xl border text-[11px] font-medium text-left transition-all ${
                            active 
                              ? "bg-zinc-850/80 border-blue-500/30 text-white" 
                              : "bg-zinc-900 border-zinc-800 text-zinc-500 hover:text-zinc-350"
                          }`}
                        >
                          <span className="truncate mr-2">{t.name}</span>
                          {active ? <Check className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" /> : <div className="w-3.5 h-3.5 rounded-full border border-zinc-700 flex-shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <button
                  onClick={handleGeneratePlan}
                  disabled={planTopics.length === 0}
                  className="w-full mt-6 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-650 hover:from-blue-750 hover:to-indigo-700 disabled:opacity-50 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Generate Dynamic Study Planner</span>
                </button>
              </div>

              {/* GENERATED SCHEDULE TIMELINE */}
              {generatedPlan ? (
                (() => {
                const totalPlanQs = generatedPlan.reduce((acc, curr) => acc + (curr.questions || []).length, 0);
                const totalCompletedPlanQs = generatedPlan.reduce((acc, curr) => acc + (curr.questions || []).filter(q => completedPlanQuestionIds.has(q.id)).length, 0);
                const planProgressPct = totalPlanQs > 0 ? Math.round((totalCompletedPlanQs / totalPlanQs) * 100) : 0;
                
                return (
                  <div className="flex flex-col gap-5 mt-2">
                    <div className="flex items-center gap-4 bg-zinc-900/35 border border-zinc-850 p-4 rounded-2xl">
                      <div className="flex-shrink-0">
                        <ProgressRing percent={planProgressPct} size={48} stroke={4.5} colorClass="stroke-blue-500" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-sm font-bold text-white">My Study Schedule</h3>
                        <p className="text-[11px] text-zinc-400 font-mono mt-0.5">
                          Progress: <span className="text-white font-bold"><CountUp end={totalCompletedPlanQs} /></span> of <span className="text-zinc-500">{totalPlanQs}</span> Questions (<CountUp end={planProgressPct} />%)
                        </p>
                      </div>
                      {/* Clear plan */}
                      <button 
                        onClick={() => {
                          if (confirm("Reset current plan schedule?")) {
                            setGeneratedPlan(null);
                            setCompletedPlanQuestionIds(new Set());
                            window.localStorage.removeItem("reactprep_gen_plan");
                            window.localStorage.removeItem("reactprep_comp_plan_questions");
                            window.localStorage.removeItem("reactprep_comp_days");
                          }
                        }}
                        className="text-zinc-500 hover:text-rose-400 text-xs font-bold bg-transparent transition-colors duration-150 cursor-pointer"
                      >
                        Reset Plan
                      </button>
                    </div>

                    {/* Day Cards list */}
                    <div className="flex flex-col gap-4">
                      {generatedPlan.map(dayObj => {
                        const dayTotalCount = (dayObj.questions || []).length;
                        const dayCompletedCount = (dayObj.questions || []).filter(q => completedPlanQuestionIds.has(q.id)).length;
                        const isComp = dayTotalCount > 0 && dayCompletedCount === dayTotalCount;

                        return (
                          <div 
                            key={dayObj.day}
                            className={`glass rounded-3xl border p-5 transition-all ${
                              isComp 
                                ? "border-emerald-500/20 bg-emerald-500/1" 
                                : "border-zinc-855"
                            }`}
                          >
                            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                              <div className="flex items-center gap-3">
                                {isComp ? (
                                  <div className="w-6 h-6 rounded-lg flex items-center justify-center bg-emerald-600/20 border border-emerald-500/40 text-emerald-400">
                                    <Check className="w-4 h-4" />
                                  </div>
                                ) : (
                                  <div className="w-6 h-6 rounded-lg flex items-center justify-center bg-zinc-900 border border-zinc-800 text-zinc-500 font-mono text-[10px]">
                                    {dayCompletedCount}/{dayTotalCount}
                                  </div>
                                )}
                                <span className="text-sm font-bold text-white">Day {dayObj.day}</span>
                                <button
                                  onClick={() => {
                                    setSelectedTopic(dayObj.focusTopic);
                                    setShowTopicOverview(true);
                                    setAppMode("study");
                                  }}
                                  className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded cursor-pointer transition-all hover:opacity-80 border-0 ${TOPIC_COLOR_MAP[dayObj.focusTopic]?.text} ${TOPIC_COLOR_MAP[dayObj.focusTopic]?.bg}`}
                                >
                                  {dayObj.focusTopic}
                                </button>
                              </div>
                              
                              <button
                                onClick={() => {
                                  // Launch Quiz Mode for these specific questions
                                  const fullQs = QUESTIONS.filter(q => dayObj.questions.some(dq => dq.id === q.id));
                                  startQuizMode(fullQs);
                                }}
                                className="px-3 py-1.5 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-[10px] font-bold text-zinc-300 flex items-center gap-1.5"
                              >
                                <Timer className="w-3.5 h-3.5 text-purple-400" />
                                <span>Launch Day {dayObj.day} Quiz ({dayObj.questions.length} Qs)</span>
                              </button>
                            </div>

                            <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                              {dayObj.concepts}
                            </p>

                            {/* Questions assigned to this day */}
                            <div className="flex flex-col gap-2 border-t border-zinc-900 pt-3">
                              <span className="text-[9px] font-bold text-zinc-555 uppercase tracking-widest block mb-1">Study Questions list</span>
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {dayObj.questions.map(q => {
                                  const isPlanQComp = completedPlanQuestionIds.has(q.id);
                                  return (
                                    <div key={q.id} className="flex items-center gap-2 w-full group min-w-0">
                                      <button 
                                        onClick={() => togglePlanQuestionCompleted(q.id)}
                                        className={`w-5 h-5 rounded-md flex items-center justify-center border transition-all shrink-0 ${
                                          isPlanQComp 
                                            ? "bg-emerald-600 border-emerald-500 text-white" 
                                            : "border-zinc-800 bg-zinc-900 hover:border-zinc-700 text-transparent hover:text-zinc-500"
                                        }`}
                                      >
                                        <Check className="w-3.5 h-3.5" />
                                      </button>
                                      <button
                                        onClick={() => jumpToQuestion(q.id)}
                                        className="flex-grow text-left p-2.5 rounded-xl bg-zinc-950 border border-zinc-900 hover:border-zinc-800 text-[11px] text-zinc-350 hover:text-white truncate flex items-center gap-2 transition-all min-w-0"
                                      >
                                        <span className="font-mono text-zinc-650">Q{q.id}</span>
                                        <span className="truncate">{q.question}</span>
                                      </button>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })()
              ) : (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-[#0c1222]/30 border border-zinc-850 rounded-3xl mt-4">
                  <ClipboardList className="w-12 h-12 text-zinc-650 mb-3 animate-pulse" />
                  <h4 className="text-sm font-bold text-white">No active schedule plan found</h4>
                  <p className="text-xs text-zinc-555 max-w-sm">
                    Select timeline days and study scope topics above to generate your dynamic interview syllabus.
                  </p>
                </div>
              )}

            </div>
          )}

          {/* ========================================================
              3. FRONTEND SYSTEM DESIGN VIEW
             ======================================================== */}
          {appMode === "design" && (
            <div className="max-w-4xl mx-auto flex flex-col gap-6">
              
              {/* Case Study Nav Tabs */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 bg-zinc-950 p-2 border border-zinc-850 rounded-3xl">
                {SYSTEM_DESIGNS.map(ds => (
                  <button
                    key={ds.id}
                    onClick={() => setSelectedDesignId(ds.id)}
                    className={`py-2 px-3 rounded-2xl text-xs font-bold text-center transition-all ${
                      selectedDesignId === ds.id 
                        ? "bg-blue-600 text-white font-bold shadow" 
                        : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900/60"
                    }`}
                  >
                    {ds.title.split(" (")[0]}
                  </button>
                ))}
              </div>

              {/* Case Study Details Sheet */}
              {(() => {
                const activeDs = SYSTEM_DESIGNS.find(x => x.id === selectedDesignId);
                if (!activeDs) return null;
                return (
                  <div className="glass rounded-3xl border border-zinc-850 p-5 md:p-8 relative overflow-hidden select-text">
                    <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-blue-600/5 rounded-full blur-3xl pointer-events-none" />

                    <h2 className="text-xl md:text-2xl font-extrabold text-white mb-2 flex items-center gap-2">
                      <TrendingUp className="w-6 h-6 text-blue-500" />
                      <span>{activeDs.title}</span>
                    </h2>
                    <p className="text-xs text-zinc-450 leading-relaxed mb-6">{activeDs.description}</p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-zinc-850 pt-5">
                      {/* Requirements List */}
                      <div className="flex flex-col gap-3">
                        <h3 className="text-xs font-bold text-zinc-350 uppercase tracking-widest">Requirements</h3>
                        <div className="flex flex-col gap-2">
                          <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Functional</span>
                          <ul className="list-disc pl-5 text-xs text-zinc-400 flex flex-col gap-1.5">
                            {activeDs.requirements.functional.map((fr, idx) => (
                              <li key={idx}>{fr}</li>
                            ))}
                          </ul>
                          
                          <span className="text-[10px] font-bold text-teal-400 uppercase tracking-wider mt-2">Non-Functional</span>
                          <ul className="list-disc pl-5 text-xs text-zinc-400 flex flex-col gap-1.5">
                            {activeDs.requirements.nonFunctional.map((nfr, idx) => (
                              <li key={idx}>{nfr}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      {/* State Design & APIs */}
                      <div className="flex flex-col gap-4">
                        <div>
                          <h3 className="text-xs font-bold text-zinc-350 uppercase tracking-widest mb-2">React State Store shape</h3>
                          <pre className="p-3 bg-[#070b12] border border-zinc-900 rounded-xl font-mono text-[11px] text-sky-400 overflow-x-auto select-text">
                            <code>{activeDs.stateShape}</code>
                          </pre>
                        </div>
                        <div>
                          <h3 className="text-xs font-bold text-zinc-355 uppercase tracking-widest mb-2">API contracts payload</h3>
                          <pre className="p-3 bg-[#070b12] border border-zinc-900 rounded-xl font-mono text-[11px] text-pink-400 overflow-x-auto select-text">
                            <code>{activeDs.api}</code>
                          </pre>
                        </div>
                      </div>
                    </div>

                    {/* Architecture diagram ascii */}
                    <div className="mt-6 border-t border-zinc-850 pt-5">
                      <h3 className="text-xs font-bold text-zinc-355 uppercase tracking-widest mb-3">System Architecture layout</h3>
                      <pre className="p-4 bg-[#070b12] border border-zinc-900 rounded-2xl font-mono text-[10px] md:text-[11px] text-emerald-400 overflow-x-auto select-text leading-snug">
                        {activeDs.architecture}
                      </pre>
                    </div>

                    {/* Key optimizations list */}
                    <div className="mt-6 border-t border-zinc-850 pt-5">
                      <h3 className="text-xs font-bold text-zinc-355 uppercase tracking-widest mb-3">Core Scaling & Performance Optimizations</h3>
                      <div className="flex flex-col gap-3">
                        {activeDs.optimizations.map((opt, oIdx) => (
                          <div key={oIdx} className="flex gap-3 bg-zinc-900/40 p-3.5 border border-zinc-850 rounded-2xl">
                            <div className="w-5 h-5 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-400 text-xs font-bold font-mono">
                              {oIdx + 1}
                            </div>
                            <p className="text-xs text-zinc-350 leading-relaxed">{opt}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>
                );
              })()}

            </div>
          )}

          {/* ========================================================
              4. STAR BEHAVIORAL WORKBOOK VIEW
             ======================================================== */}
          {appMode === "star" && (
            <div className="max-w-4xl mx-auto flex flex-col gap-6">
              
              {/* Question list select cards */}
              <div className="flex flex-col gap-2 bg-[#0c1222]/30 border border-zinc-850 p-4 rounded-3xl">
                <span className="text-[9px] font-bold text-zinc-550 uppercase tracking-widest px-1 mb-1">Select behavioral target question</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                  {STAR_QUESTIONS.map(sq => (
                    <button
                      key={sq.id}
                      onClick={() => setSelectedStarId(sq.id)}
                      className={`text-left p-3 rounded-2xl border text-xs font-semibold flex items-center justify-between transition-all ${
                        selectedStarId === sq.id 
                          ? "bg-zinc-850 border-blue-500/30 text-white" 
                          : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-300"
                      }`}
                    >
                      <span className="truncate mr-2">{sq.question}</span>
                      <span className="text-[10px] text-zinc-550 font-mono">Q{sq.id}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* STAR workspace split layout */}
              {(() => {
                const activeSq = STAR_QUESTIONS.find(x => x.id === selectedStarId);
                if (!activeSq) return null;
                return (
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                    
                    {/* Story Editor panel (Col-span 2) */}
                    <div className="lg:col-span-2 glass rounded-3xl border border-zinc-850 p-5 md:p-6 flex flex-col gap-4">
                      <div className="border-b border-zinc-850 pb-3 flex items-start gap-2">
                        <Edit3 className="w-5 h-5 text-blue-500 mt-0.5" />
                        <div>
                          <h3 className="text-sm font-bold text-white">Drafting Story Workbook</h3>
                          <p className="text-[11px] text-zinc-450 mt-1 leading-relaxed">{activeSq.prompt}</p>
                        </div>
                      </div>

                      {/* Situation Input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-blue-400 uppercase tracking-widest flex items-center justify-between">
                          <span>Situation (Lay the context)</span>
                          <span className="text-[9px] font-mono text-zinc-500">{currentStarStory.situation.split(/\s+/).filter(Boolean).length} words</span>
                        </label>
                        <textarea
                          rows={3}
                          value={currentStarStory.situation}
                          onChange={(e) => handleStarTextChange("situation", e.target.value)}
                          placeholder="What was the project background? What was the problem and why did it matter?"
                          className="w-full p-3 bg-zinc-900 border border-zinc-800 focus:border-blue-600 focus:outline-none rounded-xl text-xs text-zinc-200 placeholder:text-zinc-650 resize-y"
                        />
                      </div>

                      {/* Task Input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-purple-400 uppercase tracking-widest flex items-center justify-between">
                          <span>Task (Describe the target goals)</span>
                          <span className="text-[9px] font-mono text-zinc-500">{currentStarStory.task.split(/\s+/).filter(Boolean).length} words</span>
                        </label>
                        <textarea
                          rows={3}
                          value={currentStarStory.task}
                          onChange={(e) => handleStarTextChange("task", e.target.value)}
                          placeholder="What was your specific responsibility in resolving this? What goals did you establish?"
                          className="w-full p-3 bg-zinc-900 border border-zinc-800 focus:border-blue-600 focus:outline-none rounded-xl text-xs text-zinc-200 placeholder:text-zinc-650 resize-y"
                        />
                      </div>

                      {/* Action Input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-amber-400 uppercase tracking-widest flex items-center justify-between">
                          <span>Action (Explain your technical execution steps)</span>
                          <span className="text-[9px] font-mono text-zinc-500">{currentStarStory.action.split(/\s+/).filter(Boolean).length} words</span>
                        </label>
                        <textarea
                          rows={5}
                          value={currentStarStory.action}
                          onChange={(e) => handleStarTextChange("action", e.target.value)}
                          placeholder="What technical steps did you execute? How did you profile, optimize, or resolve conflicts? Focus on 'I did', not 'we did'."
                          className="w-full p-3 bg-zinc-900 border border-zinc-800 focus:border-blue-600 focus:outline-none rounded-xl text-xs text-zinc-200 placeholder:text-zinc-650 resize-y"
                        />
                      </div>

                      {/* Result Input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-[10px] font-bold text-emerald-400 uppercase tracking-widest flex items-center justify-between">
                          <span>Result (Quantify outputs)</span>
                          <span className="text-[9px] font-mono text-zinc-500">{currentStarStory.result.split(/\s+/).filter(Boolean).length} words</span>
                        </label>
                        <textarea
                          rows={3}
                          value={currentStarStory.result}
                          onChange={(e) => handleStarTextChange("result", e.target.value)}
                          placeholder="What was the business and engineering outcome? Include exact metrics (e.g. FCP improved by 45%, Lighthouse score to 98)."
                          className="w-full p-3 bg-zinc-900 border border-zinc-800 focus:border-blue-600 focus:outline-none rounded-xl text-xs text-zinc-200 placeholder:text-zinc-650 resize-y"
                        />
                      </div>
                    </div>

                    {/* Story Stats & Scoring scorecard */}
                    <div className="flex flex-col gap-4">
                      
                      {/* Score card */}
                      <div className="bg-zinc-900/60 border border-zinc-850 p-5 rounded-3xl flex flex-col gap-4">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Story Readiness Score</span>
                        <div className="flex items-center justify-between">
                          <span className={`text-3xl font-extrabold ${
                            starStoryStats.score >= 80 ? "text-emerald-400" : starStoryStats.score >= 50 ? "text-amber-400" : "text-rose-400"
                          }`}>
                            {starStoryStats.score}%
                          </span>
                          <span className="text-[10px] text-zinc-550 uppercase font-semibold">Evaluation Status</span>
                        </div>
                        <div className="w-full bg-zinc-850 rounded-full h-2 overflow-hidden">
                          <div 
                            className={`h-full rounded-full transition-all duration-500 ${
                              starStoryStats.score >= 80 ? "bg-emerald-500" : starStoryStats.score >= 50 ? "bg-amber-500" : "bg-rose-500"
                            }`} 
                            style={{ width: `${starStoryStats.score}%` }}
                          />
                        </div>
                      </div>

                      {/* Matching action keywords */}
                      <div className="bg-zinc-900/60 border border-zinc-850 p-5 rounded-3xl flex flex-col gap-3">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Action Verbs Found ({starStoryStats.matchedKeywords.length})</span>
                        <div className="flex flex-wrap gap-1.5 mt-1">
                          {activeSq.keywords.map(kw => {
                            const found = starStoryStats.matchedKeywords.includes(kw);
                            return (
                              <span
                                key={kw}
                                className={`text-[9px] font-mono px-2 py-0.5 rounded-md border ${
                                  found 
                                    ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-400" 
                                    : "bg-zinc-950/30 border-zinc-900 text-zinc-650"
                                }`}
                              >
                                {kw}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Scoring checklist feedback */}
                      <div className="bg-zinc-900/60 border border-zinc-850 p-5 rounded-3xl flex flex-col gap-3">
                        <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Story Audit checklist</span>
                        <div className="flex flex-col gap-2.5 mt-1">
                          {starStoryStats.feedback.map((f, fIdx) => (
                            <div key={fIdx} className="flex gap-2 text-[11px] leading-relaxed text-zinc-400">
                              {starStoryStats.score >= 80 && starStoryStats.feedback[0].includes("Ready") ? (
                                <CheckCircle className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                              ) : (
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0 mt-1.5" />
                              )}
                              <span>{f}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>
                  </div>
                );
              })()}

            </div>
          )}

        </div>
      </main>

      {/* STICKY BOTTOM CHECKBOX SELECTION ACTION BAR (IN LIST VIEW) */}
      {appMode === "study" && viewMode === "list" && selectedPdfIds.size > 0 && (
        <div className="fixed bottom-5 left-1/2 transform -translate-x-1/2 z-30 bg-zinc-950 border border-zinc-800 px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-4 no-print select-none">
          <span className="text-xs font-semibold text-zinc-350">
            Selected: <strong className="text-blue-400">{selectedPdfIds.size}</strong> questions
          </span>
          <div className="h-4 w-px bg-zinc-800" />
          <button 
            onClick={handleOpenExport}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold transition-all"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Generate Selected PDF</span>
          </button>
          <button 
            onClick={() => setSelectedPdfIds(new Set())}
            className="text-[10px] text-zinc-450 hover:text-rose-400 font-semibold bg-transparent"
          >
            Clear Selection
          </button>
        </div>
      )}

      {/* QUIZ MODE OVERLAY */}
      {quizActive && (
        <div className="fixed inset-0 z-50 bg-[#090d16] flex flex-col justify-between p-4 md:p-6 overflow-y-auto no-print">
          {/* Header */}
          <div className="max-w-3xl w-full mx-auto flex items-center justify-between py-4 border-b border-zinc-800">
            <div className="flex items-center gap-3">
              <Award className="w-5 h-5 text-indigo-400" />
              <div>
                <h2 className="text-sm md:text-base font-bold text-white">Quiz Practice</h2>
                <p className="text-[9px] text-zinc-555 font-mono">
                  {quizIndex < quizQuestions.length ? `Question ${quizIndex + 1} of ${quizQuestions.length}` : "Quiz Summary"}
                </p>
              </div>
            </div>
            <button 
              onClick={exitQuizMode}
              className="w-8 h-8 rounded-xl bg-zinc-900 border border-zinc-800 flex items-center justify-center hover:bg-zinc-800 transition-colors"
            >
              <X className="w-4 h-4 text-zinc-300" />
            </button>
          </div>

          {/* Quiz Body */}
          <div className="flex-1 max-w-3xl w-full mx-auto flex flex-col justify-center py-6">
            {quizIndex < quizQuestions.length ? (
              <div className="flex flex-col gap-5">
                
                {/* Thinking timer countdown bar */}
                {!quizReveal && (
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between text-xs font-mono text-zinc-555">
                      <span>Thinking Time...</span>
                      <span>{quizTimer}s</span>
                    </div>
                    <div className="w-full bg-zinc-900 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-indigo-500 h-full countdown-bar" />
                    </div>
                  </div>
                )}

                {/* Badges */}
                <div className="flex items-center gap-1.5">
                  <span className={`text-[9px] uppercase font-bold tracking-widest px-2 py-0.5 rounded ${TOPIC_COLOR_MAP[quizQuestions[quizIndex].topic]?.text} ${TOPIC_COLOR_MAP[quizQuestions[quizIndex].topic]?.bg}`}>
                    {quizQuestions[quizIndex].topic}
                  </span>
                  <span className={`text-[9px] font-bold px-2 py-0.5 rounded ${
                    quizQuestions[quizIndex].difficulty === "Beginner" 
                      ? "bg-emerald-500/10 text-emerald-400" 
                      : quizQuestions[quizIndex].difficulty === "Intermediate" 
                      ? "bg-amber-500/10 text-amber-400" 
                      : "bg-rose-500/10 text-rose-400"
                  }`}>
                    {quizQuestions[quizIndex].difficulty}
                  </span>
                </div>

                {/* Question */}
                <h3 className="text-xl md:text-2xl font-bold leading-snug text-white">
                  {quizQuestions[quizIndex].question}
                </h3>

                {/* Reveal Controller / QA details */}
                {!quizReveal ? (
                  <button 
                    onClick={handleRevealQuizAnswer}
                    className="w-full py-4 rounded-2xl bg-zinc-900 border border-zinc-800 hover:bg-zinc-855 hover:border-zinc-700 text-xs font-semibold transition-all flex items-center justify-center gap-2"
                  >
                    <Timer className="w-4 h-4 text-indigo-400" />
                    <span>Reveal Answer</span>
                  </button>
                ) : (
                  <div className="flex flex-col gap-4 animate-fade-in">
                    
                    {/* Quick Answer */}
                    <div className="bg-zinc-950 p-4 rounded-2xl border border-zinc-850">
                      <strong className="text-[9px] text-zinc-555 uppercase tracking-widest block mb-1.5">Quick Answer</strong>
                      <p className="text-zinc-300 text-xs md:text-sm leading-relaxed">
                        {quizQuestions[quizIndex].shortAnswer}
                      </p>
                    </div>

                    {/* Code block if any */}
                    {quizQuestions[quizIndex].codeExample && (
                      <div className="bg-[#0c1222] border border-zinc-855 rounded-2xl p-4 overflow-x-auto font-mono text-[11px] max-h-[200px]">
                        <pre><code dangerouslySetInnerHTML={{ __html: highlightCode(quizQuestions[quizIndex].codeExample) }} /></pre>
                      </div>
                    )}

                    {/* Detailed block */}
                    <div className="bg-zinc-955 p-4 rounded-2xl border border-zinc-850 max-h-[160px] overflow-y-auto">
                      <strong className="text-[9px] text-zinc-555 uppercase tracking-widest block mb-1.5">Detailed Answer</strong>
                      <p className="text-zinc-400 text-xs leading-relaxed whitespace-pre-wrap font-sans">
                        {quizQuestions[quizIndex].detailedAnswer}
                      </p>
                    </div>

                    {/* Self-Rating buttons */}
                    <div className="border-t border-zinc-850 pt-4 mt-1 flex flex-col gap-2">
                      <p className="text-[11px] font-semibold text-zinc-400 text-center">How well did you know this answer?</p>
                      <div className="flex gap-2.5">
                        <button 
                          onClick={() => handleSelfRate("got-it")}
                          className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition-colors"
                        >
                          Got it!
                        </button>
                        <button 
                          onClick={() => handleSelfRate("partially")}
                          className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs transition-colors"
                        >
                          Partially
                        </button>
                        <button 
                          onClick={() => handleSelfRate("missed-it")}
                          className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors"
                        >
                          Missed it
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              // Quiz Completed Summary screen
              <div className="flex flex-col items-center text-center p-6 bg-[#0c1222]/30 border border-zinc-850 rounded-3xl">
                <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-5">
                  <Award className="w-7 h-7 text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Quiz Completed!</h3>
                <p className="text-xs text-zinc-500 max-w-sm mb-5">
                  Great work practicing ReactPrep! Here is a summary of your self-ratings from this session:
                </p>

                <div className="grid grid-cols-3 gap-3 w-full max-w-md mb-6">
                  <div className="bg-emerald-500/10 border border-emerald-500/20 p-3.5 rounded-2xl flex flex-col gap-0.5">
                    <span className="text-xl font-bold text-emerald-400">
                      {quizRatings.filter(r => r.rating === "got-it").length}
                    </span>
                    <span className="text-[9px] text-zinc-550 uppercase font-semibold">Got It</span>
                  </div>
                  <div className="bg-amber-500/10 border border-amber-500/20 p-3.5 rounded-2xl flex flex-col gap-0.5">
                    <span className="text-xl font-bold text-amber-400">
                      {quizRatings.filter(r => r.rating === "partially").length}
                    </span>
                    <span className="text-[9px] text-zinc-550 uppercase font-semibold">Partial</span>
                  </div>
                  <div className="bg-rose-500/10 border border-rose-500/20 p-3.5 rounded-2xl flex flex-col gap-0.5">
                    <span className="text-xl font-bold text-rose-400">
                      {quizRatings.filter(r => r.rating === "missed-it").length}
                    </span>
                    <span className="text-[9px] text-zinc-550 uppercase font-semibold">Missed</span>
                  </div>
                </div>

                <div className="flex gap-2.5 w-full max-w-sm">
                  <button 
                    onClick={() => startQuizMode()}
                    className="flex-1 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition-colors"
                  >
                    Start New Quiz
                  </button>
                  <button 
                    onClick={exitQuizMode}
                    className="flex-1 py-2.5 rounded-xl bg-zinc-900 border border-zinc-805 hover:bg-zinc-800 text-zinc-400 font-bold text-xs transition-colors"
                  >
                    Back to Study
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer progress bar in quiz mode */}
          {quizIndex < quizQuestions.length && (
            <div className="max-w-3xl w-full mx-auto py-3">
              <div className="w-full bg-zinc-900 rounded-full h-1 overflow-hidden">
                <div 
                  className="bg-indigo-500 h-full rounded-full transition-all duration-300"
                  style={{ width: `${(quizIndex / quizQuestions.length) * 100}%` }}
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* PDF EXPORT MODAL */}
      {isExportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs no-print">
          <div className="w-full max-w-md bg-[#0c1222] border border-zinc-800 rounded-3xl p-5 shadow-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Download className="w-4 h-4 text-blue-400" />
                <span>Export PDF Study Guide</span>
              </h3>
              <button 
                onClick={() => setIsExportModalOpen(false)}
                className="w-7 h-7 rounded-lg bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 flex items-center justify-center transition-colors"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            <p className="text-xs text-zinc-400 leading-relaxed">
              Export study guide sheets as offline PDF documents. Select your source scope focus to customize your guide.
            </p>

            {/* Select Export Source type */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[9px] font-bold text-zinc-555 uppercase tracking-widest">Source Scope Mode</label>
              <div className="flex gap-2">
                <button
                  onClick={() => setExportSourceType("filter")}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all ${
                    exportSourceType === "filter" 
                      ? "bg-blue-600 border-blue-500 text-white font-bold" 
                      : "bg-zinc-900 border-zinc-800 text-zinc-450 hover:text-zinc-300"
                  }`}
                >
                  By Filter Options
                </button>
                <button
                  disabled={selectedPdfIds.size === 0}
                  onClick={() => setExportSourceType("selected")}
                  className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all disabled:opacity-30 ${
                    exportSourceType === "selected" 
                      ? "bg-blue-600 border-blue-500 text-white font-bold" 
                      : "bg-zinc-900 border-zinc-800 text-zinc-450 hover:text-zinc-300"
                  }`}
                >
                  Checked Qs ({selectedPdfIds.size})
                </button>
              </div>
            </div>

            {exportSourceType === "filter" && (
              <>
                {/* Select Topic */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-zinc-555 uppercase tracking-widest">Topic Focus</label>
                  <select
                    value={exportTopic}
                    onChange={(e) => setExportTopic(e.target.value)}
                    className="w-full px-3 py-2 bg-zinc-900 border border-zinc-800 text-xs rounded-xl focus:outline-none focus:border-blue-500 text-zinc-200"
                  >
                    <option value="All Topics">All Topics ({QUESTIONS.length} Questions)</option>
                    {TOPICS.map(t => {
                      const count = QUESTIONS.filter(q => q.topic === t.name).length;
                      return (
                        <option key={t.name} value={t.name}>{t.name} ({count} Qs)</option>
                      );
                    })}
                  </select>
                </div>

                {/* Select Count limit */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[9px] font-bold text-zinc-555 uppercase tracking-widest">Questions Count Limit</label>
                  <div className="flex gap-2">
                    {["10", "20", "50", "All"].map(opt => {
                      const isSel = exportCount === opt;
                      return (
                        <button
                          key={opt}
                          onClick={() => setExportCount(opt)}
                          className={`flex-1 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                            isSel 
                              ? "bg-blue-600 border-blue-500 text-white font-bold" 
                              : "bg-zinc-900 border-zinc-800 text-zinc-400 hover:text-zinc-250"
                          }`}
                        >
                          {opt === "All" ? "All Qs" : `${opt} Qs`}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </>
            )}

            <button
              onClick={handleGeneratePdf}
              className="w-full mt-2 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-650 hover:from-blue-750 hover:to-indigo-700 text-white font-bold text-xs shadow-lg shadow-blue-500/25 flex items-center justify-center gap-2 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF Document</span>
            </button>
          </div>
        </div>
      )}

      {/* HIDDEN PRINT-ONLY DOCUMENT LAYOUT */}
      <div id="print-area" className="hidden">
        <div style={{ borderBottom: '3px solid #0f172a', paddingBottom: '16px', marginBottom: '32px' }}>
          <h1 style={{ fontSize: '24px', fontWeight: '800', margin: '0 0 6px 0', color: '#0f172a' }}>ReactPrep Interview Study Guide</h1>
          <p style={{ fontSize: '10px', margin: '0', color: '#64748b', fontFamily: 'monospace' }}>
            Generated on {isLoaded ? new Date().toLocaleDateString() : ""} | Scope: {exportSourceType === "selected" ? "Custom Checklist Selection" : exportTopic} | Questions Exported: {printQuestions.length}
          </p>
        </div>

        {printQuestions.map((q, idx) => {
          const formatted = formatExplanation(q);
          return (
            <div key={q.id} className="print-card" style={{ pageBreakInside: 'avoid', marginBottom: '32px', borderBottom: '1px solid #e2e8f0', paddingBottom: '24px' }}>
              <div className="print-meta" style={{ fontSize: '10px', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '8px' }}>
                Question {idx + 1} of {printQuestions.length} | Topic: {q.topic} | Difficulty: {q.difficulty}
              </div>
              <h3 className="print-title" style={{ fontSize: '18px', fontWeight: '800', color: '#0f172a', margin: '0 0 16px 0', lineHeight: '1.4' }}>{q.question}</h3>
              
              <div className="print-section-title" style={{ fontSize: '11px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '16px 0 6px 0' }}>Layman / Basic Explanation</div>
              <p className="print-text" style={{ fontSize: '13px', color: '#334155', margin: '0 0 12px 0', lineHeight: '1.6' }}>{formatted.basic}</p>
              
              <div className="print-section-title" style={{ fontSize: '11px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '16px 0 6px 0' }}>Technical Deep-Dive</div>
              <p className="print-text" style={{ fontSize: '13px', color: '#334155', margin: '0 0 12px 0', lineHeight: '1.6', whiteSpace: 'pre-wrap' }}>{formatted.advanced}</p>
              
              {q.codeExample && (
                <>
                  <div className="print-section-title" style={{ fontSize: '11px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '16px 0 6px 0' }}>Code Example</div>
                  <pre className="print-code" style={{ background: '#f8fafc', border: '1px solid #e2e8f0', padding: '12px', borderRadius: '8px', fontSize: '11px', fontFamily: 'monospace', overflowX: 'auto', margin: '0 0 12px 0' }}><code>{q.codeExample}</code></pre>
                </>
              )}
              
              <div className="print-section-title" style={{ fontSize: '11px', fontWeight: '800', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '16px 0 6px 0' }}>Verbal Response Pitch</div>
              <p className="print-text" style={{ fontSize: '13px', color: '#475569', fontStyle: 'italic', borderLeft: '3px solid #cbd5e1', paddingLeft: '12px', margin: '0', lineHeight: '1.6' }}>
                {formatted.interview}
              </p>
            </div>
          );
        })}
      </div>

    </div>
  );
}
