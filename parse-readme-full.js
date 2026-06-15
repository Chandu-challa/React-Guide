const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'readme_full.md');
if (!fs.existsSync(filePath)) {
  console.error("README file not found at " + filePath);
  process.exit(1);
}

const fileContent = fs.readFileSync(filePath, 'utf-8');
// Only parse the main section, ignoring the "Old Q&A" section
const mainSectionContent = fileContent.split('## Old Q&A')[0];
const lines = mainSectionContent.split(/\r?\n/);

const parsedQuestions = [];
let currentQuestion = null;
let currentAnswerLines = [];

const questionRegex = /^\s*(\d+)\.\s*#{3,4}\s*(.*)$/;

for (let line of lines) {
  const match = line.match(questionRegex);
  if (match) {
    if (currentQuestion) {
      currentQuestion.rawAnswer = currentAnswerLines.join('\n');
      parsedQuestions.push(currentQuestion);
    }
    const id = parseInt(match[1]);
    const questionText = match[2].trim().replace(/`/g, '');
    currentQuestion = {
      originalId: id,
      question: questionText,
      rawAnswer: ''
    };
    currentAnswerLines = [];
  } else {
    if (currentQuestion) {
      currentAnswerLines.push(line);
    }
  }
}
if (currentQuestion) {
  currentQuestion.rawAnswer = currentAnswerLines.join('\n');
  parsedQuestions.push(currentQuestion);
}

console.log(`Initial parse count: ${parsedQuestions.length}`);

// Topics Mapping Heuristics
const getTopic = (id, questionText) => {
  if (id >= 1 && id <= 78) return "Core React";
  if (id >= 79 && id <= 89) return "React Router";
  if (id >= 90 && id <= 95) return "Internationalization";
  if (id >= 96 && id <= 101) return "React Testing";
  if (id >= 102 && id <= 135) return "React Redux";
  if (id >= 136 && id <= 139) return "React Native";
  if (id >= 140 && id <= 152) return "Libraries & Integration";

  // Hooks vs Misc interwoven between 153 and 319
  const qLower = questionText.toLowerCase();
  const isHook = id >= 168 && id <= 222 || 
                 id >= 266 && id <= 319 ||
                 id === 241 || id === 243 || id === 233 ||
                 qLower.includes("hook") || 
                 qLower.includes("usestate") || 
                 qLower.includes("useeffect") || 
                 qLower.includes("usememo") || 
                 qLower.includes("usecallback") || 
                 qLower.includes("useref") || 
                 qLower.includes("usecontext") || 
                 qLower.includes("usereducer");

  if (isHook) return "React Hooks";
  return "Miscellaneous";
};

// Enrich and re-index sequentially to resolve gaps and duplicates
const enrichedQuestions = parsedQuestions.map((q, idx) => {
  const newId = idx + 1; // Sequential ID from 1 to 319
  const origId = q.originalId;
  const question = q.question;
  const rawAnswer = q.rawAnswer;

  let cleanedAnswer = rawAnswer
    .replace(/\*\*\[⬆ Back to Top\]\(#table-of-contents\)\*\*/g, '')
    .trim();

  // Extract code blocks
  const codeBlockRegex = /```(jsx?|javascript|html|harmony|js)?\s*\n([\s\S]*?)\n```/g;
  const codeBlocks = [];
  let match;
  while ((match = codeBlockRegex.exec(cleanedAnswer)) !== null) {
    codeBlocks.push(match[2].trim());
  }
  const codeExample = codeBlocks.length > 0 ? codeBlocks[0] : "";

  // Assign Topic
  const topic = getTopic(origId, question);

  // Assign Difficulty based on topic and ID
  let difficulty = "Intermediate";
  const beginnerKeywords = ["what is", "difference between html", "how to create", "props", "state", "comments", "naming"];
  const advancedKeywords = ["fiber", "reconciliation", "reselect", "saga", "middleware", "ssr", "optimization", "concurrent", "immer", "custom hooks", "layout thrashing"];
  
  const qLower = question.toLowerCase();
  if (beginnerKeywords.some(kw => qLower.includes(kw))) {
    difficulty = "Beginner";
  } else if (advancedKeywords.some(kw => qLower.includes(kw))) {
    difficulty = "Advanced";
  }

  // Generate shortAnswer
  let textOnly = cleanedAnswer
    .replace(/```[\s\S]*?```/g, '')
    .replace(/<details>[\s\S]*?<\/details>/g, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[*_#\-]/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  const sentences = textOnly.split(/[.!?]\s+/);
  let shortAnswer = sentences.slice(0, 2).join('. ') + '.';
  if (shortAnswer.length > 200) {
    shortAnswer = shortAnswer.slice(0, 197) + '...';
  }
  if (!shortAnswer || shortAnswer === '.') {
    shortAnswer = `Quick summary of: ${question}.`;
  }

  // Related questions approximation
  let relatedQuestions = [];
  if (origId <= 78) {
    relatedQuestions = [1, 5, 9, 16];
  } else if (origId >= 79 && origId <= 89) {
    relatedQuestions = [79, 80, 81];
  } else if (origId >= 102 && origId <= 135) {
    relatedQuestions = [102, 103, 104];
  } else if (topic === "React Hooks") {
    relatedQuestions = [168, 169, 217, 241];
  } else {
    relatedQuestions = [153, 164, 185];
  }

  // Custom high-quality interview tip generator
  let interviewTip = "";
  if (qLower.includes("virtual dom")) {
    interviewTip = "Focus on the reconciliation process and diffing algorithm. Emphasize that it is a performance optimization, not a replacement for the real DOM. Mention React Fiber as the modern reconciliation engine.";
  } else if (qLower.includes("state") && qLower.includes("props")) {
    interviewTip = "Clearly distinguish between mutability: State is local and mutable, Props are passed down and immutable. Use the analogy of local variables vs function parameters.";
  } else if (qLower.includes("component") && qLower.includes("element")) {
    interviewTip = "This is a classic question. Remember that a React Element is a plain object describing a DOM node, whereas a Component is a function or class that returns an Element. Elements are cheap, components manage lifecycle and state.";
  } else if (topic === "Core React") {
    interviewTip = "Explain the rendering lifecycle and how component updates trigger reconciliation. Mention that state changes should be batch-safe and immutable.";
  } else if (topic === "React Router") {
    interviewTip = "Highlight that React Router allows single-page navigation without full document refreshes. Talk about the history stack, protection states, and dynamic routing in v6.";
  } else if (topic === "React Redux") {
    interviewTip = "Explain unidirectional data flow: Action -> Reducer -> Store -> View. Discuss performance optimizations like selectors (Reselect) and when Context should be preferred over Redux.";
  } else if (topic === "React Hooks") {
    interviewTip = "Highlight the two rules of Hooks (top-level only, React functions only). Discuss how React tracks Hook state internally based on call order. Warn about infinite loops in useEffect.";
  } else {
    interviewTip = "Discuss real-world tradeoffs, performance considerations (like re-renders), and compatibility details depending on the React version.";
  }

  return {
    id: newId,
    topic,
    difficulty,
    question,
    shortAnswer,
    detailedAnswer: cleanedAnswer,
    codeExample,
    interviewTip,
    relatedQuestions
  };
});

// Define the 9 premium project-based questions (IDs 320 to 328)
const projectQuestions = [
  {
    id: 320,
    topic: "Core React",
    difficulty: "Advanced",
    question: "Design and implement a high-performance virtualized list from scratch in React to render 100,000 items without layout thrashing.",
    shortAnswer: "A virtualized list renders only the items visible in the current viewport plus a small buffer. It uses scroll event handlers to calculate the indices of visible items, positioning them absolutely inside a tall spacer container that preserves the scrollbar's natural height.",
    detailedAnswer: "To render 100,000 items efficiently, direct DOM insertion fails due to layout calculations, paint times, and memory consumption. The solution is windowing or virtualization.\n\nCore Architecture:\n1. **Tall Outer Container**: A scrollable box with a fixed height and `overflow-y: auto`.\n2. **Inner Spacer**: A container whose height is set to `totalItems * itemHeight` to simulate the total scroll height, keeping the browser's native scrollbar scrollable.\n3. **Viewport Calculation**: On scroll, calculate the index of the first visible item: `Math.floor(scrollTop / itemHeight)`.\n4. **Render Window**: Slice the array to render only `visibleCount + buffer` items.\n5. **Absolute Positioning**: Translate each rendered item by `index * itemHeight` using CSS `transform: translateY()` or absolute positioning.\n\nCommon Pitfalls:\n- Dynamic item heights: Requires measuring rendered heights dynamically and caching them.\n- Scrolling lag: Avoid running complex calculations inside the scroll handler directly; use passive scroll listeners or `requestAnimationFrame`.",
    codeExample: `import { useState, useRef } from 'react';

function VirtualList({ items, itemHeight, windowHeight }) {
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = items.length * itemHeight;
  const visibleCount = Math.ceil(windowHeight / itemHeight);
  
  // Calculate index range to render (with a 2-item buffer)
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - 2);
  const endIndex = Math.min(items.length, startIndex + visibleCount + 4);
  
  const visibleItems = items.slice(startIndex, endIndex);
  const offset = startIndex * itemHeight;

  return (
    <div 
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      style={{ height: windowHeight, overflowY: 'auto', position: 'relative', border: '1px solid #333' }}
    >
      <div style={{ height: totalHeight, width: '100%' }}>
        <div style={{ transform: \`translateY(\${offset}px)\`, position: 'absolute', left: 0, right: 0 }}>
          {visibleItems.map((item) => (
            <div key={item.id} style={{ height: itemHeight, display: 'flex', alignItems: 'center', padding: '0 10px' }}>
              {item.content}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}`,
    interviewTip: "When explaining virtualization, stress that DOM operations are the primary bottleneck in web apps. Mention requestAnimationFrame and passive scroll listeners. Note that for dynamic heights, you would maintain an array of cached coordinates, updating it dynamically as elements mount.",
    relatedQuestions: [207]
  },
  {
    id: 321,
    topic: "React Router",
    difficulty: "Advanced",
    question: "Design an enterprise-grade role-based authentication and navigation guard system in React Router v6.",
    shortAnswer: "A role-based route guard wraps protected routes with an AuthGuard component that checks authentication state and user roles against allowed routes, redirecting unauthenticated or unauthorized users dynamically using the Navigate component.",
    detailedAnswer: "In enterprise applications, client-side routing must be synchronized with access control policies. Using React Router v6, we compose nested layouts and route guards to enforce role policies.\n\nKey Concepts:\n1. **Context API Wrapper**: Keep authentication state (user info, tokens, roles) globally accessible via a `useAuth` hook.\n2. **Protected Layouts**: Create layout components that verify login states. If user is unauthorized, render `<Navigate to=\"/login\" state={{ from: location }} replace />`.\n3. **Role Enforcement**: Let the AuthGuard component accept an array of permitted roles (e.g. `allowedRoles={['Admin', 'Editor']}`). Match user role against this list; if unauthorized, redirect to an `/unauthorized` route.",
    codeExample: `import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

// AuthGuard component to wrap protected routes
export function RoleAuthGuard({ allowedRoles }) {
  const { user, isAuthenticated } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect to login but save the current location they tried to go to
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // Check user role permissions
  const hasPermission = user?.roles.some(role => allowedRoles.includes(role));

  if (!hasPermission) {
    return <Navigate to="/unauthorized" replace />;
  }

  // Render child routes if allowed
  return <Outlet />;
}

// Router configuration example:
// <Route element={<RoleAuthGuard allowedRoles={['Admin']} />}>
//   <Route path="/admin/dashboard" element={<AdminDashboard />} />
// </Route>`,
    interviewTip: "Interviewers want to see that you understand the UX flow. Highlight the use of `state={{ from: location }}` which allows redirecting the user back to the page they originally requested after a successful login. Discuss the safety warning: client-side routing is for UX; actual security must be enforced on the backend APIs.",
    relatedQuestions: [87, 89]
  },
  {
    id: 322,
    topic: "Internationalization",
    difficulty: "Advanced",
    question: "Implement a multi-tenant locale detection and dynamic lazy-loading translation bundler using React Intl.",
    shortAnswer: "A dynamic i18n system detects user locales via request headers, cookies, or browser language configurations, lazy loads the corresponding JSON translation bundle at runtime via dynamic imports, and wraps the application inside the IntlProvider with the loaded translations.",
    detailedAnswer: "Loading all translations (e.g., French, German, Japanese, Spanish) inside the main Javascript bundle severely bloats the package size. The solution is splitting translations into separate JSON chunk modules and loading them on demand.\n\nImplementation Steps:\n1. **Locale Detection**: Read locale preference from the browser settings (`navigator.language`), storage, or routing parameters (e.g., `/fr/dashboard`).\n2. **Dynamic Imports**: Create a helper function `loadLocaleData(locale)` that imports the locale file dynamically: `import('./locales/fr.json')`.\n3. **IntlProvider Integration**: Store the loaded translation messages in React state and feed them to `IntlProvider` once loaded.",
    codeExample: `import React, { useState, useEffect } from 'react';
import { IntlProvider } from 'react-intl';

// Dynamic locale loader
async function loadLocaleMessages(locale) {
  switch (locale) {
    case 'fr':
      return (await import('./translations/fr.json')).default;
    case 'es':
      return (await import('./translations/es.json')).default;
    default:
      return (await import('./translations/en.json')).default;
  }
}

export function I18nWrapper({ children }) {
  const [locale, setLocale] = useState('en');
  const [messages, setMessages] = useState(null);

  useEffect(() => {
    // Detect browser default language or use storage
    const detectedLocale = navigator.language.split('-')[0] || 'en';
    
    loadLocaleMessages(detectedLocale).then(msgs => {
      setLocale(detectedLocale);
      setMessages(msgs);
    });
  }, []);

  if (!messages) return <div>Loading translations...</div>;

  return (
    <IntlProvider locale={locale} messages={messages} defaultLocale="en">
      {children}
    </IntlProvider>
  );
}`,
    interviewTip: "Explain dynamic importing (`import()`) and code-splitting benefits. Proactively mention RTL (Right-to-Left) language handling (like Arabic/Hebrew) by dynamically changing the root document directionality (`document.dir = isRtl ? 'rtl' : 'ltr'`) which is crucial for accessibility in localization.",
    relatedQuestions: [91, 92]
  },
  {
    id: 323,
    topic: "React Testing",
    difficulty: "Advanced",
    question: "Design an integration testing architecture for a complex multi-step user onboarding flow using React Testing Library and MSW.",
    shortAnswer: "Integration testing for multi-step flows uses MSW (Mock Service Worker) to intercept network calls at the network layer, and React Testing Library to simulate natural user clicks and form entries, verifying navigation and data submissions dynamically.",
    detailedAnswer: "Onboarding flows require testing complex interactions like validation, network requests, and step navigation. Mocking HTTP libraries like Axios directly can leak mock implementation details. MSW resolves this by running a mock worker at the service worker layer, mimicking real server API endpoints.\n\nArchitecture Setup:\n1. **MSW Handlers**: Write mock network endpoints that return custom responses (e.g. `/api/register`).\n2. **Render Flow**: Render the main multi-step component wrapped in context providers.\n3. **User Event Simulation**: Use `userEvent` instead of `fireEvent` to click and type, mirroring real user behavior.\n4. **Asynchronous Assertions**: Use `findByText` or `waitFor` to assert that UI boundaries update as requests resolve.",
    codeExample: `import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import OnboardingFlow from './OnboardingFlow';

// Define MSW server to mock endpoints
const server = setupServer(
  rest.post('/api/onboard', (req, res, ctx) => {
    return res(ctx.status(200), ctx.json({ success: true }));
  })
);

beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

test('completes full onboarding form successfully', async () => {
  render(<OnboardingFlow />);
  const user = userEvent.setup();

  // Step 1: Account setup
  await user.type(screen.getByLabelText(/username/i), 'john_doe');
  await user.click(screen.getByRole('button', { name: /next/i }));

  // Step 2: Profile setup
  await user.type(screen.getByLabelText(/bio/i), 'Full-stack software developer');
  await user.click(screen.getByRole('button', { name: /submit/i }));

  // Verify success screen is displayed
  expect(await screen.findByText(/welcome onboard/i)).toBeInTheDocument();
});`,
    interviewTip: "Always recommend `userEvent` over `fireEvent` in React Testing Library because `userEvent` fires all browser events in the exact sequence a real user would (e.g. hover, focus, click, keyup/keydown). Emphasize that MSW makes integration tests resilient to backend endpoint refactoring.",
    relatedQuestions: [99, 101]
  },
  {
    id: 324,
    topic: "React Redux",
    difficulty: "Advanced",
    question: "Design an offline-first caching and sync queue system using Redux Toolkit Middlewares and RTK Query.",
    shortAnswer: "An offline-first system intercepts API calls when offline, caches results using storage sync, queues mutation requests in a Redux slice array, and replays them automatically using a custom middleware listener when network availability is restored.",
    detailedAnswer: "In unstable network environments, applications must remain usable. This requires caching fetched data locally and queueing mutations to execute later when connectivity is re-established.\n\nImplementation:\n1. **Cache Queries**: RTK Query automatically caches query data in the Redux store.\n2. **Network State Observer**: Listen to `navigator.onLine` and dispatch network state actions to a `network` Redux slice.\n3. **Queue Mutations**: If offline, block outgoing mutations, write the actions to an `offlineQueue` slice, and save the state to local storage.\n4. **Replay Listener**: A Redux middleware listens to network status change from offline to online, reads the queued mutations, and dispatches them sequentially.",
    codeExample: `import { createSlice } from '@reduxjs/toolkit';

const offlineSlice = createSlice({
  name: 'offline',
  initialState: {
    isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
    mutationQueue: []
  },
  reducers: {
    setNetworkStatus: (state, action) => {
      state.isOnline = action.payload;
    },
    queueOfflineAction: (state, action) => {
      state.mutationQueue.push(action.payload);
    },
    clearQueue: (state) => {
      state.mutationQueue = [];
    }
  }
});

// Middleware to sync queue when online
export const offlineSyncMiddleware = (store) => {
  if (typeof window !== 'undefined') {
    window.addEventListener('online', () => {
      store.dispatch(offlineSlice.actions.setNetworkStatus(true));
      const { offline } = store.getState();
      
      // Replay actions
      offline.mutationQueue.forEach(queuedAction => {
        store.dispatch(queuedAction);
      });
      store.dispatch(offlineSlice.actions.clearQueue());
    });
    
    window.addEventListener('offline', () => {
      store.dispatch(offlineSlice.actions.setNetworkStatus(false));
    });
  }
  return (next) => (action) => next(action);
};`,
    interviewTip: "Describe the idempotent API requirement: mutation operations must be safe to run multiple times because a client might lose connection *after* the request reached the server but before it received the response, potentially causing duplicates.",
    relatedQuestions: [104, 114]
  },
  {
    id: 325,
    topic: "React Native",
    difficulty: "Advanced",
    question: "Implement a high-performance native-thread virtualized list in React Native handling image caching and JS-bridge overhead limits.",
    shortAnswer: "High-performance React Native lists use FlashList or FlatList with optimized initialRenderCount, getItemLayout to avoid dynamic calculations, and cached image components like react-native-fast-image to skip JS-bridge serialization overhead.",
    detailedAnswer: "React Native lists can stutter if Javascript-to-Native thread serialization (the Bridge) gets overloaded. This happens when rendering complex lists or dynamically measuring image sizes.\n\nOptimizations:\n1. **`getItemLayout`**: Provide predefined heights for list items. This allows React Native to skip calculating layouts dynamically, dramatically improving scroll responsiveness.\n2. **`removeClippedSubviews`**: Set to true to unmount off-screen list components, freeing up native memory.\n3. **Fast Image Caching**: Use native image caching libraries which download, cache, and decode images directly on the native thread, bypassing JavaScript-to-Native image data serialization.",
    codeExample: `import React, { useCallback } from 'react';
import { FlatList, View, Text, StyleSheet } from 'react-native';
import FastImage from 'react-native-fast-image'; // Native cache image component

export function CachedList({ feedItems }) {
  const renderItem = useCallback(({ item }) => (
    <View style={styles.itemContainer}>
      <FastImage
        style={styles.image}
        source={{ uri: item.imageUrl, priority: FastImage.priority.normal }}
        resizeMode={FastImage.resizeMode.cover}
      />
      <Text style={styles.title}>{item.title}</Text>
    </View>
  ), []);

  const getItemLayout = useCallback((data, index) => ({
    length: 250, // Height of the item
    offset: 250 * index,
    index,
  }), []);

  return (
    <FlatList
      data={feedItems}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      getItemLayout={getItemLayout}
      removeClippedSubviews={true}
      maxToRenderPerBatch={10}
      windowSize={5}
    />
  );
}

const styles = StyleSheet.create({
  itemContainer: { height: 250, padding: 10 },
  image: { width: '100%', height: 180, borderRadius: 8 },
  title: { fontSize: 16, fontWeight: 'bold', marginTop: 5 }
});`,
    interviewTip: "Discuss the difference between the JS thread and the Native Main thread. Explain that layouts must run on UI threads. Point out that `useNativeDriver: true` should be enabled on all React Native animations to prevent bridge bottlenecks during scrolls.",
    relatedQuestions: [136, 137]
  },
  {
    id: 326,
    topic: "Libraries & Integration",
    difficulty: "Advanced",
    question: "Design a scalable dynamic CSS-in-JS design system using Styled Components with theme toggling and layout recalculation optimization.",
    shortAnswer: "A scalable Styled Components theme provider exposes a theme object containing CSS variables, styled via a ThemeProvider component. To avoid style recalculation performance bottlenecks, static styles are kept outside the styled components wrappers.",
    detailedAnswer: "Styled Components can experience performance drops if props change rapidly, as it triggers dynamic CSS generation and style injection on every render. Designing a scalable system requires minimizing runtime styled-class generation.\n\nSystem Design:\n1. **ThemeProvider**: Wrap the app inside `<ThemeProvider theme={currentTheme}>`.\n2. **CSS Custom Variables**: Instead of writing functions that dynamically resolve props on every CSS rule, map theme properties to CSS variables (e.g. `--primary-color`). Style updates then only change the variable values, skipping Styled Components recalculation.\n3. **Transient Props**: Prefix props with a `$` (e.g., `$active`) to prevent them from passing down and polluting native HTML elements.",
    codeExample: `import styled, { ThemeProvider, createGlobalStyle } from 'styled-components';
import { useState } from 'react';

const GlobalStyles = createGlobalStyle\`
  body {
    background-color: \${props => props.theme.background};
    color: \${props => props.theme.text};
    transition: background-color 0.3s, color 0.3s;
  }
\`;

const Card = styled.div\`
  padding: 20px;
  border-radius: 12px;
  background-color: \${props => props.theme.cardBg};
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  
  /* Use transient prop ($isHighlighted) */
  outline: \${props => props.$isHighlighted ? '2px solid #3b82f6' : 'none'};
\`;

const themes = {
  light: { background: '#f8fafc', text: '#0f172a', cardBg: '#ffffff' },
  dark: { background: '#090d16', text: '#f8fafc', cardBg: '#0f172a' }
};

export function ThemeApp() {
  const [themeMode, setThemeMode] = useState('dark');

  return (
    <ThemeProvider theme={themes[themeMode]}>
      <GlobalStyles />
      <Card $isHighlighted={true}>
        <h2>Scalable Theme Card</h2>
        <button onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}>
          Toggle Theme
        </button>
      </Card>
    </ThemeProvider>
  );
}`,
    interviewTip: "Stress that using transient props (prefixed with `$`) is crucial for clean code because standard props are serialized and passed down to the browser DOM, throwing DOM console warnings. Mention CSS variables as the best optimization for high-frequency updates.",
    relatedQuestions: [150, 151]
  },
  {
    id: 327,
    topic: "React Hooks",
    difficulty: "Advanced",
    question: "Design and implement a custom hook useLocalStorageState that handles SSR synchronization, memory leaks, and multiple tab updates.",
    shortAnswer: "A custom useLocalStorageState hook reads values from localStorage during hydration inside useEffect, uses a ref to store state callbacks, and listens to the storage event to sync changes across multiple browser tabs automatically.",
    detailedAnswer: "Writing state to localStorage has three main challenges:\n1. **SSR Hydration Mismatch**: Servers do not have `localStorage`. Initializing state from `localStorage` directly causes server/client HTML mismatches. State must initialize with a fallback and hydrate on mount inside `useEffect`.\n2. **Cross-Tab Sync**: If a user updates settings in one tab, other open tabs should sync state immediately. This is resolved by listening to the window's `storage` event.\n3. **Parsing Errors**: Malformed JSON strings must be caught inside try-catch to prevent application crashes.",
    codeExample: `import { useState, useEffect, useCallback, useRef } from 'react';

export function useLocalStorageState(key, defaultValue) {
  // Initialize with fallback to prevent SSR mismatches
  const [state, setState] = useState(defaultValue);
  const isMounted = useRef(false);

  // Sync state on client mount
  useEffect(() => {
    try {
      const storage = window.storage || window.localStorage;
      const item = storage.getItem(key);
      if (item) {
        setState(JSON.parse(item));
      }
    } catch (e) {
      console.error("Failed to read storage key:", key, e);
    }
    isMounted.current = true;
  }, [key]);

  // Set local storage value
  const setStoredState = useCallback((value) => {
    try {
      setState(prev => {
        const nextValue = typeof value === 'function' ? value(prev) : value;
        const storage = window.storage || window.localStorage;
        storage.setItem(key, JSON.stringify(nextValue));
        return nextValue;
      });
    } catch (e) {
      console.error("Failed to set storage key:", key, e);
    }
  }, [key]);

  // Sync cross-tab updates
  useEffect(() => {
    const handleStorageChange = (e) => {
      if (e.key === key) {
        try {
          setState(e.newValue ? JSON.parse(e.newValue) : defaultValue);
        } catch (err) {
          console.error(err);
        }
      }
    };
    
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [key, defaultValue]);

  return [state, setStoredState];
}`,
    interviewTip: "Focus on the SSR hydration mismatch explanation. Explain that if you read `localStorage` inside the hook's initializer, the server renders the fallback HTML while the client renders the stored HTML, triggering a React hydration mismatch error. The React 18+ way is using `useSyncExternalStore`.",
    relatedQuestions: [168, 170]
  },
  {
    id: 328,
    topic: "Miscellaneous",
    difficulty: "Advanced",
    question: "Design an optimized server rendering pipeline in Next.js App Router using dynamic streaming, layouts, and Suspense limits.",
    shortAnswer: "Next.js App Router uses Server Components by default to render content on the server, streaming dynamic components down as HTML chunks wrapped in Suspense boundaries to keep the main page interactive while async data resolves.",
    detailedAnswer: "Next.js App Router introduces hybrid rendering. Server Components are executed on the server, reducing the JavaScript bundle sent to the browser, while Client Components (marked with 'use client') handle interactivity.\n\nPipeline Optimization:\n1. **Dynamic Streaming**: Wrap slow, data-fetching components inside `<Suspense fallback={<LoadingSkeleton />}>`. The page skeleton is rendered immediately, and the data-dependent components stream in once ready.\n2. **Layout Segments**: Use nested layout structures (`layout.js`) to persist UI states (like navbars/sidebars), preventing recalculations and re-renders during routing.\n3. **Parallel Queries**: Fetch data concurrently using `Promise.all` inside Server Components to avoid serial request waterblocking.",
    codeExample: `import { Suspense } from 'react';

// Server Component (Default)
export default async function DashboardPage() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Analytics Panel</h1>
      
      {/* Slow loading components are streamed inside Suspense */}
      <Suspense fallback={<div className="h-40 bg-zinc-800 animate-pulse rounded-xl" />}>
        <SlowRevenueChart />
      </Suspense>
      
      <Suspense fallback={<div className="h-20 bg-zinc-800 animate-pulse rounded-xl" />}>
        <UserFeedbackList />
      </Suspense>
    </div>
  );
}

// Server Component fetching data
async function SlowRevenueChart() {
  const res = await fetch('https://api.example.com/revenue', { next: { revalidate: 3600 } });
  const data = await res.json();
  
  return (
    <div className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl">
      <h3>Revenue Chart</h3>
      <p>Data fetched entirely on the server: {data.total}</p>
    </div>
  );
}`,
    interviewTip: "Explain Server Components vs Client Components. Stress that Server Components cannot use hooks (like useState or useEffect) or browser APIs, but they can query databases and call files directly on the server, saving bundle size. A good senior candidate discusses progressive hydration.",
    relatedQuestions: [185, 239]
  }
];

const allQuestions = enrichedQuestions.concat(projectQuestions);

const outputDir = path.join(__dirname, 'src', 'app');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}
const outputPath = path.join(outputDir, 'questions.js');

const jsContent = `// Pre-parsed and enriched React Interview Questions & Answers (COMPLETE: 1-328)
export const QUESTIONS = ${JSON.stringify(allQuestions, null, 2)};
`;

fs.writeFileSync(outputPath, jsContent, 'utf-8');
console.log(`Successfully parsed and saved ${allQuestions.length} questions to ${outputPath}`);

