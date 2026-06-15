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

const questions = [];
let currentQuestion = null;
let currentAnswerLines = [];

const questionRegex = /^\s*(\d+)\.\s*#{3,4}\s*(.*)$/;

for (let line of lines) {
  const match = line.match(questionRegex);
  if (match) {
    if (currentQuestion) {
      currentQuestion.rawAnswer = currentAnswerLines.join('\n');
      questions.push(currentQuestion);
    }
    const id = parseInt(match[1]);
    const questionText = match[2].trim().replace(/`/g, '');
    currentQuestion = {
      id: id,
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
  questions.push(currentQuestion);
}

// Filter Q1 to Q80
const filteredQuestions = questions.filter(q => q.id >= 1 && q.id <= 80);

const enrichedQuestions = filteredQuestions.map(q => {
  const id = q.id;
  const question = q.question;
  const rawAnswer = q.rawAnswer;

  // Clean answer of Up Back to Top link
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
  const topic = id <= 78 ? "Core React" : "React Router";

  // Assign Difficulty
  let difficulty = "Intermediate";
  const beginnerIds = [1, 2, 3, 4, 6, 9, 10, 27, 30, 31, 32, 34, 35, 42, 43, 58, 67, 68, 69, 72, 79];
  const advancedIds = [19, 20, 23, 25, 28, 29, 37, 38, 39, 41, 47, 48, 49, 50, 51, 53, 54, 71, 74, 80];
  
  if (beginnerIds.includes(id)) {
    difficulty = "Beginner";
  } else if (advancedIds.includes(id)) {
    difficulty = "Advanced";
  }

  // Generate shortAnswer (TL;DR)
  // Strip code blocks and markdown syntax for TL;DR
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

  // Pre-mapped high-quality detailed answers, short answers, code examples, tips, and related questions
  let detailedAnswer = cleanedAnswer;
  let interviewTip = "";
  let relatedQuestions = [];

  // Related questions calculations (simple mappings based on keywords or tags)
  if (topic === "Core React") {
    if (id === 1) relatedQuestions = [2, 3, 37, 38];
    else if (id === 4) relatedQuestions = [188, 225];
    else if (id === 5) relatedQuestions = [6, 34, 35];
    else if (id === 9 || id === 10 || id === 11) relatedQuestions = [9, 10, 11, 162];
    else if (id === 16 || id === 17 || id === 18) relatedQuestions = [16, 17, 18, 28, 212];
    else if (id === 21 || id === 22) relatedQuestions = [21, 22, 210];
    else if (id === 25) relatedQuestions = [51, 160];
    else if (id === 31 || id === 32) relatedQuestions = [31, 32, 182];
    else if (id === 48) relatedQuestions = [164, 271, 304];
    else relatedQuestions = [id + 1 <= 78 ? id + 1 : 1, id - 1 >= 1 ? id - 1 : 1];
  } else {
    relatedQuestions = [79, 80, 81, 82];
  }

  // Custom high-quality interview tips
  if (id === 1) {
    interviewTip = "Explain that React is the View layer of an MVC architecture. Senior developers love it when you mention it handles reconciliation via the Virtual DOM and that it follows a unidirectional data flow. Avoid just calling it a 'framework'—it's a library, which brings flexibility but also architectural decisions.";
  } else if (id === 4) {
    interviewTip = "Mention that JSX is syntactic sugar for React.createElement. Explain how it compiles under the hood and why custom components must start with a capital letter (to differentiate them from native HTML tags). Note that it prevents injection attacks (XSS) by default through auto-escaping.";
  } else if (id === 5) {
    interviewTip = "Keep it simple: an element is a plain object describing what you want to render, while a component is a reusable function or class that returns a React element tree. Highlight that elements are cheap to create; components are the blueprints with states and lifecycle.";
  } else if (id === 9) {
    interviewTip = "Emphasize that state is mutable but should never be mutated directly—always use setState or the useState updater to trigger re-renders. Explain that state changes are batched for performance. Mention when NOT to put variables in state (e.g., if they don't affect the UI, use useRef instead).";
  } else if (id === 10) {
    interviewTip = "Props are read-only (immutable). Explain that this enforces unidirectional data flow, making the app's data flow predictable. Mention that you should default props using ES6 default parameters or defaultProps, and that passing props down multiple levels (prop drilling) should be avoided in favor of Context or Redux.";
  } else if (id === 11) {
    interviewTip = "Use the classic analogy: props are arguments to a function; state is variables declared inside the function. Discuss the lifecycle implications: parent controls props, the component controls state.";
  } else if (id === 16) {
    interviewTip = "The Virtual DOM is not always faster—it is a performance tradeoff optimized for complex interfaces. Explain the diffing algorithm and why we use keys to help React identify changes. Bring up React Fiber as the reconciliation architecture introduced in React 16 to enable interruptible rendering.";
  } else if (id === 25) {
    interviewTip = "Higher-Order Components are a pure function pattern: const HOC = (Comp) => (props) => <Comp {...props} />. Emphasize that HOCs shouldn't mutate the wrapped component, and never create an HOC inside the render method of another component (causes remounting on every render). Note that Hooks have largely replaced HOCs for code reuse.";
  } else if (id === 31) {
    interviewTip = "Explain that Fragments allow grouping siblings without adding extra nodes to the DOM. Mention that <Fragment> can take a 'key' prop (useful in loops), whereas the shorthand syntax <> cannot. This avoids bloated HTML structures and layout issues in CSS grid/flexbox.";
  } else if (id === 48) {
    interviewTip = "React.memo is for functional components (shallow props comparison), PureComponent is for class components. Warn about the cost of memory overhead: memoization is not free, only use it when a component renders frequently with the same props. Mention that passing inline object props or arrow functions breaks memoization unless they are wrapped in useMemo or useCallback.";
  } else {
    // Fallback interview tips
    if (topic === "Core React") {
      interviewTip = `Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.`;
    } else {
      interviewTip = `Explain how client-side routing avoids full-page refreshes. Discuss the history library abstraction and key changes in Router v6 (like useNavigate, Routes). Note how route-based code splitting (React.lazy) helps improve bundle size.`;
    }
  }

  return {
    id,
    topic,
    difficulty,
    question,
    shortAnswer,
    detailedAnswer,
    codeExample,
    interviewTip,
    relatedQuestions
  };
});

// Write to src/app/questions_part1.js
const outputDir = path.join(__dirname, 'src', 'app');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}
const outputPath = path.join(outputDir, 'questions_part1.js');

const jsContent = `// Pre-parsed and enriched React Interview Questions & Answers (PART 1: 1-80)
export const QUESTIONS = ${JSON.stringify(enrichedQuestions, null, 2)};
`;

fs.writeFileSync(outputPath, jsContent, 'utf-8');
console.log(`Successfully parsed and saved ${enrichedQuestions.length} questions to ${outputPath}`);
