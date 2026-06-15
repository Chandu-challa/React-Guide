// Pre-parsed and enriched React Interview Questions & Answers (PART 1: 1-80)
export const QUESTIONS = [
  {
    "id": 1,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What is React?",
    "shortAnswer": "React (aka React.js or ReactJS) is an opensource frontend JavaScript library for building user interfaces based on components. It's used for handling the view layer in web and mobile applications, ...",
    "detailedAnswer": "React (aka React.js or ReactJS) is an **open-source front-end JavaScript library** for building user interfaces based on components. It's used for handling the view layer in web and mobile applications, and allows developers to create reusable UI components and manage the state of those components efficiently.\n\n    React was created by [Jordan Walke](https://github.com/jordwalke), a software engineer at Facebook (now Meta). It was first deployed on Facebook's News Feed in 2011 and on Instagram in 2012. The library was open-sourced in May 2013 and has since become one of the most popular JavaScript libraries for building modern user interfaces.",
    "codeExample": "",
    "interviewTip": "Explain that React is the View layer of an MVC architecture. Senior developers love it when you mention it handles reconciliation via the Virtual DOM and that it follows a unidirectional data flow. Avoid just calling it a 'framework'—it's a library, which brings flexibility but also architectural decisions.",
    "relatedQuestions": [
      2,
      3,
      37,
      38
    ]
  },
  {
    "id": 2,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What is the history behind React evolution?",
    "shortAnswer": "The history of ReactJS started in 2010 with the creation of XHP. XHP is a PHP extension which improved the syntax of the language such that XML document fragments become valid PHP expressions and t...",
    "detailedAnswer": "The history of ReactJS started in 2010 with the creation of **XHP**. XHP is a PHP extension which improved the syntax of the language such that XML document fragments become valid PHP expressions and the primary purpose was used to create custom and reusable HTML elements.\n\n       The main principle of this extension was to make front-end code easier to understand and to help avoid cross-site scripting attacks. The project was successful to prevent the malicious content submitted by the scrubbing user.\n\n       But there was a different problem with XHP in which dynamic web applications require many roundtrips to the server, and XHP did not solve this problem. Also, the whole UI was re-rendered for small change in the application. Later, the initial prototype of React is created with the name **FaxJ** by Jordan inspired from XHP. Finally after sometime React has been introduced as a new library into JavaScript world.\n\n       <details>\n           <summary><b>See deep-dive answer</b></summary>\n           The evolution of React has a fascinating history that spans over a decade:\n    \n       **2010-2011: The Origins**\n       - The journey began with **XHP**, a PHP extension created at Facebook that allowed HTML components to be used in PHP code\n       - XHP improved front-end code readability and helped prevent cross-site scripting (XSS) attacks\n       - However, XHP had limitations with dynamic web applications, requiring frequent server roundtrips and complete UI re-renders for small changes\n\n       **2011-2012: Early Development**\n       - Jordan Walke created the first prototype called **FaxJS** (later renamed to React), inspired by XHP's component model\n       - The key innovation was bringing XHP's component model to JavaScript with performance improvements\n       - React introduced the Virtual DOM concept to solve the performance issues of full page re-renders\n       - First deployed internally on Facebook's News Feed in 2011 and Instagram in 2012\n\n       **2013: Public Release**\n       - React was officially open-sourced at JSConf US in May 2013\n       - Initial public reception was mixed, with some developers skeptical about the JSX syntax and the approach of mixing markup with JavaScript\n\n       **2014-2015: Growing Adoption**\n       - React Native was announced in 2015, extending React's paradigm to mobile app development\n       - The ecosystem began to grow with tools like Redux for state management\n       - Companies beyond Facebook began adopting React for production applications\n\n       **2016-2018: Maturation**\n       - React 16 (\"Fiber\") was released in 2017 with a complete rewrite of the core architecture\n       - Introduction of new features like Error Boundaries, Portals, and improved server-side rendering\n       - React 16.3 introduced the Context API for easier state management\n\n       **2019-Present: Modern React**\n       - React Hooks were introduced in React 16.8 (February 2019), revolutionizing state management in functional components\n       - React 17 (October 2020) focused on making React upgrades easier\n       - React 18 (March 2022) introduced concurrent rendering and automatic batching\n       - React continues to evolve with Server Components, the new React compiler (React Forget), and other performance improvements\n       </details>\n\n       **Note:** JSX, React's syntax extension, was indeed inspired by XHP's approach of embedding XML-like syntax in code.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      3,
      1
    ]
  },
  {
    "id": 3,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What are the major features of React?",
    "shortAnswer": "React offers a powerful set of features that have made it one of the most popular JavaScript libraries for building user interfaces: Core Features: ComponentBased Architecture: React applications a...",
    "detailedAnswer": "React offers a powerful set of features that have made it one of the most popular JavaScript libraries for building user interfaces:\n\n    **Core Features:**\n\n    - **Component-Based Architecture**: React applications are built using components - independent, reusable pieces of code that return HTML via a render function. This modular approach enables better code organization, reusability, and maintenance.\n\n    - **Virtual DOM**: React creates an in-memory data structure cache, computes the resulting differences, and efficiently updates only the changed parts in the browser DOM. This approach significantly improves performance compared to direct DOM manipulation.\n\n    - **JSX (JavaScript XML)**: A syntax extension that allows writing HTML-like code in JavaScript. JSX makes the code more readable and expressive while providing the full power of JavaScript.\n\n    - **Unidirectional Data Flow**: React follows a one-way data binding model where data flows from parent to child components. This makes the code more predictable and easier to debug.\n\n    - **Declarative UI**: React allows you to describe what your UI should look like for a given state, and it handles the DOM updates when the underlying data changes.\n\n    **Advanced Features:**\n\n    - **React Hooks**: Introduced in React 16.8, hooks allow using state and other React features in functional components without writing classes.\n\n    - **Context API**: Provides a way to share values between components without explicitly passing props through every level of the component tree.\n\n    - **Error Boundaries**: Components that catch JavaScript errors anywhere in their child component tree and display fallback UI instead of crashing.\n\n    - **Server-Side Rendering (SSR)**: Enables rendering React components on the server before sending HTML to the client, improving performance and SEO.\n\n    - **Concurrent Mode**: A set of new features (in development) that help React apps stay responsive and gracefully adjust to the user's device capabilities and network speed.\n\n    - **React Server Components**: A new feature that allows components to be rendered entirely on the server, reducing bundle size and improving performance.\n\n    - **Suspense**: A feature that lets your components \"wait\" for something before rendering, supporting code-splitting and data fetching with cleaner code.\n\n    These features collectively make React powerful for building everything from small widgets to complex, large-scale web applications.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      4,
      2
    ]
  },
  {
    "id": 4,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What is JSX?",
    "shortAnswer": "JSX stands for JavaScript XML and it is an XMLlike syntax extension to ECMAScript. Basically it just provides the syntactic sugar for the React.createElement(type, props, ...children) function, giv...",
    "detailedAnswer": "_JSX_ stands for _JavaScript XML_ and it is an XML-like syntax extension to ECMAScript. Basically it just provides the syntactic sugar for the `React.createElement(type, props, ...children)` function, giving us expressiveness of JavaScript along with HTML like template syntax.\n\n    In the example below, the text inside `<h1>` tag is returned as JavaScript function to the render function.\n\n    ```jsx harmony\n    export default function App() {\n      return <h1 className=\"greeting\">{\"Hello, this is a JSX Code!\"}</h1>;\n    }\n    ```\n\n    If you don't use JSX syntax then the respective JavaScript code should be written as below,\n\n    ```javascript\n    import { createElement } from \"react\";\n\n    export default function App() {\n      return createElement(\n        \"h1\",\n        { className: \"greeting\" },\n        \"Hello, this is a JSX Code!\"\n      );\n    }\n    ```\n\n     <details><summary><b>See Class</b></summary>\n     <p>\n\n    ```jsx harmony\n    class App extends React.Component {\n      render() {\n        return <h1 className=\"greeting\">{\"Hello, this is a JSX Code!\"}</h1>;\n      }\n    }\n    ```\n\n     </p>\n     </details>\n\n    **Note:** JSX is stricter than HTML",
    "codeExample": "",
    "interviewTip": "Mention that JSX is syntactic sugar for React.createElement. Explain how it compiles under the hood and why custom components must start with a capital letter (to differentiate them from native HTML tags). Note that it prevents injection attacks (XSS) by default through auto-escaping.",
    "relatedQuestions": [
      188,
      225
    ]
  },
  {
    "id": 5,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the difference between an Element and a Component?",
    "shortAnswer": "Element: A React Element is a plain JavaScript object that describes what you want to see on the UI. It represents a DOM node or a component at a specific point in time.",
    "detailedAnswer": "**Element:**\n      - A React **Element** is a plain JavaScript object that describes what you want to see on the UI. It represents a DOM node or a component at a specific point in time. \n      - Elements are immutable: once created, you cannot change their properties. Instead, you create new elements to reflect updates.\n      - Elements can be nested within other elements through their `props`.\n      - Creating an element is a fast, lightweight operation—it does **not** create any actual DOM nodes or render anything to the screen directly.\n\n        **Example (without JSX):**\n        ```js\n        const element = React.createElement(\"button\", { id: \"login-btn\" }, \"Login\");\n        ```\n\n        **Equivalent JSX syntax:**\n        ```jsx\n        <button id=\"login-btn\">Login</button>\n        ```\n\n        **The object returned by `React.createElement`:**\n        ```js\n        {\n          type: 'button',\n          props: {\n            id: 'login-btn',\n            children: 'Login'\n          }\n        }\n        ```\n        Elements are then passed to the React DOM renderer (e.g., `ReactDOM.render()`), which translates them to actual DOM nodes.\n\n        ---\n\n      **Component:**\n      - A **Component** is a function or class that returns an element (or a tree of elements) to describe part of the UI. Components can accept inputs (called **props**) and manage their own state (in case of class or function components with hooks).\n      - Components allow you to split the UI into independent, reusable pieces, each isolated and composable.\n      - You can define a component using a function or a class:\n\n        **Example (Function Component with JSX):**\n        ```jsx\n        const Button = ({ handleLogin }) => (\n          <button id=\"login-btn\" onClick={handleLogin}>\n            Login\n          </button>\n        );\n        ```\n\n        When JSX is compiled, it's transformed into a tree of `React.createElement` calls:\n\n        ```js\n        const Button = ({ handleLogin }) =>\n          React.createElement(\n            \"button\",\n            { id: \"login-btn\", onClick: handleLogin },\n            \"Login\"\n          );\n        ```\n\n        ---\n\n      **In summary:**\n      - **Elements** are the smallest building blocks in React—objects that describe what you want to see.\n      - **Components** are functions or classes that return elements and encapsulate logic, structure, and behavior for parts of your UI.\n\n       > Think of **elements** as the instructions for creating UI, and **components** as reusable blueprints that combine logic and structure to generate those instructions.",
    "codeExample": "",
    "interviewTip": "Keep it simple: an element is a plain object describing what you want to render, while a component is a reusable function or class that returns a React element tree. Highlight that elements are cheap to create; components are the blueprints with states and lifecycle.",
    "relatedQuestions": [
      6,
      34,
      35
    ]
  },
  {
    "id": 6,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How to create components in React?",
    "shortAnswer": "Components are the building blocks of creating User Interfaces(UI) in React. There are two possible ways to create a component.",
    "detailedAnswer": "Components are the building blocks of creating User Interfaces(UI) in React. There are two possible ways to create a component.\n\n    1. **Function Components:** This is the simplest way to create a component. Those are pure JavaScript functions that accept props object as the one and only one parameter and return React elements to render the output:\n\n       ```jsx harmony\n       function Greeting({ message }) {\n         return <h1>{`Hello, ${message}`}</h1>;\n       }\n       ```\n\n    2. **Class Components:** You can also use ES6 class to define a component. The above function component can be written as a class component:\n\n       ```jsx harmony\n       class Greeting extends React.Component {\n         render() {\n           return <h1>{`Hello, ${this.props.message}`}</h1>;\n         }\n       }\n       ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      7,
      5
    ]
  },
  {
    "id": 7,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "When to use a Class Component over a Function Component?",
    "shortAnswer": "After the addition of Hooks(i.e. React 16.8 onwards) it is always recommended to use Function components over Class components in React.",
    "detailedAnswer": "After the addition of Hooks(i.e. React 16.8 onwards) it is always recommended to use Function components over Class components in React. Because you could use state, lifecycle methods and other features that were only available in class component present in function component too.\n\n    But even there are two reasons to use Class components over Function components.\n\n    1. If you need a React functionality whose Function component equivalent is not present yet, like Error Boundaries.\n    2. In older versions, If the component needs _state or lifecycle methods_ then you need to use class component.\n\n    So the summary to this question is as follows:\n\n    **Use Function Components:**\n\n    - If you don't need state or lifecycle methods, and your component is purely presentational.\n    - For simplicity, readability, and modern code practices, especially with the use of React Hooks for state and side effects.\n\n    **Use Class Components:**\n\n    - If you need to manage state or use lifecycle methods.\n    - In scenarios where backward compatibility or integration with older code is necessary.\n\n    **Note:** You can also use reusable [react error boundary](https://github.com/bvaughn/react-error-boundary) third-party component without writing any class. i.e, No need to use class components for Error boundaries.\n\n    The usage of Error boundaries from the above library is quite straight forward.\n\n    > **_Note when using react-error-boundary:_** ErrorBoundary is a client component. You can only pass props to it that are serializable or use it in files that have a `\"use client\";` directive.\n\n    ```jsx\n    \"use client\";\n\n    import { ErrorBoundary } from \"react-error-boundary\";\n\n    <ErrorBoundary fallback={<div>Something went wrong</div>}>\n      <ExampleApplication />\n    </ErrorBoundary>;\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      8,
      6
    ]
  },
  {
    "id": 8,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are Pure Components?",
    "shortAnswer": "Pure components are the components which render the same output for the same state and props. In function components, you can achieve these pure components through memoized React.memo() API wrappin...",
    "detailedAnswer": "Pure components are the components which render the same output for the same state and props. In function components, you can achieve these pure components through memoized `React.memo()` API wrapping around the component. This API prevents unnecessary re-renders by comparing the previous props and new props using shallow comparison. So it will be helpful for performance optimizations.\n\n    But at the same time, it won't compare the previous state with the current state because function component itself prevents the unnecessary rendering by default when you set the same state again.\n\n    The syntactic representation of memoized components looks like below,\n\n    ```jsx\n    const MemoizedComponent = memo(SomeComponent, arePropsEqual?);\n    ```\n\n    Below is the example of how child component(i.e., EmployeeProfile) prevents re-renders for the same props passed by parent component(i.e.,EmployeeRegForm).\n\n    ```jsx\n    import { memo, useState } from \"react\";\n\n    const EmployeeProfile = memo(function EmployeeProfile({ name, email }) {\n      return (\n        <>\n          <p>Name:{name}</p>\n          <p>Email: {email}</p>\n        </>\n      );\n    });\n    export default function EmployeeRegForm() {\n      const [name, setName] = useState(\"\");\n      const [email, setEmail] = useState(\"\");\n      return (\n        <>\n          <label>\n            Name:{\" \"}\n            <input value={name} onChange={(e) => setName(e.target.value)} />\n          </label>\n          <label>\n            Email:{\" \"}\n            <input value={email} onChange={(e) => setEmail(e.target.value)} />\n          </label>\n          <hr />\n          <EmployeeProfile name={name} />\n        </>\n      );\n    }\n    ```\n\n    In the above code, the email prop has not been passed to child component. So there won't be any re-renders for email prop change.\n\n    In class components, the components extending _`React.PureComponent`_ instead of _`React.Component`_ become the pure components. When props or state changes, _PureComponent_ will do a shallow comparison on both props and state by invoking `shouldComponentUpdate()` lifecycle method.\n\n    **Note:** `React.memo()` is a higher-order component.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      9,
      7
    ]
  },
  {
    "id": 9,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What is state in React?",
    "shortAnswer": "State of a component is an object that holds some information that may change over the lifetime of the component. The important point is whenever the state object changes, the component rerenders.",
    "detailedAnswer": "_State_ of a component is an object that holds some information that may change over the lifetime of the component. The important point is whenever the state object changes, the component re-renders. It is always recommended to make our state as simple as possible and minimize the number of stateful components.\n\n    ![state](images/state.jpg)\n\n    Let's take an example of **User** component with `message` state. Here, **useState** hook has been used to add state to the User component and it returns an array with current state and function to update it.\n\n    ```jsx harmony\n    import { useState } from \"react\";\n\n    function User() {\n      const [message, setMessage] = useState(\"Welcome to React world\");\n\n      return (\n        <div>\n          <h1>{message}</h1>\n        </div>\n      );\n    }\n    ```\n\n    Whenever React calls your component or access `useState` hook, it gives you a snapshot of the state for that particular render.\n\n    <details><summary><b>See Class</b></summary>\n    <p>\n\n    ```jsx harmony\n    import React from \"react\";\n    class User extends React.Component {\n      constructor(props) {\n        super(props);\n\n        this.state = {\n          message: \"Welcome to React world\",\n        };\n      }\n\n      render() {\n        return (\n          <div>\n            <h1>{this.state.message}</h1>\n          </div>\n        );\n      }\n    }\n    ```\n\n    </p>\n    </details>\n\n    State is similar to props, but it is private and fully controlled by the component ,i.e., it is not accessible to any other component till the owner component decides to pass it.",
    "codeExample": "",
    "interviewTip": "Emphasize that state is mutable but should never be mutated directly—always use setState or the useState updater to trigger re-renders. Explain that state changes are batched for performance. Mention when NOT to put variables in state (e.g., if they don't affect the UI, use useRef instead).",
    "relatedQuestions": [
      9,
      10,
      11,
      162
    ]
  },
  {
    "id": 10,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What are props in React?",
    "shortAnswer": "Props are inputs to components. They are single values or objects containing a set of values that are passed to components on creation similar to HTMLtag attributes.",
    "detailedAnswer": "_Props_ are inputs to components. They are single values or objects containing a set of values that are passed to components on creation similar to HTML-tag attributes. Here, the data is passed down from a parent component to a child component.\n\n    The primary purpose of props in React is to provide following component functionality:\n\n    1. Pass custom data to your component.\n    2. Trigger state changes.\n    3. Use via `this.props.reactProp` inside component's `render()` method.\n\n    For example, let us create an element with `reactProp` property:\n\n    ```jsx harmony\n    <Element reactProp={\"1\"} />\n    ```\n\n    This `reactProp` (or whatever you came up with) attribute name then becomes a property attached to React's native props object which originally already exists on all components created using React library.\n\n    ```jsx harmony\n    props.reactProp;\n    ```\n\n    For example, the usage of props in function component looks like below:\n\n    ```jsx\n    import React from \"react\";\n    import ReactDOM from \"react-dom\";\n\n    const ChildComponent = (props) => {\n      return (\n        <div>\n          <p>{props.name}</p>\n          <p>{props.age}</p>\n          <p>{props.gender}</p>\n        </div>\n      );\n    };\n\n    const ParentComponent = () => {\n      return (\n        <div>\n          <ChildComponent name=\"John\" age=\"30\" gender=\"male\" />\n          <ChildComponent name=\"Mary\" age=\"25\" geneder=\"female\" />\n        </div>\n      );\n    };\n    ```\n\nThe properties from props object can be accessed directly using destructing feature from ES6 (ECMAScript 2015). It is also possible to fallback to default value when the prop value is not specified. The above child component can be simplified like below.\n\n```jsx harmony\nconst ChildComponent = ({ name, age, gender = \"male\" }) => {\n  return (\n    <div>\n      <p>{name}</p>\n      <p>{age}</p>\n      <p>{gender}</p>\n    </div>\n  );\n};\n```\n\n**Note:** The default value won't be used if you pass `null` or `0` value. i.e, default value is only used if the prop value is missed or `undefined` value has been passed.\n\n  <details><summary><b>See Class</b></summary>\n     The Props accessed in Class Based Component as below\n\n```jsx\nimport React from \"react\";\nimport ReactDOM from \"react-dom\";\n\nclass ChildComponent extends React.Component {\n  render() {\n    return (\n      <div>\n        <p>{this.props.name}</p>\n        <p>{this.props.age}</p>\n        <p>{this.props.gender}</p>\n      </div>\n    );\n  }\n}\n\nclass ParentComponent extends React.Component {\n  render() {\n    return (\n      <div>\n        <ChildComponent name=\"John\" age=\"30\" gender=\"male\" />\n        <ChildComponent name=\"Mary\" age=\"25\" gender=\"female\" />\n      </div>\n    );\n  }\n}\n```\n\n  </details>",
    "codeExample": "This `reactProp` (or whatever you came up with) attribute name then becomes a property attached to React's native props object which originally already exists on all components created using React library.\n\n    ```jsx harmony\n    props.reactProp;\n    ```\n\n    For example, the usage of props in function component looks like below:\n\n    ```jsx\n    import React from \"react\";\n    import ReactDOM from \"react-dom\";\n\n    const ChildComponent = (props) => {\n      return (\n        <div>\n          <p>{props.name}</p>\n          <p>{props.age}</p>\n          <p>{props.gender}</p>\n        </div>\n      );\n    };\n\n    const ParentComponent = () => {\n      return (\n        <div>\n          <ChildComponent name=\"John\" age=\"30\" gender=\"male\" />\n          <ChildComponent name=\"Mary\" age=\"25\" geneder=\"female\" />\n        </div>\n      );\n    };\n    ```\n\nThe properties from props object can be accessed directly using destructing feature from ES6 (ECMAScript 2015). It is also possible to fallback to default value when the prop value is not specified. The above child component can be simplified like below.",
    "interviewTip": "Props are read-only (immutable). Explain that this enforces unidirectional data flow, making the app's data flow predictable. Mention that you should default props using ES6 default parameters or defaultProps, and that passing props down multiple levels (prop drilling) should be avoided in favor of Context or Redux.",
    "relatedQuestions": [
      9,
      10,
      11,
      162
    ]
  },
  {
    "id": 11,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the difference between state and props?",
    "shortAnswer": "In React, both state and props are plain JavaScript objects, but they serve different purposes and have distinct behaviors: State Definition: State is a data structure that is managed within a comp...",
    "detailedAnswer": "In React, both **state** and **props** are plain JavaScript objects, but they serve different purposes and have distinct behaviors:\n\n    ### State\n    - **Definition:**  \n      State is a data structure that is managed within a component. It represents information that can change over the lifetime of the component.\n    - **Mutability:**  \n      State is mutable, meaning it can be changed using the setter function (`setState` in class components or the updater function from `useState` in functional components).\n    - **Scope:**  \n      State is local to the component where it is defined. Only that component can modify its own state.\n    - **Usage:**  \n      State is typically used for data that needs to change in response to user actions, network responses, or other dynamic events.\n    - **Re-rendering:**  \n      Updating the state triggers a re-render of the component and its descendants.\n\n    ### Props\n    - **Definition:**  \n      Props (short for “properties”) are inputs to a component, provided by its parent component.\n    - **Mutability:**  \n      Props are read-only. A component cannot modify its own props; they are immutable from the component’s perspective.\n    - **Scope:**  \n      Props are used to pass data and event handlers down the component tree, enabling parent components to configure or communicate with their children.\n    - **Usage:**  \n      Props are commonly used to make components reusable and configurable. They allow the same component to be rendered with different data or behavior.\n    - **Analogy:**  \n      Think of props as arguments to a function, whereas state is like variables declared inside the function.\n\n    ### Summary Table\n\n    | Feature   | State                               | Props                             |\n    |-----------|-------------------------------------|-----------------------------------|\n    | Managed by| The component itself                | Parent component                  |\n    | Mutable   | Yes                                 | No (read-only)                    |\n    | Scope     | Local to the component              | Passed from parent to child       |\n    | Usage     | Manage dynamic data and UI changes  | Configure and customize component |\n    | Update    | Using setState/useState             | Cannot be updated by the component|\n\n    ---",
    "codeExample": "",
    "interviewTip": "Use the classic analogy: props are arguments to a function; state is variables declared inside the function. Discuss the lifecycle implications: parent controls props, the component controls state.",
    "relatedQuestions": [
      9,
      10,
      11,
      162
    ]
  },
  {
    "id": 12,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the difference between HTML and React event handling?",
    "shortAnswer": "Below are some of the main differences between HTML and React event handling, 1. In HTML, the event name usually represents in lowercase as a convention: Whereas in React it follows camelCase conve...",
    "detailedAnswer": "Below are some of the main differences between HTML and React event handling,\n\n    1. In HTML, the event name usually represents in _lowercase_ as a convention:\n\n       ```html\n       <button onclick=\"activateLasers()\"></button>\n       ```\n\n       Whereas in React it follows _camelCase_ convention:\n\n       ```jsx harmony\n       <button onClick={activateLasers}>\n       ```\n\n    2. In HTML, you can return `false` to prevent default behavior:\n\n       ```html\n       <a\n         href=\"#\"\n         onclick='console.log(\"The link was clicked.\"); return false;'\n       />\n       ```\n\n       Whereas in React you must call `preventDefault()` explicitly:\n\n       ```javascript\n       function handleClick(event) {\n         event.preventDefault();\n         console.log(\"The link was clicked.\");\n       }\n       ```\n\n    3. In HTML, you need to invoke the function by appending `()`\n       Whereas in react you should not append `()` with the function name. (refer \"activateLasers\" function in the first point for example)",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      13,
      11
    ]
  },
  {
    "id": 13,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are synthetic events in React?",
    "shortAnswer": "SyntheticEvent is a crossbrowser wrapper around the browser's native event. Its API is same as the browser's native event, including stopPropagation() and preventDefault(), except the events work i...",
    "detailedAnswer": "`SyntheticEvent` is a cross-browser wrapper around the browser's native event. Its API is same as the browser's native event, including `stopPropagation()` and `preventDefault()`, except the events work identically across all browsers. The native events can be accessed directly from synthetic events using `nativeEvent` attribute.\n\n    Let's take an example of `BookStore` title search component with the ability to get all native event properties\n\n    ```js\n    function BookStore() {\n      function handleTitleChange(e) {\n        console.log(\"The new title is:\", e.target.value);\n        console.log('Synthetic event:', e); // React SyntheticEvent\n        console.log('Native event:', e.nativeEvent); // Browser native event\n        e.stopPropagation();\n        e.preventDefault();\n      }\n\n      return <input name=\"title\" onChange={handleTitleChange} />;\n    }\n    ```\n    \n    List of common synthetic events are:\n\n    *   `onClick`\n    *   `onChange`\n    *   `onSubmit`\n    *   `onKeyDown`, `onKeyUp`\n    *   `onFocus`, `onBlur`\n    *   `onMouseEnter`, `onMouseLeave`\n    *   `onTouchStart`, `onTouchEnd`",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      14,
      12
    ]
  },
  {
    "id": 14,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are inline conditional expressions?",
    "shortAnswer": "You can use either if statements or ternary expressions which are available in JS(and JSX in React) to conditionally execute or render expressions. Apart from these approaches, you can also embed a...",
    "detailedAnswer": "You can use either _if statements_ or _ternary expressions_ which are available in JS(and JSX in React) to conditionally execute or render expressions. Apart from these approaches, you can also embed any expressions in JSX by wrapping them in curly braces and then followed by JS logical operator `&&`. It is helpful to render elements conditionally within a single line and commonly used for concise logic, especially in JSX rendering.\n\n    ```jsx harmony\n    <h1>Hello!</h1>;\n    {\n      messages.length > 0 && !isLogin ? (\n        <h2>You have {messages.length} unread messages.</h2>\n      ) : (\n        <h2>You don't have unread messages.</h2>\n      );\n    }\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      15,
      13
    ]
  },
  {
    "id": 15,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is \"key\" prop and what is the benefit of using it in arrays of elements?",
    "shortAnswer": "A key is a special attribute you should include when mapping over arrays to render data. Key prop helps React identify which items have changed, are added, or are removed.",
    "detailedAnswer": "A `key` is a special attribute you **should** include when mapping over arrays to render data. _Key_ prop helps React identify which items have changed, are added, or are removed.\n\n    Keys should be unique among its siblings. Most often we use ID from our data as _key_:\n\n    ```jsx harmony\n    const todoItems = todos.map((todo) => <li key={todo.id}>{todo.text}</li>);\n    ```\n\n    When you don't have stable IDs for rendered items, you may use the item _index_ as a _key_ as a last resort:\n\n    ```jsx harmony\n    const todoItems = todos.map((todo, index) => (\n      <li key={index}>{todo.text}</li>\n    ));\n    ```\n    **Benefits of key:**\n      *   Enables React to **efficiently update and re-render** components.\n      *   Prevents unnecessary re-renders by **reusing** components when possible.\n      *   Helps **maintain internal state** of list items correctly.\n\n    **Note:**\n\n    1. Using _indexes_ for _keys_ is **not recommended** if the order of items may change. This can negatively impact performance and may cause issues with component state.\n    2. If you extract list item as separate component then apply _keys_ on list component instead of `li` tag.\n    3. There will be a warning message in the console if the `key` prop is not present on list items.\n    4. The key attribute accepts either string or number and internally convert it as string type.\n    5. Don't generate the key on the fly something like `key={Math.random()}`. Because the keys will never match up between re-renders and DOM created everytime.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      16,
      14
    ]
  },
  {
    "id": 16,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is Virtual DOM?",
    "shortAnswer": "The Virtual DOM (VDOM) is a lightweight, inmemory representation of Real DOM used by libraries like React to optimize UI rendering. The representation of a UI is kept in memory and synced with the ...",
    "detailedAnswer": "The _Virtual DOM_ (VDOM) is a lightweight, in-memory representation of _Real DOM_ used by libraries like React to optimize UI rendering. The representation of a UI is kept in memory and synced with the \"real\" DOM. It's a step that happens between the render function being called and the displaying of elements on the screen. This entire process is called _reconciliation_.",
    "codeExample": "",
    "interviewTip": "The Virtual DOM is not always faster—it is a performance tradeoff optimized for complex interfaces. Explain the diffing algorithm and why we use keys to help React identify changes. Bring up React Fiber as the reconciliation architecture introduced in React 16 to enable interruptible rendering.",
    "relatedQuestions": [
      16,
      17,
      18,
      28,
      212
    ]
  },
  {
    "id": 17,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How Virtual DOM works?",
    "shortAnswer": "The Virtual DOM works in five simple steps. 1.",
    "detailedAnswer": "The _Virtual DOM_ works in five simple steps.\n\n    **1. Initial Render**  \n        When a UI component renders for the first time, it returns JSX. React uses this structure to create a Virtual DOM tree, which is a lightweight copy of the actual DOM. This Virtual DOM is then used to build and render the Real DOM in the browser.\n\n    **2. State or Props Change**  \n        When the component's state or props change, React creates a new Virtual DOM reflecting the updated UI. However, it doesn't immediately update the Real DOM; instead, it works in memory to prepare for an efficient update.\n               \n      ![vdom](images/vdom1.png)\n\n    **3. Diffing Algorithm**  \n        React then compares the new Virtual DOM with the previous one using a process called diffing. It determines what has changed between the two versions and identifies the minimal set of updates needed.\n       \n       ![vdom2](images/vdom2.png)  \n\n    **4. Reconciliation**  \n        Based on the diffing results, React decides which parts of the Real DOM should be updated. It avoids re-rendering the entire DOM and instead updates only the elements that actually changed.\n        \n       ![vdom3](images/vdom3.png)\n\n    **5. Efficient DOM Updates**  \n        This entire process—working with the Virtual DOM, diffing, and selective updating—makes the UI rendering much faster and more efficient than manipulating the Real DOM directly.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      16,
      17,
      18,
      28,
      212
    ]
  },
  {
    "id": 18,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the difference between Shadow DOM and Virtual DOM?",
    "shortAnswer": "The Shadow DOM is a browser technology designed primarily for scoping variables and CSS in web components. The Virtual DOM is a concept implemented by libraries in JavaScript on top of browser APIs.",
    "detailedAnswer": "The _Shadow DOM_ is a browser technology designed primarily for scoping variables and CSS in _web components_. The _Virtual DOM_ is a concept implemented by libraries in JavaScript on top of browser APIs.\n\n    The key differences in a table format shown below:\n\n    | Feature | Shadow DOM | Virtual DOM |\n    | --- | --- | --- |\n    | Purpose | Encapsulation for Web Components | Efficient UI rendering |\n    | Managed by | Browser | JS frameworks (e.g., React) |\n    | DOM Type | Part of real DOM (scoped) | In-memory representation |\n    | Encapsulation | Yes | No |\n    | Use Case | Web Components, scoped styling | UI diffing and minimal DOM updates |",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      16,
      17,
      18,
      28,
      212
    ]
  },
  {
    "id": 19,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What is React Fiber?",
    "shortAnswer": "React Fiber is the new reconciliation engine in React, introduced in React 16. It’s a complete rewrite of React’s core algorithm(old stackbased algorithm) for rendering and updating the UI.",
    "detailedAnswer": "**React Fiber** is the **new reconciliation engine** in React, introduced in React 16. It’s a complete rewrite of React’s core algorithm(old stack-based algorithm) for rendering and updating the UI. Fiber enhances React’s ability to handle **asynchronous rendering**, **prioritized updates**(assign priority to different types of updates), and **interruption**(ability to pause, abort, or reuse work) of rendering work, enabling smoother and more responsive user interfaces.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      20,
      18
    ]
  },
  {
    "id": 20,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What is the main goal of React Fiber?",
    "shortAnswer": "The goal of React Fiber is to increase its suitability for areas like animation, layout, and gestures. Its headline feature is incremental rendering: the ability to split rendering work into chunks...",
    "detailedAnswer": "The goal of _React Fiber_ is to increase its suitability for areas like animation, layout, and gestures. Its headline feature is **incremental rendering**: the ability to split rendering work into chunks and spread it out over multiple frames.\n\n    Its main goals are:\n\n    *   **Incremental Rendering** – Breaks work into chunks for smoother updates.\n    *   **Interruptible Rendering** – Pauses and resumes rendering to keep the UI responsive.\n    *   **Prioritization** – Handles high-priority updates (e.g. animations) before low-priority ones.\n    *   **Concurrency Support** – Enables working on multiple UI versions simultaneously.\n    *   **Better Error Handling** – Supports component-level error boundaries.\n    *   **Suspense Support** – Allows waiting for async data before rendering.\n    *   **Improved DevTools** – Enables better debugging and performance tracking.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      21,
      19
    ]
  },
  {
    "id": 21,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are controlled components?",
    "shortAnswer": "A controlled component is a React component that fully manages the form element's state(e.g, elements like <input>, <textarea>, or <select>)) using React's internal state mechanism. i.e, The compon...",
    "detailedAnswer": "A **controlled component** is a React component that **fully manages the form element's state**(e.g, elements like `<input>`, `<textarea>`, or `<select>`))  using React's internal state mechanism. i.e, The component does not manage its own internal state — instead, React acts as the single source of truth for form data.\n\n    The controlled components will be implemented using the below steps,\n\n    1. Initialize the state using `useState` hooks in function components or inside constructor for class components.\n    2. Set the value of the form element to the respective state variable.\n    3. Create an event handler(`onChange`) to handle the user input changes through `useState`'s updater function or `setState` from class component.\n    4. Attach the above event handler to form element's change or click events\n\n    **Note:** React re-renders the component every time the input value changes.\n\n   For example, the name input field updates the username using `handleChange` event handler as below,\n\n   ```javascript\n   import React, { useState } from \"react\";\n\n   function UserProfile() {\n     const [username, setUsername] = useState(\"\");\n\n     const handleChange = (e) => {\n       setUsername(e.target.value);\n     };\n\n     return (\n       <form>\n         <label>\n           Name:\n           <input type=\"text\" value={username} onChange={handleChange} />\n         </label>\n       </form>\n     );\n   }\n   ```\n   In these components, DOM does not hold the actual data instead React does.\n   \n   **Benefits:**\n\n   *   Easy to implement **validation**, **conditional formatting**, or **live feedback**.\n   *   Full control over form data.\n   *   Easier to test and debug because the data is centralized in the component’s state.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      21,
      22,
      210
    ]
  },
  {
    "id": 22,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are uncontrolled components?",
    "shortAnswer": "The Uncontrolled components are form elements (like <input>, <textarea>, or <select>) that manage their own state internally via the DOM, rather than through React state. You can query the DOM usin...",
    "detailedAnswer": "The **Uncontrolled components** are form elements (like `<input>`, `<textarea>`, or `<select>`) that **manage their own state internally** via the **DOM**, rather than through React state.\n    You can query the DOM using a `ref` to find its current value when you need it. This is a bit more like traditional HTML.\n\n    The uncontrolled components will be implemented using the below steps,\n\n    1. Create a ref using `useRef` react hook in function component or `React.createRef()` in class based component.\n    2. Attach this `ref` to the form element.\n    3. The form element value can be accessed directly through `ref` in event handlers or `componentDidMount` for class components\n\n    In the below UserProfile component, the `username` input is accessed using ref.\n\n    ```jsx harmony\n    import React, { useRef } from \"react\";\n\n    function UserProfile() {\n      const usernameRef = useRef(null);\n\n      const handleSubmit = (event) => {\n        event.preventDefault();\n        console.log(\"The submitted username is: \" + usernameRef.current.value);\n      };\n\n      return (\n        <form onSubmit={handleSubmit}>\n          <label>\n            Username:\n            <input type=\"text\" ref={usernameRef} />\n          </label>\n          <button type=\"submit\">Submit</button>\n        </form>\n      );\n    }\n    ```\n    **Note:** Here, DOM is in charge of the value. React only accesses the value when needed (via `ref`).\n\n    **Benefits:**\n     *   **Less boilerplate** — no need for `useState` and `onChange`.\n     *   Useful for **quick form setups** or when integrating with **non-React code**.\n     *   Slightly better **performance** in very large forms (fewer re-renders).\n\n    In most cases, it's recommend to use controlled components to implement forms. In a controlled component, form data is handled by a React component. The alternative is uncontrolled components, where form data is handled by the DOM itself.\n\n    <details><summary><b>See Class</b></summary>\n    <p>\n\n    ```jsx harmony\n    class UserProfile extends React.Component {\n      constructor(props) {\n        super(props);\n        this.handleSubmit = this.handleSubmit.bind(this);\n        this.input = React.createRef();\n      }\n\n      handleSubmit(event) {\n        alert(\"A name was submitted: \" + this.input.current.value);\n        event.preventDefault();\n      }\n\n      render() {\n        return (\n          <form onSubmit={this.handleSubmit}>\n            <label>\n              {\"Name:\"}\n              <input type=\"text\" ref={this.input} />\n            </label>\n            <input type=\"submit\" value=\"Submit\" />\n          </form>\n        );\n      }\n    }\n    ```\n\n    </p>\n    </details>",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      21,
      22,
      210
    ]
  },
  {
    "id": 23,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What is the difference between createElement and cloneElement?",
    "shortAnswer": "Both React.createElement and React.cloneElement are used to work with React elements, but they serve different purposes. createElement: Creates a new React element from scratch.",
    "detailedAnswer": "Both `React.createElement` and `React.cloneElement` are used to work with React elements, but they serve different purposes.\n\n    #### **createElement:** \n    Creates a new React element from scratch. JSX elements will be transpiled to `React.createElement()` functions to create React elements which are going to be used for the object representation of UI.\n    **Syntax:**\n    ```jsx\n    React.createElement(type, props, ...children)\n    ```\n    **Example:**\n    ```jsx\n    React.createElement('button', { className: 'btn' }, 'Click Me')\n    ```\n    #### **cloneElement:**\n     The `cloneElement` method is used to clone an existing React element and optionally adds or overrides props.\n\n    **Syntax:**\n    ```jsx\n    React.cloneElement(element, newProps, ...children)\n    ```\n    **Example:**\n    ```jsx\n    const button = <button className=\"btn\">Click Me</button>;\n    const cloned = React.cloneElement(button, { className: 'btn-primary' });\n    // Result: <button className=\"btn-primary\">Click Me</button>\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      24,
      22
    ]
  },
  {
    "id": 24,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is Lifting State Up in React?",
    "shortAnswer": "When several components need to share the same changing data then it is recommended to lift the shared state up to their closest common ancestor. That means if two child components share the same d...",
    "detailedAnswer": "When several components need to share the same changing data then it is recommended to _lift the shared state up_ to their closest common ancestor. That means if two child components share the same data from its parent, then move the state to parent instead of maintaining local state in both of the child components.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      25,
      23
    ]
  },
  {
    "id": 25,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What are Higher-Order Components?",
    "shortAnswer": "A higherorder component (HOC) is a function that takes a component and returns a new enhanced component with additional props, behavior, or data. It’s a design pattern based on React’s compositiona...",
    "detailedAnswer": "A _higher-order component_ (_HOC_) is a function that takes a component and returns a new enhanced component with additional props, behavior, or data. It’s a design pattern based on React’s compositional nature, allowing you to reuse logic across multiple components without modifying their internals.\n\n    We consider HOCs **pure components** because they don’t mutate or copy behavior from the original component—they simply **wrap it**, enhance it, and pass through the necessary props. The wrapped component remains decoupled and reusable.\n\n    ```javascript\n    const EnhancedComponent = higherOrderComponent(WrappedComponent);\n    ```\n    Let's take an example of a `withAuth` higher-order component (HOC) in React. This HOC will check if a user is authenticated and either render the wrapped component if authenticated or redirect (or show a message) if not.\n\n    **withAuth HOC Example:**\n    ```jsx\n    import React from 'react';\n    import { Navigate } from 'react-router-dom'; // For redirection (assuming React Router v6)\n\n    const isAuthenticated = () => {\n      // e.g., check for a valid token in localStorage or context\n      return !!localStorage.getItem('authToken');\n    };\n\n    function withAuth(WrappedComponent) {\n      return function AuthenticatedComponent(props) {\n        if (!isAuthenticated()) {\n          // User is NOT authenticated, redirect to login page\n          return <Navigate to=\"/login\" replace />;\n        }\n\n        // User is authenticated, render the wrapped component\n        return <WrappedComponent {...props} />;\n      };\n    }\n\n    export default withAuth;\n    ```\n    **Usage**\n    ```jsx\n    import React from 'react';\n    import withAuth from './withAuth';\n\n    function Dashboard() {\n      return <h1>Welcome to the Dashboard!</h1>;\n    }\n\n    // Wrap Dashboard with withAuth HOC\n    export default withAuth(Dashboard);\n    ```\n\n    HOC can be used for many use cases:\n\n    1. Code reuse, logic and bootstrap abstraction (e.g., fetching data, permissions, theming).\n    2. Render hijacking (e.g., conditional rendering or layout changes).\n    3. State abstraction and manipulation(e.g., handling form logic).\n    4. Props manipulation(e.g., injecting additional props or filtering them).\n    \n    Some of the real-world examples of HOCs in react eco-system:\n    1. connect() from react-redux\n    2. withRouter() from React Router v5\n    3. withTranslation() from react-i18next\n    4. withApollo() from Apollo client\n    5. withFormik from Formik library\n    6. withTheme from styled components",
    "codeExample": "",
    "interviewTip": "Higher-Order Components are a pure function pattern: const HOC = (Comp) => (props) => <Comp {...props} />. Emphasize that HOCs shouldn't mutate the wrapped component, and never create an HOC inside the render method of another component (causes remounting on every render). Note that Hooks have largely replaced HOCs for code reuse.",
    "relatedQuestions": [
      51,
      160
    ]
  },
  {
    "id": 26,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is children prop?",
    "shortAnswer": "The children prop is a special prop in React used to pass elements between the opening and closing tags of a component. It is commonly used in layout and wrapper componnents.",
    "detailedAnswer": "The `children` prop is a special prop in React used to pass elements between the opening and closing tags of a component. It is commonly used in layout and wrapper componnents. \n\n    A simple usage of children prop looks as below,\n\n    ```jsx harmony\n    function MyDiv({ children }){\n        return (\n          <div>\n            {children}\n          </div>;\n        );\n    }\n\n    export default function Greeting() {\n      return (\n        <MyDiv>\n          <span>{\"Hello\"}</span>\n          <span>{\"World\"}</span>\n        </MyDiv>\n      );\n    }\n    ```\n    Here, everything inside `<MyDiv>...</MyDiv>` is passed as children to the custom div component.\n\n    The children can be text, JSX elements, fragments, arrays and functions(for advance use case like render props).\n\n    <details><summary><b>See Class</b></summary>\n    <p>\n\n    ```jsx harmony\n    const MyDiv = React.createClass({\n      render: function () {\n        return <div>{this.props.children}</div>;\n      },\n    });\n\n    ReactDOM.render(\n      <MyDiv>\n        <span>{\"Hello\"}</span>\n        <span>{\"World\"}</span>\n      </MyDiv>,\n      node\n    );\n    ```\n\n    </p>\n    </details>\n\n    **Note:** There are several methods available in the legacy React API to work with this prop. These include `React.Children.map`, `React.Children.forEach`, `React.Children.count`, `React.Children.only`, `React.Children.toArray`.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      27,
      25
    ]
  },
  {
    "id": 27,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How to write comments in React?",
    "shortAnswer": "The comments in React/JSX are similar to JavaScript Multiline comments but are wrapped in curly braces. Singleline comments: Multiline comments: You can use // and / / in JS logic, hooks, and funct...",
    "detailedAnswer": "The comments in React/JSX are similar to JavaScript Multiline comments but are wrapped in curly braces.\n\n    **Single-line comments:**\n\n    ```jsx harmony\n    <div>\n      {/* Single-line comments(In vanilla JavaScript, the single-line comments are represented by double slash(//)) */}\n      {`Welcome ${user}, let's play React`}\n    </div>\n    ```\n\n    **Multi-line comments:**\n\n    ```jsx harmony\n    <div>\n      {/* Multi-line comments for more than\n       one line */}\n      {`Welcome ${user}, let's play React`}\n    </div>\n    ```\n\n    You can use `//` and `/* */` in JS logic, hooks, and functions.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      28,
      26
    ]
  },
  {
    "id": 28,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What is reconciliation?",
    "shortAnswer": "Reconciliation is the process through which React updates the Browser DOM and makes React work faster. React use a diffing algorithm so that component updates are predictable and faster.",
    "detailedAnswer": "`Reconciliation` is the process through which React updates the Browser DOM and makes React work faster. React use a `diffing algorithm` so that component updates are predictable and faster. React would first calculate the difference between the `real DOM` and the copy of DOM `(Virtual DOM)` when there's an update of components.\n    React stores a copy of Browser DOM which is called `Virtual DOM`. When we make changes or add data, React creates a new Virtual DOM and compares it with the previous one. This comparison is done by `Diffing Algorithm`.\n    Now React compares the Virtual DOM with Real DOM. It finds out the changed nodes and updates only the changed nodes in Real DOM leaving the rest nodes as it is. This process is called _Reconciliation_.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      29,
      27
    ]
  },
  {
    "id": 29,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "Does the lazy function support named exports?",
    "shortAnswer": "No, currently React.lazy function supports default exports only. If you would like to import modules which are named exports, you can create an intermediate module that reexports it as the default.",
    "detailedAnswer": "No, currently `React.lazy` function supports default exports only. If you would like to import modules which are named exports, you can create an intermediate module that reexports it as the default. It also ensures that tree shaking keeps working and don’t pull unused components.\n    Let's take a component file which exports multiple named components,\n\n    ```javascript\n    // MoreComponents.js\n    export const SomeComponent = /* ... */;\n    export const UnusedComponent = /* ... */;\n    ```\n\n    and reexport `MoreComponents.js` components in an intermediate file `IntermediateComponent.js`\n\n    ```javascript\n    // IntermediateComponent.js\n    export { SomeComponent as default } from \"./MoreComponents.js\";\n    ```\n\n    Now you can import the module using lazy function as below,\n\n    ```javascript\n    import React, { lazy } from \"react\";\n    const SomeComponent = lazy(() => import(\"./IntermediateComponent.js\"));\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      30,
      28
    ]
  },
  {
    "id": 30,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "Why React uses className over class attribute?",
    "shortAnswer": "React uses className instead of class because of a JavaScript naming conflict with the class keyword. 1.",
    "detailedAnswer": "React uses **className** instead of **class** because of a JavaScript naming conflict with the class keyword.\n\n    1. `class` is a reserved keyword in JavaScript\n        In JavaScript, class is used to define ES6 classes:\n      \n        ```js\n        class Person {\n          constructor(name) {\n            this.name = name;\n          }\n        }\n        ```\n        If you try to use class as a variable or property name, it will throw a syntax error. Since JSX is just JavaScript with XML-like syntax, using class directly in JSX would break the parser.\n\n    2. JSX Is JavaScript\n    \n        When you write JSX like this:\n        ```jsx\n        <div class=\"btn\">Click</div>\n        ```\n        It will be compiled to:\n        ```jsx\n        React.createElement('div', { class: 'btn' }, 'Click');\n        ```\n        But `class` is invalid in this object literal context (since it clashes with the JS keyword), hence React instead uses className.\n        ```jsx\n        <div className=\"btn\">Click</div>\n        ```\n        which compiles to:\n        ```jsx\n        React.createElement('div', { className: 'btn' }, 'Click');\n        ```\n        React then translates `className` to` class` in the final HTML DOM.\n\n    3. Aligns with DOM APIs\n        In vanilla JavaScript, you interact with element classes using:\n        ```js\n        element.className = 'my-class';\n        ```\n        React follows this convention, staying consistent with the DOM API's property name rather than HTML’s attribute.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      31,
      29
    ]
  },
  {
    "id": 31,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What are fragments?",
    "shortAnswer": "It's a common pattern or practice in React for a component to return multiple elements. Fragments let you group a list of children without adding extra nodes to the DOM.",
    "detailedAnswer": "It's a common pattern or practice in React for a component to return multiple elements. _Fragments_ let you group a list of children without adding extra nodes to the DOM.\n    You need to use either `<Fragment>` or a shorter syntax having empty tag (`<></>`).\n\n    Below is the example of how to use fragment inside _Story_ component.\n\n    ```jsx harmony\n    function Story({ title, description, date }) {\n      return (\n        <Fragment>\n          <h2>{title}</h2>\n          <p>{description}</p>\n          <p>{date}</p>\n        </Fragment>\n      );\n    }\n    ```\n\n    It is also possible to render list of fragments inside a loop with the mandatory **key** attribute supplied.\n\n    ```jsx harmony\n    function StoryBook() {\n      return stories.map((story) => (\n        <Fragment key={story.id}>\n          <h2>{story.title}</h2>\n          <p>{story.description}</p>\n          <p>{story.date}</p>\n        </Fragment>\n      ));\n    }\n    ```\n\n    Usually, you don't need to use `<Fragment>` until there is a need of _key_ attribute. The usage of shorter syntax looks like below.\n\n    ```jsx harmony\n    function Story({ title, description, date }) {\n      return (\n        <>\n          <h2>{title}</h2>\n          <p>{description}</p>\n          <p>{date}</p>\n        </>\n      );\n    }\n    ```",
    "codeExample": "",
    "interviewTip": "Explain that Fragments allow grouping siblings without adding extra nodes to the DOM. Mention that <Fragment> can take a 'key' prop (useful in loops), whereas the shorthand syntax <> cannot. This avoids bloated HTML structures and layout issues in CSS grid/flexbox.",
    "relatedQuestions": [
      31,
      32,
      182
    ]
  },
  {
    "id": 32,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "Why fragments are better than container divs?",
    "shortAnswer": "Below are the list of reasons to prefer fragments over container DOM elements, 1. Fragments are a bit faster and use less memory by not creating an extra DOM node.",
    "detailedAnswer": "Below are the list of reasons to prefer fragments over container DOM elements,\n\n    1. Fragments are a bit faster and use less memory by not creating an extra DOM node. This only has a real benefit on very large and deep trees.\n    2. Some CSS mechanisms like _Flexbox_ and _CSS Grid_ have a special parent-child relationships, and adding divs in the middle makes it hard to keep the desired layout.\n    3. The DOM Inspector is less cluttered.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      31,
      32,
      182
    ]
  },
  {
    "id": 33,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are portals in React?",
    "shortAnswer": "A Portal is a React feature that enables rendering children into a DOM node that exists outside the parent component's DOM hierarchy, while still preserving the React component hierarchy. Portals h...",
    "detailedAnswer": "A Portal is a React feature that enables rendering children into a DOM node that exists outside the parent component's DOM hierarchy, while still preserving the React component hierarchy. Portals help avoid CSS stacking issues—for example, elements with position: fixed may not behave as expected inside a parent with transform. Portals solve this by rendering content (like modals or tooltips) outside such constrained DOM contexts.\n\n    ```javascript\n    ReactDOM.createPortal(child, container);\n    ```\n    *   `child`: Any valid React node (e.g., JSX, string, fragment).\n    *   `container`: A real DOM node (e.g., `document.getElementById('modal-root')`).\n\n    Even though the content renders elsewhere in the DOM, it still behaves like a normal child in React. It has access to context, state, and event handling.\n\n    **Example:- Modal:**\n    ```jsx\n    function Modal({ children }) {\n      return ReactDOM.createPortal(\n        <div className=\"modal\">{children}</div>,\n        document.body)\n      );\n    }\n    ```\n    The above code will render the modal content into the body element in the HTML, not inside the component's usual location.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      34,
      32
    ]
  },
  {
    "id": 34,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What are stateless components?",
    "shortAnswer": "If the behaviour of a component is independent of its state then it can be a stateless component. You can use either a function or a class for creating stateless components.",
    "detailedAnswer": "If the behaviour of a component is independent of its state then it can be a stateless component. You can use either a function or a class for creating stateless components. But unless you need to use a lifecycle hook in your components, you should go for function components. There are a lot of benefits if you decide to use function components here; they are easy to write, understand, and test, a little faster, and you can avoid the `this` keyword altogether.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      35,
      33
    ]
  },
  {
    "id": 35,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "What are stateful components?",
    "shortAnswer": "If the behaviour of a component is dependent on the state of the component then it can be termed as stateful component. These stateful components are either function components with hooks or class ...",
    "detailedAnswer": "If the behaviour of a component is dependent on the _state_ of the component then it can be termed as stateful component. These _stateful components_ are either function components with hooks or _class components_.\n\n    Let's take an example of function stateful component which update the state based on click event,\n\n    ```javascript\n    import React, {useState} from 'react';\n\n    const App = (props) => {\n    const [count, setCount] = useState(0);\n    handleIncrement() {\n      setCount(count+1);\n    }\n\n    return (\n      <>\n        <button onClick={handleIncrement}>Increment</button>\n        <span>Counter: {count}</span>\n      </>\n      )\n    }\n    ```\n\n    <details><summary><b>See Class</b></summary>\n    <p>\n    The equivalent class stateful component with a state that gets initialized in the `constructor`.\n\n    ```jsx harmony\n    class App extends Component {\n      constructor(props) {\n        super(props);\n        this.state = { count: 0 };\n      }\n\n      handleIncrement() {\n        setState({ count: this.state.count + 1 });\n      }\n\n      render() {\n        <>\n          <button onClick={() => this.handleIncrement}>Increment</button>\n          <span>Count: {count}</span>\n        </>;\n      }\n    }\n    ```\n\n    </p>\n    </details>",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      36,
      34
    ]
  },
  {
    "id": 36,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to apply validation on props in React?",
    "shortAnswer": "When the application is running in development mode, React will automatically check all props that we set on components to make sure they have correct type. If the type is incorrect, React will gen...",
    "detailedAnswer": "When the application is running in _development mode_, React will automatically check all props that we set on components to make sure they have _correct type_. If the type is incorrect, React will generate warning messages in the console. It's disabled in _production mode_ due to performance impact. The mandatory props are defined with `isRequired`.\n\n    The set of predefined prop types:\n\n    1. `PropTypes.number`\n    2. `PropTypes.string`\n    3. `PropTypes.array`\n    4. `PropTypes.object`\n    5. `PropTypes.func`\n    6. `PropTypes.node`\n    7. `PropTypes.element`\n    8. `PropTypes.bool`\n    9. `PropTypes.symbol`\n    10. `PropTypes.any`\n\n    We can define `propTypes` for `User` component as below:\n\n    ```jsx harmony\n    import React from \"react\";\n    import PropTypes from \"prop-types\";\n\n    class User extends React.Component {\n      static propTypes = {\n        name: PropTypes.string.isRequired,\n        age: PropTypes.number.isRequired,\n      };\n\n      render() {\n        return (\n          <>\n            <h1>{`Welcome, ${this.props.name}`}</h1>\n            <h2>{`Age, ${this.props.age}`}</h2>\n          </>\n        );\n      }\n    }\n    ```\n\n    **Note:** In React v15.5 _PropTypes_ were moved from `React.PropTypes` to `prop-types` library.\n\n    _The Equivalent Functional Component_\n\n    ```jsx harmony\n    import React from \"react\";\n    import PropTypes from \"prop-types\";\n\n    function User({ name, age }) {\n      return (\n        <>\n          <h1>{`Welcome, ${name}`}</h1>\n          <h2>{`Age, ${age}`}</h2>\n        </>\n      );\n    }\n\n    User.propTypes = {\n      name: PropTypes.string.isRequired,\n      age: PropTypes.number.isRequired,\n    };\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      37,
      35
    ]
  },
  {
    "id": 37,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What are the advantages of React?",
    "shortAnswer": "Below are the list of main advantages of React, 1. Increases the application's performance with Virtual DOM.",
    "detailedAnswer": "Below are the list of main advantages of React,\n\n    1. Increases the application's performance with _Virtual DOM_.\n    2. JSX makes code easy to read and write.\n    3. It renders both on client and server side (_SSR_).\n    4. Easy to integrate with frameworks (Angular, Backbone) since it is only a view library.\n    5. Easy to write unit and integration tests with tools such as Jest.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      38,
      36
    ]
  },
  {
    "id": 38,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What are the limitations of React?",
    "shortAnswer": "Apart from the advantages, there are few limitations of React too, 1. React is just a view library, not a full framework.",
    "detailedAnswer": "Apart from the advantages, there are few limitations of React too,\n\n    1. React is just a view library, not a full framework.\n    2. There is a learning curve for beginners who are new to web development.\n    3. Integrating React into a traditional MVC framework requires some additional configuration.\n    4. The code complexity increases with inline templating and JSX.\n    5. Too many smaller components leading to over engineering or boilerplate.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      39,
      37
    ]
  },
  {
    "id": 39,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What are the recommended ways for static type checking?",
    "shortAnswer": "Normally we use PropTypes library (React.PropTypes moved to a proptypes package since React v15.5) for type checking in the React applications. For large code bases, it is recommended to use static...",
    "detailedAnswer": "Normally we use _PropTypes library_ (`React.PropTypes` moved to a `prop-types` package since React v15.5) for _type checking_ in the React applications. For large code bases, it is recommended to use _static type checkers_ such as Flow or TypeScript, that perform type checking at compile time and provide auto-completion features.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      40,
      38
    ]
  },
  {
    "id": 40,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the use of react-dom package?",
    "shortAnswer": "The reactdom package provides DOMspecific methods that can be used at the top level of your app. Most of the components are not required to use this module.",
    "detailedAnswer": "The `react-dom` package provides _DOM-specific methods_ that can be used at the top level of your app. Most of the components are not required to use this module. Some of the methods of this package are:\n\n    1. `render()`\n    2. `hydrate()`\n    3. `unmountComponentAtNode()`\n    4. `findDOMNode()`\n    5. `createPortal()`",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      41,
      39
    ]
  },
  {
    "id": 41,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What is ReactDOMServer?",
    "shortAnswer": "The ReactDOMServer object enables you to render components to static markup (typically used on node server). This object is mainly used for serverside rendering (SSR).",
    "detailedAnswer": "The `ReactDOMServer` object enables you to render components to static markup (typically used on node server). This object is mainly used for _server-side rendering_ (SSR). The following methods can be used in both the server and browser environments:\n\n    1. `renderToString()`\n    2. `renderToStaticMarkup()`\n\n    For example, you generally run a Node-based web server like Express, Hapi, or Koa, and you call `renderToString` to render your root component to a string, which you then send as response.\n\n    ```javascript\n    // using Express\n    import { renderToString } from \"react-dom/server\";\n    import MyPage from \"./MyPage\";\n\n    app.get(\"/\", (req, res) => {\n      res.write(\n        \"<!DOCTYPE html><html><head><title>My Page</title></head><body>\"\n      );\n      res.write('<div id=\"content\">');\n      res.write(renderToString(<MyPage />));\n      res.write(\"</div></body></html>\");\n      res.end();\n    });\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      42,
      40
    ]
  },
  {
    "id": 42,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How to use innerHTML in React?",
    "shortAnswer": "The dangerouslySetInnerHTML attribute is React's replacement for using innerHTML in the browser DOM. Just like innerHTML, it is risky to use this attribute considering crosssite scripting (XSS) att...",
    "detailedAnswer": "The `dangerouslySetInnerHTML` attribute is React's replacement for using `innerHTML` in the browser DOM. Just like `innerHTML`, it is risky to use this attribute considering cross-site scripting (XSS) attacks. You just need to pass a `__html` object as key and HTML text as value.\n\n    In this example MyComponent uses `dangerouslySetInnerHTML` attribute for setting HTML markup:\n\n    ```jsx harmony\n    function createMarkup() {\n      return { __html: \"First &middot; Second\" };\n    }\n\n    function MyComponent() {\n      return <div dangerouslySetInnerHTML={createMarkup()} />;\n    }\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      43,
      41
    ]
  },
  {
    "id": 43,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How to use styles in React?",
    "shortAnswer": "The style attribute accepts a JavaScript object with camelCased properties rather than a CSS string. This is consistent with the DOM style JavaScript property, is more efficient, and prevents XSS s...",
    "detailedAnswer": "The `style` attribute accepts a JavaScript object with camelCased properties rather than a CSS string. This is consistent with the DOM style JavaScript property, is more efficient, and prevents XSS security holes.\n\n    ```jsx harmony\n    const divStyle = {\n      color: \"blue\",\n      backgroundImage: \"url(\" + imgUrl + \")\",\n    };\n\n    function HelloWorldComponent() {\n      return <div style={divStyle}>Hello World!</div>;\n    }\n    ```\n\n    Style keys are camelCased in order to be consistent with accessing the properties on DOM nodes in JavaScript (e.g. `node.style.backgroundImage`).",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      44,
      42
    ]
  },
  {
    "id": 44,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How events are different in React?",
    "shortAnswer": "Handling events in React elements has some syntactic differences: 1. React event handlers are named using camelCase, rather than lowercase.",
    "detailedAnswer": "Handling events in React elements has some syntactic differences:\n\n    1. React event handlers are named using camelCase, rather than lowercase.\n    2. With JSX you pass a function as the event handler, rather than a string.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      45,
      43
    ]
  },
  {
    "id": 45,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the impact of indexes as keys?",
    "shortAnswer": "Keys should be stable, predictable, and unique so that React can keep track of elements. In the below code snippet each element's key will be based on ordering, rather than tied to the data that is...",
    "detailedAnswer": "Keys should be stable, predictable, and unique so that React can keep track of elements.\n\n    In the below code snippet each element's key will be based on ordering, rather than tied to the data that is being represented. This limits the optimizations that React can do and creates confusing bugs in the application.\n\n    ```jsx harmony\n    {\n      todos.map((todo, index) => <Todo {...todo} key={index} />);\n    }\n    ```\n\n    If you use element data for unique key, assuming `todo.id` is unique to this list and stable, React would be able to reorder elements without needing to reevaluate them as much.\n\n    ```jsx harmony\n    {\n      todos.map((todo) => <Todo {...todo} key={todo.id} />);\n    }\n    ```\n\n    **Note:** If you don't specify `key` prop at all, React will use index as a key's value while iterating over an array of data.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      46,
      44
    ]
  },
  {
    "id": 46,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How do you conditionally render components?",
    "shortAnswer": "In some cases you want to render different components depending on some state. JSX does not render false or undefined, so you can use conditional shortcircuiting to render a given part of your comp...",
    "detailedAnswer": "In some cases you want to render different components depending on some state. JSX does not render `false` or `undefined`, so you can use conditional _short-circuiting_ to render a given part of your component only if a certain condition is true.\n\n    ```jsx harmony\n    const MyComponent = ({ name, address }) => (\n      <div>\n        <h2>{name}</h2>\n        {address && <p>{address}</p>}\n      </div>\n    );\n    ```\n\n    If you need an `if-else` condition then use _ternary operator_.\n\n    ```jsx harmony\n    const MyComponent = ({ name, address }) => (\n      <div>\n        <h2>{name}</h2>\n        {address ? <p>{address}</p> : <p>{\"Address is not available\"}</p>}\n      </div>\n    );\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      47,
      45
    ]
  },
  {
    "id": 47,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "Why we need to be careful when spreading props on DOM elements?",
    "shortAnswer": "When we spread props we run into the risk of adding unknown HTML attributes, which is a bad practice. Instead we can use prop destructuring with ...rest operator, so it will add only required props.",
    "detailedAnswer": "When we _spread props_ we run into the risk of adding unknown HTML attributes, which is a bad practice. Instead we can use prop destructuring with `...rest` operator, so it will add only required props.\n\n    For example,\n\n    ```jsx harmony\n    const ComponentA = () => (\n      <ComponentB isDisplay={true} className={\"componentStyle\"} />\n    );\n\n    const ComponentB = ({ isDisplay, ...domProps }) => (\n      <div {...domProps}>{\"ComponentB\"}</div>\n    );\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      48,
      46
    ]
  },
  {
    "id": 48,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "How do you memoize a component?",
    "shortAnswer": "There are memoize libraries available which can be used on function components. For example moize library can memoize the component in another component.",
    "detailedAnswer": "There are memoize libraries available which can be used on function components.\n\n    For example `moize` library can memoize the component in another component.\n\n    ```jsx harmony\n    import moize from \"moize\";\n    import Component from \"./components/Component\"; // this module exports a non-memoized component\n\n    const MemoizedFoo = moize.react(Component);\n\n    const Consumer = () => {\n      <div>\n        {\"I will memoize the following entry:\"}\n        <MemoizedFoo />\n      </div>;\n    };\n    ```\n\n    **Update:** Since React v16.6.0, we have a `React.memo`. It provides a higher order component which memoizes component unless the props change. To use it, simply wrap the component using React.memo before you use it.\n\n    ```js\n    const MemoComponent = React.memo(function MemoComponent(props) {\n      /* render using props */\n    });\n    OR;\n    export default React.memo(MyFunctionComponent);\n    ```",
    "codeExample": "",
    "interviewTip": "React.memo is for functional components (shallow props comparison), PureComponent is for class components. Warn about the cost of memory overhead: memoization is not free, only use it when a component renders frequently with the same props. Mention that passing inline object props or arrow functions breaks memoization unless they are wrapped in useMemo or useCallback.",
    "relatedQuestions": [
      164,
      271,
      304
    ]
  },
  {
    "id": 49,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "How you implement Server Side Rendering or SSR?",
    "shortAnswer": "React is already equipped to handle rendering on Node servers. A special version of the DOM renderer is available, which follows the same pattern as on the client side.",
    "detailedAnswer": "React is already equipped to handle rendering on Node servers. A special version of the DOM renderer is available, which follows the same pattern as on the client side.\n\n    ```jsx harmony\n    import ReactDOMServer from \"react-dom/server\";\n    import App from \"./App\";\n\n    ReactDOMServer.renderToString(<App />);\n    ```\n\n    This method will output the regular HTML as a string, which can be then placed inside a page body as part of the server response. On the client side, React detects the pre-rendered content and seamlessly picks up where it left off.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      50,
      48
    ]
  },
  {
    "id": 50,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "How to enable production mode in React?",
    "shortAnswer": "You should use Webpack's DefinePlugin method to set NODEENV to production, by which it strip out things like propType validation and extra warnings. Apart from this, if you minify the code, for exa...",
    "detailedAnswer": "You should use Webpack's `DefinePlugin` method to set `NODE_ENV` to `production`, by which it strip out things like propType validation and extra warnings. Apart from this, if you minify the code, for example, Uglify's dead-code elimination to strip out development only code and comments, it will drastically reduce the size of your bundle.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      51,
      49
    ]
  },
  {
    "id": 51,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "Do Hooks replace render props and higher order components?",
    "shortAnswer": "Both render props and higherorder components render only a single child but in most of the cases Hooks are a simpler way to serve this by reducing nesting in your tree..",
    "detailedAnswer": "Both render props and higher-order components render only a single child but in most of the cases Hooks are a simpler way to serve this by reducing nesting in your tree.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      52,
      50
    ]
  },
  {
    "id": 52,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is a switching component?",
    "shortAnswer": "A switching component is a component that renders one of many components. We need to use object to map prop values to components.",
    "detailedAnswer": "A _switching component_ is a component that renders one of many components. We need to use object to map prop values to components.\n\n    For example, a switching component to display different pages based on `page` prop:\n\n    ```jsx harmony\n    import HomePage from \"./HomePage\";\n    import AboutPage from \"./AboutPage\";\n    import ServicesPage from \"./ServicesPage\";\n    import ContactPage from \"./ContactPage\";\n\n    const PAGES = {\n      home: HomePage,\n      about: AboutPage,\n      services: ServicesPage,\n      contact: ContactPage,\n    };\n\n    const Page = (props) => {\n      const Handler = PAGES[props.page] || ContactPage;\n\n      return <Handler {...props} />;\n    };\n\n    // The keys of the PAGES object can be used in the prop types to catch dev-time errors.\n    Page.propTypes = {\n      page: PropTypes.oneOf(Object.keys(PAGES)).isRequired,\n    };\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      53,
      51
    ]
  },
  {
    "id": 53,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What are React Mixins?",
    "shortAnswer": "Mixins are a way to totally separate components to have a common functionality. Mixins should not be used and can be replaced with higherorder components or decorators.",
    "detailedAnswer": "_Mixins_ are a way to totally separate components to have a common functionality. Mixins **should not be used** and can be replaced with _higher-order components_ or _decorators_.\n\n    One of the most commonly used mixins is `PureRenderMixin`. You might be using it in some components to prevent unnecessary re-renders when the props and state are shallowly equal to the previous props and state:\n\n    ```javascript\n    const PureRenderMixin = require(\"react-addons-pure-render-mixin\");\n\n    const Button = React.createClass({\n      mixins: [PureRenderMixin],\n      // ...\n    });\n    ```\n\n     <!-- TODO: mixins are deprecated -->",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      54,
      52
    ]
  },
  {
    "id": 54,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "What are the Pointer Events supported in React?",
    "shortAnswer": "Pointer Events provide a unified way of handling all input events. In the old days we had a mouse and respective event listeners to handle them but nowadays we have many devices which don't correla...",
    "detailedAnswer": "_Pointer Events_ provide a unified way of handling all input events. In the old days we had a mouse and respective event listeners to handle them but nowadays we have many devices which don't correlate to having a mouse, like phones with touch surface or pens. We need to remember that these events will only work in browsers that support the _Pointer Events_ specification.\n\n    The following event types are now available in _React DOM_:\n\n    1. `onPointerDown`\n    2. `onPointerMove`\n    3. `onPointerUp`\n    4. `onPointerCancel`\n    5. `onGotPointerCapture`\n    6. `onLostPointerCapture`\n    7. `onPointerEnter`\n    8. `onPointerLeave`\n    9. `onPointerOver`\n    10. `onPointerOut`",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      55,
      53
    ]
  },
  {
    "id": 55,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "Why should component names start with capital letter?",
    "shortAnswer": "If you are rendering your component using JSX, the name of that component has to begin with a capital letter otherwise React will throw an error as an unrecognized tag. This convention is because o...",
    "detailedAnswer": "If you are rendering your component using JSX, the name of that component has to begin with a capital letter otherwise React will throw an error as an unrecognized tag. This convention is because only HTML elements and SVG tags can begin with a lowercase letter.\n\n    ```jsx harmony\n    function SomeComponent {\n      // Code goes here\n    }\n    ```\n\n    You can define function component whose name starts with lowercase letter, but when it's imported it should have a capital letter. Here lowercase is fine:\n\n    ```jsx harmony\n    function myComponent {\n      render() {\n        return <div />;\n      }\n    }\n\n    export default myComponent;\n    ```\n\n    While when imported in another file it should start with capital letter:\n\n    ```jsx harmony\n    import MyComponent from \"./myComponent\";\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      56,
      54
    ]
  },
  {
    "id": 56,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "Are custom DOM attributes supported in React v16?",
    "shortAnswer": "Yes. In the past, React used to ignore unknown DOM attributes.",
    "detailedAnswer": "Yes. In the past, React used to ignore unknown DOM attributes. If you wrote JSX with an attribute that React doesn't recognize, React would just skip it.\n\n    For example, let's take a look at the below attribute:\n\n    ```jsx harmony\n    <div mycustomattribute={\"something\"} />\n    ```\n\n    Would render an empty div to the DOM with React v15:\n\n    ```html\n    <div />\n    ```\n\n    In React v16 any unknown attributes will end up in the DOM:\n\n    ```html\n    <div mycustomattribute=\"something\" />\n    ```\n\n    This is useful for supplying browser-specific non-standard attributes, trying new DOM APIs, and integrating with opinionated third-party libraries.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      57,
      55
    ]
  },
  {
    "id": 57,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to loop inside JSX?",
    "shortAnswer": "You can simply use Array.prototype.map with ES6 arrow function syntax. For example, the items array of objects is mapped into an array of components: But you can't iterate using for loop: This is b...",
    "detailedAnswer": "You can simply use `Array.prototype.map` with ES6 _arrow function_ syntax.\n\n    For example, the `items` array of objects is mapped into an array of components:\n\n    ```jsx harmony\n    <tbody>\n      {items.map((item) => (\n        <SomeComponent key={item.id} name={item.name} />\n      ))}\n    </tbody>\n    ```\n\n    But you can't iterate using `for` loop:\n\n    ```jsx harmony\n    <tbody>\n      for (let i = 0; i < items.length; i++) {\n        <SomeComponent key={items[i].id} name={items[i].name} />\n      }\n    </tbody>\n    ```\n\n    This is because JSX tags are transpiled into _function calls_, and you can't use statements inside expressions. This may change thanks to `do` expressions which are _stage 1 proposal_.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      58,
      56
    ]
  },
  {
    "id": 58,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How do you access props in attribute quotes?",
    "shortAnswer": "React (or JSX) doesn't support variable interpolation inside an attribute value. The below representation won't work: But you can put any JS expression inside curly braces as the entire attribute v...",
    "detailedAnswer": "React (or JSX) doesn't support variable interpolation inside an attribute value. The below representation won't work:\n\n    ```jsx harmony\n    <img className=\"image\" src=\"images/{this.props.image}\" />\n    ```\n\n    But you can put any JS expression inside curly braces as the entire attribute value. So the below expression works:\n\n    ```jsx harmony\n    <img className=\"image\" src={\"images/\" + this.props.image} />\n    ```\n\n    Using _template strings_ will also work:\n\n    ```jsx harmony\n    <img className=\"image\" src={`images/${this.props.image}`} />\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      59,
      57
    ]
  },
  {
    "id": 59,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is React proptype array with shape?",
    "shortAnswer": "If you want to pass an array of objects to a component with a particular shape then use React.PropTypes.shape() as an argument to React.PropTypes.arrayOf()..",
    "detailedAnswer": "If you want to pass an array of objects to a component with a particular shape then use `React.PropTypes.shape()` as an argument to `React.PropTypes.arrayOf()`.\n\n    ```javascript\n    ReactComponent.propTypes = {\n      arrayWithShape: React.PropTypes.arrayOf(\n        React.PropTypes.shape({\n          color: React.PropTypes.string.isRequired,\n          fontSize: React.PropTypes.number.isRequired,\n        })\n      ).isRequired,\n    };\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      60,
      58
    ]
  },
  {
    "id": 60,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to conditionally apply class attributes?",
    "shortAnswer": "You shouldn't use curly braces inside quotes because it is going to be evaluated as a string. Instead you need to move curly braces outside (don't forget to include spaces between class names): Tem...",
    "detailedAnswer": "You shouldn't use curly braces inside quotes because it is going to be evaluated as a string.\n\n    ```jsx harmony\n    <div className=\"btn-panel {this.props.visible ? 'show' : 'hidden'}\">\n    ```\n\n    Instead you need to move curly braces outside (don't forget to include spaces between class names):\n\n    ```jsx harmony\n    <div className={'btn-panel ' + (this.props.visible ? 'show' : 'hidden')}>\n    ```\n\n    _Template strings_ will also work:\n\n    ```jsx harmony\n    <div className={`btn-panel ${this.props.visible ? 'show' : 'hidden'}`}>\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      61,
      59
    ]
  },
  {
    "id": 61,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the difference between React and ReactDOM?",
    "shortAnswer": "The react package contains React.createElement(), React.Component, React.Children, and other helpers related to elements and component classes. You can think of these as the isomorphic or universal...",
    "detailedAnswer": "The `react` package contains `React.createElement()`, `React.Component`, `React.Children`, and other helpers related to elements and component classes. You can think of these as the isomorphic or universal helpers that you need to build components. The `react-dom` package contains `ReactDOM.render()`, and in `react-dom/server` we have _server-side rendering_ support with `ReactDOMServer.renderToString()` and `ReactDOMServer.renderToStaticMarkup()`.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      62,
      60
    ]
  },
  {
    "id": 62,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "Why ReactDOM is separated from React?",
    "shortAnswer": "The React team worked on extracting all DOMrelated features into a separate library called ReactDOM. React v0.14 is the first release in which the libraries are split.",
    "detailedAnswer": "The React team worked on extracting all DOM-related features into a separate library called _ReactDOM_. React v0.14 is the first release in which the libraries are split. By looking at some of the packages, `react-native`, `react-art`, `react-canvas`, and `react-three`, it has become clear that the beauty and essence of React has nothing to do with browsers or the DOM.\n\n    To build more environments that React can render to, React team planned to split the main React package into two: `react` and `react-dom`. This paves the way to writing components that can be shared between the web version of React and React Native.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      63,
      61
    ]
  },
  {
    "id": 63,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to use React label element?",
    "shortAnswer": "If you try to render a <label> element bound to a text input using the standard for attribute, then it produces HTML missing that attribute and prints a warning to the console. Since for is a reser...",
    "detailedAnswer": "If you try to render a `<label>` element bound to a text input using the standard `for` attribute, then it produces HTML missing that attribute and prints a warning to the console.\n\n    ```jsx harmony\n    <label for={'user'}>{'User'}</label>\n    <input type={'text'} id={'user'} />\n    ```\n\n    Since `for` is a reserved keyword in JavaScript, use `htmlFor` instead.\n\n    ```jsx harmony\n    <label htmlFor={'user'}>{'User'}</label>\n    <input type={'text'} id={'user'} />\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      64,
      62
    ]
  },
  {
    "id": 64,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to combine multiple inline style objects?",
    "shortAnswer": "You can use spread operator in regular React: If you're using React Native then you can use the array notation:.",
    "detailedAnswer": "You can use _spread operator_ in regular React:\n\n    ```jsx harmony\n    <button style={{ ...styles.panel.button, ...styles.panel.submitButton }}>\n      {\"Submit\"}\n    </button>\n    ```\n\n    If you're using React Native then you can use the array notation:\n\n    ```jsx harmony\n    <button style={[styles.panel.button, styles.panel.submitButton]}>\n      {\"Submit\"}\n    </button>\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      65,
      63
    ]
  },
  {
    "id": 65,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to re-render the view when the browser is resized?",
    "shortAnswer": "You can use the useState hook to manage the width and height state variables, and the useEffect hook to add and remove the resize event listener. The [] dependency array passed to useEffect ensures...",
    "detailedAnswer": "You can use the `useState` hook to manage the width and height state variables, and the `useEffect` hook to add and remove the `resize` event listener. The `[]` dependency array passed to useEffect ensures that the effect only runs once (on mount) and not on every re-render.\n\n    ```javascript\n    import React, { useState, useEffect } from \"react\";\n    function WindowDimensions() {\n      const [dimensions, setDimensions] = useState({\n        width: window.innerWidth,\n        height: window.innerHeight,\n      });\n\n      useEffect(() => {\n        function handleResize() {\n          setDimensions({\n            width: window.innerWidth,\n            height: window.innerHeight,\n          });\n        }\n        window.addEventListener(\"resize\", handleResize);\n        return () => window.removeEventListener(\"resize\", handleResize);\n      }, []);\n\n      return (\n        <span>\n          {dimensions.width} x {dimensions.height}\n        </span>\n      );\n    }\n    ```\n\n    <details>\n    <summary><h4>Using Class Component</h4></summary>\n\n    You can listen to the `resize` event in `componentDidMount()` and then update the dimensions (`width` and `height`). You should remove the listener in `componentWillUnmount()` method.\n\n    ```javascript\n    class WindowDimensions extends React.Component {\n      constructor(props) {\n        super(props);\n        this.updateDimensions = this.updateDimensions.bind(this);\n      }\n\n      componentWillMount() {\n        this.updateDimensions();\n      }\n\n      componentDidMount() {\n        window.addEventListener(\"resize\", this.updateDimensions);\n      }\n\n      componentWillUnmount() {\n        window.removeEventListener(\"resize\", this.updateDimensions);\n      }\n\n      updateDimensions() {\n        this.setState({\n          width: window.innerWidth,\n          height: window.innerHeight,\n        });\n      }\n\n      render() {\n        return (\n          <span>\n            {this.state.width} x {this.state.height}\n          </span>\n        );\n      }\n    }\n    ```\n\n    </details>",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      66,
      64
    ]
  },
  {
    "id": 66,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to pretty print JSON with React?",
    "shortAnswer": "We can use <pre> tag so that the formatting of the JSON.stringify() is retained:.",
    "detailedAnswer": "We can use `<pre>` tag so that the formatting of the `JSON.stringify()` is retained:\n\n    ```jsx harmony\n    const data = { name: \"John\", age: 42 };\n\n    function User {\n        return <pre>{JSON.stringify(data, null, 2)}</pre>;\n    }\n\n    const container = createRoot(document.getElementById(\"container\"));\n\n    container.render(<User />);\n    ```\n\n      <details><summary><b>See Class</b></summary>\n      <p>\n\n    ```jsx harmony\n    const data = { name: \"John\", age: 42 };\n\n    class User extends React.Component {\n      render() {\n        return <pre>{JSON.stringify(data, null, 2)}</pre>;\n      }\n    }\n\n    React.render(<User />, document.getElementById(\"container\"));\n    ```\n\n      </p>\n      </details>",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      67,
      65
    ]
  },
  {
    "id": 67,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "Why can't you update props in React?",
    "shortAnswer": "The React philosophy is that props should be immutable(read only) and topdown. This means that a parent can send any prop values to a child, but the child can't modify received props..",
    "detailedAnswer": "The React philosophy is that props should be _immutable_(read only) and _top-down_. This means that a parent can send any prop values to a child, but the child can't modify received props.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      68,
      66
    ]
  },
  {
    "id": 68,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How to focus an input element on page load?",
    "shortAnswer": "You need to use useEffect hook to set focus on input field during page load time for functional component..",
    "detailedAnswer": "You need to use `useEffect` hook to set focus on input field during page load time for functional component.\n\n    ```jsx harmony\n    import React, { useEffect, useRef } from \"react\";\n\n    const App = () => {\n      const inputElRef = useRef(null);\n\n      useEffect(() => {\n        inputElRef.current.focus();\n      }, []);\n\n      return (\n        <div>\n          <input defaultValue={\"Won't focus\"} />\n          <input ref={inputElRef} defaultValue={\"Will focus\"} />\n        </div>\n      );\n    };\n\n    ReactDOM.render(<App />, document.getElementById(\"app\"));\n    ```\n\n      <details><summary><b>See Class</b></summary>\n      <p>\n      You can do it by creating _ref_ for `input` element and using it in `componentDidMount()`:\n\n    ```jsx harmony\n    class App extends React.Component {\n      componentDidMount() {\n        this.nameInput.focus();\n      }\n\n      render() {\n        return (\n          <div>\n            <input defaultValue={\"Won't focus\"} />\n            <input\n              ref={(input) => (this.nameInput = input)}\n              defaultValue={\"Will focus\"}\n            />\n          </div>\n        );\n      }\n    }\n\n    ReactDOM.render(<App />, document.getElementById(\"app\"));\n    ```\n\n      </p>\n      </details>",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      69,
      67
    ]
  },
  {
    "id": 69,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How can we find the version of React at runtime in the browser?",
    "shortAnswer": "You can use React.version to get the version..",
    "detailedAnswer": "You can use `React.version` to get the version.\n\n    ```jsx harmony\n    const REACT_VERSION = React.version;\n\n    ReactDOM.render(\n      <div>{`React version: ${REACT_VERSION}`}</div>,\n      document.getElementById(\"app\")\n    );\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      70,
      68
    ]
  },
  {
    "id": 70,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "How to add Google Analytics for React Router?",
    "shortAnswer": "Add a listener on the history object to record each page view:.",
    "detailedAnswer": "Add a listener on the `history` object to record each page view:\n\n    ```javascript\n    history.listen(function (location) {\n      window.ga(\"set\", \"page\", location.pathname + location.search);\n      window.ga(\"send\", \"pageview\", location.pathname + location.search);\n    });\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      71,
      69
    ]
  },
  {
    "id": 71,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "How do you apply vendor prefixes to inline styles in React?",
    "shortAnswer": "React does not apply vendor prefixes automatically. You need to add vendor prefixes manually..",
    "detailedAnswer": "React _does not_ apply _vendor prefixes_ automatically. You need to add vendor prefixes manually.\n\n    ```jsx harmony\n    <div\n      style={{\n        transform: \"rotate(90deg)\",\n        WebkitTransform: \"rotate(90deg)\", // note the capital 'W' here\n        msTransform: \"rotate(90deg)\", // 'ms' is the only lowercase vendor prefix\n      }}\n    />\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      72,
      70
    ]
  },
  {
    "id": 72,
    "topic": "Core React",
    "difficulty": "Beginner",
    "question": "How to import and export components using React and ES6?",
    "shortAnswer": "You should use default for exporting the components With the export specifier, the MyProfile is going to be the member and exported to this module and the same can be imported without mentioning th...",
    "detailedAnswer": "You should use default for exporting the components\n\n    ```jsx harmony\n    import User from \"user\";\n\n    export default function MyProfile {\n        return <User type=\"customer\">//...</User>;\n    }\n    ```\n\n    <details><summary><b>See Class</b></summary>\n    <p>\n     ```jsx harmony\n     import React from \"react\";\n     import User from \"user\";\n\n    export default class MyProfile extends React.Component {\n    render() {\n    return <User type=\"customer\">//...</User>;\n    }\n    }\n\n    ```\n    </p>\n    </details>\n\n    With the export specifier, the MyProfile is going to be the member and exported to this module and the same can be imported without mentioning the name in other components.\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      73,
      71
    ]
  },
  {
    "id": 73,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are the exceptions on React component naming?",
    "shortAnswer": "The component names should start with an uppercase letter but there are few exceptions to this convention. The lowercase tag names with a dot (property accessors) are still considered as valid comp...",
    "detailedAnswer": "The component names should start with an uppercase letter but there are few exceptions to this convention. The lowercase tag names with a dot (property accessors) are still considered as valid component names.\n    For example, the below tag can be compiled to a valid component,\n\n    ```jsx harmony\n         render() {\n              return (\n                <obj.component/> // `React.createElement(obj.component)`\n              )\n        }\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      74,
      72
    ]
  },
  {
    "id": 74,
    "topic": "Core React",
    "difficulty": "Advanced",
    "question": "Is it possible to use async/await in plain React?",
    "shortAnswer": "Yes, you can use async/await in plain React, as long as your JavaScript environment supports ES2017+. Nowadays most modern browsers and build tools support ES2017+ version.",
    "detailedAnswer": "Yes, you can use `async/await` in plain React, as long as your JavaScript environment supports ES2017+. Nowadays most modern browsers and build tools support ES2017+ version. If you're using **Create React App**, **Next.js**, **Remix**, or any modern React setup, `async/await` is supported out of the box through **Babel**.\n\n    ### Example Usage\n\n    ```jsx\n    import { useEffect, useState } from 'react';\n\n    function UserProfile() {\n      const [user, setUser] = useState(null);\n\n      useEffect(() => {\n        const fetchUser = async () => {\n          const response = await fetch('/api/user');\n          const data = await response.json();\n          setUser(data);\n        };\n\n        fetchUser();\n      }, []);\n\n      return user ? <div>Hello, {user.name}</div> : <div>Loading...</div>;\n    }\n    ```\n    But If you're not using a bundler like **Webpack or Babel**, you will need _Babel_ and [transform-async-to-generator](https://babeljs.io/docs/en/babel-plugin-transform-async-to-generator) plugin. However, React Native ships with Babel and a set of transforms.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      75,
      73
    ]
  },
  {
    "id": 75,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are the common folder structures for React?",
    "shortAnswer": "There are two common practices for React project file structure. 1.",
    "detailedAnswer": "There are two common practices for React project file structure.\n\n     1.  **Grouping by features or routes:**\n\n        One common way to structure projects is locate CSS, JS, and tests together, grouped by feature or route.\n\n        ```\n        common/\n        ├─ Avatar.js\n        ├─ Avatar.css\n        ├─ APIUtils.js\n        └─ APIUtils.test.js\n        feed/\n        ├─ index.js\n        ├─ Feed.js\n        ├─ Feed.css\n        ├─ FeedStory.js\n        ├─ FeedStory.test.js\n        └─ FeedAPI.js\n        profile/\n        ├─ index.js\n        ├─ Profile.js\n        ├─ ProfileHeader.js\n        ├─ ProfileHeader.css\n        └─ ProfileAPI.js\n        ```\n\n     2.  **Grouping by file type:**\n\n        Another popular way to structure projects is to group similar files together.\n\n        ```\n        api/\n        ├─ APIUtils.js\n        ├─ APIUtils.test.js\n        ├─ ProfileAPI.js\n        └─ UserAPI.js\n        components/\n        ├─ Avatar.js\n        ├─ Avatar.css\n        ├─ Feed.js\n        ├─ Feed.css\n        ├─ FeedStory.js\n        ├─ FeedStory.test.js\n        ├─ Profile.js\n        ├─ ProfileHeader.js\n        └─ ProfileHeader.css\n        ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      76,
      74
    ]
  },
  {
    "id": 76,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are the popular packages for animation?",
    "shortAnswer": "React Transition Group and React Motion are popular animation packages in React ecosystem..",
    "detailedAnswer": "_React Transition Group_ and _React Motion_ are popular animation packages in React ecosystem.",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      77,
      75
    ]
  },
  {
    "id": 77,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What is the benefit of styles modules?",
    "shortAnswer": "It is recommended to avoid hard coding style values in components. Any values that are likely to be used across different UI components should be extracted into their own modules.",
    "detailedAnswer": "It is recommended to avoid hard coding style values in components. Any values that are likely to be used across different UI components should be extracted into their own modules.\n\n    For example, these styles could be extracted into a separate component:\n\n    ```javascript\n    export const colors = {\n      white,\n      black,\n      blue,\n    };\n\n    export const space = [0, 8, 16, 32, 64];\n    ```\n\n    And then imported individually in other components:\n\n    ```javascript\n    import { space, colors } from \"./styles\";\n    ```",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      78,
      76
    ]
  },
  {
    "id": 78,
    "topic": "Core React",
    "difficulty": "Intermediate",
    "question": "What are the popular React-specific linters?",
    "shortAnswer": "ESLint is a popular JavaScript linter. There are plugins available that analyse specific code styles.",
    "detailedAnswer": "ESLint is a popular JavaScript linter. There are plugins available that analyse specific code styles. One of the most common for React is an npm package called `eslint-plugin-react`. By default, it will check a number of best practices, with rules checking things from keys in iterators to a complete set of prop types.\n\n    Another popular plugin is `eslint-plugin-jsx-a11y`, which will help fix common issues with accessibility. As JSX offers slightly different syntax to regular HTML, issues with `alt` text and `tabindex`, for example, will not be picked up by regular plugins.\n\n\n\n## React Router",
    "codeExample": "",
    "interviewTip": "Outline how this concept works. Mention performance considerations (like re-renders) and how it fits into the Virtual DOM/reconciliation model. Proactively note how modern functional components handle it compared to legacy class components.",
    "relatedQuestions": [
      1,
      77
    ]
  },
  {
    "id": 79,
    "topic": "React Router",
    "difficulty": "Beginner",
    "question": "What is React Router?",
    "shortAnswer": "React Router is a powerful routing library built on top of React that helps you add new screens and flows to your application incredibly quickly, all while keeping the URL in sync with what's being...",
    "detailedAnswer": "React Router is a powerful routing library built on top of React that helps you add new screens and flows to your application incredibly quickly, all while keeping the URL in sync with what's being displayed on the page.",
    "codeExample": "",
    "interviewTip": "Explain how client-side routing avoids full-page refreshes. Discuss the history library abstraction and key changes in Router v6 (like useNavigate, Routes). Note how route-based code splitting (React.lazy) helps improve bundle size.",
    "relatedQuestions": [
      79,
      80,
      81,
      82
    ]
  },
  {
    "id": 80,
    "topic": "React Router",
    "difficulty": "Advanced",
    "question": "How React Router is different from history library?",
    "shortAnswer": "React Router is a wrapper around the history library which handles interaction with the browser's window.history with its browser and hash histories. It also provides memory history which is useful...",
    "detailedAnswer": "React Router is a wrapper around the `history` library which handles interaction with the browser's `window.history` with its browser and hash histories. It also provides memory history which is useful for environments that don't have global history, such as mobile app development (React Native) and unit testing with Node.",
    "codeExample": "",
    "interviewTip": "Explain how client-side routing avoids full-page refreshes. Discuss the history library abstraction and key changes in Router v6 (like useNavigate, Routes). Note how route-based code splitting (React.lazy) helps improve bundle size.",
    "relatedQuestions": [
      79,
      80,
      81,
      82
    ]
  }
];
