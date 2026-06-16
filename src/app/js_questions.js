// Automatically parsed JavaScript Interview Questions & Answers database
export const JS_QUESTIONS = [
  {
    "id": 1001,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What are the possible ways to create objects in JavaScript",
    "shortAnswer": "There are many ways to create objects in javascript as mentioned below: 1. **Object literal syntax:** The object literal syntax (or object initializer), is a comma-separated set of name-value pairs...",
    "detailedAnswer": "There are many ways to create objects in javascript as mentioned below:\n\n    1. **Object literal syntax:**\n\n       The object literal syntax (or object initializer), is a comma-separated set of name-value pairs wrapped in curly braces.\n\n       ```javascript\n       var object = {\n         name: \"Sudheer\",\n         age: 34,\n       };\n       ```\n\n       Object literal property values can be of any data type, including array, function, and nested object.\n\n       **Note:** This is one of the easiest ways to create an object and it's most commonly used for creating simple, ad-hoc objects.\n\n    2. **Object constructor:**\n\n       The simplest way to create an empty object is using the `Object` constructor. Currently this approach is not recommended.\n\n       ```javascript\n       var object = new Object();\n       ```\n\n       The `Object()` is a built-in constructor function so \"new\" keyword is not required for creating plain objects. The above code snippet can be re-written as:\n\n       ```javascript\n       var object = Object();\n       ```\n       However, `Object()` can be used to either create a plain object or convert a given value into its corresponding object wrapper, whereas `new Object()` is specifically used to explicitly create a new object instance.\n       \n    3. **Object's create method:**\n\n       The `create` method of Object is used to create a new object by passing the specified prototype object and properties as arguments, i.e., this pattern is helpful to create new objects based on existing objects. In other words, this is useful for setting up **prototypal inheritance**. The second argument is optional and it is used to create properties on a newly created object.\n\n       The following code creates a new empty object whose prototype is null.\n\n       ```javascript\n       var object = Object.create(null);\n       ```\n\n       The following example creates an object along with additional new properties.\n\n       ```javascript\n       let vehicle = {\n         wheels: \"4\",\n         fuelType: \"Gasoline\",\n         color: \"Green\",\n       };\n       let carProps = {\n         type: {\n           value: \"Volkswagen\",\n         },\n         model: {\n           value: \"Golf\",\n         },\n       };\n\n       var car = Object.create(vehicle, carProps);\n       console.log(car);\n       ```\n\n    4. **Function constructor:**\n\n       In this approach, create any function and apply the new operator to create object instances. This was the main way to do constructor-based OOP before ES6 classes.\n\n       ```javascript\n       function Person(name) {\n         this.name = name;\n         this.age = 21;\n       }\n       var object = new Person(\"Sudheer\");\n       ```\n    5. **Function constructor with prototype:**\n\n       This is similar to function constructor but it uses prototype for their properties and methods. Using prototype means you're sharing methods/properties across instances, which saves memory and improve performance.\n\n       ```javascript\n       function Person() {}\n       Person.prototype.name = \"Sudheer\";\n       var object = new Person();\n       ```\n\n       This is equivalent to creating an instance with `Object.create` method with a function prototype and then calling that function with an instance and parameters as arguments.\n\n       ```javascript\n       function func(x, y, z) {\n        this.x = x;\n        this.y = y;\n        this.z = z;\n       }\n\n       var instance = new func(1, 2, 3);\n       ```\n\n       **(OR)**\n\n       ```javascript\n       function func(x, y, z) {\n          this.x = x;\n          this.y = y;\n          this.z = z;\n       }\n       // Create a new instance using function prototype.\n       var newInstance = Object.create(func.prototype);\n\n       // Call the function\n       var result = func.call(newInstance, 1, 2, 3);\n\n       // If the result is a non-null object then use it otherwise just use the new instance.\n       console.log(result && typeof result === 'object' ? result : newInstance);\n       ```\n\n    6. **Object's assign method:**\n\n       The `Object.assign` method is used to copy all the properties from one or more source objects and stores them into a target object. This is mainly used for cloning and merging\n\n       The following code creates a new staff object by copying properties of his working company and the car he owns.\n\n       ```javascript\n       const orgObject = { company: \"XYZ Corp\" };\n       const carObject = { name: \"Toyota\" };\n       const staff = Object.assign({}, orgObject, carObject);\n       ```\n\n    7. **ES6 Class syntax:**\n\n       ES6 introduces class feature to create objects. This is syntactic sugar over the prototype-based system.\n\n       ```javascript\n       class Person {\n         constructor(name) {\n           this.name = name;\n         }\n       }\n\n       var object = new Person(\"Sudheer\");\n       ```\n\n    8. **Singleton pattern:**\n\n       A Singleton is an object which can only be instantiated one time. Repeated calls to its constructor return the same instance. This way one can ensure that they don't accidentally create multiple instances.\n\n        ##### Singleton with Closure (Classic JS Pattern)\n        ```javascript\n        const Singleton = (function () {\n        let instance;\n\n        function createInstance() {\n          return { name: \"Sudheer\" };\n        }\n\n        return {\n          getInstance: function () {\n            if (!instance) {\n              instance = createInstance();\n            }\n            return instance;\n          }\n        };\n        })();\n\n        // Usage\n        const obj1 = Singleton.getInstance();\n        const obj2 = Singleton.getInstance();\n\n        console.log(obj1 === obj2); // true\n        ```\n         In modern JavaScript applications, singletons are commonly implemented using ES6 modules for their built-in caching behavior, or closures for encapsulated state management.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var object = {\n         name: \"Sudheer\",\n         age: 34,\n       };",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1008,
      1192,
      1002,
      1124
    ]
  },
  {
    "id": 1002,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is a prototype chain",
    "shortAnswer": "The prototype chain is a core concept in JavaScript’s inheritance model. It allows objects to inherit properties and methods from other objects. When you try to access a property or method on an ob...",
    "detailedAnswer": "The prototype chain is a core concept in JavaScript’s inheritance model. It allows objects to inherit properties and methods from other objects. When you try to access a property or method on an object, JavaScript first looks for it on that object itself. If it’s not found, the engine looks up the object's internal `[[Prototype]]` reference (accessible via `Object.getPrototypeOf(obj)` or the deprecated `__proto__` property) and continues searching up the chain until it finds the property or reaches the end (usually `null`).\n\n    For objects created via constructor functions, the prototype chain starts with the instance, then refers to the constructor’s `.prototype` object, and continues from there. For example:\n\n    ```javascript\n    function Person() {}\n    const person1 = new Person();\n\n    console.log(Object.getPrototypeOf(person1) === Person.prototype); // true\n    ```\n\n    This mechanism allows for property and method sharing among objects, enabling code reuse and a form of inheritance.\n\n    **Summary:**\n\n    *   The prototype chain enables inheritance in JavaScript.\n    *   If a property isn’t found on an object, JavaScript looks up its prototype chain.\n    *   The prototype of an object instance can be accessed with `Object.getPrototypeOf(obj)` or `__proto__`.\n    *   The prototype of a constructor function is available via `Constructor.prototype`.\n    *   The chain ends when the prototype is `null`.\n\n    The prototype chain among objects appears as below, \n    \n    ![Screenshot](images/prototype_chain.png)\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function Person() {}\n    const person1 = new Person();\n\n    console.log(Object.getPrototypeOf(person1) === Person.prototype); // true",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1179,
      1191,
      1148,
      1217
    ]
  },
  {
    "id": 1003,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the Difference Between `call`, `apply`, and `bind`",
    "shortAnswer": "In JavaScript, `call`, `apply`, and `bind` are methods that allow you to control the context (`this` value) in which a function is executed. While their purposes are similar, they differ in how the...",
    "detailedAnswer": "In JavaScript, `call`, `apply`, and `bind` are methods that allow you to control the context (`this` value) in which a function is executed. While their purposes are similar, they differ in how they handle arguments and when the function is invoked.\n\n  ---\n\n  #### `call`\n\n  - **Description:**  \n    The `call()` method invokes a function immediately, allowing you to specify the value of `this` and pass arguments individually (comma-separated).\n\n  - **Syntax:**  \n    ```js\n    func.call(thisArg, arg1, arg2, ...)\n    ```\n\n  - **Example:**\n    ```js\n    var employee1 = { firstName: \"John\", lastName: \"Rodson\" };\n    var employee2 = { firstName: \"Jimmy\", lastName: \"Baily\" };\n\n    function invite(greeting1, greeting2) {\n      console.log(\n        greeting1 + \" \" + this.firstName + \" \" + this.lastName + \", \" + greeting2\n      );\n    }\n\n    invite.call(employee1, \"Hello\", \"How are you?\"); // Hello John Rodson, How are you?\n    invite.call(employee2, \"Hello\", \"How are you?\"); // Hello Jimmy Baily, How are you?\n    ```\n\n  ---\n\n  #### `apply`\n\n  - **Description:**  \n    The `apply()` method is similar to `call()`, but it takes the function arguments as an array (or array-like object) instead of individual arguments.\n\n  - **Syntax:**  \n    ```js\n    func.apply(thisArg, [argsArray])\n    ```\n\n  - **Example:**\n    ```js\n    var employee1 = { firstName: \"John\", lastName: \"Rodson\" };\n    var employee2 = { firstName: \"Jimmy\", lastName: \"Baily\" };\n\n    function invite(greeting1, greeting2) {\n      console.log(\n        greeting1 + \" \" + this.firstName + \" \" + this.lastName + \", \" + greeting2\n      );\n    }\n\n    invite.apply(employee1, [\"Hello\", \"How are you?\"]); // Hello John Rodson, How are you?\n    invite.apply(employee2, [\"Hello\", \"How are you?\"]); // Hello Jimmy Baily, How are you?\n    ```\n\n  ---\n\n  #### `bind`\n\n  - **Description:**  \n    The `bind()` method creates a new function with a specific `this` value and, optionally, preset initial arguments. Unlike `call` and `apply`, `bind` does **not** immediately invoke the function; instead, it returns a new function that you can call later.\n\n  - **Syntax:**  \n    ```js\n    var boundFunc = func.bind(thisArg[, arg1[, arg2[, ...]]])\n    ```\n\n  - **Example:**\n    ```js\n    var employee1 = { firstName: \"John\", lastName: \"Rodson\" };\n    var employee2 = { firstName: \"Jimmy\", lastName: \"Baily\" };\n\n    function invite(greeting1, greeting2) {\n      console.log(\n        greeting1 + \" \" + this.firstName + \" \" + this.lastName + \", \" + greeting2\n      );\n    }\n\n    var inviteEmployee1 = invite.bind(employee1);\n    var inviteEmployee2 = invite.bind(employee2);\n\n    inviteEmployee1(\"Hello\", \"How are you?\"); // Hello John Rodson, How are you?\n    inviteEmployee2(\"Hello\", \"How are you?\"); // Hello Jimmy Baily, How are you?\n    ```\n\n  ---\n\n  #### Summary\n\n  | Method | Invokes Function Immediately? | How Arguments Are Passed         | Returns      |\n  |--------|-------------------------------|----------------------------------|--------------|\n  | `call` | Yes                           | Comma-separated list             | Function's result |\n  | `apply`| Yes                           | Array or array-like object       | Function's result |\n  | `bind` | No                            | (Optional) preset, then rest     | New function      |\n\n  ---\n\n  ## Key Points\n\n  - **`call`** and **`apply`** are almost interchangeable; both invoke the function immediately, but differ in how arguments are passed.\n      - _Tip:_ \"Call is for Comma-separated, Apply is for Array.\"\n  - **`bind`** does not execute the function immediately. Instead, it creates a new function with the specified `this` value and optional arguments, which can be called later.\n\n  - Use `call` or `apply` when you want to immediately invoke a function with a specific `this` context. Use `bind` when you want to create a new function with a specific `this` context to be invoked later.\n  \n  ---\n\n  **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "func.call(thisArg, arg1, arg2, ...)",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1379,
      1175,
      1098,
      1005
    ]
  },
  {
    "id": 1004,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Beginner",
    "question": "What is JSON and its common operations",
    "shortAnswer": "**JSON (JavaScript Object Notation)** is a lightweight, text-based data format that uses JavaScript object syntax for structuring data. It was popularized by Douglas Crockford and is widely used fo...",
    "detailedAnswer": "**JSON (JavaScript Object Notation)** is a lightweight, text-based data format that uses JavaScript object syntax for structuring data. It was popularized by Douglas Crockford and is widely used for transmitting data between a server and a client in web applications. JSON files typically have a `.json` extension and use the MIME type `application/json`. \n\n    #### Common Operations with JSON\n\n    1. **Parsing**: Transforming a JSON-formatted string into a native JavaScript object.\n      ```js\n      const obj = JSON.parse(jsonString);\n      ```\n      - Example:  \n        ```js\n        const jsonString = '{\"name\":\"John\",\"age\":30}';\n        const obj = JSON.parse(jsonString);  // { name: \"John\", age: 30 }\n        ```\n\n    2. **Stringification**: Converting a JavaScript object into a JSON-formatted string, commonly used for data transmission or storage.\n      ```js\n      const jsonString = JSON.stringify(object);\n      ```\n      - Example:  \n        ```js\n        const obj = { name: \"Jane\", age: 25 };\n        const jsonString = JSON.stringify(obj);  // '{\"name\":\"Jane\",\"age\":25}'\n        ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const obj = JSON.parse(jsonString);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1252,
      1134,
      1447,
      1213
    ]
  },
  {
    "id": 1005,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of the array slice method",
    "shortAnswer": "The `slice()` method in JavaScript is used to extract a section of an array, returning a new array containing the selected elements. It does not modify the original array. The method takes two argu...",
    "detailedAnswer": "The `slice()` method in JavaScript is used to extract a section of an array, returning a new array containing the selected elements. It does not modify the original array. The method takes two arguments:\n\n    - **start**: The index at which extraction begins (inclusive).\n    - **end** (optional): The index before which to end extraction (exclusive). If omitted, extraction continues to the end of the array.\n\n    You can also use negative indices, which count from the end of the array.\n\n    #### Examples:\n\n    ```js\n    let arrayIntegers = [1, 2, 3, 4, 5];\n\n    let arrayIntegers1 = arrayIntegers.slice(0, 2);    // [1, 2]\n    let arrayIntegers2 = arrayIntegers.slice(2, 3);    // [3]\n    let arrayIntegers3 = arrayIntegers.slice(4);       // [5]\n    let arrayIntegers4 = arrayIntegers.slice(-3, -1);  // [3, 4]\n    ```\n\n    **Note:**  \n    The `slice()` method does **not** mutate (change) the original array; instead, it returns a new array containing the extracted elements.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let arrayIntegers = [1, 2, 3, 4, 5];\n\n    let arrayIntegers1 = arrayIntegers.slice(0, 2);    // [1, 2]\n    let arrayIntegers2 = arrayIntegers.slice(2, 3);    // [3]\n    let arrayIntegers3 = arrayIntegers.slice(4);       // [5]\n    let arrayIntegers4 = arrayIntegers.slice(-3, -1);  // [3, 4]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1153,
      1154,
      1025,
      1232
    ]
  },
  {
    "id": 1006,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of the array splice method",
    "shortAnswer": "The `splice()` method in JavaScript is used to add, remove, or replace elements within an array. Unlike `slice()`, which creates a shallow copy and does not alter the original array, `splice()` **m...",
    "detailedAnswer": "The `splice()` method in JavaScript is used to add, remove, or replace elements within an array. Unlike `slice()`, which creates a shallow copy and does not alter the original array, `splice()` **modifies the original array in place** and returns an array containing the removed elements.\n\n    #### Syntax\n\n    ```javascript\n    array.splice(start, deleteCount, item1, item2, ...)\n    ```\n    - **start:** The index at which to start changing the array.\n    - **deleteCount:** (Optional) The number of elements to remove from the array. If omitted, all elements from the start index to the end of the array will be removed.\n    - **item1, item2, ...:** (Optional) Elements to add to the array, starting at the start position.\n\n    #### Examples\n\n    ```javascript\n    let arrayIntegersOriginal1 = [1, 2, 3, 4, 5];\n    let arrayIntegersOriginal2 = [1, 2, 3, 4, 5];\n    let arrayIntegersOriginal3 = [1, 2, 3, 4, 5];\n\n    // Remove the first two elements\n    let arrayIntegers1 = arrayIntegersOriginal1.splice(0, 2); \n    // arrayIntegers1: [1, 2]\n    // arrayIntegersOriginal1 (after): [3, 4, 5]\n\n    // Remove all elements from index 3 onwards\n    let arrayIntegers2 = arrayIntegersOriginal2.splice(3);     \n    // arrayIntegers2: [4, 5]\n    // arrayIntegersOriginal2 (after): [1, 2, 3]\n\n    // Remove 1 element at index 3, then insert \"a\", \"b\", \"c\" at that position\n    let arrayIntegers3 = arrayIntegersOriginal3.splice(3, 1, \"a\", \"b\", \"c\"); \n    // arrayIntegers3: [4]\n    // arrayIntegersOriginal3 (after): [1, 2, 3, \"a\", \"b\", \"c\", 5]\n    ```\n\n    **Note:**  \n    - The `splice()` method **modifies the original array**.\n    - It returns an array containing the elements that were removed (if any).\n    - You can use it both to remove and insert elements in a single operation.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "array.splice(start, deleteCount, item1, item2, ...)",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1025,
      1434,
      1273,
      1333
    ]
  },
  {
    "id": 1007,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between slice and splice",
    "shortAnswer": "Here are the key differences between `slice()` and `splice()` methods in JavaScript arrays: **Summary:** - Use `slice()` when you want to copy or extract elements without altering the original array.",
    "detailedAnswer": "Here are the key differences between `slice()` and `splice()` methods in JavaScript arrays:\n\n    | `slice()`                                         | `splice()`                                          |\n    | ------------------------------------------------- | --------------------------------------------------- |\n    | Does **not** modify the original array (immutable) | Modifies the original array (mutable)               |\n    | Returns a **shallow copy** (subset) of selected elements | Returns an array of the **removed** elements           |\n    | Used to **extract** elements from an array         | Used to **add**, **remove**, or **replace** elements in an array |\n    | Syntax: `array.slice(start, end)`                  | Syntax: `array.splice(start, deleteCount, ...items)`             |\n\n    **Summary:**  \n    - Use `slice()` when you want to copy or extract elements without altering the original array.\n    - Use `splice()` when you need to add, remove, or replace elements and want to change the original array.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1009,
      1183,
      1156,
      1368
    ]
  },
  {
    "id": 1008,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you compare Object and Map",
    "shortAnswer": "**Objects** and **Maps** both allow you to associate keys with values, retrieve those values, delete keys, and check if a key exists. Historically, Objects have been used as Maps, but there are sev...",
    "detailedAnswer": "**Objects** and **Maps** both allow you to associate keys with values, retrieve those values, delete keys, and check if a key exists. Historically, Objects have been used as Maps, but there are several key differences that make `Map` a better choice in certain scenarios:\n\n    | Feature                  | Object                                              | Map                                                      |\n    |--------------------------|-----------------------------------------------------|----------------------------------------------------------|\n    | **Key Types**            | Only strings and symbols are valid keys             | Any value can be used as a key (objects, functions, primitives) |\n    | **Key Order**            | Keys are unordered (in practice, insertion order is mostly preserved for string keys, but not guaranteed) | Keys are ordered by insertion; iteration follows insertion order |\n    | **Size Property**        | No built-in way to get the number of keys; must use `Object.keys(obj).length` | Use the `.size` property for the number of entries        |\n    | **Iterability**          | Not directly iterable; must use `Object.keys`, `Object.values`, or `Object.entries` | Directly iterable with `for...of`, `.keys()`, `.values()`, `.entries()` |\n    | **Prototype**            | Has a prototype chain; may have default properties that can collide with custom keys (can be avoided with `Object.create(null)`) | Does not have a prototype, so there are no default keys   |\n    | **Performance**          | May be less efficient for frequent additions/removals | Optimized for frequent additions and deletions            |\n    | **Serialization**        | Can be easily serialized to JSON                    | Cannot be directly serialized to JSON                     |\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1369,
      1241,
      1255,
      1475
    ]
  },
  {
    "id": 1009,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between == and === operators",
    "shortAnswer": "JavaScript provides two types of equality operators: - **Loose equality (`==`, `!=`)**: Performs type conversion if the types differ, comparing values after converting them to a common type. - **St...",
    "detailedAnswer": "JavaScript provides two types of equality operators:\n\n    - **Loose equality (`==`, `!=`)**: Performs type conversion if the types differ, comparing values after converting them to a common type.\n    - **Strict equality (`===`, `!==`)**: Compares both value and type, without any type conversion.\n\n    #### Strict Equality (`===`)\n    - Two strings are strictly equal if they have exactly the same sequence of characters and length.\n    - Two numbers are strictly equal if they have the same numeric value.\n      - **Special cases:**\n        - `NaN === NaN` is `false`\n        - `+0 === -0` is `true`\n    - Two booleans are strictly equal if both are `true` or both are `false`.\n    - Two objects are strictly equal if they refer to the **same object** in memory.\n    - `null` and `undefined` are **not** strictly equal.\n\n    #### Loose Equality (`==`)\n    - Converts operands to the same type before making the comparison.\n    - `null == undefined` is `true`.\n    - `\"1\" == 1` is `true` because the string is converted to a number.\n    - `0 == false` is `true` because `false` is converted to `0`.\n\n    #### Examples:\n\n    ```javascript\n    0 == false            // true      (loose equality, type coercion)\n    0 === false           // false     (strict equality, different types)\n    1 == \"1\"              // true      (string converted to number)\n    1 === \"1\"             // false     (different types)\n    null == undefined     // true      (special case)\n    null === undefined    // false     (different types)\n    '0' == false          // true      ('0' is converted to 0)\n    '0' === false         // false     (different types)\n    NaN == NaN            // false     (NaN is never equal to itself)\n    NaN === NaN           // false\n    [] == []              // false     (different array objects)\n    [] === []             // false\n    {} == {}              // false     (different object references)\n    {} === {}             // false\n    ```\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "0 == false            // true      (loose equality, type coercion)\n    0 === false           // false     (strict equality, different types)\n    1 == \"1\"              // true      (string converted to number)\n    1 === \"1\"             // false     (different types)\n    null == undefined     // true      (special case)\n    null === undefined    // false     (different types)\n    '0' == false          // true      ('0' is converted to 0)\n    '0' === false         // false     (different types)\n    NaN == NaN            // false     (NaN is never equal to itself)\n    NaN === NaN           // false\n    [] == []              // false     (different array objects)\n    [] === []             // false\n    {} == {}              // false     (different object references)\n    {} === {}             // false",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1381,
      1332,
      1334,
      1347
    ]
  },
  {
    "id": 1010,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are lambda expressions or arrow functions",
    "shortAnswer": "**Arrow functions** (also known as \"lambda expressions\") provide a concise syntax for writing function expressions in JavaScript. Introduced in ES6, arrow functions are often shorter and more reada...",
    "detailedAnswer": "**Arrow functions** (also known as \"lambda expressions\") provide a concise syntax for writing function expressions in JavaScript. Introduced in ES6, arrow functions are often shorter and more readable, especially for simple operations or callbacks.\n\n    #### Key Features:\n    - Arrow functions do **not** have their own `this`, `arguments`, `super`, or `new.target` bindings. They inherit these from their surrounding (lexical) context.\n    - They are best suited for non-method functions, such as callbacks or simple computations.\n    - Arrow functions **cannot** be used as constructors and do not have a `prototype` property.\n    - They also cannot be used with `new`, `yield`, or as generator functions.\n\n    #### Syntax Examples:\n\n    ```javascript\n    const arrowFunc1 = (a, b) => a + b;    // Multiple parameters, returns a + b\n    const arrowFunc2 = a => a * 10;        // Single parameter (parentheses optional), returns a * 10\n    const arrowFunc3 = () => {};           // No parameters, returns undefined\n    const arrowFunc4 = (a, b) => {\n      // Multiple statements require curly braces and explicit return\n      const sum = a + b;\n      return sum * 2;\n    };\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const arrowFunc1 = (a, b) => a + b;    // Multiple parameters, returns a + b\n    const arrowFunc2 = a => a * 10;        // Single parameter (parentheses optional), returns a * 10\n    const arrowFunc3 = () => {};           // No parameters, returns undefined\n    const arrowFunc4 = (a, b) => {\n      // Multiple statements require curly braces and explicit return\n      const sum = a + b;\n      return sum * 2;\n    };",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1031,
      1020,
      1041,
      1275
    ]
  },
  {
    "id": 1011,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is a first class function",
    "shortAnswer": "In JavaScript, **first-class functions(first-class citizens)** mean that functions are treated like any other variable. That means: 1. You can assign a function to a variable. 2. You can pass a fun...",
    "detailedAnswer": "In JavaScript, **first-class functions(first-class citizens)** mean that functions are treated like any other variable. That means:\n\n    1. You can assign a function to a variable.\n    2. You can pass a function as an argument to another function.\n    3. You can return a function from another function.\n\n    This capability enables powerful patterns like callbacks, higher-order functions, event handling, and functional programming in JavaScript.\n    \n    For example, the handler function below is assigned to a variable and then passed as an argument to the `addEventListener` method.\n\n    ```javascript\n    const handler = () => console.log(\"This is a click handler function\");\n    document.addEventListener(\"click\", handler);\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const handler = () => console.log(\"This is a click handler function\");\n    document.addEventListener(\"click\", handler);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1342,
      1199,
      1366,
      1256
    ]
  },
  {
    "id": 1012,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is a first order function",
    "shortAnswer": "A first-order function is a function that doesn’t accept another function as an argument and doesn’t return a function as its return value. i.e,  It's a regular function that works with primitive o...",
    "detailedAnswer": "A first-order function is a function that doesn’t accept another function as an argument and doesn’t return a function as its return value. i.e,  It's a regular function that works with primitive or non-function values.\n\n    ```javascript\n    const firstOrder = () => console.log(\"I am a first order function!\");\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const firstOrder = () => console.log(\"I am a first order function!\");",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1147,
      1069,
      1244,
      1083
    ]
  },
  {
    "id": 1013,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is a higher order function",
    "shortAnswer": "A higher-order function is a function that either accepts another function as an argument, returns a function as its result, or both. This concept is a core part of JavaScript's functional programm...",
    "detailedAnswer": "A higher-order function is a function that either accepts another function as an argument, returns a function as its result, or both. This concept is a core part of JavaScript's functional programming capabilities and is widely used for creating modular, reusable, and expressive code.\n\n    The syntactic structure of higher order function will be explained with an example as follows,\n\n      ```javascript\n      // First-order function (does not accept or return another function)\n      const firstOrderFunc = () => \n        console.log(\"Hello, I am a first-order function\");\n\n      // Higher-order function (accepts a function as an argument)\n      const higherOrder = (callback) => callback();\n\n      // Passing the first-order function to the higher-order function\n      higherOrder(firstOrderFunc);\n      ```\n\n    In this example:\n\n    1. `firstOrderFunc` is a regular (first-order) function.\n\n    2. `higherOrder` is a higher-order function because it takes another function as an argument.\n\n    3. `firstOrderFunc` is also called a **callback function** because it is passed to and executed by another function.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "// First-order function (does not accept or return another function)\n      const firstOrderFunc = () => \n        console.log(\"Hello, I am a first-order function\");\n\n      // Higher-order function (accepts a function as an argument)\n      const higherOrder = (callback) => callback();\n\n      // Passing the first-order function to the higher-order function\n      higherOrder(firstOrderFunc);",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1082,
      1041,
      1031,
      1021
    ]
  },
  {
    "id": 1014,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is a unary function",
    "shortAnswer": "A unary function (also known as a **monadic** function) is a function that **accepts exactly one argument**. The term \"unary\" simply refers to the function's arity—the number of arguments it takes....",
    "detailedAnswer": "A unary function (also known as a **monadic** function) is a function that **accepts exactly one argument**. The term \"unary\" simply refers to the function's arity—the number of arguments it takes.\n\n    Let us take an example of unary function,\n\n    ```javascript\n    const unaryFunction = (a) => console.log(a + 10); // This will add 10 to the input and log the result\n    unaryFunction(5); // Output: 15\n    ```\n    In this example:\n\n    - `unaryFunction` takes a single parameter `a`, making it a unary function.\n    - It performs a simple operation: adding 10 to the input and printing the result.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const unaryFunction = (a) => console.log(a + 10); // This will add 10 to the input and log the result\n    unaryFunction(5); // Output: 15",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1071,
      1017,
      1067,
      1023
    ]
  },
  {
    "id": 1015,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the currying function",
    "shortAnswer": "**Currying** is the process of transforming a function with **multiple arguments** into a sequence of **nested functions**, each accepting **only one argument** at a time. This concept is named aft...",
    "detailedAnswer": "**Currying** is the process of transforming a function with **multiple arguments** into a sequence of **nested functions**, each accepting **only one argument** at a time.\n\n    This concept is named after mathematician **Haskell Curry**, and is commonly used in functional programming to enhance modularity and reuse.\n\n\n    ## Before Currying (Normal n-ary Function)\n\n    ```javascript\n    const multiArgFunction = (a, b, c) => a + b + c;\n\n    console.log(multiArgFunction(1, 2, 3)); // Output: 6\n    ```\n    This is a standard function that takes three arguments at once.\n\n    ## After Currying (Unary Function Chain)\n    ```javascript\n    const curryUnaryFunction = (a) => (b) => (c) => a + b + c;\n\n    console.log(curryUnaryFunction(1));       // Returns: function (b) => ...\n    console.log(curryUnaryFunction(1)(2));    // Returns: function (c) => ...\n    console.log(curryUnaryFunction(1)(2)(3)); // Output: 6\n\n    ```\n    Each function in the chain accepts one argument and returns the next function, until all arguments are provided and the final result is computed.\n\n    ## Benefits of Currying\n      - Improves code reusability\n      → You can partially apply functions with known arguments.\n\n      - Enhances functional composition\n      → Easier to compose small, pure functions.\n\n      - Encourages clean, modular code\n      → You can split logic into smaller single-responsibility functions.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const multiArgFunction = (a, b, c) => a + b + c;\n\n    console.log(multiArgFunction(1, 2, 3)); // Output: 6",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1069,
      1450,
      1019,
      1014
    ]
  },
  {
    "id": 1016,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is a pure function",
    "shortAnswer": "A **pure function** is a function whose output depends only on its input arguments and produces no side effects. This means that given the same inputs, a pure function will always return the same o...",
    "detailedAnswer": "A **pure function** is a function whose output depends only on its input arguments and produces no side effects. This means that given the same inputs, a pure function will always return the same output, and it does not modify any external state or data.\n\n    Let's take an example to see the difference between pure and impure functions,\n\n    #### Example: Pure vs. Impure Functions\n\n    ```javascript\n    // Impure Function\n    let numberArray = [];\n    const impureAddNumber = (number) => numberArray.push(number);\n\n    // Pure Function\n    const pureAddNumber = (number) => (inputArray) =>\n      inputArray.concat([number]);\n\n    // Usage\n    console.log(impureAddNumber(6)); // returns 1\n    console.log(numberArray);        // returns [6]\n\n    console.log(pureAddNumber(7)(numberArray)); // returns [6, 7]\n    console.log(numberArray);                   // remains [6]\n    ```\n    - `impureAddNumber` changes the external variable numberArray and returns the new length of the array, making it impure.\n    - `pureAddNumber` creates a new array with the added number and does not modify the original array, making it pure.",
    "codeExample": "// Impure Function\n    let numberArray = [];\n    const impureAddNumber = (number) => numberArray.push(number);\n\n    // Pure Function\n    const pureAddNumber = (number) => (inputArray) =>\n      inputArray.concat([number]);\n\n    // Usage\n    console.log(impureAddNumber(6)); // returns 1\n    console.log(numberArray);        // returns [6]\n\n    console.log(pureAddNumber(7)(numberArray)); // returns [6, 7]\n    console.log(numberArray);                   // remains [6]",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1151,
      1010,
      1329,
      1215
    ]
  },
  {
    "id": 1017,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the benefits of pure functions",
    "shortAnswer": "Some of the major benefits of pure functions are listed below, - **Easier testing:** Since output depends only on input, pure functions are simple to test. - **Predictability:** No hidden side effe...",
    "detailedAnswer": "Some of the major benefits of pure functions are listed below,\n\n    - **Easier testing:** Since output depends only on input, pure functions are simple to test.\n    - **Predictability:** No hidden side effects make behavior easier to reason about.\n    - **Immutability:** Pure functions align with ES6 best practices, such as preferring const over let, supporting safer and more maintainable code.\n    - **No side effects:** Reduces bugs related to shared state or mutation.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1247,
      1015,
      1402,
      1244
    ]
  },
  {
    "id": 1018,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the purpose of the let keyword",
    "shortAnswer": "The `let` keyword in JavaScript is used to declare a **block-scoped local variable**. This means that variables declared with `let` are only accessible within the block, statement, or expression wh...",
    "detailedAnswer": "The `let` keyword in JavaScript is used to declare a **block-scoped local variable**. This means that variables declared with `let` are only accessible within the block, statement, or expression where they are defined. This is a significant improvement over the older `var` keyword, which is function-scoped (or globally-scoped if declared outside a function), and does not respect block-level scoping.\n\n    #### Key Features of `let`:\n    - **Block Scope:** The variable exists only within the nearest enclosing block (e.g., inside an `{}` pair).\n    - **No Hoisting Issues:** While `let` declarations are hoisted, they are not initialized until the code defining them is executed. Accessing them before declaration results in a ReferenceError (temporal dead zone).\n    - **No Redeclaration:** The same variable cannot be declared twice in the same scope with `let`.\n\n    #### Example:\n\n    ```javascript\n    let counter = 30;\n    if (counter === 30) {\n      let counter = 31;\n      console.log(counter); // Output: 31 (block-scoped variable inside if-block)\n    }\n    console.log(counter); // Output: 30 (outer variable, unaffected by inner block)\n    ```\n\n    In this example, the `counter` inside the `if` block is a separate variable from the one outside. The `let` keyword ensures that both have their own distinct scope.\n\n    In summary, you need to use `let` when you want variables to be limited to the block in which they are defined, preventing accidental overwrites and bugs related to variable scope.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let counter = 30;\n    if (counter === 30) {\n      let counter = 31;\n      console.log(counter); // Output: 31 (block-scoped variable inside if-block)\n    }\n    console.log(counter); // Output: 30 (outer variable, unaffected by inner block)",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1017,
      1453,
      1436,
      1215
    ]
  },
  {
    "id": 1019,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the difference between let and var",
    "shortAnswer": "You can list out the differences in a tabular format Let's take an example to see the difference, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can list out the differences in a tabular format\n\n    | var                                                            | let                                           |\n    | -------------------------------------------------------------- | --------------------------------------------- |\n    | It has been available from the beginning of JavaScript         | Introduced as part of ES6                     |\n    | It has function scope                                          | It has block scope                            |\n    | Variable declaration will be hoisted, initialized as undefined | Hoisted but not initialized                   |\n    | It is possible to re-declare the variable in the same scope    | It is not possible to re-declare the variable |\n\n    Let's take an example to see the difference,\n\n    ```javascript\n    function userDetails(username) {\n      if (username) {\n        console.log(salary); // undefined due to hoisting\n        console.log(age); // ReferenceError: Cannot access 'age' before initialization\n        let age = 30;\n        var salary = 10000;\n      }\n      console.log(salary); //10000 (accessible due to function scope)\n      console.log(age); //error: age is not defined(due to block scope)\n    }\n    userDetails(\"John\");\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function userDetails(username) {\n      if (username) {\n        console.log(salary); // undefined due to hoisting\n        console.log(age); // ReferenceError: Cannot access 'age' before initialization\n        let age = 30;\n        var salary = 10000;\n      }\n      console.log(salary); //10000 (accessible due to function scope)\n      console.log(age); //error: age is not defined(due to block scope)\n    }\n    userDetails(\"John\");",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1216,
      1010,
      1071,
      1026
    ]
  },
  {
    "id": 1020,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the reason to choose the name let as a keyword",
    "shortAnswer": "The keyword `let` was chosen because it originates from mathematical notation, where \"let\" is used to introduce new variables (for example, \"let x = 5\"). This term was adopted by several early prog...",
    "detailedAnswer": "The keyword `let` was chosen because it originates from mathematical notation, where \"let\" is used to introduce new variables (for example, \"let x = 5\"). This term was adopted by several early programming languages such as Scheme and BASIC, establishing a tradition in computer science. JavaScript follows this convention by using `let` to declare variables with block scope, providing a modern alternative to `var`. The choice helps make the language more familiar to programmers coming from other languages and aligns with the mathematical practice of variable assignment.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1022,
      1474,
      1142,
      1436
    ]
  },
  {
    "id": 1021,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "How do you redeclare variables in a switch block without an error",
    "shortAnswer": "When you try to redeclare variables using `let` or `const` in multiple `case` clauses of a `switch` statement, you will get a SyntaxError. This happens because, in JavaScript, all `case` clauses wi...",
    "detailedAnswer": "When you try to redeclare variables using `let` or `const` in multiple `case` clauses of a `switch` statement, you will get a SyntaxError. This happens because, in JavaScript, all `case` clauses within a `switch` statement share the same block scope. For example:\n    \n    ```javascript\n    let counter = 1;\n    switch (x) {\n      case 0:\n        let name;\n        break;\n      case 1:\n        let name; // SyntaxError: Identifier 'name' has already been declared\n        break;\n    }\n    ```\n    \n    To avoid this error, you can create a new block scope within each `case` clause by wrapping the code in curly braces `{}`. This way, each `let` or `const` declaration is scoped only to that block, and redeclaration errors are avoided:\n    \n    ```javascript\n    let counter = 1;\n    switch (x) {\n      case 0: {\n        let name;\n        // code for case 0\n        break;\n      }\n      case 1: {\n        let name; // No SyntaxError\n        // code for case 1\n        break;\n      }\n    }\n    ```\n    \n    That means, to safely redeclare variables in different cases of a switch statement, wrap each case’s code in its own block using curly braces. This ensures each variable declaration is scoped to its specific case block.\n    \n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let counter = 1;\n    switch (x) {\n      case 0:\n        let name;\n        break;\n      case 1:\n        let name; // SyntaxError: Identifier 'name' has already been declared\n        break;\n    }",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1151,
      1226,
      1067,
      1013
    ]
  },
  {
    "id": 1022,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the Temporal Dead Zone",
    "shortAnswer": "The **Temporal Dead Zone (TDZ)** refers to the period between the start of a block and the point where a variable declared with `let` or `const` is initialized. During this time, the variable exist...",
    "detailedAnswer": "The **Temporal Dead Zone (TDZ)** refers to the period between the start of a block and the point where a variable declared with `let` or `const` is initialized. During this time, the variable exists in scope but **cannot be accessed**, and attempting to do so results in a `ReferenceError`.\n    \n    This behavior is part of **JavaScript's ES6 (ECMAScript 2015)** specification and applies **only to variables declared with `let` and `const`**, not `var`. Variables declared with `var` are **hoisted** and initialized with `undefined`, so accessing them before the declaration does not throw an error, though it can lead to unexpected results.\n    \n    #### Example\n    \n    ```javascript\n    function someMethod() {\n        console.log(counter1); // Output: undefined (due to var hoisting)\n        console.log(counter2); // Throws ReferenceError (TDZ for let)\n    \n        var counter1 = 1;\n        let counter2 = 2;\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function someMethod() {\n        console.log(counter1); // Output: undefined (due to var hoisting)\n        console.log(counter2); // Throws ReferenceError (TDZ for let)\n    \n        var counter1 = 1;\n        let counter2 = 2;\n    }",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1041,
      1082,
      1014,
      1021
    ]
  },
  {
    "id": 1023,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is an IIFE (Immediately Invoked Function Expression)",
    "shortAnswer": "IIFE (Immediately Invoked Function Expression) is a JavaScript function that runs as soon as it is defined. The signature of it would be as below, The primary reason to use an IIFE is to obtain dat...",
    "detailedAnswer": "IIFE (Immediately Invoked Function Expression) is a JavaScript function that runs as soon as it is defined. The signature of it would be as below,\n\n    ```javascript\n    (function () {\n      // logic here\n    })();\n    ```\n\n    The primary reason to use an IIFE is to obtain data privacy because any variables declared within the IIFE cannot be accessed by the outside world. i.e, If you try to access variables from the IIFE then it throws an error as below,\n\n    ```javascript\n    (function () {\n      var message = \"IIFE\";\n      console.log(message);\n    })();\n    console.log(message); //Error: message is not defined\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "(function () {\n      // logic here\n    })();",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1016,
      1013,
      1230,
      1341
    ]
  },
  {
    "id": 1024,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you decode or encode a URL in JavaScript?",
    "shortAnswer": "`encodeURI()` function is used to encode an URL. This function requires a URL string as a parameter and return that encoded string. `decodeURI()` function is used to decode an URL. This function re...",
    "detailedAnswer": "`encodeURI()` function is used to encode an URL. This function requires a URL string as a parameter and return that encoded string.\n    `decodeURI()` function is used to decode an URL. This function requires an encoded URL string as parameter and return that decoded string.\n\n    **Note:** If you want to encode characters such as `/ ? : @ & = + $ #` then you need to use `encodeURIComponent()`.\n\n    ```javascript\n    let uri = \"employeeDetails?name=john&occupation=manager\";\n    let encoded_uri = encodeURI(uri);\n    let decoded_uri = decodeURI(encoded_uri);\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let uri = \"employeeDetails?name=john&occupation=manager\";\n    let encoded_uri = encodeURI(uri);\n    let decoded_uri = decodeURI(encoded_uri);",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1326,
      1032,
      1042,
      1101
    ]
  },
  {
    "id": 1025,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is memoization",
    "shortAnswer": "Memoization is a functional programming technique which attempts to increase a function’s performance by caching its previously computed results. Each time a memoized function is called, its parame...",
    "detailedAnswer": "Memoization is a functional programming technique which attempts to increase a function’s performance by caching its previously computed results. Each time a memoized function is called, its parameters are used to index the cache. If the data is present, then it can be returned, without executing the entire function. Otherwise the function is executed and then the result is added to the cache.\n    Let's take an example of adding function with memoization,\n\n    ```javascript\n    const memoizeAddition = () => {\n      let cache = {};\n      return (value) => {\n        if (value in cache) {\n          console.log(\"Fetching from cache\");\n          return cache[value]; // Here, cache.value cannot be used as property name starts with the number which is not a valid JavaScript  identifier. Hence, can only be accessed using the square bracket notation.\n        } else {\n          console.log(\"Calculating result\");\n          let result = value + 20;\n          cache[value] = result;\n          return result;\n        }\n      };\n    };\n    // returned function from memoizeAddition\n    const addition = memoizeAddition();\n    console.log(addition(20)); //output: 40 calculated\n    console.log(addition(20)); //output: 40 cached\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const memoizeAddition = () => {\n      let cache = {};\n      return (value) => {\n        if (value in cache) {\n          console.log(\"Fetching from cache\");\n          return cache[value]; // Here, cache.value cannot be used as property name starts with the number which is not a valid JavaScript  identifier. Hence, can only be accessed using the square bracket notation.\n        } else {\n          console.log(\"Calculating result\");\n          let result = value + 20;\n          cache[value] = result;\n          return result;\n        }\n      };\n    };\n    // returned function from memoizeAddition\n    const addition = memoizeAddition();\n    console.log(addition(20)); //output: 40 calculated\n    console.log(addition(20)); //output: 40 cached",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1079,
      1170,
      1155,
      1161
    ]
  },
  {
    "id": 1026,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is Hoisting",
    "shortAnswer": "Hoisting is JavaScript's default behavior where **variable and function declarations** are moved to the top of their scope before code execution. This means you can access certain variables and fun...",
    "detailedAnswer": "Hoisting is JavaScript's default behavior where **variable and function declarations** are moved to the top of their scope before code execution. This means you can access certain variables and functions even before they are defined in the code.\n\n\nExample of variable hoisting:\n\n```js\nconsole.log(message); // Output: undefined\nvar message = \"The variable has been hoisted\";\n```\n\n```js\nvar message;\nconsole.log(message); // undefined\nmessage = \"The variable has been hoisted\";\n```\n\nExample of function hoisting:\n\n```js\nmessage(\"Good morning\"); // Output: Good morning\n\nfunction message(name) {\n  console.log(name);\n}\n```\n\nBecause of hoisting, functions can be used before they are declared.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(message); // Output: undefined\nvar message = \"The variable has been hoisted\";",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1448,
      1276,
      1023,
      1085
    ]
  },
  {
    "id": 1027,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are classes in ES6",
    "shortAnswer": "In ES6, JavaScript classes are primarily syntactic sugar over JavaScript’s existing prototype-based inheritance. For example, the prototype based inheritance written in function expression as below...",
    "detailedAnswer": "In ES6, JavaScript classes are primarily syntactic sugar over JavaScript’s existing prototype-based inheritance.\n    For example, the prototype based inheritance written in function expression as below,\n\n    ```javascript\n    function Bike(model, color) {\n      this.model = model;\n      this.color = color;\n    }\n\n    Bike.prototype.getDetails = function () {\n      return this.model + \" bike has\" + this.color + \" color\";\n    };\n    ```\n\n    Whereas ES6 classes can be defined as an alternative\n\n    ```javascript\n    class Bike {\n      constructor(color, model) {\n        this.color = color;\n        this.model = model;\n      }\n\n      getDetails() {\n        return this.model + \" bike has\" + this.color + \" color\";\n      }\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function Bike(model, color) {\n      this.model = model;\n      this.color = color;\n    }\n\n    Bike.prototype.getDetails = function () {\n      return this.model + \" bike has\" + this.color + \" color\";\n    };",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1001,
      1417,
      1294,
      1409
    ]
  },
  {
    "id": 1028,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are closures",
    "shortAnswer": "A closure is the combination of a function bundled(enclosed) together with its lexical environment within which that function was declared. i.e, It is an inner function that has access to the outer...",
    "detailedAnswer": "A closure is the combination of a function bundled(enclosed) together with its lexical environment within which that function was declared. i.e, It is an inner function that has access to the outer or enclosing function’s variables, functions and other data even after the outer function has finished its execution. The closure has three scope chains.\n\n    1. Own scope where variables defined between its curly brackets\n    2. Outer function's variables\n    3. Global variables\n\n    Let's take an example of closure concept,\n\n    ```javascript\n    function Welcome(name) {\n      var greetingInfo = function (message) {\n        console.log(message + \" \" + name);\n      };\n      return greetingInfo;\n    }\n    var myFunction = Welcome(\"John\");\n    myFunction(\"Welcome \"); //Output: Welcome John\n    myFunction(\"Hello Mr.\"); //output: Hello Mr. John\n    ```\n\n    As per the above code, the inner function(i.e, greetingInfo) has access to the variables in the outer function scope(i.e, Welcome) even after the outer function has returned.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function Welcome(name) {\n      var greetingInfo = function (message) {\n        console.log(message + \" \" + name);\n      };\n      return greetingInfo;\n    }\n    var myFunction = Welcome(\"John\");\n    myFunction(\"Welcome \"); //Output: Welcome John\n    myFunction(\"Hello Mr.\"); //output: Hello Mr. John",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1026,
      1023,
      1276,
      1085
    ]
  },
  {
    "id": 1029,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are modules",
    "shortAnswer": "Modules refer to small units of independent, reusable code and also act as the foundation of many JavaScript design patterns. Most of the JavaScript modules export an object literal, a function, or...",
    "detailedAnswer": "Modules refer to small units of independent, reusable code and also act as the foundation of many JavaScript design patterns. Most of the JavaScript modules export an object literal, a function, or a constructor\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1214,
      1106,
      1157,
      1269
    ]
  },
  {
    "id": 1030,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Why do you need modules",
    "shortAnswer": "Below are the list of benefits using modules in javascript ecosystem 1. Maintainability 2. Reusability",
    "detailedAnswer": "Below are the list of benefits using modules in javascript ecosystem\n\n    1. Maintainability\n    2. Reusability\n    3. Namespacing\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1434,
      1289,
      1364,
      1360
    ]
  },
  {
    "id": 1031,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is scope in javascript",
    "shortAnswer": "Scope is the accessibility of variables, functions, and objects in some particular part of your code during runtime. In other words, scope determines the visibility of variables and other resources...",
    "detailedAnswer": "Scope is the accessibility of variables, functions, and objects in some particular part of your code during runtime. In other words, scope determines the visibility of variables and other resources in areas of your code.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1467,
      1445,
      1016,
      1247
    ]
  },
  {
    "id": 1032,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Advanced",
    "question": "What is a service worker",
    "shortAnswer": "A Service worker is basically a script (JavaScript file) that runs in the background, separate from a web page and provides features that don't need a web page or user interaction. Some of the majo...",
    "detailedAnswer": "A Service worker is basically a script (JavaScript file) that runs in the background, separate from a web page and provides features that don't need a web page or user interaction. Some of the major features of service workers are Rich offline experiences(offline first web application development), periodic background syncs, push notifications, intercept and handle network requests and programmatically managing a cache of responses.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1040,
      1045,
      1024,
      1049
    ]
  },
  {
    "id": 1033,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Advanced",
    "question": "How do you manipulate DOM using a service worker",
    "shortAnswer": "Service worker can't access the DOM directly. But it can communicate with the pages it controls by responding to messages sent via the `postMessage` interface, and those pages can manipulate the DO...",
    "detailedAnswer": "Service worker can't access the DOM directly. But it can communicate with the pages it controls by responding to messages sent via the `postMessage` interface, and those pages can manipulate the DOM.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1035,
      1032,
      1046,
      1043
    ]
  },
  {
    "id": 1034,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Advanced",
    "question": "How do you reuse information across service worker restarts",
    "shortAnswer": "The problem with service worker is that it gets terminated when not in use, and restarted when it's next needed, so you cannot rely on global state within a service worker's `onfetch` and `onmessag...",
    "detailedAnswer": "The problem with service worker is that it gets terminated when not in use, and restarted when it's next needed, so you cannot rely on global state within a service worker's `onfetch` and `onmessage` handlers. In this case, service workers will have access to IndexedDB API in order to persist and reuse across restarts.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1035,
      1088,
      1384,
      1038
    ]
  },
  {
    "id": 1035,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is IndexedDB",
    "shortAnswer": "IndexedDB is a low-level API for client-side storage of larger amounts of structured data, including files/blobs. This API uses indexes to enable high-performance searches of this data. **[⬆ Back t...",
    "detailedAnswer": "IndexedDB is a low-level API for client-side storage of larger amounts of structured data, including files/blobs. This API uses indexes to enable high-performance searches of this data.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1042,
      1078,
      1110,
      1086
    ]
  },
  {
    "id": 1036,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is web storage",
    "shortAnswer": "Web storage is an API that provides a mechanism by which browsers can store key/value pairs locally within the user's browser, in a much more intuitive fashion than using cookies. The web storage p...",
    "detailedAnswer": "Web storage is an API that provides a mechanism by which browsers can store key/value pairs locally within the user's browser, in a much more intuitive fashion than using cookies. The web storage provides two mechanisms for storing data on the client.\n\n    1. **Local storage:** It stores data for current origin with no expiration date.\n    2. **Session storage:** It stores data for one session and the data is lost when the browser tab is closed.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1051,
      1045,
      1042,
      1078
    ]
  },
  {
    "id": 1037,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a post message",
    "shortAnswer": "Post message is a method that enables cross-origin communication between Window objects.(i.e, between a page and a pop-up that it spawned, or between a page and an iframe embedded within it). Gener...",
    "detailedAnswer": "Post message is a method that enables cross-origin communication between Window objects.(i.e, between a page and a pop-up that it spawned, or between a page and an iframe embedded within it). Generally, scripts on different pages are allowed to access each other if and only if the pages follow same-origin policy(i.e, pages share the same protocol, port number, and host).\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1427,
      1434,
      1468,
      1455
    ]
  },
  {
    "id": 1038,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is a Cookie",
    "shortAnswer": "A cookie is a piece of data that is stored on your computer to be accessed by your browser. Cookies are saved as key/value pairs. For example, you can create a cookie named username as below, ![Scr...",
    "detailedAnswer": "A cookie is a piece of data that is stored on your computer to be accessed by your browser. Cookies are saved as key/value pairs.\n    For example, you can create a cookie named username as below,\n\n    ```javascript\n    document.cookie = \"username=John\";\n    ```\n\n    ![Screenshot](images/cookie.png)\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "document.cookie = \"username=John\";",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1036,
      1326,
      1061,
      1101
    ]
  },
  {
    "id": 1039,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "Why do you need a Cookie",
    "shortAnswer": "Cookies are used to remember information about the user profile(such as username). It basically involves two steps, 1. When a user visits a web page, the user profile can be stored in a cookie. 2. ...",
    "detailedAnswer": "Cookies are used to remember information about the user profile(such as username). It basically involves two steps,\n\n    1. When a user visits a web page, the user profile can be stored in a cookie.\n    2. Next time the user visits the page, the cookie remembers the user profile.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1078,
      1049,
      1101,
      1086
    ]
  },
  {
    "id": 1040,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the options in a cookie",
    "shortAnswer": "There are few below options available for a cookie, 1. By default, the cookie is deleted when the browser is closed but you can change this behavior by setting expiry date (in UTC time). 2. By defa...",
    "detailedAnswer": "There are few below options available for a cookie,\n\n    1. By default, the cookie is deleted when the browser is closed but you can change this behavior by setting expiry date (in UTC time).\n\n    ```javascript\n    document.cookie = \"username=John; expires=Sat, 8 Jun 2019 12:00:00 UTC\";\n    ```\n\n    2. By default, the cookie belongs to a current page. But you can tell the browser what path the cookie belongs to using a path parameter.\n\n    ```javascript\n    document.cookie = \"username=John; path=/services\";\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "document.cookie = \"username=John; expires=Sat, 8 Jun 2019 12:00:00 UTC\";",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1387,
      1087,
      1038,
      1058
    ]
  },
  {
    "id": 1041,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "How do you delete a cookie",
    "shortAnswer": "You can delete a cookie by setting the expiry date as a passed date. You don't need to specify a cookie value in this case. For example, you can delete a username cookie in the current page as belo...",
    "detailedAnswer": "You can delete a cookie by setting the expiry date as a passed date. You don't need to specify a cookie value in this case.\n    For example, you can delete a username cookie in the current page as below.\n\n    ```javascript\n    document.cookie =\n      \"username=; expires=Fri, 07 Jun 2019 00:00:00 UTC; path=/;\";\n    ```\n\n    **Note:** You should define the cookie path option to ensure that you delete the right cookie. Some browsers doesn't allow to delete a cookie unless you specify a path parameter.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "document.cookie =\n      \"username=; expires=Fri, 07 Jun 2019 00:00:00 UTC; path=/;\";",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1012,
      1147,
      1356,
      1450
    ]
  },
  {
    "id": 1042,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the differences between cookie, local storage and session storage",
    "shortAnswer": "Below are some of the differences between cookie, local storage and session storage, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Below are some of the differences between cookie, local storage and session storage,\n\n    | Feature                           | Cookie                                                                                                              | Local storage         | Session storage     |\n    | --------------------------------- | ------------------------------------------------------------------------------------------------------------------- | --------------------- | ------------------- |\n    | Accessed on client or server side | Both server-side & client-side. The `set-cookie` HTTP response header is used by server inorder to send it to user. | client-side only      | client-side only    |\n    | Expiry                            | Manually configured using Expires option                                                                            | Forever until deleted | until tab is closed |\n    | SSL support                       | Supported                                                                                                           | Not supported         | Not supported       |\n    | Maximum data size                 | 4KB                                                                                                                 | 5 MB                  | 5MB                 |\n    | Accessible from                   | Any window                                                                                                          | Any window            | Same tab            |\n    | Sent with requests                | Yes                                                                                                                 | No                    | No                  |\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1110,
      1048,
      1326,
      1086
    ]
  },
  {
    "id": 1043,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is the main difference between localStorage and sessionStorage",
    "shortAnswer": "LocalStorage is the same as SessionStorage but it persists the data even when the browser is closed and reopened(i.e it has no expiration time) whereas in sessionStorage data gets cleared when the ...",
    "detailedAnswer": "LocalStorage is the same as SessionStorage but it persists the data even when the browser is closed and reopened(i.e it has no expiration time) whereas in sessionStorage data gets cleared when the page session ends.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1103,
      1046,
      1296,
      1059
    ]
  },
  {
    "id": 1044,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you access web storage",
    "shortAnswer": "The Window object implements the `WindowLocalStorage` and `WindowSessionStorage` objects which has `localStorage`(window.localStorage) and `sessionStorage`(window.sessionStorage) properties respect...",
    "detailedAnswer": "The Window object implements the `WindowLocalStorage` and `WindowSessionStorage` objects which has `localStorage`(window.localStorage) and `sessionStorage`(window.sessionStorage) properties respectively. These properties create an instance of the Storage object, through which data items can be set, retrieved and removed for a specific domain and storage type (session or local).\n    For example, you can read and write on local storage objects as below\n\n    ```javascript\n    localStorage.setItem(\"logo\", document.getElementById(\"logo\").value);\n    localStorage.getItem(\"logo\");\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "localStorage.setItem(\"logo\", document.getElementById(\"logo\").value);\n    localStorage.getItem(\"logo\");",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1048,
      1058,
      1038,
      1060
    ]
  },
  {
    "id": 1045,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the methods available on session storage",
    "shortAnswer": "The session storage provided methods for reading, writing and clearing the session data **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The session storage provided methods for reading, writing and clearing the session data\n\n    ```javascript\n    // Save data to sessionStorage\n    sessionStorage.setItem(\"key\", \"value\");\n\n    // Get saved data from sessionStorage\n    let data = sessionStorage.getItem(\"key\");\n\n    // Remove saved data from sessionStorage\n    sessionStorage.removeItem(\"key\");\n\n    // Remove all saved data from sessionStorage\n    sessionStorage.clear();\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "// Save data to sessionStorage\n    sessionStorage.setItem(\"key\", \"value\");\n\n    // Get saved data from sessionStorage\n    let data = sessionStorage.getItem(\"key\");\n\n    // Remove saved data from sessionStorage\n    sessionStorage.removeItem(\"key\");\n\n    // Remove all saved data from sessionStorage\n    sessionStorage.clear();",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1086,
      1049,
      1173,
      1035
    ]
  },
  {
    "id": 1046,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is a storage event and its event handler",
    "shortAnswer": "The StorageEvent is an event that fires when a storage area has been changed in the context of another document. Whereas onstorage property is an EventHandler for processing storage events. The syn...",
    "detailedAnswer": "The StorageEvent is an event that fires when a storage area has been changed in the context of another document. Whereas onstorage property is an EventHandler for processing storage events.\n    The syntax would be as below\n\n    ```javascript\n    window.onstorage = functionRef;\n    ```\n\n    Let's take the example usage of onstorage event handler which logs the storage key and it's values\n\n    ```javascript\n    window.onstorage = function (e) {\n      console.log(\n        \"The \" +\n          e.key +\n          \" key has been changed from \" +\n          e.oldValue +\n          \" to \" +\n          e.newValue +\n          \".\"\n      );\n    };\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "window.onstorage = functionRef;",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1036,
      1045,
      1035,
      1296
    ]
  },
  {
    "id": 1047,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "Why do you need web storage",
    "shortAnswer": "Web storage is more secure, and large amounts of data can be stored locally, without affecting website performance. Also, the information is never transferred to the server. Hence this is a more re...",
    "detailedAnswer": "Web storage is more secure, and large amounts of data can be stored locally, without affecting website performance. Also, the information is never transferred to the server. Hence this is a more recommended approach than Cookies.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1476,
      1091,
      1038,
      1035
    ]
  },
  {
    "id": 1048,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you check web storage browser support",
    "shortAnswer": "You need to check browser support for localStorage and sessionStorage before using web storage, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You need to check browser support for localStorage and sessionStorage before using web storage,\n\n    ```javascript\n    if (typeof Storage !== \"undefined\") {\n      // Code for localStorage/sessionStorage.\n    } else {\n      // Sorry! No Web Storage support..\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "if (typeof Storage !== \"undefined\") {\n      // Code for localStorage/sessionStorage.\n    } else {\n      // Sorry! No Web Storage support..\n    }",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1086,
      1047,
      1462,
      1049
    ]
  },
  {
    "id": 1049,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Advanced",
    "question": "How do you check web workers browser support",
    "shortAnswer": "You need to check browser support for web workers before using it **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You need to check browser support for web workers before using it\n\n    ```javascript\n    if (typeof Worker !== \"undefined\") {\n      // code for Web worker support.\n    } else {\n      // Sorry! No Web Worker support..\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "if (typeof Worker !== \"undefined\") {\n      // code for Web worker support.\n    } else {\n      // Sorry! No Web Worker support..\n    }",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1038,
      1060,
      1328,
      1387
    ]
  },
  {
    "id": 1050,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Advanced",
    "question": "Give an example of a web worker",
    "shortAnswer": "You need to follow below steps to start using web workers for counting example 1. Create a Web Worker File: You need to write a script to increment the count value. Let's name it as counter.js Here...",
    "detailedAnswer": "You need to follow below steps to start using web workers for counting example\n\n    1. Create a Web Worker File: You need to write a script to increment the count value. Let's name it as counter.js\n\n    ```javascript\n    let i = 0;\n\n    function timedCount() {\n      i = i + 1;\n      postMessage(i);\n      setTimeout(\"timedCount()\", 500);\n    }\n\n    timedCount();\n    ```\n\n    Here postMessage() method is used to post a message back to the HTML page\n\n    2. Create a Web Worker Object: You can create a web worker object by checking for browser support. Let's name this file as web_worker_example.js\n\n    ```javascript\n    if (typeof w == \"undefined\") {\n      w = new Worker(\"counter.js\");\n    }\n    ```\n\n    and we can receive messages from web worker\n\n    ```javascript\n    w.onmessage = function (event) {\n      document.getElementById(\"message\").innerHTML = event.data;\n    };\n    ```\n\n    3. Terminate a Web Worker:\n       Web workers will continue to listen for messages (even after the external script is finished) until it is terminated. You can use the terminate() method to terminate listening to the messages.\n\n    ```javascript\n    w.terminate();\n    ```\n\n    4. Reuse the Web Worker: If you set the worker variable to undefined you can reuse the code\n\n    ```javascript\n    w = undefined;\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let i = 0;\n\n    function timedCount() {\n      i = i + 1;\n      postMessage(i);\n      setTimeout(\"timedCount()\", 500);\n    }\n\n    timedCount();",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1211,
      1051,
      1091,
      1328
    ]
  },
  {
    "id": 1051,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Advanced",
    "question": "What are the restrictions of web workers on DOM",
    "shortAnswer": "WebWorkers don't have access to below javascript objects since they are defined in an external files 1. Window object 2. Document object",
    "detailedAnswer": "WebWorkers don't have access to below javascript objects since they are defined in an external files\n\n    1. Window object\n    2. Document object\n    3. Parent object\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1358,
      1048,
      1326,
      1038
    ]
  },
  {
    "id": 1052,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is a promise",
    "shortAnswer": "A **Promise** is a JavaScript object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It acts as a placeholder for a value that may not be ...",
    "detailedAnswer": "A **Promise** is a JavaScript object that represents the eventual completion (or failure) of an asynchronous operation and its resulting value. It acts as a placeholder for a value that may not be available yet but will be resolved in the future.\n\n    A Promise can be in one of **three states**:\n    - `pending`: Initial state, neither fulfilled nor rejected.\n    - `fulfilled`: The operation completed successfully.\n    - `rejected`: The operation failed (e.g., due to a network error).\n\n\n    #### Promise Syntax\n\n    ```javascript\n    const promise = new Promise(function (resolve, reject) {\n      // Perform async operation\n    });\n    ```\n    #### Example: Creating and Using a Promise\n    ```javascript\n    const promise = new Promise((resolve, reject) => {\n      setTimeout(() => {\n        resolve(\"I'm a Promise!\");\n      }, 5000);\n    });\n\n    promise\n      .then((value) => console.log(value)) // Logs after 5 seconds: \"I'm a Promise!\"\n      .catch((error) => console.error(error))  // Handles any rejection\n      .finally(() => console.log(\"Done\"));     // Runs regardless of success or failure\n    ```\n    In the above example:\n\n    *   A `Promise` is created to handle an asynchronous operation with `resolve` and `reject` callbacks.\n    *   The `setTimeout` resolves the promise with a value after 5 seconds.\n    *   `.then()`, `.catch()`, and `.finally()` are used to handle success, errors, and cleanup respectively.\n\n    The action flow of a promise will be as below,\n\n    ![Screenshot](images/promises.png)\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const promise = new Promise(function (resolve, reject) {\n      // Perform async operation\n    });",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1107,
      1056,
      1108,
      1063
    ]
  },
  {
    "id": 1053,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "Why do you need a promise",
    "shortAnswer": "Promises are **used to handle asynchronous operations**, especially in languages like JavaScript, which often work with non-blocking operations such as network requests, file I/O, and timers. When ...",
    "detailedAnswer": "Promises are **used to handle asynchronous operations**, especially in languages like JavaScript, which often work with non-blocking operations such as network requests, file I/O, and timers. When an operation is asynchronous, it doesn't immediately return a result; instead, it works in the background and provides the result later. Handling this in a clean, organized way can be difficult without a structured approach.\n\n    Promises are used to:\n\n    1.  **Handle asynchronous operations**.\n    2.  **Provide a cleaner alternative to callbacks**.\n    3.  **Avoid callback hell**.\n    4.  **Make code more readable and maintainable**.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1119,
      1108,
      1432,
      1385
    ]
  },
  {
    "id": 1054,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "Explain the three states of promise",
    "shortAnswer": "Promises have three states: 1. **Pending:** This is an initial state of the Promise before an operation begins 2. **Fulfilled:** This state indicates that the specified operation was completed.",
    "detailedAnswer": "Promises have three states:\n\n    1. **Pending:** This is an initial state of the Promise before an operation begins\n    2. **Fulfilled:** This state indicates that the specified operation was completed.\n    3. **Rejected:** This state indicates that the operation did not complete. In this case an error value will be thrown.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1052,
      1395,
      1053,
      1108
    ]
  },
  {
    "id": 1055,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is a callback function",
    "shortAnswer": "A callback function is a function passed into another function as an argument. This function is invoked inside the outer function to complete an action. Let's take a simple example of how to use ca...",
    "detailedAnswer": "A callback function is a function passed into another function as an argument. This function is invoked inside the outer function to complete an action.\n    Let's take a simple example of how to use callback function\n\n    ```javascript\n    function callbackFunction(name) {\n      console.log(\"Hello \" + name);\n    }\n\n    function outerFunction(callback) {\n      let name = prompt(\"Please enter your name.\");\n      callback(name);\n    }\n\n    outerFunction(callbackFunction);\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function callbackFunction(name) {\n      console.log(\"Hello \" + name);\n    }\n\n    function outerFunction(callback) {\n      let name = prompt(\"Please enter your name.\");\n      callback(name);\n    }\n\n    outerFunction(callbackFunction);",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1432,
      1052,
      1397,
      1238
    ]
  },
  {
    "id": 1056,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "Why do we need callbacks",
    "shortAnswer": "The callbacks are needed because javascript is an event driven language. That means instead of waiting for a response, javascript will keep executing while listening for other events. Let's take an...",
    "detailedAnswer": "The callbacks are needed because javascript is an event driven language. That means instead of waiting for a response, javascript will keep executing while listening for other events.\n    Let's take an example with the first function invoking an API call(simulated by setTimeout) and the next function which logs the message.\n\n    ```javascript\n    function firstFunction() {\n      // Simulate a code delay\n      setTimeout(function () {\n        console.log(\"First function called\");\n      }, 1000);\n    }\n    function secondFunction() {\n      console.log(\"Second function called\");\n    }\n    firstFunction();\n    secondFunction();\n\n    // Output:\n    // Second function called\n    // First function called\n    ```\n\n    As observed from the output, javascript didn't wait for the response of the first function and the remaining code block got executed. So callbacks are used in a way to make sure that certain code doesn’t execute until the other code finishes execution.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function firstFunction() {\n      // Simulate a code delay\n      setTimeout(function () {\n        console.log(\"First function called\");\n      }, 1000);\n    }\n    function secondFunction() {\n      console.log(\"Second function called\");\n    }\n    firstFunction();\n    secondFunction();\n\n    // Output:\n    // Second function called\n    // First function called",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1355,
      1395,
      1390,
      1238
    ]
  },
  {
    "id": 1057,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is a callback hell",
    "shortAnswer": "Callback Hell is an anti-pattern with multiple nested callbacks which makes code hard to read and debug when dealing with asynchronous logic. The callback hell looks like below, **[⬆ Back to Top](#...",
    "detailedAnswer": "Callback Hell is an anti-pattern with multiple nested callbacks which makes code hard to read and debug when dealing with asynchronous logic. The callback hell looks like below,\n\n    ```javascript\n    async1(function(){\n        async2(function(){\n            async3(function(){\n                async4(function(){\n                    ....\n                });\n            });\n        });\n    });\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "async1(function(){\n        async2(function(){\n            async3(function(){\n                async4(function(){\n                    ....\n                });\n            });\n        });\n    });",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1107,
      1237,
      1171,
      1055
    ]
  },
  {
    "id": 1058,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are server-sent events",
    "shortAnswer": "Server-sent events (SSE) is a server push technology enabling a browser to receive automatic updates from a server via HTTP connection without resorting to polling. These are a one way communicatio...",
    "detailedAnswer": "Server-sent events (SSE) is a server push technology enabling a browser to receive automatic updates from a server via HTTP connection without resorting to polling. These are a one way communications channel - events flow from server to client only. This has been used in Facebook/Twitter/X updates, stock price updates, news feeds etc.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1036,
      1462,
      1173,
      1043
    ]
  },
  {
    "id": 1059,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you receive server-sent event notifications",
    "shortAnswer": "The EventSource object is used to receive server-sent event notifications. For example, you can receive messages from server as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The EventSource object is used to receive server-sent event notifications. For example, you can receive messages from server as below,\n\n    ```javascript\n    if (typeof EventSource !== \"undefined\") {\n      var source = new EventSource(\"sse_generator.js\");\n      source.onmessage = function (event) {\n        document.getElementById(\"output\").innerHTML += event.data + \"<br>\";\n      };\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "if (typeof EventSource !== \"undefined\") {\n      var source = new EventSource(\"sse_generator.js\");\n      source.onmessage = function (event) {\n        document.getElementById(\"output\").innerHTML += event.data + \"<br>\";\n      };\n    }",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1043,
      1033,
      1078,
      1103
    ]
  },
  {
    "id": 1060,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you check browser support for server-sent events",
    "shortAnswer": "You can perform browser support for server-sent events before using it as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can perform browser support for server-sent events before using it as below,\n\n    ```javascript\n    if (typeof EventSource !== \"undefined\") {\n      // Server-sent events supported. Let's have some code here!\n    } else {\n      // No server-sent events supported\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "if (typeof EventSource !== \"undefined\") {\n      // Server-sent events supported. Let's have some code here!\n    } else {\n      // No server-sent events supported\n    }",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1091,
      1326,
      1045,
      1328
    ]
  },
  {
    "id": 1061,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the events available for server sent events",
    "shortAnswer": "Below are the list of events available for server sent events **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Below are the list of events available for server sent events\n    | Event | Description |\n    |---- | ---------\n    | onopen | It is used when a connection to the server is opened |\n    | onmessage | This event is used when a message is received |\n    | onerror | It happens when an error occurs|\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1049,
      1044,
      1034,
      1048
    ]
  },
  {
    "id": 1062,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "What are the main rules of promise",
    "shortAnswer": "A promise must follow a specific set of rules: 1. A promise is an object that supplies a standard-compliant `.then()` method 2. A pending promise may transition into either fulfilled or rejected state",
    "detailedAnswer": "A promise must follow a specific set of rules:\n\n    1. A promise is an object that supplies a standard-compliant `.then()` method\n    2. A pending promise may transition into either fulfilled or rejected state\n    3. A fulfilled or rejected promise is settled and it must not transition into any other state.\n    4. Once a promise is settled, the value must not change.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1393,
      1237,
      1063,
      1053
    ]
  },
  {
    "id": 1063,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is callback in callback",
    "shortAnswer": "You can nest one callback inside in another callback to execute the actions sequentially one by one. This is known as callbacks in callbacks. Beware, too many levels of nesting lead to [Callback he...",
    "detailedAnswer": "You can nest one callback inside in another callback to execute the actions sequentially one by one. This is known as callbacks in callbacks. Beware, too many levels of nesting lead to [Callback hell](https://github.com/sudheerj/javascript-interview-questions?tab=readme-ov-file#what-is-a-callback-hell)\n\n    ```javascript\n    loadScript(\"/script1.js\", function (script) {\n      console.log(\"first script is loaded\");\n\n      loadScript(\"/script2.js\", function (script) {\n        console.log(\"second script is loaded\");\n\n        loadScript(\"/script3.js\", function (script) {\n          console.log(\"third script is loaded\");\n          // after all scripts are loaded\n        });\n      });\n    });\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "loadScript(\"/script1.js\", function (script) {\n      console.log(\"first script is loaded\");\n\n      loadScript(\"/script2.js\", function (script) {\n        console.log(\"second script is loaded\");\n\n        loadScript(\"/script3.js\", function (script) {\n          console.log(\"third script is loaded\");\n          // after all scripts are loaded\n        });\n      });\n    });",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1238,
      1391,
      1395,
      1385
    ]
  },
  {
    "id": 1064,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is promise chaining",
    "shortAnswer": "The process of executing a sequence of asynchronous tasks one after another using promises is known as Promise chaining. Let's take an example of promise chaining for calculating the final result, ...",
    "detailedAnswer": "The process of executing a sequence of asynchronous tasks one after another using promises is known as Promise chaining. Let's take an example of promise chaining for calculating the final result,\n\n    ```javascript\n    new Promise(function (resolve, reject) {\n      setTimeout(() => resolve(1), 1000);\n    })\n      .then(function (result) {\n        console.log(result); // 1\n        return result * 2;\n      })\n      .then(function (result) {\n        console.log(result); // 2\n        return result * 3;\n      })\n      .then(function (result) {\n        console.log(result); // 6\n        return result * 4;\n      });\n    ```\n\n    In the above handlers, the result is passed to the chain of .then() handlers with the below work flow,\n\n    1. The initial promise resolves in 1 second,\n    2. After that `.then` handler is called by logging the result(1) and then return a promise with the value of result \\* 2.\n    3. After that the value passed to the next `.then` handler by logging the result(2) and return a promise with result \\* 3.\n    4. Finally the value passed to the last `.then` handler by logging the result(6) and return a promise with result \\* 4.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "new Promise(function (resolve, reject) {\n      setTimeout(() => resolve(1), 1000);\n    })\n      .then(function (result) {\n        console.log(result); // 1\n        return result * 2;\n      })\n      .then(function (result) {\n        console.log(result); // 2\n        return result * 3;\n      })\n      .then(function (result) {\n        console.log(result); // 6\n        return result * 4;\n      });",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1391,
      1355,
      1238,
      1389
    ]
  },
  {
    "id": 1065,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is promise.all",
    "shortAnswer": "Promise.all is a promise that takes an array of promises as an input (an iterable), and it gets resolved when all the promises get resolved or any one of them gets rejected. For example, the syntax...",
    "detailedAnswer": "Promise.all is a promise that takes an array of promises as an input (an iterable), and it gets resolved when all the promises get resolved or any one of them gets rejected. For example, the syntax of promise.all method is below,\n\n    ```javascript\n    Promise.all([Promise1, Promise2, Promise3]) .then(result) => {   console.log(result) }) .catch(error => console.log(`Error in promises ${error}`))\n    ```\n\n    **Note:** Remember that the order of the promises(output the result) is maintained as per input order.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Promise.all([Promise1, Promise2, Promise3]) .then(result) => {   console.log(result) }) .catch(error => console.log(`Error in promises ${error}`))",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1239,
      1052,
      1432,
      1355
    ]
  },
  {
    "id": 1066,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the purpose of the race method in promise",
    "shortAnswer": "Promise.race() method will return the promise instance which is firstly resolved or rejected. Let's take an example of race() method where promise2 is resolved first **[⬆ Back to Top](#table-of-con...",
    "detailedAnswer": "Promise.race() method will return the promise instance which is firstly resolved or rejected. Let's take an example of race() method where promise2 is resolved first\n\n    ```javascript\n    var promise1 = new Promise(function (resolve, reject) {\n      setTimeout(resolve, 500, \"one\");\n    });\n    var promise2 = new Promise(function (resolve, reject) {\n      setTimeout(resolve, 100, \"two\");\n    });\n\n    Promise.race([promise1, promise2]).then(function (value) {\n      console.log(value); // \"two\" // Both promises will resolve, but promise2 is faster\n    });\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var promise1 = new Promise(function (resolve, reject) {\n      setTimeout(resolve, 500, \"one\");\n    });\n    var promise2 = new Promise(function (resolve, reject) {\n      setTimeout(resolve, 100, \"two\");\n    });\n\n    Promise.race([promise1, promise2]).then(function (value) {\n      console.log(value); // \"two\" // Both promises will resolve, but promise2 is faster\n    });",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1064,
      1397,
      1396,
      1411
    ]
  },
  {
    "id": 1067,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is a strict mode in javascript",
    "shortAnswer": "JavaScript’s \"use strict\" directive is used to opt into a stricter parsing and error-handling mode for your scripts or functions. It helps catch common bugs, makes your code more secure, and prepar...",
    "detailedAnswer": "JavaScript’s \"use strict\" directive is used to opt into a stricter parsing and error-handling mode for your scripts or functions. It helps catch common bugs, makes your code more secure, and prepares it for future versions of JavaScript.\n\n    Strict Mode is a new feature in ECMAScript 5 that allows you to place a program, or a function, in a “strict” operating context. This way it prevents certain actions from being taken and throws more exceptions. The literal expression `\"use strict\";` instructs the browser to use the javascript code in the Strict mode. This also enables block-scoped variables.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1424,
      1317,
      1402,
      1147
    ]
  },
  {
    "id": 1068,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "Why do you need strict mode",
    "shortAnswer": "Strict mode is useful to write \"secure\" JavaScript by notifying \"bad syntax\" into real errors. For example, it eliminates accidentally creating a global variable by throwing an error and also throw...",
    "detailedAnswer": "Strict mode is useful to write \"secure\" JavaScript by notifying \"bad syntax\" into real errors. For example, it eliminates accidentally creating a global variable by throwing an error and also throws an error for assignment to a non-writable property, a getter-only property, a non-existing property, a non-existing variable, or a non-existing object.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1023,
      1017,
      1275,
      1083
    ]
  },
  {
    "id": 1069,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "How do you declare strict mode",
    "shortAnswer": "The strict mode is declared by adding \"use strict\"; to the beginning of a script or a function. If declared at the beginning of a script, it has global scope. and if you declare inside a function, ...",
    "detailedAnswer": "The strict mode is declared by adding \"use strict\"; to the beginning of a script or a function.\n    If declared at the beginning of a script, it has global scope.\n\n    ```javascript\n    \"use strict\";\n    x = 3.14; // This will cause an error because x is not declared\n    ```\n\n    and if you declare inside a function, it has local scope\n\n    ```javascript\n    x = 3.14; // This will not cause an error.\n    myFunction();\n\n    function myFunction() {\n      \"use strict\";\n      y = 3.14; // This will cause an error\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "\"use strict\";\n    x = 3.14; // This will cause an error because x is not declared",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1019,
      1012,
      1130,
      1448
    ]
  },
  {
    "id": 1070,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of double exclamation",
    "shortAnswer": "The double exclamation or negation(!!) ensures the resulting type is a boolean. If it was falsey (e.g. 0, null, undefined, etc.), it will be false, otherwise, it will be true. For example, you can ...",
    "detailedAnswer": "The double exclamation or negation(!!) ensures the resulting type is a boolean. If it was falsey (e.g. 0, null, undefined, etc.), it will be false, otherwise, it will be true.\n    For example, you can test IE version using this expression as below,\n\n    ```javascript\n    let isIE8 = false;\n    isIE8 = !!navigator.userAgent.match(/MSIE 8.0/);\n    console.log(isIE8); // returns true or false\n    ```\n\n    If you don't use this expression then it returns the original value.\n\n    ```javascript\n    console.log(navigator.userAgent.match(/MSIE 8.0/)); // returns either an Array or null\n    ```\n\n    **Note:** The expression !! is not an operator, but it is just twice of ! operator.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let isIE8 = false;\n    isIE8 = !!navigator.userAgent.match(/MSIE 8.0/);\n    console.log(isIE8); // returns true or false",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1470,
      1025,
      1037,
      1104
    ]
  },
  {
    "id": 1071,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the purpose of the delete operator",
    "shortAnswer": "The delete operator is used to delete the property as well as its value. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The delete operator is used to delete the property as well as its value.\n\n    ```javascript\n    var user = { firstName: \"John\", lastName: \"Doe\", age: 20 };\n    delete user.age;\n\n    console.log(user); // {firstName: \"John\", lastName:\"Doe\"}\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var user = { firstName: \"John\", lastName: \"Doe\", age: 20 };\n    delete user.age;\n\n    console.log(user); // {firstName: \"John\", lastName:\"Doe\"}",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1031,
      1028,
      1436,
      1069
    ]
  },
  {
    "id": 1072,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is typeof operator",
    "shortAnswer": "You can use the JavaScript typeof operator to find the type of a JavaScript variable. It returns the type of a variable or an expression. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use the JavaScript typeof operator to find the type of a JavaScript variable. It returns the type of a variable or an expression.\n\n    ```javascript\n    typeof \"John Abraham\"; // Returns \"string\"\n    typeof (1 + 2); // Returns \"number\"\n    typeof [1, 2, 3]; // Returns \"object\" because all arrays are also objects\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "typeof \"John Abraham\"; // Returns \"string\"\n    typeof (1 + 2); // Returns \"number\"\n    typeof [1, 2, 3]; // Returns \"object\" because all arrays are also objects",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1412,
      1116,
      1222,
      1219
    ]
  },
  {
    "id": 1073,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is undefined property",
    "shortAnswer": "The undefined property indicates that a variable has not been assigned a value, or declared but not initialized at all. The type of undefined value is undefined too. Any variable can be emptied by ...",
    "detailedAnswer": "The undefined property indicates that a variable has not been assigned a value, or declared but not initialized at all. The type of undefined value is undefined too.\n\n    ```javascript\n    var user; // Value is undefined, type is undefined\n    console.log(typeof user); //undefined\n    ```\n\n    Any variable can be emptied by setting the value to undefined.\n\n    ```javascript\n    user = undefined;\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var user; // Value is undefined, type is undefined\n    console.log(typeof user); //undefined",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1273,
      1157,
      1029,
      1200
    ]
  },
  {
    "id": 1074,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is null value",
    "shortAnswer": "The value null represents the intentional absence of any object value. It is one of JavaScript's primitive values. The type of null value is object. You can empty the variable by setting the value ...",
    "detailedAnswer": "The value null represents the intentional absence of any object value. It is one of JavaScript's primitive values. The type of null value is object.\n    You can empty the variable by setting the value to null.\n\n    ```javascript\n    var user = null;\n    console.log(typeof user); //object\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var user = null;\n    console.log(typeof user); //object",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1433,
      1178,
      1003,
      1376
    ]
  },
  {
    "id": 1075,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between null and undefined",
    "shortAnswer": "Below are the main differences between null and undefined, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Below are the main differences between null and undefined,\n\n    | Null                                                                                            | Undefined                                                                                               |\n    | ----------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |\n    | It is an assignment value which indicates that variable points to no object.                    | It is not an assignment value where a variable has been declared but has not yet been assigned a value. |\n    | Type of null is object                                                                          | Type of undefined is undefined                                                                          |\n    | The null value is a primitive value that represents the null, empty, or non-existent reference. | The undefined value is a primitive value used when a variable has not been assigned a value.            |\n    | Indicates the absence of a value for a variable                                                 | Indicates absence of variable itself                                                                    |\n    | Converted to zero (0) while performing primitive operations                                     | Converted to NaN while performing primitive operations                                                  |\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1304,
      1003,
      1098,
      1149
    ]
  },
  {
    "id": 1076,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is eval",
    "shortAnswer": "The eval() function evaluates JavaScript code represented as a string. The string can be a JavaScript expression, variable, statement, or sequence of statements. **[⬆ Back to Top](#table-of-content...",
    "detailedAnswer": "The eval() function evaluates JavaScript code represented as a string. The string can be a JavaScript expression, variable, statement, or sequence of statements.\n\n    ```javascript\n    console.log(eval(\"1 + 2\")); //  3\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(eval(\"1 + 2\")); //  3",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1344,
      1120,
      1029,
      1175
    ]
  },
  {
    "id": 1077,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is the difference between window and document",
    "shortAnswer": "Below are the main differences between window and document, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Below are the main differences between window and document,\n\n    | Window                                                                        | Document                                                                                       |\n    | ----------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |\n    | It is the root level element in any web page                                  | It is the direct child of the window object. This is also known as Document Object Model (DOM) |\n    | By default window object is available implicitly in the page                  | You can access it via window.document or document.                                             |\n    | It has methods like alert(), confirm() and properties like document, location | It provides methods like getElementById, getElementsByTagName, createElement etc               |\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1044,
      1034,
      1384,
      1212
    ]
  },
  {
    "id": 1078,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you access history in javascript",
    "shortAnswer": "The window.history object contains the browser's history. You can load previous and next URLs in the history using back() and next() methods. **Note:** You can also access history without window pr...",
    "detailedAnswer": "The window.history object contains the browser's history. You can load previous and next URLs in the history using back() and next() methods.\n\n    ```javascript\n    function goBack() {\n      window.history.back();\n    }\n    function goForward() {\n      window.history.forward();\n    }\n    ```\n\n    **Note:** You can also access history without window prefix.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function goBack() {\n      window.history.back();\n    }\n    function goForward() {\n      window.history.forward();\n    }",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1033,
      1036,
      1296,
      1032
    ]
  },
  {
    "id": 1079,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you detect caps lock key turned on or not",
    "shortAnswer": "The `mouseEvent getModifierState()` is used to return a boolean value that indicates whether the specified modifier key is activated or not. The modifiers such as CapsLock, ScrollLock and NumLock a...",
    "detailedAnswer": "The `mouseEvent getModifierState()` is used to return a boolean value that indicates whether the specified modifier key is activated or not. The modifiers such as CapsLock, ScrollLock and NumLock are activated when they are clicked, and deactivated when they are clicked again.\n\n    Let's take an input element to detect the CapsLock on/off behavior with an example:\n\n    ```html\n    <input type=\"password\" onmousedown=\"enterInput(event)\" />\n\n    <p id=\"feedback\"></p>\n\n    <script>\n      function enterInput(e) {\n        var flag = e.getModifierState(\"CapsLock\");\n        if (flag) {\n          document.getElementById(\"feedback\").innerHTML = \"CapsLock activated\";\n        } else {\n          document.getElementById(\"feedback\").innerHTML =\n            \"CapsLock not activated\";\n        }\n      }\n    </script>\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n    <input type=\"password\" onmousedown=\"enterInput(event)\" />\n\n    <p id=\"feedback\"></p>\n\n    <script>\n      function enterInput(e) {\n        var flag = e.getModifierState(\"CapsLock\");\n        if (flag) {\n          document.getElementById(\"feedback\").innerHTML = \"CapsLock activated\";\n        } else {\n          document.getElementById(\"feedback\").innerHTML =\n            \"CapsLock not activated\";\n        }\n      }\n    </script>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1323,
      1345,
      1320,
      1336
    ]
  },
  {
    "id": 1080,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is isNaN",
    "shortAnswer": "The isNaN() function is used to determine whether a value is an illegal number (Not-a-Number) or not. i.e, This function returns true if the value equates to NaN. Otherwise it returns false. **[⬆ B...",
    "detailedAnswer": "The isNaN() function is used to determine whether a value is an illegal number (Not-a-Number) or not. i.e, This function returns true if the value equates to NaN. Otherwise it returns false.\n\n    ```javascript\n    isNaN(\"Hello\"); //true\n    isNaN(\"100\"); //false\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "isNaN(\"Hello\"); //true\n    isNaN(\"100\"); //false",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1153,
      1278,
      1303,
      1299
    ]
  },
  {
    "id": 1081,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the differences between undeclared and undefined variables",
    "shortAnswer": "Below are the major differences between undeclared(not defined) and undefined variables, This can be confusing, because it says `not defined` instead of `not declared` (Chrome) **[⬆ Back to Top](#t...",
    "detailedAnswer": "Below are the major differences between undeclared(not defined) and undefined variables,\n\n    | undeclared                                                                                  | undefined                                                                              |\n    | ------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------- |\n    | These variables do not exist in a program and are not declared                              | These variables declared in the program but have not assigned any value                |\n    | If you try to read the value of an undeclared variable, then a runtime error is encountered | If you try to read the value of an undefined variable, an undefined value is returned. |\n\n    ```javascript\n    var a;\n    a; // yields undefined\n\n    b; // Throws runtime error like \"Uncaught ReferenceError: b is not defined\"\n    ```\n    This can be confusing, because it says `not defined` instead of `not declared` (Chrome)\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var a;\n    a; // yields undefined\n\n    b; // Throws runtime error like \"Uncaught ReferenceError: b is not defined\"",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1017,
      1014,
      1424,
      1230
    ]
  },
  {
    "id": 1082,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are global variables",
    "shortAnswer": "Global variables are those that are available throughout the length of the code without any scope. The var keyword is used to declare a local variable but if you omit it then it will become global ...",
    "detailedAnswer": "Global variables are those that are available throughout the length of the code without any scope. The var keyword is used to declare a local variable but if you omit it then it will become global variable\n\n    ```javascript\n    msg = \"Hello\"; // var is missing, it becomes global variable\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "msg = \"Hello\"; // var is missing, it becomes global variable",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1471,
      1041,
      1441,
      1013
    ]
  },
  {
    "id": 1083,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the problems with global variables",
    "shortAnswer": "The problem with global variables is the conflict of variable names of local and global scope. It is also difficult to debug and test the code that relies on global variables. **[⬆ Back to Top](#ta...",
    "detailedAnswer": "The problem with global variables is the conflict of variable names of local and global scope. It is also difficult to debug and test the code that relies on global variables.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1474,
      1275,
      1014,
      1441
    ]
  },
  {
    "id": 1084,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is NaN property",
    "shortAnswer": "The NaN property is a global property that represents \"Not-a-Number\" value. i.e, It indicates that a value is not a legal number. It is very rare to use NaN in a program but it can be used as retur...",
    "detailedAnswer": "The NaN property is a global property that represents \"Not-a-Number\" value. i.e, It indicates that a value is not a legal number. It is very rare to use NaN in a program but it can be used as return value for few cases\n\n    ```javascript\n    Math.sqrt(-1);\n    parseInt(\"Hello\");\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Math.sqrt(-1);\n    parseInt(\"Hello\");",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1157,
      1158,
      1183,
      1269
    ]
  },
  {
    "id": 1085,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the purpose of isFinite function",
    "shortAnswer": "The isFinite() function is used to determine whether a number is a finite, legal number. It returns false if the value is +infinity, -infinity, or NaN (Not-a-Number), otherwise it returns true. **[...",
    "detailedAnswer": "The isFinite() function is used to determine whether a number is a finite, legal number. It returns false if the value is +infinity, -infinity, or NaN (Not-a-Number), otherwise it returns true.\n\n    ```javascript\n    isFinite(Infinity); // false\n    isFinite(NaN); // false\n    isFinite(-Infinity); // false\n\n    isFinite(100); // true\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "isFinite(Infinity); // false\n    isFinite(NaN); // false\n    isFinite(-Infinity); // false\n\n    isFinite(100); // true",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1081,
      1151,
      1185,
      1016
    ]
  },
  {
    "id": 1086,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is an event flow",
    "shortAnswer": "Event flow refers to the order in which events are handled in the browser when a user interacts with elements on a webpage like clicking, typing, hovering, etc. When you click an element that is ne...",
    "detailedAnswer": "Event flow refers to the order in which events are handled in the browser when a user interacts with elements on a webpage like clicking, typing, hovering, etc.\n\n    When you click an element that is nested in various other elements, before your click actually reaches its destination, or target element, it must trigger the click event for each of its parent elements first, starting at the top with the global window object.\n\n    Hence, there are three phases in JavaScript’s event flow:\n\n    1. Event Capturing(Top to Bottom): The event starts from the window/document and moves down the DOM tree toward the target element.\n    2. Target phase: The event reaches the target element — the element that was actually interacted with.\n    3. Event Bubbling(Bottom to Top): The event then bubbles back up from the target element to the root.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1058,
      1042,
      1046,
      1285
    ]
  },
  {
    "id": 1087,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is event capturing",
    "shortAnswer": "Event capturing is a phase of event propagation in which an event is first intercepted by the outermost ancestor element, then travels downward through the DOM hierarchy until it reaches the target...",
    "detailedAnswer": "Event capturing is a phase of event propagation in which an event is first intercepted by the outermost ancestor element, then travels downward through the DOM hierarchy until it reaches the target (innermost) element.\n\n    To handle events during the capturing phase, you need to pass `true` as the third argument to the `addEventListener` method.\n\n     ```javascript\n      <div>\n        <button class=\"child\">Hello</button>\n      </div>\n\n      <script>\n        const parent = document.querySelector(\"div\");\n        const child = document.querySelector(\".child\");\n\n        // Capturing phase: parent listener (runs first)\n        parent.addEventListener(\"click\", function () {\n          console.log(\"Parent (capturing)\");\n        }, true); // `true` enables capturing\n\n        // Bubbling phase: child listener (runs after)\n        child.addEventListener(\"click\", function () {\n          console.log(\"Child (bubbling)\");\n        });\n      </script>\n      // Parent (capturing)\n      // Child (bubbling)\n     ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<div>\n        <button class=\"child\">Hello</button>\n      </div>\n\n      <script>\n        const parent = document.querySelector(\"div\");\n        const child = document.querySelector(\".child\");\n\n        // Capturing phase: parent listener (runs first)\n        parent.addEventListener(\"click\", function () {\n          console.log(\"Parent (capturing)\");\n        }, true); // `true` enables capturing\n\n        // Bubbling phase: child listener (runs after)\n        child.addEventListener(\"click\", function () {\n          console.log(\"Child (bubbling)\");\n        });\n      </script>\n      // Parent (capturing)\n      // Child (bubbling)",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1078,
      1039,
      1387,
      1328
    ]
  },
  {
    "id": 1088,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is event bubbling",
    "shortAnswer": "Event bubbling is a type of event propagation in which an event first triggers on the innermost target element (the one the user interacted with), and then bubbles up through its ancestors in the D...",
    "detailedAnswer": "Event bubbling is a type of event propagation in which an event first triggers on the innermost target element (the one the user interacted with), and then bubbles up through its ancestors in the DOM hierarchy — eventually reaching the outermost elements, like the document or window.\n\n    By default, event listeners in JavaScript are triggered during the bubbling phase, unless specified otherwise.\n\n    ```javascript\n    <div>\n      <button class=\"child\">Hello</button>\n    </div>\n\n    <script>\n      const parent = document.querySelector(\"div\");\n      const child = document.querySelector(\".child\");\n\n      // Bubbling phase (default)\n      parent.addEventListener(\"click\", function () {\n        console.log(\"Parent\");\n      });\n\n      child.addEventListener(\"click\", function () {\n        console.log(\"Child\");\n      });\n    </script>\n    //Child\n    //Parent\n    ```\n\n    Here, at first, the event triggers on the child button. Thereafter it bubbles up and triggers the parent div's event handler.\n    \n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<div>\n      <button class=\"child\">Hello</button>\n    </div>\n\n    <script>\n      const parent = document.querySelector(\"div\");\n      const child = document.querySelector(\".child\");\n\n      // Bubbling phase (default)\n      parent.addEventListener(\"click\", function () {\n        console.log(\"Parent\");\n      });\n\n      child.addEventListener(\"click\", function () {\n        console.log(\"Child\");\n      });\n    </script>\n    //Child\n    //Parent",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1211,
      1044,
      1039,
      1024
    ]
  },
  {
    "id": 1089,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you submit a form using JavaScript",
    "shortAnswer": "You can submit a form using `document.forms[0].submit()`. All the form input's information is submitted using onsubmit event handler **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can submit a form using `document.forms[0].submit()`. All the form input's information is submitted using onsubmit event handler\n\n    ```javascript\n    function submit() {\n      document.forms[0].submit();\n    }\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function submit() {\n      document.forms[0].submit();\n    }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1421,
      1435,
      1106,
      1446
    ]
  },
  {
    "id": 1090,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you find operating system details",
    "shortAnswer": "The window.navigator object contains information about the visitor's browser OS details. Some of the OS properties are available under platform property, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The window.navigator object contains information about the visitor's browser OS details. Some of the OS properties are available under platform property,\n\n    ```javascript\n    console.log(navigator.platform);\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(navigator.platform);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1274,
      1406,
      1433,
      1300
    ]
  },
  {
    "id": 1091,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is the difference between document load and DOMContentLoaded events",
    "shortAnswer": "The `DOMContentLoaded` event is fired when the initial HTML document has been completely loaded and parsed, without waiting for assets(stylesheets, images, and subframes) to finish loading. Whereas...",
    "detailedAnswer": "The `DOMContentLoaded` event is fired when the initial HTML document has been completely loaded and parsed, without waiting for assets(stylesheets, images, and subframes) to finish loading. Whereas The load event is fired when the whole page has loaded, including all dependent resources(stylesheets, images).\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1039,
      1103,
      1035,
      1045
    ]
  },
  {
    "id": 1092,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the difference between native, host and user objects",
    "shortAnswer": "`Native objects` are objects that are part of the JavaScript language defined by the ECMAScript specification. For example, String, Math, RegExp, Object, Function etc core objects defined in the EC...",
    "detailedAnswer": "`Native objects` are objects that are part of the JavaScript language defined by the ECMAScript specification. For example, String, Math, RegExp, Object, Function etc core objects defined in the ECMAScript spec.\n    `Host objects` are objects provided by the browser or runtime environment (Node).\n\n    For example, window, XmlHttpRequest, DOM nodes etc are considered as host objects.\n    `User objects` are objects defined in the javascript code. For example, User objects created for profile information.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1192,
      1371,
      1409,
      1127
    ]
  },
  {
    "id": 1093,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the tools or techniques used for debugging JavaScript code",
    "shortAnswer": "You can use below tools or techniques for debugging javascript 1. Chrome Devtools 2. debugger statement",
    "detailedAnswer": "You can use below tools or techniques for debugging javascript\n\n    1. Chrome Devtools\n    2. debugger statement\n    3. Good old console.log statement\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1407,
      1333,
      1273,
      1427
    ]
  },
  {
    "id": 1094,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "What are the pros and cons of promises over callbacks",
    "shortAnswer": "Below are the list of pros and cons of promises over callbacks, **Pros:** 1. It avoids callback hell which is unreadable",
    "detailedAnswer": "Below are the list of pros and cons of promises over callbacks,\n\n    **Pros:**\n\n    1. It avoids callback hell which is unreadable\n    2. Easy to write sequential asynchronous code with .then()\n    3. Easy to write parallel asynchronous code with Promise.all()\n    4. Solves some of the common problems of callbacks(call the callback too late, too early, many times and swallow errors/exceptions)\n\n    **Cons:**\n\n    5. It makes little complex code\n    6. You need to load a polyfill if ES6 is not supported\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1390,
      1065,
      1052,
      1053
    ]
  },
  {
    "id": 1095,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between an attribute and a property",
    "shortAnswer": "Attributes are defined on the HTML markup whereas properties are defined on the DOM. For example, the below HTML element has 2 attributes: `type` and `value`, You can retrieve the attribute value a...",
    "detailedAnswer": "Attributes are defined on the HTML markup whereas properties are defined on the DOM. For example, the below HTML element has 2 attributes: `type` and `value`,\n\n    ```javascript\n    <input type=\"text\" value=\"Name:\">\n    ```\n\n    You can retrieve the attribute value as below, for example after typing \"Good morning\" into the input field:\n\n    ```javascript\n    const input = document.querySelector(\"input\");\n    console.log(input.getAttribute(\"value\")); // Good morning\n    console.log(input.value); // Good morning\n    ```\n\n    And after you change the value of the text field to \"Good evening\", it becomes like\n\n    ```javascript\n    console.log(input.getAttribute(\"value\")); // Good evening\n    console.log(input.value); // Good evening\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<input type=\"text\" value=\"Name:\">",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1378,
      1168,
      1109,
      1007
    ]
  },
  {
    "id": 1096,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is same-origin policy",
    "shortAnswer": "The same-origin policy is a policy that prevents JavaScript from making requests across domain boundaries. An origin is defined as a combination of URI scheme, hostname, and port number. If you ena...",
    "detailedAnswer": "The same-origin policy is a policy that prevents JavaScript from making requests across domain boundaries. An origin is defined as a combination of URI scheme, hostname, and port number. If you enable this policy then it prevents a malicious script on one page from obtaining access to sensitive data on another web page using Document Object Model(DOM).\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1093,
      1324,
      1350,
      1359
    ]
  },
  {
    "id": 1097,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of void 0",
    "shortAnswer": "Void(0) is used to prevent the page from refreshing. This will be helpful to eliminate the unwanted side-effect, because it will return the undefined primitive value. It is commonly used for HTML d...",
    "detailedAnswer": "Void(0) is used to prevent the page from refreshing. This will be helpful to eliminate the unwanted side-effect, because it will return the undefined primitive value. It is commonly used for HTML documents that use href=\"JavaScript:Void(0);\" within an `<a>` element. i.e, when you click a link, the browser loads a new page or refreshes the same page. But this behavior will be prevented using this expression.\n    For example, the below link notify the message without reloading the page\n\n    ```javascript\n    <a href=\"JavaScript:void(0);\" onclick=\"alert('Well done!')\">\n      Click Me!\n    </a>\n    ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<a href=\"JavaScript:void(0);\" onclick=\"alert('Well done!')\">\n      Click Me!\n    </a>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1289,
      1273,
      1349,
      1433
    ]
  },
  {
    "id": 1098,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Is JavaScript a compiled or interpreted language",
    "shortAnswer": "JavaScript is an interpreted language, not a compiled language. An interpreter in the browser reads over the JavaScript code, interprets each line, and runs it. Nowadays modern browsers use a techn...",
    "detailedAnswer": "JavaScript is an interpreted language, not a compiled language. An interpreter in the browser reads over the JavaScript code, interprets each line, and runs it. Nowadays modern browsers use a technology known as Just-In-Time (JIT) compilation, which compiles JavaScript to executable bytecode just as it is about to run.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1334,
      1166,
      1160,
      1074
    ]
  },
  {
    "id": 1099,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Is JavaScript a case-sensitive language",
    "shortAnswer": "Yes, JavaScript is a case sensitive language. The language keywords, variables, function & object names, and any other identifiers must always be typed with a consistent capitalization of letters. ...",
    "detailedAnswer": "Yes, JavaScript is a case sensitive language. The language keywords, variables, function & object names, and any other identifiers must always be typed with a consistent capitalization of letters.\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1079,
      1153,
      1029,
      1434
    ]
  },
  {
    "id": 1100,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Is there any relation between Java and JavaScript",
    "shortAnswer": "No, they are entirely two different programming languages and have nothing to do with each other. But both of them are Object Oriented Programming languages and like many other languages, they foll...",
    "detailedAnswer": "No, they are entirely two different programming languages and have nothing to do with each other. But both of them are Object Oriented Programming languages and like many other languages, they follow similar syntax for basic features(if, else, for, switch, break, continue etc).\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1249,
      1170,
      1156,
      1176
    ]
  },
  {
    "id": 1101,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are events",
    "shortAnswer": "Events are \"things\" that happen to HTML elements. When JavaScript is used in HTML pages, JavaScript can `react` on these events. Some of the examples of HTML events are, 1. Web page has finished lo...",
    "detailedAnswer": "Events are \"things\" that happen to HTML elements. When JavaScript is used in HTML pages, JavaScript can `react` on these events. Some of the examples of HTML events are,\n\n      1. Web page has finished loading\n      2. Input field was changed\n      3. Button was clicked\n\n      Let's describe the behavior of click event for button element,\n\n      ```javascript\n      <!doctype html>\n      <html>\n       <head>\n         <script>\n           function greeting() {\n             alert('Hello! Good morning');\n           }\n         </script>\n       </head>\n       <body>\n         <button type=\"button\" onclick=\"greeting()\">Click me</button>\n       </body>\n      </html>\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<!doctype html>\n      <html>\n       <head>\n         <script>\n           function greeting() {\n             alert('Hello! Good morning');\n           }\n         </script>\n       </head>\n       <body>\n         <button type=\"button\" onclick=\"greeting()\">Click me</button>\n       </body>\n      </html>",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1058,
      1047,
      1384,
      1328
    ]
  },
  {
    "id": 1102,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Who created javascript",
    "shortAnswer": "JavaScript was created by Brendan Eich in 1995 during his time at Netscape Communications. Initially it was developed under the name `Mocha`, but later the language was officially called `LiveScrip...",
    "detailedAnswer": "JavaScript was created by Brendan Eich in 1995 during his time at Netscape Communications. Initially it was developed under the name `Mocha`, but later the language was officially called `LiveScript` when it first shipped in beta releases of Netscape.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1348,
      1379,
      1278,
      1320
    ]
  },
  {
    "id": 1103,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is the use of preventDefault method",
    "shortAnswer": "The preventDefault() method cancels the event if it is cancelable, meaning that the default action or behaviour that belongs to the event will not occur. For example, prevent form submission when c...",
    "detailedAnswer": "The preventDefault() method cancels the event if it is cancelable, meaning that the default action or behaviour that belongs to the event will not occur. For example, prevent form submission when clicking on submit button and prevent opening the page URL when clicking on hyperlink are some common use cases.\n\n      ```javascript\n      document\n        .getElementById(\"link\")\n        .addEventListener(\"click\", function (event) {\n          event.preventDefault();\n        });\n      ```\n\n      **Note:** Remember that not all events are cancelable.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "document\n        .getElementById(\"link\")\n        .addEventListener(\"click\", function (event) {\n          event.preventDefault();\n        });",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1110,
      1046,
      1476,
      1033
    ]
  },
  {
    "id": 1104,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the use of stopPropagation method",
    "shortAnswer": "The stopPropagation method is used to stop the event from bubbling up the event chain. For example, the below nested divs with stopPropagation method prevents default event propagation when clickin...",
    "detailedAnswer": "The stopPropagation method is used to stop the event from bubbling up the event chain. For example, the below nested divs with stopPropagation method prevents default event propagation when clicking on nested div(Div1)\n\n      ```javascript\n      <p>Click DIV1 Element</p>\n      <div onclick=\"secondFunc()\">DIV 2\n        <div onclick=\"firstFunc(event)\">DIV 1</div>\n      </div>\n\n      <script>\n      function firstFunc(event) {\n        alert(\"DIV 1\");\n        event.stopPropagation();\n      }\n\n      function secondFunc() {\n        alert(\"DIV 2\");\n      }\n      </script>\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<p>Click DIV1 Element</p>\n      <div onclick=\"secondFunc()\">DIV 2\n        <div onclick=\"firstFunc(event)\">DIV 1</div>\n      </div>\n\n      <script>\n      function firstFunc(event) {\n        alert(\"DIV 1\");\n        event.stopPropagation();\n      }\n\n      function secondFunc() {\n        alert(\"DIV 2\");\n      }\n      </script>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1446,
      1029,
      1025,
      1116
    ]
  },
  {
    "id": 1105,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the steps involved in return false usage",
    "shortAnswer": "The return false statement in event handlers performs the below steps, 1. First it stops the browser's default action or behaviour. 2. It prevents the event from propagating the DOM",
    "detailedAnswer": "The return false statement in event handlers performs the below steps,\n\n      1. First it stops the browser's default action or behaviour.\n      2. It prevents the event from propagating the DOM\n      3. Stops callback execution and returns immediately when called.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1231,
      1164,
      1249,
      1429
    ]
  },
  {
    "id": 1106,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is BOM",
    "shortAnswer": "The Browser Object Model (BOM) allows JavaScript to \"talk to\" the browser. It consists of the objects navigator, history, screen, location and document which are children of the window. The Browser...",
    "detailedAnswer": "The Browser Object Model (BOM) allows JavaScript to \"talk to\" the browser. It consists of the objects navigator, history, screen, location and document which are children of the window. The Browser Object Model is not standardized and can change based on different browsers.\n\n      ![Screenshot](images/bom.png)\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1299,
      1093,
      1155,
      1003
    ]
  },
  {
    "id": 1107,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the use of setTimeout",
    "shortAnswer": "The setTimeout() method is used to call a function or evaluate an expression after a specified number of milliseconds. For example, let's log a message after 2 seconds using setTimeout method, **[⬆...",
    "detailedAnswer": "The setTimeout() method is used to call a function or evaluate an expression after a specified number of milliseconds. For example, let's log a message after 2 seconds using setTimeout method,\n\n      ```javascript\n      setTimeout(function () {\n        console.log(\"Good morning\");\n      }, 2000);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "setTimeout(function () {\n        console.log(\"Good morning\");\n      }, 2000);",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1237,
      1385,
      1052,
      1238
    ]
  },
  {
    "id": 1108,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the use of setInterval",
    "shortAnswer": "The setInterval() method is used to call a function or evaluate an expression at specified intervals (in milliseconds). For example, let's log a message after 2 seconds using setInterval method, **...",
    "detailedAnswer": "The setInterval() method is used to call a function or evaluate an expression at specified intervals (in milliseconds). For example, let's log a message after 2 seconds using setInterval method,\n\n      ```javascript\n      setInterval(function () {\n        console.log(\"Good morning\");\n      }, 2000);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "setInterval(function () {\n        console.log(\"Good morning\");\n      }, 2000);",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1238,
      1239,
      1415,
      1355
    ]
  },
  {
    "id": 1109,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Why is JavaScript treated as Single threaded",
    "shortAnswer": "JavaScript is a single-threaded language. Because the language specification does not allow the programmer to write code so that the interpreter can run parts of it in parallel in multiple threads ...",
    "detailedAnswer": "JavaScript is a single-threaded language. Because the language specification does not allow the programmer to write code so that the interpreter can run parts of it in parallel in multiple threads or processes. Whereas languages like java, go, C++ can make multi-threaded and multi-process programs.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1156,
      1334,
      1163,
      1245
    ]
  },
  {
    "id": 1110,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is an event delegation",
    "shortAnswer": "Event delegation is a technique for listening to events where you delegate a parent element as the listener for all of the events that happen inside it. For example, if you wanted to detect field c...",
    "detailedAnswer": "Event delegation is a technique for listening to events where you delegate a parent element as the listener for all of the events that happen inside it.\n\n      For example, if you wanted to detect field changes inside a specific form, you can use event delegation technique,\n\n      ```javascript\n      var form = document.querySelector(\"#registration-form\");\n\n      // Listen for changes to fields inside the form\n      form.addEventListener(\n        \"input\",\n        function (event) {\n          // Log the field that was changed\n          console.log(event.target);\n        },\n        false\n      );\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var form = document.querySelector(\"#registration-form\");\n\n      // Listen for changes to fields inside the form\n      form.addEventListener(\n        \"input\",\n        function (event) {\n          // Log the field that was changed\n          console.log(event.target);\n        },\n        false\n      );",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1045,
      1024,
      1049,
      1327
    ]
  },
  {
    "id": 1111,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is ECMAScript",
    "shortAnswer": "ECMAScript is the scripting language that forms the basis of JavaScript. ECMAScript standardized by the ECMA International standards organization in the ECMA-262 and ECMA-402 specifications. The fi...",
    "detailedAnswer": "ECMAScript is the scripting language that forms the basis of JavaScript. ECMAScript standardized by the ECMA International standards organization in the ECMA-262 and ECMA-402 specifications. The first edition of ECMAScript was released in 1997.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1029,
      1321,
      1302,
      1403
    ]
  },
  {
    "id": 1112,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is JSON",
    "shortAnswer": "JSON (JavaScript Object Notation) is a lightweight format that is used for data interchanging. It is based on a subset of JavaScript language in the way objects are built in JavaScript. **[⬆ Back t...",
    "detailedAnswer": "JSON (JavaScript Object Notation) is a lightweight format that is used for data interchanging. It is based on a subset of JavaScript language in the way objects are built in JavaScript.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1210,
      1277,
      1286,
      1320
    ]
  },
  {
    "id": 1113,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the syntax rules of JSON",
    "shortAnswer": "Below are the list of syntax rules of JSON 1. The data is in name/value pairs 2. The data is separated by commas",
    "detailedAnswer": "Below are the list of syntax rules of JSON\n\n      1. The data is in name/value pairs\n      2. The data is separated by commas\n      3. Curly braces hold objects\n      4. Square brackets hold arrays\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1333,
      1200,
      1122,
      1280
    ]
  },
  {
    "id": 1114,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose JSON stringify",
    "shortAnswer": "When sending data to a web server, the data has to be in a string format. You can achieve this by converting JSON object into a string using stringify() method. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "When sending data to a web server, the data has to be in a string format. You can achieve this by converting JSON object into a string using stringify() method.\n\n      ```javascript\n      var userJSON = { name: \"John\", age: 31 };\n      var userString = JSON.stringify(userJSON);\n      console.log(userString); //\"{\"name\":\"John\",\"age\":31}\"\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var userJSON = { name: \"John\", age: 31 };\n      var userString = JSON.stringify(userJSON);\n      console.log(userString); //\"{\"name\":\"John\",\"age\":31}\"",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1319,
      1076,
      1245,
      1007
    ]
  },
  {
    "id": 1115,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you parse JSON string",
    "shortAnswer": "When receiving the data from a web server, the data is always in a string format. But you can convert this string value to a javascript object using parse() method. **[⬆ Back to Top](#table-of-cont...",
    "detailedAnswer": "When receiving the data from a web server, the data is always in a string format. But you can convert this string value to a javascript object using parse() method.\n\n      ```javascript\n      var userString = '{\"name\":\"John\",\"age\":31}';\n      var userJSON = JSON.parse(userString);\n      console.log(userJSON); // {name: \"John\", age: 31}\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var userString = '{\"name\":\"John\",\"age\":31}';\n      var userJSON = JSON.parse(userString);\n      console.log(userJSON); // {name: \"John\", age: 31}",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1097,
      1003,
      1025,
      1166
    ]
  },
  {
    "id": 1116,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Why do you need JSON",
    "shortAnswer": "When exchanging data between a browser and a server, the data can only be text. Since JSON is text only, it can easily be sent to and from a server, and used as a data format by any programming lan...",
    "detailedAnswer": "When exchanging data between a browser and a server, the data can only be text. Since JSON is text only, it can easily be sent to and from a server, and used as a data format by any programming language.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1278,
      1435,
      1302,
      1319
    ]
  },
  {
    "id": 1117,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are PWAs",
    "shortAnswer": "Progressive web applications (PWAs) are a type of mobile app delivered through the web, built using common web technologies including HTML, CSS and JavaScript. These PWAs are deployed to servers, a...",
    "detailedAnswer": "Progressive web applications (PWAs) are a type of mobile app delivered through the web, built using common web technologies including HTML, CSS and JavaScript. These PWAs are deployed to servers, accessible through URLs, and indexed by search engines.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1381,
      1299,
      1287,
      1303
    ]
  },
  {
    "id": 1118,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the purpose of clearTimeout method",
    "shortAnswer": "The clearTimeout() function is used in javascript to clear the timeout which has been set by setTimeout()function before that. i.e, The return value of setTimeout() function is stored in a variable...",
    "detailedAnswer": "The clearTimeout() function is used in javascript to clear the timeout which has been set by setTimeout()function before that. i.e, The return value of setTimeout() function is stored in a variable and it’s passed into the clearTimeout() function to clear the timer.\n\n      For example, the below setTimeout method is used to display the message after 3 seconds. This timeout can be cleared by the clearTimeout() method.\n\n      ```javascript\n      <script>\n           var msg;\n           function greeting() {\n              alert('Good morning');\n           }\n           function start() {\n             msg =setTimeout(greeting, 3000);\n\n           }\n\n           function stop() {\n               clearTimeout(msg);\n           }\n      </script>\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<script>\n           var msg;\n           function greeting() {\n              alert('Good morning');\n           }\n           function start() {\n             msg =setTimeout(greeting, 3000);\n\n           }\n\n           function stop() {\n               clearTimeout(msg);\n           }\n      </script>",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1055,
      1389,
      1397,
      1237
    ]
  },
  {
    "id": 1119,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the purpose of clearInterval method",
    "shortAnswer": "The clearInterval() function is used in javascript to clear the interval which has been set by setInterval() function. i.e, The return value returned by setInterval() function is stored in a variab...",
    "detailedAnswer": "The clearInterval() function is used in javascript to clear the interval which has been set by setInterval() function. i.e, The return value returned by setInterval() function is stored in a variable and it’s passed into the clearInterval() function to clear the interval.\n\n      For example, the below setInterval method is used to display the message for every 3 seconds. This interval can be cleared by the clearInterval() method.\n\n      ```javascript\n      <script>\n           var msg;\n           function greeting() {\n              alert('Good morning');\n           }\n           function start() {\n             msg = setInterval(greeting, 3000);\n\n           }\n\n           function stop() {\n               clearInterval(msg);\n           }\n      </script>\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<script>\n           var msg;\n           function greeting() {\n              alert('Good morning');\n           }\n           function start() {\n             msg = setInterval(greeting, 3000);\n\n           }\n\n           function stop() {\n               clearInterval(msg);\n           }\n      </script>",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1410,
      1389,
      1393,
      1432
    ]
  },
  {
    "id": 1120,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you redirect new page in javascript",
    "shortAnswer": "In vanilla javascript, you can redirect to a new page using the `location` property of window object. The syntax would be as follows, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "In vanilla javascript, you can redirect to a new page using the `location` property of window object. The syntax would be as follows,\n\n      ```javascript\n      function redirect() {\n        window.location.href = \"newPage.html\";\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function redirect() {\n        window.location.href = \"newPage.html\";\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1437,
      1162,
      1109,
      1070
    ]
  },
  {
    "id": 1121,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you check whether a string contains a substring",
    "shortAnswer": "There are 3 possible ways to check whether a string contains a substring or not, 1. **Using includes:** ES6 provided `String.prototype.includes` method to test a string contains a substring 2. **Us...",
    "detailedAnswer": "There are 3 possible ways to check whether a string contains a substring or not,\n\n      1. **Using includes:** ES6 provided `String.prototype.includes` method to test a string contains a substring\n\n      ```javascript\n      var mainString = \"hello\",\n        subString = \"hell\";\n      mainString.includes(subString);\n      ```\n\n      2. **Using indexOf:** In an ES5 or older environment, you can use `String.prototype.indexOf` which returns the index of a substring. If the index value is not equal to -1 then it means the substring exists in the main string.\n\n      ```javascript\n      var mainString = \"hello\",\n        subString = \"hell\";\n      mainString.indexOf(subString) !== -1;\n      ```\n\n      3. **Using RegEx:** The advanced solution is using Regular expression's test method(`RegExp.test`), which allows for testing for against regular expressions\n\n      ```javascript\n      var mainString = \"hello\",\n        regex = /hell/;\n      regex.test(mainString);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var mainString = \"hello\",\n        subString = \"hell\";\n      mainString.includes(subString);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1403,
      1278,
      1286,
      1314
    ]
  },
  {
    "id": 1122,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you validate an email in javascript",
    "shortAnswer": "You can validate an email in javascript using regular expressions. It is recommended to do validations on the server side instead of the client side. Because the javascript can be disabled on the c...",
    "detailedAnswer": "You can validate an email in javascript using regular expressions. It is recommended to do validations on the server side instead of the client side. Because the javascript can be disabled on the client side.\n\n      ```javascript\n      function validateEmail(email) {\n        var re =\n          /^(([^<>()\\[\\]\\\\.,;:\\s@\"]+(\\.[^<>()\\[\\]\\\\.,;:\\s@\"]+)*)|(\".+\"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$/;\n        return re.test(String(email).toLowerCase());\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**\n\n      The above regular expression accepts unicode characters.",
    "codeExample": "function validateEmail(email) {\n        var re =\n          /^(([^<>()\\[\\]\\\\.,;:\\s@\"]+(\\.[^<>()\\[\\]\\\\.,;:\\s@\"]+)*)|(\".+\"))@((\\[[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\.[0-9]{1,3}\\])|(([a-zA-Z\\-0-9]+\\.)+[a-zA-Z]{2,}))$/;\n        return re.test(String(email).toLowerCase());\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1433,
      1075,
      1029,
      1271
    ]
  },
  {
    "id": 1123,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you get the current url with javascript",
    "shortAnswer": "You can use `window.location.href` expression to get the current url path and you can use the same expression for updating the URL too. You can also use `document.URL` for read-only purposes but th...",
    "detailedAnswer": "You can use `window.location.href` expression to get the current url path and you can use the same expression for updating the URL too. You can also use `document.URL` for read-only purposes but this solution has issues in FF.\n\n      ```javascript\n      console.log(\"location.href\", window.location.href); // Returns full URL\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(\"location.href\", window.location.href); // Returns full URL",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1032,
      1039,
      1101,
      1061
    ]
  },
  {
    "id": 1124,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the various url properties of location object",
    "shortAnswer": "The below `Location` object properties can be used to access URL components of the page, 1. href - The entire URL 2. protocol - The protocol of the URL",
    "detailedAnswer": "The below `Location` object properties can be used to access URL components of the page,\n\n      1. href - The entire URL\n      2. protocol - The protocol of the URL\n      3. host - The hostname and port of the URL\n      4. hostname - The hostname of the URL\n      5. port - The port number in the URL\n      6. pathname - The path name of the URL\n      7. search - The query portion of the URL\n      8. hash - The anchor portion of the URL\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1352,
      1195,
      1181,
      1201
    ]
  },
  {
    "id": 1125,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you get query string values in javascript",
    "shortAnswer": "You can use URLSearchParams to get query string values in javascript. Let's see an example to get the client code value from URL query string, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use URLSearchParams to get query string values in javascript. Let's see an example to get the client code value from URL query string,\n\n      ```javascript\n      const urlParams = new URLSearchParams(window.location.search);\n      const clientCode = urlParams.get(\"clientCode\");\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const urlParams = new URLSearchParams(window.location.search);\n      const clientCode = urlParams.get(\"clientCode\");",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1003,
      1465,
      1096,
      1161
    ]
  },
  {
    "id": 1126,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you check if a key exists in an object",
    "shortAnswer": "You can check whether a key exists in an object or not using three approaches, 1. **Using in operator:** You can use the in operator whether a key exists in an object or not and If you want to chec...",
    "detailedAnswer": "You can check whether a key exists in an object or not using three approaches,\n\n      1. **Using in operator:** You can use the in operator whether a key exists in an object or not\n\n         ```javascript\n         \"key\" in obj;\n         ```\n\n         and If you want to check if a key doesn't exist, remember to use parenthesis,\n\n         ```javascript\n         !(\"key\" in obj);\n         ```\n\n      2. **Using hasOwnProperty method:** You can use `hasOwnProperty` to particularly test for properties of the object instance (and not inherited properties)\n\n         ```javascript\n         obj.hasOwnProperty(\"key\"); // true\n         ```\n\n      3. **Using undefined comparison:** If you access a non-existing property from an object, the result is undefined. Let’s compare the properties against undefined to determine the existence of the property.\n\n         ```javascript\n         const user = {\n           name: \"John\",\n         };\n\n         console.log(user.name !== undefined); // true\n         console.log(user.nickName !== undefined); // false\n         ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "\"key\" in obj;",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1198,
      1340,
      1383,
      1181
    ]
  },
  {
    "id": 1127,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you loop through or enumerate javascript object",
    "shortAnswer": "You can use the `for-in` loop to loop through javascript object. You can also make sure that the key you get is an actual property of an object, and doesn't come from the prototype using `hasOwnPro...",
    "detailedAnswer": "You can use the `for-in` loop to loop through javascript object. You can also make sure that the key you get is an actual property of an object, and doesn't come from the prototype using `hasOwnProperty` method.\n\n      ```javascript\n      var object = {\n        k1: \"value1\",\n        k2: \"value2\",\n        k3: \"value3\",\n      };\n\n      for (var key in object) {\n        if (object.hasOwnProperty(key)) {\n          console.log(key + \" -> \" + object[key]); // k1 -> value1 ...\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var object = {\n        k1: \"value1\",\n        k2: \"value2\",\n        k3: \"value3\",\n      };\n\n      for (var key in object) {\n        if (object.hasOwnProperty(key)) {\n          console.log(key + \" -> \" + object[key]); // k1 -> value1 ...\n        }\n      }",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1260,
      1008,
      1179,
      1206
    ]
  },
  {
    "id": 1128,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you test for an empty object",
    "shortAnswer": "There are different solutions based on ECMAScript versions 1. **Using Object entries(ECMA 7+):** You can use object entries length along with constructor type. 2. **Using Object keys(ECMA 5+):** Yo...",
    "detailedAnswer": "There are different solutions based on ECMAScript versions\n\n      1. **Using Object entries(ECMA 7+):** You can use object entries length along with constructor type.\n\n      ```javascript\n      Object.entries(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well\n      ```\n\n      2. **Using Object keys(ECMA 5+):** You can use object keys length along with constructor type.\n\n      ```javascript\n      Object.keys(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well\n      ```\n\n      3. **Using for-in with hasOwnProperty(Pre-ECMA 5):** You can use a for-in loop along with hasOwnProperty.\n\n      ```javascript\n      function isEmpty(obj) {\n        for (var prop in obj) {\n          if (obj.hasOwnProperty(prop)) {\n            return false;\n          }\n        }\n\n        return JSON.stringify(obj) === JSON.stringify({});\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Object.entries(obj).length === 0 && obj.constructor === Object; // Since date object length is 0, you need to check constructor check as well",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1255,
      1409,
      1127,
      1475
    ]
  },
  {
    "id": 1129,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is an arguments object",
    "shortAnswer": "The arguments object is an Array-like object accessible inside functions that contains the values of the arguments passed to that function. For example, let's see how to use arguments object inside...",
    "detailedAnswer": "The arguments object is an Array-like object accessible inside functions that contains the values of the arguments passed to that function. For example, let's see how to use arguments object inside sum function,\n\n      ```javascript\n      function sum() {\n        var total = 0;\n        for (var i = 0, len = arguments.length; i < len; ++i) {\n          total += arguments[i];\n        }\n        return total;\n      }\n\n      sum(1, 2, 3); // returns 6\n      ```\n\n      **Note:** You can't apply array methods on arguments object. But you can convert into a regular array as below.\n\n      ```javascript\n      var argsArray = Array.prototype.slice.call(arguments);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function sum() {\n        var total = 0;\n        for (var i = 0, len = arguments.length; i < len; ++i) {\n          total += arguments[i];\n        }\n        return total;\n      }\n\n      sum(1, 2, 3); // returns 6",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1283,
      1257,
      1281,
      1301
    ]
  },
  {
    "id": 1130,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "How do you make first letter of the string in an uppercase",
    "shortAnswer": "You can create a function which uses a chain of string methods such as charAt, toUpperCase and slice methods to generate a string with the first letter in uppercase. **[⬆ Back to Top](#table-of-con...",
    "detailedAnswer": "You can create a function which uses a chain of string methods such as charAt, toUpperCase and slice methods to generate a string with the first letter in uppercase.\n\n      ```javascript\n      function capitalizeFirstLetter(string) {\n        return string.charAt(0).toUpperCase() + string.slice(1);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function capitalizeFirstLetter(string) {\n        return string.charAt(0).toUpperCase() + string.slice(1);\n      }",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1026,
      1141,
      1014,
      1308
    ]
  },
  {
    "id": 1131,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the pros and cons of for loops",
    "shortAnswer": "The for-loop is a commonly used iteration syntax in javascript. It has both pros and cons 1. Works on every environment 2. You can use break and continue flow control statements",
    "detailedAnswer": "The for-loop is a commonly used iteration syntax in javascript. It has both pros and cons\n\n      #### Pros\n\n      1. Works on every environment\n      2. You can use break and continue flow control statements\n\n      #### Cons\n\n      3. Too verbose\n      4. Imperative\n      5. You might face off-by-one errors.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1380,
      1246,
      1272,
      1154
    ]
  },
  {
    "id": 1132,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you display the current date in javascript",
    "shortAnswer": "You can use `new Date()` to generate a new Date object containing the current date and time. For example, let's display the current date in mm/dd/yyyy **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use `new Date()` to generate a new Date object containing the current date and time. For example, let's display the current date in mm/dd/yyyy\n\n      ```javascript\n      var today = new Date();\n      var dd = String(today.getDate()).padStart(2, \"0\");\n      var mm = String(today.getMonth() + 1).padStart(2, \"0\"); //January is 0!\n      var yyyy = today.getFullYear();\n\n      today = mm + \"/\" + dd + \"/\" + yyyy;\n      document.write(today);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var today = new Date();\n      var dd = String(today.getDate()).padStart(2, \"0\");\n      var mm = String(today.getMonth() + 1).padStart(2, \"0\"); //January is 0!\n      var yyyy = today.getFullYear();\n\n      today = mm + \"/\" + dd + \"/\" + yyyy;\n      document.write(today);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1200,
      1372,
      1472,
      1353
    ]
  },
  {
    "id": 1133,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you compare two date objects",
    "shortAnswer": "You need to use date.getTime() method in order to compare unix timestamp values **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You need to use date.getTime() method in order to compare unix timestamp values\n\n      ```javascript\n      var d1 = new Date();\n      var d2 = new Date(d1);\n      console.log(d1.getTime() === d2.getTime()); //True\n      console.log(d1 === d2); // False\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var d1 = new Date();\n      var d2 = new Date(d1);\n      console.log(d1.getTime() === d2.getTime()); //True\n      console.log(d1 === d2); // False",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1181,
      1199,
      1218,
      1008
    ]
  },
  {
    "id": 1134,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "How do you check if a string starts with another string",
    "shortAnswer": "You can use ECMAScript 6's `String.prototype.startsWith()` method to check if a string starts with another string or not. But it is not yet supported in all browsers. Let's see an example to see th...",
    "detailedAnswer": "You can use ECMAScript 6's `String.prototype.startsWith()` method to check if a string starts with another string or not. But it is not yet supported in all browsers. Let's see an example to see this usage,\n\n      ```javascript\n      \"Good morning\".startsWith(\"Good\"); // true\n      \"Good morning\".startsWith(\"morning\"); // false\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "\"Good morning\".startsWith(\"Good\"); // true\n      \"Good morning\".startsWith(\"morning\"); // false",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1004,
      1447,
      1165,
      1394
    ]
  },
  {
    "id": 1135,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you trim a string in javascript",
    "shortAnswer": "JavaScript provided a trim method on string types to trim any whitespaces present at the beginning or ending of the string. If your browser(<IE9) doesn't support this method then you can use below ...",
    "detailedAnswer": "JavaScript provided a trim method on string types to trim any whitespaces present at the beginning or ending of the string.\n\n      ```javascript\n      \"  Hello World   \".trim(); //Hello World\n      ```\n\n      If your browser(<IE9) doesn't support this method then you can use below polyfill.\n\n      ```javascript\n      if (!String.prototype.trim) {\n        (function () {\n          // Make sure we trim BOM and NBSP\n          var rtrim = /^[\\s\\uFEFF\\xA0]+|[\\s\\uFEFF\\xA0]+$/g;\n          String.prototype.trim = function () {\n            return this.replace(rtrim, \"\");\n          };\n        })();\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "\"  Hello World   \".trim(); //Hello World",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1372,
      1324,
      1287,
      1348
    ]
  },
  {
    "id": 1136,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you add a key value pair in javascript",
    "shortAnswer": "There are two possible solutions to add new properties to an object. Let's take a simple object to explain these solutions. 1. **Using dot notation:** This solution is useful when you know the name...",
    "detailedAnswer": "There are two possible solutions to add new properties to an object.\n\n      Let's take a simple object to explain these solutions.\n\n      ```javascript\n      var object = {\n        key1: value1,\n        key2: value2,\n      };\n      ```\n\n      1. **Using dot notation:** This solution is useful when you know the name of the property\n\n      ```javascript\n      object.key3 = \"value3\";\n      ```\n\n      2. **Using square bracket notation:** This solution is useful when the name of the property is dynamically determined or the key's name is non-JS like \"user-name\"\n\n      ```javascript\n      obj[\"key3\"] = \"value3\";\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var object = {\n        key1: value1,\n        key2: value2,\n      };",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1153,
      1324,
      1345,
      1273
    ]
  },
  {
    "id": 1137,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "Is the !-- notation represents a special operator",
    "shortAnswer": "No,that's not a special operator. But it is a combination of 2 standard operators one after the other, 1. A logical not (!) 2. A prefix decrement (--)",
    "detailedAnswer": "No,that's not a special operator. But it is a combination of 2 standard operators one after the other,\n\n      1. A logical not (!)\n      2. A prefix decrement (--)\n\n      At first, the value decremented by one and then tested to see if it is equal to zero or not for determining the truthy/falsy value.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1394,
      1447,
      1252,
      1134
    ]
  },
  {
    "id": 1138,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "How do you assign default values to variables",
    "shortAnswer": "You can use the logical or operator `||` in an assignment expression to provide a default value. The syntax looks like as below, As per the above expression, variable 'a 'will get the value of 'c' ...",
    "detailedAnswer": "You can use the logical or operator `||` in an assignment expression to provide a default value. The syntax looks like as below,\n\n      ```javascript\n      var a = b || c;\n      ```\n\n      As per the above expression, variable 'a 'will get the value of 'c' only if 'b' is falsy (if is null, false, undefined, 0, empty string, or NaN), otherwise 'a' will get the value of 'b'.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var a = b || c;",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1151,
      1247,
      1021,
      1083
    ]
  },
  {
    "id": 1139,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you define multiline strings",
    "shortAnswer": "You can define multiline string literals using the '\\n' character followed by line terminator('\\'). But if you have a space after the '\\n' character, there will be indentation inconsistencies. **[⬆...",
    "detailedAnswer": "You can define multiline string literals using the '\\n' character followed by line terminator('\\').\n\n      ```javascript\n      var str = \"This is a \\n very lengthy \\n sentence!\";\n      console.log(str);\n      ```\n\n      But if you have a space after the '\\n' character, there will be indentation inconsistencies.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var str = \"This is a \\n very lengthy \\n sentence!\";\n      console.log(str);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1425,
      1321,
      1359,
      1334
    ]
  },
  {
    "id": 1140,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is an app shell model",
    "shortAnswer": "An application shell (or app shell) architecture is one way to build a Progressive Web App that reliably and instantly loads on your users' screens, similar to what you see in native applications. ...",
    "detailedAnswer": "An application shell (or app shell) architecture is one way to build a Progressive Web App that reliably and instantly loads on your users' screens, similar to what you see in native applications. It is useful for getting some initial HTML to the screen fast without a network.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1075,
      1299,
      1155,
      1182
    ]
  },
  {
    "id": 1141,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "Can we define properties for functions",
    "shortAnswer": "Yes, we can define properties for functions because functions are also objects. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Yes, we can define properties for functions because functions are also objects.\n\n      ```javascript\n      fn = function (x) {\n        //Function code goes here\n      };\n\n      fn.name = \"John\";\n\n      fn.profile = function (y) {\n        //Profile code goes here\n      };\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "fn = function (x) {\n        //Function code goes here\n      };\n\n      fn.name = \"John\";\n\n      fn.profile = function (y) {\n        //Profile code goes here\n      };",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1215,
      1308,
      1018,
      1021
    ]
  },
  {
    "id": 1142,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the way to find the number of parameters expected by a function",
    "shortAnswer": "You can use `function.length` syntax to find the number of parameters expected by a function. Let's take an example of `sum` function to calculate the sum of numbers, **[⬆ Back to Top](#table-of-co...",
    "detailedAnswer": "You can use `function.length` syntax to find the number of parameters expected by a function. Let's take an example of `sum` function to calculate the sum of numbers,\n\n      ```javascript\n      function sum(num1, num2, num3, num4) {\n        return num1 + num2 + num3 + num4;\n      }\n      sum.length; // 4 is the number of parameters expected.\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function sum(num1, num2, num3, num4) {\n        return num1 + num2 + num3 + num4;\n      }\n      sum.length; // 4 is the number of parameters expected.",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1402,
      1276,
      1215,
      1467
    ]
  },
  {
    "id": 1143,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a polyfill",
    "shortAnswer": "A polyfill is a piece of JS code used to provide modern functionality on older browsers that do not natively support it. For example, Silverlight plugin polyfill can be used to mimic the functional...",
    "detailedAnswer": "A polyfill is a piece of JS code used to provide modern functionality on older browsers that do not natively support it. For example, Silverlight plugin polyfill can be used to mimic the functionality of an HTML Canvas element on Microsoft Internet Explorer 7.\n\n      There are two main polyfill libraries available,\n\n      1. **Core.js**: It is a modular javascript library used for cutting-edge ECMAScript features.\n      2. **Polyfill.io:** It provides polyfills that are required for browser needs.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1403,
      1214,
      1003,
      1167
    ]
  },
  {
    "id": 1144,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are break and continue statements",
    "shortAnswer": "The break statement is used to \"jump out\" of a loop. i.e, It breaks the loop and continues executing the code after the loop. The continue statement is used to \"jump over\" one iteration in the loop...",
    "detailedAnswer": "The break statement is used to \"jump out\" of a loop. i.e, It breaks the loop and continues executing the code after the loop.\n\n      ```javascript\n      for (i = 0; i < 10; i++) {\n        if (i === 5) {\n          break;\n        }\n        text += \"Number: \" + i + \"<br>\";\n      }\n      ```\n\n      The continue statement is used to \"jump over\" one iteration in the loop. i.e, It breaks one iteration (in the loop), if a specified condition occurs, and continues with the next iteration in the loop.\n\n      ```javascript\n      for (i = 0; i < 10; i++) {\n        if (i === 5) {\n          continue;\n        }\n        text += \"Number: \" + i + \"<br>\";\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "for (i = 0; i < 10; i++) {\n        if (i === 5) {\n          break;\n        }\n        text += \"Number: \" + i + \"<br>\";\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1380,
      1431,
      1376,
      1433
    ]
  },
  {
    "id": 1145,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are js labels",
    "shortAnswer": "The label statement allows us to name loops and blocks in JavaScript. We can then use these labels to refer back to the code later. For example, the below code with labels avoids printing the numbe...",
    "detailedAnswer": "The label statement allows us to name loops and blocks in JavaScript. We can then use these labels to refer back to the code later. For example, the below code with labels avoids printing the numbers when they are same,\n\n      ```javascript\n      var i, j;\n\n      loop1: for (i = 0; i < 3; i++) {\n        loop2: for (j = 0; j < 3; j++) {\n          if (i === j) {\n            continue loop1;\n          }\n          console.log(\"i = \" + i + \", j = \" + j);\n        }\n      }\n\n      // Output is:\n      //   \"i = 1, j = 0\"\n      //   \"i = 2, j = 0\"\n      //   \"i = 2, j = 1\"\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var i, j;\n\n      loop1: for (i = 0; i < 3; i++) {\n        loop2: for (j = 0; j < 3; j++) {\n          if (i === j) {\n            continue loop1;\n          }\n          console.log(\"i = \" + i + \", j = \" + j);\n        }\n      }\n\n      // Output is:\n      //   \"i = 1, j = 0\"\n      //   \"i = 2, j = 0\"\n      //   \"i = 2, j = 1\"",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1112,
      1353,
      1380,
      1399
    ]
  },
  {
    "id": 1146,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "What are the benefits of keeping declarations at the top",
    "shortAnswer": "It is recommended to keep all declarations at the top of each script or function. The benefits of doing this are, 1. Gives cleaner code 2. It provides a single place to look for local variables",
    "detailedAnswer": "It is recommended to keep all declarations at the top of each script or function. The benefits of doing this are,\n\n      1. Gives cleaner code\n      2. It provides a single place to look for local variables\n      3. Easy to avoid unwanted global variables\n      4. It reduces the possibility of unwanted re-declarations\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1252,
      1137,
      1165,
      1374
    ]
  },
  {
    "id": 1147,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the benefits of initializing variables",
    "shortAnswer": "It is recommended to initialize variables because of the below benefits, 1. It gives cleaner code 2. It provides a single place to initialize variables",
    "detailedAnswer": "It is recommended to initialize variables because of the below benefits,\n\n      1. It gives cleaner code\n      2. It provides a single place to initialize variables\n      3. Avoid undefined values in the code\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1230,
      1457,
      1015,
      1012
    ]
  },
  {
    "id": 1148,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the recommendations to create new object",
    "shortAnswer": "It is recommended to avoid creating new objects using `new Object()`. Instead you can initialize values based on it's type to create the objects. 1. Assign {} instead of new Object() 2. Assign \"\" i...",
    "detailedAnswer": "It is recommended to avoid creating new objects using `new Object()`. Instead you can initialize values based on it's type to create the objects.\n\n      1. Assign {} instead of new Object()\n      2. Assign \"\" instead of new String()\n      3. Assign 0 instead of new Number()\n      4. Assign false instead of new Boolean()\n      5. Assign [] instead of new Array()\n      6. Assign /()/ instead of new RegExp()\n      7. Assign function (){} instead of new Function()\n\n      You can define them as an example,\n\n      ```javascript\n      var v1 = {};\n      var v2 = \"\";\n      var v3 = 0;\n      var v4 = false;\n      var v5 = [];\n      var v6 = /()/;\n      var v7 = function () {};\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var v1 = {};\n      var v2 = \"\";\n      var v3 = 0;\n      var v4 = false;\n      var v5 = [];\n      var v6 = /()/;\n      var v7 = function () {};",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1011,
      1126,
      1233,
      1217
    ]
  },
  {
    "id": 1149,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you define JSON arrays",
    "shortAnswer": "JSON arrays are written inside square brackets and arrays contain javascript objects. For example, the JSON array of users would be as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "JSON arrays are written inside square brackets and arrays contain javascript objects. For example, the JSON array of users would be as below,\n\n      ```javascript\n      \"users\":[\n        {\"firstName\":\"John\", \"lastName\":\"Abrahm\"},\n        {\"firstName\":\"Anna\", \"lastName\":\"Smith\"},\n        {\"firstName\":\"Shane\", \"lastName\":\"Warn\"}\n      ]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "\"users\":[\n        {\"firstName\":\"John\", \"lastName\":\"Abrahm\"},\n        {\"firstName\":\"Anna\", \"lastName\":\"Smith\"},\n        {\"firstName\":\"Shane\", \"lastName\":\"Warn\"}\n      ]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1231,
      1438,
      1337,
      1350
    ]
  },
  {
    "id": 1150,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you generate random integers",
    "shortAnswer": "You can use `Math.random()` with `Math.floor()` to return random integers. For example, if you want generate random integers between 1 to 10, the multiplication factor should be 10, **Note:** `Math...",
    "detailedAnswer": "You can use `Math.random()` with `Math.floor()` to return random integers. For example, if you want generate random integers between 1 to 10, the multiplication factor should be 10,\n\n      ```javascript\n      Math.floor(Math.random() * 10) + 1; // returns a random integer from 1 to 10\n      Math.floor(Math.random() * 100) + 1; // returns a random integer from 1 to 100\n      ```\n\n      **Note:** `Math.random()` returns a random number between 0 (inclusive), and 1 (exclusive)\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Math.floor(Math.random() * 10) + 1; // returns a random integer from 1 to 10\n      Math.floor(Math.random() * 100) + 1; // returns a random integer from 1 to 100",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1330,
      1088,
      1462,
      1212
    ]
  },
  {
    "id": 1151,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "Can you write a random integers function to print integers within a range",
    "shortAnswer": "Yes, you can create a proper random function to return a random number between min and max (both included) **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Yes, you can create a proper random function to return a random number between min and max (both included)\n\n      ```javascript\n      function randomInteger(min, max) {\n        return Math.floor(Math.random() * (max - min + 1)) + min;\n      }\n      randomInteger(1, 100); // returns a random integer from 1 to 100\n      randomInteger(1, 1000); // returns a random integer from 1 to 1000\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function randomInteger(min, max) {\n        return Math.floor(Math.random() * (max - min + 1)) + min;\n      }\n      randomInteger(1, 100); // returns a random integer from 1 to 100\n      randomInteger(1, 1000); // returns a random integer from 1 to 1000",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1453,
      1471,
      1467,
      1019
    ]
  },
  {
    "id": 1152,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is tree shaking",
    "shortAnswer": "Tree shaking is a form of dead code elimination. It means that unused modules will not be included in the bundle during the build process and for that it relies on the static structure of ES2015 mo...",
    "detailedAnswer": "Tree shaking is a form of dead code elimination. It means that unused modules will not be included in the bundle during the build process and for that it relies on the static structure of ES2015 module syntax,( i.e. import and export). Initially this has been popularized by the ES2015 module bundler `rollup`, these days practically all bundlers use this technique.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1463,
      1166,
      1079,
      1080
    ]
  },
  {
    "id": 1153,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the need of tree shaking",
    "shortAnswer": "Tree Shaking can significantly reduce the code size in any application. i.e, The less code we send over the wire the more performant the application will be. For example, if we just want to create ...",
    "detailedAnswer": "Tree Shaking can significantly reduce the code size in any application. i.e, The less code we send over the wire the more performant the application will be. For example, if we just want to create a “Hello World” Application using SPA frameworks then it will take around a few MBs, but by tree shaking it can bring down the size to just a few hundred KBs. Tree shaking is implemented in Rollup and Webpack bundlers.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1090,
      1242,
      1158,
      1222
    ]
  },
  {
    "id": 1154,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Is it recommended to use eval",
    "shortAnswer": "No, it allows arbitrary code to be run which causes a security problem. As we know that the eval() function is used to run text as code. In most of the cases, it should not be necessary to use it. ...",
    "detailedAnswer": "No, it allows arbitrary code to be run which causes a security problem. As we know that the eval() function is used to run text as code. In most of the cases, it should not be necessary to use it.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1302,
      1289,
      1399,
      1372
    ]
  },
  {
    "id": 1155,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a Regular Expression",
    "shortAnswer": "A regular expression is a sequence of characters that forms a search pattern. You can use this search pattern for searching data in a text. These can be used to perform all types of text search and...",
    "detailedAnswer": "A regular expression is a sequence of characters that forms a search pattern. You can use this search pattern for searching data in a text. These can be used to perform all types of text search and text replace operations. Let's see the syntax format now,\n\n      ```javascript\n      /pattern/modifiers;\n      ```\n\n      For example, the regular expression or search pattern with case-insensitive username would be,\n\n      ```javascript\n      /John/i;\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "/pattern/modifiers;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1376,
      1279,
      1332,
      1363
    ]
  },
  {
    "id": 1156,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the string methods that accept Regular expression",
    "shortAnswer": "There are six string methods: `search()`, `replace()`, `replaceAll()`, `match()`, `matchAll()`, and `split()`. The `search()` method uses an expression to search for a match, and returns the positi...",
    "detailedAnswer": "There are six string methods: `search()`, `replace()`, `replaceAll()`, `match()`, `matchAll()`, and `split()`.\n\n      The `search()` method uses an expression to search for a match, and returns the position of the match.\n\n      ```javascript\n      var msg = \"Hello John\";\n      var n = msg.search(/John/i); // 6\n      ```\n\n      The `replace()` and `replaceAll()` methods are used to return a modified string where the pattern is replaced.\n\n      ```javascript\n      var msg = \"ball bat\";\n      var n1 = msg.replace(/b/i, \"c\"); // call bat\n      var n2 = msg.replaceAll(/b/i, \"c\"); // call cat\n      ```\n\n      The `match()` and `matchAll()` methods are used to return the matches when matching a string against a regular expression.\n\n      ```javascript\n      var msg = \"Hello John\";\n      var n1 = msg.match(/[A-Z]/g); // [\"H\", \"J\"]\n      var n2 = msg.matchAll(/[A-Z]/g); // this returns an iterator\n      ```\n\n      The `split()` method is used to split a string into an array of substrings, and returns the new array.\n\n      ```javascript\n      var msg = \"Hello John\";\n      var n = msg.split(/\\s/); // [\"Hello\", \"John\"]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var msg = \"Hello John\";\n      var n = msg.search(/John/i); // 6",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1280,
      1105,
      1029,
      1166
    ]
  },
  {
    "id": 1157,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are modifiers in regular expression",
    "shortAnswer": "Modifiers can be used to perform case-insensitive and global searches. Let's list some of the modifiers, Let's take an example of global modifier, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Modifiers can be used to perform case-insensitive and global searches. Let's list some of the modifiers,\n\n      | Modifier | Description                                             |\n      | -------- | ------------------------------------------------------- |\n      | i        | Perform case-insensitive matching                       |\n      | g        | Perform a global match rather than stops at first match |\n      | m        | Perform multiline matching                              |\n\n      Let's take an example of global modifier,\n\n      ```javascript\n      var text = \"Learn JS one by one\";\n      var pattern = /one/g;\n      var result = text.match(pattern); // one,one\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var text = \"Learn JS one by one\";\n      var pattern = /one/g;\n      var result = text.match(pattern); // one,one",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1309,
      1333,
      1338,
      1364
    ]
  },
  {
    "id": 1158,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are regular expression patterns",
    "shortAnswer": "Regular Expressions provide a group of patterns in order to match characters. Basically they are categorized into 3 types, 1. **Brackets:** These are used to find a range of characters. For example...",
    "detailedAnswer": "Regular Expressions provide a group of patterns in order to match characters. Basically they are categorized into 3 types,\n\n      1. **Brackets:** These are used to find a range of characters.\n         For example, below are some use cases,\n         1. [abc]: Used to find any of the characters between the brackets(a,b,c)\n         2. [0-9]: Used to find any of the digits between the brackets\n         3. (a|b): Used to find any of the alternatives separated with |\n      2. **Metacharacters:** These are characters with a special meaning.\n         For example, below are some use cases,\n         1. \\\\d: Used to find a digit\n         2. \\\\s: Used to find a whitespace character\n         3. \\\\b: Used to find a match at the beginning or ending of a word\n      3. **Quantifiers:** These are useful to define quantities.\n         For example, below are some use cases,\n         1. n+: Used to find matches for any string that contains at least one n\n         2. n\\*: Used to find matches for any string that contains zero or more occurrences of n\n         3. n?: Used to find matches for any string that contains zero or one occurrences of n\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1149,
      1367,
      1320,
      1111
    ]
  },
  {
    "id": 1159,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is a RegExp object",
    "shortAnswer": "RegExp object is a regular expression object with predefined properties and methods. Let's see the simple usage of RegExp object, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "RegExp object is a regular expression object with predefined properties and methods. Let's see the simple usage of RegExp object,\n\n      ```javascript\n      var regexp = new RegExp(\"\\\\w+\");\n      console.log(regexp);\n      // expected output: /\\w+/\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var regexp = new RegExp(\"\\\\w+\");\n      console.log(regexp);\n      // expected output: /\\w+/",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1227,
      1301,
      1199,
      1373
    ]
  },
  {
    "id": 1160,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you search a string for a pattern",
    "shortAnswer": "You can use the `test()` method of regular expression in order to search a string for a pattern, and return true or false depending on the result. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use the `test()` method of regular expression in order to search a string for a pattern, and return true or false depending on the result.\n\n      ```javascript\n      var pattern = /you/;\n      console.log(pattern.test(\"How are you?\")); //true\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var pattern = /you/;\n      console.log(pattern.test(\"How are you?\")); //true",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1372,
      1162,
      1121,
      1164
    ]
  },
  {
    "id": 1161,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of exec method",
    "shortAnswer": "The purpose of exec method is similar to test method but it executes a search for a match in a specified string and returns a result array, or null instead of returning true/false. **[⬆ Back to Top...",
    "detailedAnswer": "The purpose of exec method is similar to test method but it executes a search for a match in a specified string and returns a result array, or null instead of returning true/false.\n\n      ```javascript\n      var pattern = /you/;\n      console.log(pattern.exec(\"How are you?\")); //[\"you\", index: 8, input: \"How are you?\", groups: undefined]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var pattern = /you/;\n      console.log(pattern.exec(\"How are you?\")); //[\"you\", index: 8, input: \"How are you?\", groups: undefined]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1183,
      1121,
      1095,
      1182
    ]
  },
  {
    "id": 1162,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you change the style of a HTML element",
    "shortAnswer": "You can change inline style or classname of a HTML element using javascript DOM-manipulation 1. **Using style property:** You can modify inline style using style property 2. **Using ClassName prope...",
    "detailedAnswer": "You can change inline style or classname of a HTML element using javascript DOM-manipulation\n\n      1. **Using style property:** You can modify inline style using style property\n\n      ```javascript\n      document.getElementById(\"title\").style.fontSize = \"30px\";\n      ```\n\n      2. **Using ClassName property:** It is easy to modify element class using className property\n\n      ```javascript\n      document.getElementById(\"title\").className = \"custom-title\";\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "document.getElementById(\"title\").style.fontSize = \"30px\";",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1381,
      1345,
      1277,
      1278
    ]
  },
  {
    "id": 1163,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What would be the result of 1+2+'3'",
    "shortAnswer": "The output is going to be `33`. Since `1` and `2` are numeric values, the result of the first two digits is going to be a numeric value `3`. The next digit is a string type value because of that th...",
    "detailedAnswer": "The output is going to be `33`. Since `1` and `2` are numeric values, the result of the first two digits is going to be a numeric value `3`. The next digit is a string type value because of that the addition of numeric value `3` and string type value `3` is just going to be a concatenation value `33`. Other operations like `3 * '3'` do yield correct results because the string is coerced into a number.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1348,
      1114,
      1156,
      1098
    ]
  },
  {
    "id": 1164,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a debugger statement",
    "shortAnswer": "The debugger statement invokes any available debugging functionality, such as setting a breakpoint. If no debugging functionality is available, this statement has no effect. For example, in the bel...",
    "detailedAnswer": "The debugger statement invokes any available debugging functionality, such as setting a breakpoint. If no debugging functionality is available, this statement has no effect.\n      For example, in the below function a debugger statement has been inserted. So\n      execution is paused at the debugger statement just like a breakpoint in the script source.\n\n      ```javascript\n      function getProfile() {\n        // code goes here\n        debugger;\n        // code goes here\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function getProfile() {\n        // code goes here\n        debugger;\n        // code goes here\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1030,
      1298,
      1113,
      1104
    ]
  },
  {
    "id": 1165,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Beginner",
    "question": "What is the purpose of breakpoints in debugging",
    "shortAnswer": "You can set breakpoints in the javascript code once the debugger statement is executed and the debugger window pops up. At each breakpoint, javascript will stop executing, and let you examine the J...",
    "detailedAnswer": "You can set breakpoints in the javascript code once the debugger statement is executed and the debugger window pops up. At each breakpoint, javascript will stop executing, and let you examine the JavaScript values. After examining values, you can resume the execution of code using the play button.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1254,
      1004,
      1461,
      1243
    ]
  },
  {
    "id": 1166,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Can I use reserved words as identifiers",
    "shortAnswer": "No, you cannot use the reserved words as variables, labels, object or function names. Let's see one simple example, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "No, you cannot use the reserved words as variables, labels, object or function names. Let's see one simple example,\n\n      ```javascript\n      var else = \"hello\"; // Uncaught SyntaxError: Unexpected token else\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var else = \"hello\"; // Uncaught SyntaxError: Unexpected token else",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1030,
      1117,
      1372,
      1273
    ]
  },
  {
    "id": 1167,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you detect a mobile browser",
    "shortAnswer": "You can use regex which returns a true or false value depending on whether or not the user is browsing with a mobile. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use regex which returns a true or false value depending on whether or not the user is browsing with a mobile.\n\n      ```javascript\n      window.mobilecheck = function () {\n        var mobileCheck = false;\n        (function (a) {\n          if (\n            /(android|bb\\d+|meego).+mobile|avantgo|bada\\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(\n              a\n            ) ||\n            /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\\-(n|u)|c55\\/|capi|ccwa|cdm\\-|cell|chtm|cldc|cmd\\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\\-s|devi|dica|dmob|do(c|p)o|ds(12|\\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\\-|_)|g1 u|g560|gene|gf\\-5|g\\-mo|go(\\.w|od)|gr(ad|un)|haie|hcit|hd\\-(m|p|t)|hei\\-|hi(pt|ta)|hp( i|ip)|hs\\-c|ht(c(\\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\\-(20|go|ma)|i230|iac( |\\-|\\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\\/)|klon|kpt |kwc\\-|kyo(c|k)|le(no|xi)|lg( g|\\/(k|l|u)|50|54|\\-[a-w])|libw|lynx|m1\\-w|m3ga|m50\\/|ma(te|ui|xo)|mc(01|21|ca)|m\\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\\-2|po(ck|rt|se)|prox|psio|pt\\-g|qa\\-a|qc(07|12|21|32|60|\\-[2-7]|i\\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\\-|oo|p\\-)|sdk\\/|se(c(\\-|0|1)|47|mc|nd|ri)|sgh\\-|shar|sie(\\-|m)|sk\\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\\-|v\\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\\-|tdg\\-|tel(i|m)|tim\\-|t\\-mo|to(pl|sh)|ts(70|m\\-|m3|m5)|tx\\-9|up(\\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\\-|your|zeto|zte\\-/i.test(\n              a.substr(0, 4)\n            )\n          )\n            mobileCheck = true;\n        })(navigator.userAgent || navigator.vendor || window.opera);\n        return mobileCheck;\n      };\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "window.mobilecheck = function () {\n        var mobileCheck = false;\n        (function (a) {\n          if (\n            /(android|bb\\d+|meego).+mobile|avantgo|bada\\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(\n              a\n            ) ||\n            /1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\\-(n|u)|c55\\/|capi|ccwa|cdm\\-|cell|chtm|cldc|cmd\\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\\-s|devi|dica|dmob|do(c|p)o|ds(12|\\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\\-|_)|g1 u|g560|gene|gf\\-5|g\\-mo|go(\\.w|od)|gr(ad|un)|haie|hcit|hd\\-(m|p|t)|hei\\-|hi(pt|ta)|hp( i|ip)|hs\\-c|ht(c(\\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\\-(20|go|ma)|i230|iac( |\\-|\\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\\/)|klon|kpt |kwc\\-|kyo(c|k)|le(no|xi)|lg( g|\\/(k|l|u)|50|54|\\-[a-w])|libw|lynx|m1\\-w|m3ga|m50\\/|ma(te|ui|xo)|mc(01|21|ca)|m\\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\\-2|po(ck|rt|se)|prox|psio|pt\\-g|qa\\-a|qc(07|12|21|32|60|\\-[2-7]|i\\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\\-|oo|p\\-)|sdk\\/|se(c(\\-|0|1)|47|mc|nd|ri)|sgh\\-|shar|sie(\\-|m)|sk\\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\\-|v\\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\\-|tdg\\-|tel(i|m)|tim\\-|t\\-mo|to(pl|sh)|ts(70|m\\-|m3|m5)|tx\\-9|up(\\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\\-|your|zeto|zte\\-/i.test(\n              a.substr(0, 4)\n            )\n          )\n            mobileCheck = true;\n        })(navigator.userAgent || navigator.vendor || window.opera);\n        return mobileCheck;\n      };",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1336,
      1381,
      1433,
      1438
    ]
  },
  {
    "id": 1168,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you detect a mobile browser without regexp",
    "shortAnswer": "You can detect mobile browsers by simply running through a list of devices and checking if the useragent matches anything. This is an alternative solution for RegExp usage, **[⬆ Back to Top](#table...",
    "detailedAnswer": "You can detect mobile browsers by simply running through a list of devices and checking if the useragent matches anything. This is an alternative solution for RegExp usage,\n\n      ```javascript\n      function detectmob() {\n        if (\n          navigator.userAgent.match(/Android/i) ||\n          navigator.userAgent.match(/webOS/i) ||\n          navigator.userAgent.match(/iPhone/i) ||\n          navigator.userAgent.match(/iPad/i) ||\n          navigator.userAgent.match(/iPod/i) ||\n          navigator.userAgent.match(/BlackBerry/i) ||\n          navigator.userAgent.match(/Windows Phone/i)\n        ) {\n          return true;\n        } else {\n          return false;\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function detectmob() {\n        if (\n          navigator.userAgent.match(/Android/i) ||\n          navigator.userAgent.match(/webOS/i) ||\n          navigator.userAgent.match(/iPhone/i) ||\n          navigator.userAgent.match(/iPad/i) ||\n          navigator.userAgent.match(/iPod/i) ||\n          navigator.userAgent.match(/BlackBerry/i) ||\n          navigator.userAgent.match(/Windows Phone/i)\n        ) {\n          return true;\n        } else {\n          return false;\n        }\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1155,
      1273,
      1288,
      1105
    ]
  },
  {
    "id": 1169,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you get the image width and height using JS",
    "shortAnswer": "You can programmatically get the image and check the dimensions(width and height) using JavaScript. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can programmatically get the image and check the dimensions(width and height) using JavaScript.\n\n      ```javascript\n      var img = new Image();\n      img.onload = function () {\n        console.log(this.width + \"x\" + this.height);\n      };\n      img.src = \"http://www.google.com/intl/en_ALL/images/logo.gif\";\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var img = new Image();\n      img.onload = function () {\n        console.log(this.width + \"x\" + this.height);\n      };\n      img.src = \"http://www.google.com/intl/en_ALL/images/logo.gif\";",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1249,
      1164,
      1380,
      1250
    ]
  },
  {
    "id": 1170,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you make synchronous HTTP request",
    "shortAnswer": "Browsers provide an XMLHttpRequest object which can be used to make synchronous HTTP requests from JavaScript. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Browsers provide an XMLHttpRequest object which can be used to make synchronous HTTP requests from JavaScript.\n\n      ```javascript\n      function httpGet(theUrl) {\n        var xmlHttpReq = new XMLHttpRequest();\n        xmlHttpReq.open(\"GET\", theUrl, false); // false for synchronous request\n        xmlHttpReq.send(null);\n        return xmlHttpReq.responseText;\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function httpGet(theUrl) {\n        var xmlHttpReq = new XMLHttpRequest();\n        xmlHttpReq.open(\"GET\", theUrl, false); // false for synchronous request\n        xmlHttpReq.send(null);\n        return xmlHttpReq.responseText;\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1153,
      1149,
      1367,
      1131
    ]
  },
  {
    "id": 1171,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "How do you make asynchronous HTTP request",
    "shortAnswer": "Browsers provide an XMLHttpRequest object which can be used to make asynchronous HTTP requests from JavaScript by passing the 3rd parameter as true. Today this is considered deprecated, because an ...",
    "detailedAnswer": "Browsers provide an XMLHttpRequest object which can be used to make asynchronous HTTP requests from JavaScript by passing the 3rd parameter as true.\n\n      ```javascript\n      function httpGetAsync(theUrl, callback) {\n        var xmlHttpReq = new XMLHttpRequest();\n        xmlHttpReq.onreadystatechange = function () {\n          if (xmlHttpReq.readyState == 4 && xmlHttpReq.status == 200)\n            callback(xmlHttpReq.responseText);\n        };\n        xmlHttpReq.open(\"GET\", theUrl, true); // true for asynchronous\n        xmlHttpReq.send(null);\n      }\n      ```\n\n      Today this is considered deprecated, because an async `fetch` call (in browsers later than 2016) is simpler and more robust.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function httpGetAsync(theUrl, callback) {\n        var xmlHttpReq = new XMLHttpRequest();\n        xmlHttpReq.onreadystatechange = function () {\n          if (xmlHttpReq.readyState == 4 && xmlHttpReq.status == 200)\n            callback(xmlHttpReq.responseText);\n        };\n        xmlHttpReq.open(\"GET\", theUrl, true); // true for asynchronous\n        xmlHttpReq.send(null);\n      }",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1392,
      1054,
      1396,
      1065
    ]
  },
  {
    "id": 1172,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you convert date to another timezone in javascript",
    "shortAnswer": "You can use the toLocaleString() method to convert dates in one timezone to another. For example, let's convert current date to British English timezone as below, **[⬆ Back to Top](#table-of-conten...",
    "detailedAnswer": "You can use the toLocaleString() method to convert dates in one timezone to another. For example, let's convert current date to British English timezone as below,\n\n      ```javascript\n      console.log(new Date().toLocaleString(\"en-GB\", { timeZone: \"UTC\" })); //29/06/2019, 09:56:00\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(new Date().toLocaleString(\"en-GB\", { timeZone: \"UTC\" })); //29/06/2019, 09:56:00",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1132,
      1377,
      1152,
      1115
    ]
  },
  {
    "id": 1173,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the properties used to get size of window",
    "shortAnswer": "You can use innerWidth, innerHeight, clientWidth, clientHeight properties of windows, document element and document body objects to find the size of a window. Let's use a combination of these prope...",
    "detailedAnswer": "You can use innerWidth, innerHeight, clientWidth, clientHeight properties of windows, document element and document body objects to find the size of a window. Let's use a combination of these properties to calculate the size of a window or document,\n\n      ```javascript\n      var width =\n        window.innerWidth ||\n        document.documentElement.clientWidth ||\n        document.body.clientWidth;\n\n      var height =\n        window.innerHeight ||\n        document.documentElement.clientHeight ||\n        document.body.clientHeight;\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var width =\n        window.innerWidth ||\n        document.documentElement.clientWidth ||\n        document.body.clientWidth;\n\n      var height =\n        window.innerHeight ||\n        document.documentElement.clientHeight ||\n        document.body.clientHeight;",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1049,
      1033,
      1077,
      1059
    ]
  },
  {
    "id": 1174,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a conditional operator in javascript",
    "shortAnswer": "The conditional (ternary) operator is the only JavaScript operator that takes three operands which acts as a shortcut for `if` statements. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The conditional (ternary) operator is the only JavaScript operator that takes three operands which acts as a shortcut for `if` statements.\n\n      ```javascript\n      var isAuthenticated = false;\n      console.log(\n        isAuthenticated ? \"Hello, welcome\" : \"Sorry, you are not authenticated\"\n      ); // Sorry, you are not authenticated\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var isAuthenticated = false;\n      console.log(\n        isAuthenticated ? \"Hello, welcome\" : \"Sorry, you are not authenticated\"\n      ); // Sorry, you are not authenticated",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1178,
      1427,
      1400,
      1404
    ]
  },
  {
    "id": 1175,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Can you apply chaining on conditional operator",
    "shortAnswer": "Yes, you can apply chaining on conditional operators similar to **`if … else if … else if … else`** chain. The syntax is going to be as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Yes, you can apply chaining on conditional operators similar to **`if … else if … else if … else`** chain. The syntax is going to be as below,\n\n      ```javascript\n      function traceValue(someParam) {\n        return condition1\n          ? value1\n          : condition2\n          ? value2\n          : condition3\n          ? value3\n          : value4;\n      }\n\n      // The above conditional operator is equivalent to:\n\n      function traceValue(someParam) {\n        if (condition1) {\n          return value1;\n        } else if (condition2) {\n          return value2;\n        } else if (condition3) {\n          return value3;\n        } else {\n          return value4;\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function traceValue(someParam) {\n        return condition1\n          ? value1\n          : condition2\n          ? value2\n          : condition3\n          ? value3\n          : value4;\n      }\n\n      // The above conditional operator is equivalent to:\n\n      function traceValue(someParam) {\n        if (condition1) {\n          return value1;\n        } else if (condition2) {\n          return value2;\n        } else if (condition3) {\n          return value3;\n        } else {\n          return value4;\n        }\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1170,
      1093,
      1140,
      1120
    ]
  },
  {
    "id": 1176,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What are the ways to execute javascript after a page load",
    "shortAnswer": "You can execute javascript after page load in many different ways, 1. **window.onload:** 2. **document.onload:**",
    "detailedAnswer": "You can execute javascript after page load in many different ways,\n\n      1. **window.onload:**\n\n      ```javascript\n      window.onload = function ...\n      ```\n\n      2. **document.onload:**\n\n      ```javascript\n      document.onload = function ...\n      ```\n\n      3. **body onload:**\n\n      ```javascript\n      <body onload=\"script();\">\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "window.onload = function ...",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1250,
      1380,
      1167,
      1160
    ]
  },
  {
    "id": 1177,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the difference between proto and prototype",
    "shortAnswer": "The `__proto__` object is the actual object that is used in the lookup chain to resolve methods, etc. Whereas `prototype` is the object that is used to build `__proto__` when you create an object w...",
    "detailedAnswer": "The `__proto__` object is the actual object that is used in the lookup chain to resolve methods, etc. Whereas `prototype` is the object that is used to build `__proto__` when you create an object with the `new` operator (a special variant of a function call).\n\n      ```javascript\n      new Employee().__proto__ === Employee.prototype;\n      new Employee().prototype === undefined;\n      ```\n\n      There are few more differences,\n\n      | feature    | Prototype                                                    | proto                                                      |\n      | ---------- | ------------------------------------------------------------ | ---------------------------------------------------------- |\n      | Access     | All function constructors have prototype properties.         | All objects have \\_\\_proto\\_\\_ property                    |\n      | Purpose    | Used to reduce memory wastage with a single copy of function | Used in lookup chain to resolve methods, constructors etc. |\n      | ECMAScript | Introduced in ES6                                            | Introduced in ES5                                          |\n      | Usage      | Frequently used                                              | Rarely used                                                |\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "new Employee().__proto__ === Employee.prototype;\n      new Employee().prototype === undefined;",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1405,
      1464,
      1460,
      1257
    ]
  },
  {
    "id": 1178,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Can you give an example of when you really need a semicolon",
    "shortAnswer": "It is recommended to use semicolons after every statement in JavaScript. For example, in the below case (that is an IIFE = Immediately Invoked Function Expression) it throws an error \".. is not a f...",
    "detailedAnswer": "It is recommended to use semicolons after every statement in JavaScript. For example, in the below case (that is an IIFE = Immediately Invoked Function Expression) it throws an error \".. is not a function\" at runtime due to missing semicolon.\n\n      ```javascript\n      // define a function\n      var fn = (function () {\n        //...\n      })(\n        // semicolon missing at this line\n\n        // then execute some code inside a closure\n        function () {\n          //...\n        }\n      )();\n      ```\n\n      and it will be interpreted as\n\n      ```javascript\n      var fn = (function () {\n        //...\n      })(function () {\n        //...\n      })();\n      ```\n\n      In this case, we are passing the second function as an argument to the first function and then trying to call the result of the first function call as a function. Hence, the second function will fail with a \"... is not a function\" error at runtime.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "// define a function\n      var fn = (function () {\n        //...\n      })(\n        // semicolon missing at this line\n\n        // then execute some code inside a closure\n        function () {\n          //...\n        }\n      )();",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1438,
      1379,
      1430,
      1380
    ]
  },
  {
    "id": 1179,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the freeze method",
    "shortAnswer": "The **`freeze()`** method is used to freeze an object. Freezing an object does not allow adding new properties to an object, prevents removing, and prevents changing the enumerability, configurabil...",
    "detailedAnswer": "The **`freeze()`** method is used to freeze an object. Freezing an object does not allow adding new properties to an object, prevents removing, and prevents changing the enumerability, configurability, or writability of existing properties. i.e. It returns the passed object and does not create a frozen copy.\n\n      ```javascript\n      const obj = {\n        prop: 100,\n      };\n\n      Object.freeze(obj);\n      obj.prop = 200; // Throws an error in strict mode\n\n      console.log(obj.prop); //100\n      ```\n\n      Remember freezing is only applied to the top-level properties in objects but not for nested objects.\n      For example, let's try to freeze user object which has employment details as nested object and observe that details have been changed.\n\n      ```javascript\n      const user = {\n        name: \"John\",\n        employment: {\n          department: \"IT\",\n        },\n      };\n\n      Object.freeze(user);\n      user.employment.department = \"HR\";\n      ```\n\n      **Note:** It causes a TypeError if the argument passed is not an object.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const obj = {\n        prop: 100,\n      };\n\n      Object.freeze(obj);\n      obj.prop = 200; // Throws an error in strict mode\n\n      console.log(obj.prop); //100",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1464,
      1195,
      1127,
      1011
    ]
  },
  {
    "id": 1180,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the purpose of the freeze method",
    "shortAnswer": "Below are the main benefits of using freeze method, 1. It is used for freezing objects and arrays. 2. It is used to make an object immutable.",
    "detailedAnswer": "Below are the main benefits of using freeze method,\n\n      1. It is used for freezing objects and arrays.\n      2. It is used to make an object immutable.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1133,
      1258,
      1282,
      1413
    ]
  },
  {
    "id": 1181,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "Why do I need to use the freeze method",
    "shortAnswer": "In the Object-oriented paradigm, an existing API contains certain elements that are not intended to be extended, modified, or re-used outside of their current context. Hence it works as the `final`...",
    "detailedAnswer": "In the Object-oriented paradigm, an existing API contains certain elements that are not intended to be extended, modified, or re-used outside of their current context. Hence it works as the `final` keyword which is used in various languages.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1241,
      1002,
      1342,
      1294
    ]
  },
  {
    "id": 1182,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you detect a browser language preference",
    "shortAnswer": "You can use the navigator object to detect a browser language preference as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use the navigator object to detect a browser language preference as below,\n\n      ```javascript\n      var language =\n        (navigator.languages && navigator.languages[0]) || // Chrome / Firefox\n        navigator.language || // All browsers\n        navigator.userLanguage; // IE <= 10\n\n      console.log(language);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var language =\n        (navigator.languages && navigator.languages[0]) || // Chrome / Firefox\n        navigator.language || // All browsers\n        navigator.userLanguage; // IE <= 10\n\n      console.log(language);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1404,
      1270,
      1167,
      1095
    ]
  },
  {
    "id": 1183,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "How to convert a string to title case with javascript",
    "shortAnswer": "Title case means that the first letter of each word is capitalized. You can convert a string to title case using the below function, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Title case means that the first letter of each word is capitalized. You can convert a string to title case using the below function,\n\n      ```javascript\n      function toTitleCase(str) {\n        return str.replace(/\\w\\S*/g, function (txt) {\n          return txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase();\n        });\n      }\n      toTitleCase(\"good morning john\"); // Good Morning John\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function toTitleCase(str) {\n        return str.replace(/\\w\\S*/g, function (txt) {\n          return txt.charAt(0).toUpperCase() + txt.substring(1).toLowerCase();\n        });\n      }\n      toTitleCase(\"good morning john\"); // Good Morning John",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1361,
      1368,
      1381,
      1452
    ]
  },
  {
    "id": 1184,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you detect if javascript is disabled on the page",
    "shortAnswer": "You can use the `` tag to detect javascript disabled or not. The code block inside `` gets executed when JavaScript is disabled, and is typically used to display alternative content when the page g...",
    "detailedAnswer": "You can use the `<noscript>` tag to detect javascript disabled or not. The code block inside `<noscript>` gets executed when JavaScript is disabled, and is typically used to display alternative content when the page generated in JavaScript.\n\n      ```javascript\n      <script type=\"javascript\">\n          // JS related code goes here\n      </script>\n      <noscript>\n          <a href=\"next_page.html?noJS=true\">JavaScript is disabled in the page. Please click Next Page</a>\n      </noscript>\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<script type=\"javascript\">\n          // JS related code goes here\n      </script>\n      <noscript>\n          <a href=\"next_page.html?noJS=true\">JavaScript is disabled in the page. Please click Next Page</a>\n      </noscript>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1345,
      1194,
      1219,
      1271
    ]
  },
  {
    "id": 1185,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are various operators supported by javascript",
    "shortAnswer": "An operator is capable of manipulating(mathematical and logical computations) a certain value or operand. There are various operators supported by JavaScript as below, 1. **Arithmetic Operators:** ...",
    "detailedAnswer": "An operator is capable of manipulating(mathematical and logical computations) a certain value or operand. There are various operators supported by JavaScript as below,\n\n      1. **Arithmetic Operators:** Includes + (Addition), – (Subtraction), \\* (Multiplication), / (Division), % (Modulus), ++ (Increment) and – – (Decrement)\n      2. **Comparison Operators:** Includes == (Equal), != (Not Equal), === (Equal with type), > (Greater than), >= (Greater than or Equal to), < (Less than), <= (Less than or Equal to)\n      3. **Logical Operators:** Includes && (Logical AND), || (Logical OR), ! (Logical NOT)\n      4. **Assignment Operators:** Includes = (Assignment Operator), += (Add and Assignment Operator), –= (Subtract and Assignment Operator), \\*= (Multiply and Assignment), /= (Divide and Assignment), %= (Modules and Assignment)\n      5. **Ternary Operators:** It includes conditional(: ?) Operator\n      6. **typeof Operator:** It uses to find type of variable. The syntax looks like `typeof variable`\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1457,
      1020,
      1445,
      1402
    ]
  },
  {
    "id": 1186,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is a rest parameter",
    "shortAnswer": "Rest parameter is an improved way to handle function parameters which allows us to represent an indefinite number of arguments as an array. The syntax would be as below, For example, let's take a s...",
    "detailedAnswer": "Rest parameter is an improved way to handle function parameters which allows us to represent an indefinite number of arguments as an array. The syntax would be as below,\n\n      ```javascript\n      function f(a, b, ...theArgs) {\n        // ...\n      }\n      ```\n\n      For example, let's take a sum example to calculate on dynamic number of parameters,\n\n      ```javascript\n      function sum(...args) {\n        let total = 0;\n        for (const i of args) {\n          total += i;\n        }\n        return total;\n      }\n\n      console.log(sum(1, 2)); //3\n      console.log(sum(1, 2, 3)); //6\n      console.log(sum(1, 2, 3, 4)); //10\n      console.log(sum(1, 2, 3, 4, 5)); //15\n      ```\n\n      **Note:** Rest parameter is added in ES2015 or ES6\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function f(a, b, ...theArgs) {\n        // ...\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1312,
      1305,
      1418,
      1315
    ]
  },
  {
    "id": 1187,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "What happens if you do not use rest parameter as a last argument",
    "shortAnswer": "The rest parameter should be the last argument, as its job is to collect all the remaining arguments into an array. For example, if you define a function like below it doesn’t make any sense and wi...",
    "detailedAnswer": "The rest parameter should be the last argument, as its job is to collect all the remaining arguments into an array. For example, if you define a function like below it doesn’t make any sense and will throw an error.\n\n      ```javascript\n      function someFunc(a,…b,c){\n      //You code goes here\n      return;\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function someFunc(a,…b,c){\n      //You code goes here\n      return;\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1235,
      1189,
      1312,
      1418
    ]
  },
  {
    "id": 1188,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the bitwise operators available in javascript",
    "shortAnswer": "Below are the list of bitwise logical operators used in JavaScript 1. Bitwise AND ( & ) 2. Bitwise OR ( | )",
    "detailedAnswer": "Below are the list of bitwise logical operators used in JavaScript\n\n      1. Bitwise AND ( & )\n      2. Bitwise OR ( | )\n      3. Bitwise XOR ( ^ )\n      4. Bitwise NOT ( ~ )\n      5. Left Shift ( << )\n      6. Sign Propagating Right Shift ( >> )\n      7. Zero fill Right Shift ( >>> )\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1029,
      1164,
      1194,
      1219
    ]
  },
  {
    "id": 1189,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is a spread operator",
    "shortAnswer": "Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. Let's take an example to see this behavior, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. Let's take an example to see this behavior,\n\n      ```javascript\n      function calculateSum(x, y, z) {\n        return x + y + z;\n      }\n\n      const numbers = [1, 2, 3];\n\n      console.log(calculateSum(...numbers)); // 6\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function calculateSum(x, y, z) {\n        return x + y + z;\n      }\n\n      const numbers = [1, 2, 3];\n\n      console.log(calculateSum(...numbers)); // 6",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1418,
      1235,
      1187,
      1313
    ]
  },
  {
    "id": 1190,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you determine whether object is frozen or not",
    "shortAnswer": "`Object.isFrozen()` method is used to determine if an object is frozen or not.An object is frozen if all of the below conditions hold true, 1. If it is not extensible. 2. If all of its properties a...",
    "detailedAnswer": "`Object.isFrozen()` method is used to determine if an object is frozen or not.An object is frozen if all of the below conditions hold true,\n\n      1. If it is not extensible.\n      2. If all of its properties are non-configurable.\n      3. If all its data properties are non-writable.\n         The usage is going to be as follows,\n\n      ```javascript\n      const object = {\n        property: \"Welcome JS world\",\n      };\n      Object.freeze(object);\n      console.log(Object.isFrozen(object));\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const object = {\n        property: \"Welcome JS world\",\n      };\n      Object.freeze(object);\n      console.log(Object.isFrozen(object));",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1218,
      1001,
      1260,
      1225
    ]
  },
  {
    "id": 1191,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you determine two values same or not using object",
    "shortAnswer": "The `Object.is()` method determines whether two values are the same value. For example, the usage with different types of values would be, Two values are considered identical if one of the followin...",
    "detailedAnswer": "The `Object.is()` method determines whether two values are the same value. For example, the usage with different types of values would be,\n\n      ```javascript\n      Object.is(\"hello\", \"hello\"); // true\n      Object.is(window, window); // true\n      Object.is([], []); // false\n      ```\n\n      Two values are considered identical if one of the following holds:\n\n      1. both undefined\n      2. both null\n      3. both true or both false\n      4. both strings of the same length with the same characters in the same order\n      5. both the same object (means both object have same reference)\n      6. both numbers and\n         both +0\n         both -0\n         both NaN\n         both non-zero and both not NaN and both have the same value.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Object.is(\"hello\", \"hello\"); // true\n      Object.is(window, window); // true\n      Object.is([], []); // false",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1220,
      1159,
      1221,
      1281
    ]
  },
  {
    "id": 1192,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the purpose of using object is method",
    "shortAnswer": "Some of the applications of Object's `is` method are follows, 1. It is used for comparison of two strings. 2. It is used for comparison of two numbers.",
    "detailedAnswer": "Some of the applications of Object's `is` method are follows,\n\n      1. It is used for comparison of two strings.\n      2. It is used for comparison of two numbers.\n      3. It is used for comparing the polarity of two numbers.\n      4. It is used for comparison of two objects.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1124,
      1375,
      1011,
      1352
    ]
  },
  {
    "id": 1193,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you copy properties from one object to other",
    "shortAnswer": "You can use the `Object.assign()` method which is used to copy the values and properties from one or more source objects to a target object. It returns the target object which has properties and va...",
    "detailedAnswer": "You can use the `Object.assign()` method which is used to copy the values and properties from one or more source objects to a target object. It returns the target object which has properties and values copied from the source objects. The syntax would be as below,\n\n      ```javascript\n      Object.assign(target, ...sources);\n      ```\n\n      Let's take example with one source and one target object,\n\n      ```javascript\n      const target = { a: 1, b: 2 };\n      const source = { b: 3, c: 4 };\n\n      const returnedTarget = Object.assign(target, source);\n\n      console.log(target); // { a: 1, b: 3, c: 4 }\n\n      console.log(returnedTarget); // { a: 1, b: 3, c: 4 }\n      ```\n\n      As observed in the above code, there is a common property(`b`) from source to target so it's value has been overwritten.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Object.assign(target, ...sources);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1008,
      1383,
      1002,
      1256
    ]
  },
  {
    "id": 1194,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the applications of the assign method",
    "shortAnswer": "Below are the some of main applications of `Object.assign()` method, 1. It is used for cloning an object. 2. It is used to merge objects with the same properties.",
    "detailedAnswer": "Below are the some of main applications of `Object.assign()` method,\n\n      1. It is used for cloning an object.\n      2. It is used to merge objects with the same properties.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1172,
      1166,
      1102,
      1100
    ]
  },
  {
    "id": 1195,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "What is a proxy object",
    "shortAnswer": "The Proxy object is used to define custom behavior for fundamental operations such as property lookup, assignment, enumeration, function invocation, etc. A proxy is created with two parameters: a t...",
    "detailedAnswer": "The Proxy object is used to define custom behavior for fundamental operations such as property lookup, assignment, enumeration, function invocation, etc.\n\n      A proxy is created with two parameters: a target object which you want to proxy and a handler object which contains methods to intercept fundamental operations. The syntax would be as follows,\n\n      ```javascript\n      var p = new Proxy(target, handler);\n      ```\n\n      Let's take a look at below examples of proxy object and how the get method which customize the lookup behavior,\n\n      ```javascript\n      //Example1:\n\n      const person = {\n        name: \"Sudheer Jonna\",\n        age: 35,\n      };\n\n      const handler = {\n        get(target, prop) {\n          if (prop === \"name\") {\n            return \"Mr. \" + target[prop];\n          }\n          return target[prop];\n        },\n      };\n\n      const proxy = new Proxy(person, handler);\n\n      //Example2:\n\n      var handler1 = {\n        get: function (obj, prop) {\n          return prop in obj ? obj[prop] : 100;\n        },\n      };\n\n      var p = new Proxy({}, handler1);\n      p.a = 10;\n      p.b = null;\n\n      console.log(p.a, p.b); // 10, null\n      console.log(\"c\" in p, p.c); // false, 100\n      ```\n\n      In the above code, it uses `get` handler which define the behavior of the proxy when an operation is performed on it. These proxies are mainly used for some of the below cross-cutting concerns.\n\n      1. Logging\n      2. Authentication or Authorization\n      3. Data binding and observables\n      4. Function parameter validation\n\n      **Note:** This feature was introduced with ES6.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var p = new Proxy(target, handler);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1001,
      1148,
      1177,
      1201
    ]
  },
  {
    "id": 1196,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the purpose of the seal method",
    "shortAnswer": "The `Object.seal()` method is used to seal an object, by preventing new properties from being added to it and marking all existing properties as non-configurable. But **values of present properties...",
    "detailedAnswer": "The `Object.seal()` method is used to seal an object, by preventing new properties from being added to it and marking all existing properties as non-configurable. But **values of present properties can still be changed as long as they are writable**. The next level of immutability would be the [`Object.freeze()`](#what-is-a-freeze-method) method. Let's see the below example to understand more about `seal()` method\n\n      ```javascript\n      const object = {\n        property: \"Welcome JS world\",\n      };\n      Object.seal(object);\n      object.property = \"Welcome to object world\";\n      console.log(Object.isSealed(object)); // true\n      delete object.property; // You cannot delete when sealed\n      console.log(object.property); //Welcome to object world\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const object = {\n        property: \"Welcome JS world\",\n      };\n      Object.seal(object);\n      object.property = \"Welcome to object world\";\n      console.log(Object.isSealed(object)); // true\n      delete object.property; // You cannot delete when sealed\n      console.log(object.property); //Welcome to object world",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1092,
      1340,
      1201,
      1008
    ]
  },
  {
    "id": 1197,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the applications of the seal method",
    "shortAnswer": "Below are the main applications of `Object.seal()` method, 1. It is used for sealing objects and arrays. 2. It is used to make properties of an object non-configurable.",
    "detailedAnswer": "Below are the main applications of `Object.seal()` method,\n\n      1. It is used for sealing objects and arrays.\n      2. It is used to make properties of an object non-configurable.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1148,
      1256,
      1294,
      1475
    ]
  },
  {
    "id": 1198,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the differences between the freeze and seal methods",
    "shortAnswer": "If an object is frozen using the `Object.freeze()` method then its properties become immutable and no changes can be made in them whereas if an object is sealed using the `Object.seal()` method the...",
    "detailedAnswer": "If an object is frozen using the `Object.freeze()` method then its properties become immutable and no changes can be made in them whereas if an object is sealed using the `Object.seal()` method then the changes can be made in the existing properties of the object.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1369,
      1260,
      1129,
      1181
    ]
  },
  {
    "id": 1199,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you determine if an object is sealed or not",
    "shortAnswer": "The `Object.isSealed()` method is used to determine if an object is sealed or not. An object is sealed if all of the below conditions hold true 1. If it is not extensible. 2. If all of its properti...",
    "detailedAnswer": "The `Object.isSealed()` method is used to determine if an object is sealed or not. An object is sealed if all of the below conditions hold true\n\n      1. If it is not extensible.\n      2. If all of its properties are non-configurable.\n      3. If it is not removable (but not necessarily non-writable).\n         Let's see it in the action\n\n      ```javascript\n      const object = {\n        property: \"Hello, Good morning\",\n      };\n\n      Object.seal(object); // Using seal() method to seal the object\n\n      console.log(Object.isSealed(object)); // checking whether the object is sealed or not\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const object = {\n        property: \"Hello, Good morning\",\n      };\n\n      Object.seal(object); // Using seal() method to seal the object\n\n      console.log(Object.isSealed(object)); // checking whether the object is sealed or not",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1366,
      1191,
      1227,
      1196
    ]
  },
  {
    "id": 1200,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you get enumerable key and value pairs",
    "shortAnswer": "The `Object.entries()` method is used to return an array of a given object's own enumerable string-keyed property [key, value] pairs, in the same order as that provided by a `for...in` loop. Let's ...",
    "detailedAnswer": "The `Object.entries()` method is used to return an array of a given object's own enumerable string-keyed property [key, value] pairs, in the same order as that provided by a `for...in` loop. Let's see the functionality of `object.entries()` method in an example,\n\n      ```javascript\n      const object = {\n        a: \"Good morning\",\n        b: 100,\n      };\n\n      for (let [key, value] of Object.entries(object)) {\n        console.log(`${key}: ${value}`); // a: 'Good morning'\n        // b: 100\n      }\n      ```\n\n      **Note:** The order is not guaranteed as object defined.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const object = {\n        a: \"Good morning\",\n        b: 100,\n      };\n\n      for (let [key, value] of Object.entries(object)) {\n        console.log(`${key}: ${value}`); // a: 'Good morning'\n        // b: 100\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1421,
      1139,
      1224,
      1111
    ]
  },
  {
    "id": 1201,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the main difference between Object.values and Object.entries method",
    "shortAnswer": "The `Object.values()` method's behavior is similar to `Object.entries()` method but it returns an array of values instead [key,value] pairs. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The `Object.values()` method's behavior is similar to `Object.entries()` method but it returns an array of values instead [key,value] pairs.\n\n      ```javascript\n      const object = {\n        a: \"Good morning\",\n        b: 100,\n      };\n\n      for (let value of Object.values(object)) {\n        console.log(`${value}`); // 'Good morning \\n100'\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const object = {\n        a: \"Good morning\",\n        b: 100,\n      };\n\n      for (let value of Object.values(object)) {\n        console.log(`${value}`); // 'Good morning \\n100'\n      }",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1008,
      1478,
      1202,
      1128
    ]
  },
  {
    "id": 1202,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How can you get the list of keys of any object",
    "shortAnswer": "You can use the `Object.keys()` method which is used to return an array of a given object's own property names, in the same order as we get with a normal loop. For example, you can get the keys of ...",
    "detailedAnswer": "You can use the `Object.keys()` method which is used to return an array of a given object's own property names, in the same order as we get with a normal loop. For example, you can get the keys of a user object,\n\n      ```javascript\n      const user = {\n        name: \"John\",\n        gender: \"male\",\n        age: 40,\n      };\n\n      console.log(Object.keys(user)); //['name', 'gender', 'age']\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const user = {\n        name: \"John\",\n        gender: \"male\",\n        age: 40,\n      };\n\n      console.log(Object.keys(user)); //['name', 'gender', 'age']",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1241,
      1179,
      1220,
      1124
    ]
  },
  {
    "id": 1203,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you create an object with a prototype",
    "shortAnswer": "The `Object.create()` method is used to create a new object with the specified prototype object and properties. i.e, It uses an existing object as the prototype of the newly created object. It retu...",
    "detailedAnswer": "The `Object.create()` method is used to create a new object with the specified prototype object and properties. i.e, It uses an existing object as the prototype of the newly created object. It returns a new object with the specified prototype object and properties.\n\n      ```javascript\n      const user = {\n        name: \"John\",\n        printInfo: function () {\n          console.log(`My name is ${this.name}.`);\n        },\n      };\n\n      const admin = Object.create(user);\n\n      admin.name = \"Nick\"; // Remember that \"name\" is a property set on \"admin\" but not on \"user\" object\n\n      admin.printInfo(); // My name is Nick\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const user = {\n        name: \"John\",\n        printInfo: function () {\n          console.log(`My name is ${this.name}.`);\n        },\n      };\n\n      const admin = Object.create(user);\n\n      admin.name = \"Nick\"; // Remember that \"name\" is a property set on \"admin\" but not on \"user\" object\n\n      admin.printInfo(); // My name is Nick",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1263,
      1208,
      1011,
      1417
    ]
  },
  {
    "id": 1204,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "What is a WeakSet",
    "shortAnswer": "A `WeakSet` is used to store a collection of weakly(weak references) held objects. The syntax would be as follows, Let's see the below example to explain it's behavior, **[⬆ Back to Top](#table-of-...",
    "detailedAnswer": "A `WeakSet` is used to store a collection of weakly(weak references) held objects. The syntax would be as follows,\n\n      ```javascript\n      new WeakSet([iterable]);\n      ```\n\n      Let's see the below example to explain it's behavior,\n\n      ```javascript\n      var ws = new WeakSet();\n      var user = {};\n      ws.add(user);\n      ws.has(user); // true\n      ws.delete(user); // removes user from the set\n      ws.has(user); // false, user has been removed\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "new WeakSet([iterable]);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1193,
      1261,
      1001,
      1207
    ]
  },
  {
    "id": 1205,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "What are the differences between WeakSet and Set",
    "shortAnswer": "The main difference is that references to objects in `Set` are strong while references to objects in `WeakSet` are weak. i.e, An object in `WeakSet` can be garbage collected if there is no other re...",
    "detailedAnswer": "The main difference is that references to objects in `Set` are strong while references to objects in `WeakSet` are weak. i.e, An object in `WeakSet` can be garbage collected if there is no other reference to it.\n      Other differences are:\n\n      1. `Set` can store any value whereas `WeakSet` can store only collections of objects\n      2. `WeakSet` does not have size property unlike `Set`\n      3. `WeakSet` does not have methods such as clear, keys, values, entries, forEach.\n      4. `WeakSet` is not iterable.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1264,
      1195,
      1201,
      1129
    ]
  },
  {
    "id": 1206,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "List down the collection of methods available on WeakSet",
    "shortAnswer": "Below are the list of methods available on `WeakSet`, 1. `add(value)`: A new object is appended with the given value 2. `delete(value)`: Deletes the value from the collection.",
    "detailedAnswer": "Below are the list of methods available on `WeakSet`,\n\n      1. `add(value)`: A new object is appended with the given value\n      2. `delete(value)`: Deletes the value from the collection.\n      3. `has(value)`: It returns true if the value is present in the collection, otherwise it returns false.\n\n      Let's see the functionality of all the above methods in an example,\n\n      ```javascript\n      var weakSetObject = new WeakSet();\n      var firstObject = {};\n      var secondObject = {};\n      // add(value)\n      weakSetObject.add(firstObject);\n      weakSetObject.add(secondObject);\n      console.log(weakSetObject.has(firstObject)); //true\n      weakSetObject.delete(secondObject);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var weakSetObject = new WeakSet();\n      var firstObject = {};\n      var secondObject = {};\n      // add(value)\n      weakSetObject.add(firstObject);\n      weakSetObject.add(secondObject);\n      console.log(weakSetObject.has(firstObject)); //true\n      weakSetObject.delete(secondObject);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1148,
      1258,
      1342,
      1190
    ]
  },
  {
    "id": 1207,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "What is a WeakMap",
    "shortAnswer": "A `WeakMap` object is a collection of key/value pairs in which the keys are weakly referenced. In this case, keys must be objects and the values can be arbitrary values. The syntax looks like the f...",
    "detailedAnswer": "A `WeakMap` object is a collection of key/value pairs in which the keys are weakly referenced. In this case, keys must be objects and the values can be arbitrary values. The syntax looks like the following:\n\n      ```javascript\n      new WeakMap([iterable]);\n      ```\n\n      Let's see the below example to explain it's behavior,\n\n      ```javascript\n      var ws = new WeakMap();\n      var user = {};\n      ws.set(user);\n      ws.has(user); // true\n      ws.delete(user); // removes user from the map\n      ws.has(user); // false, user has been removed\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "new WeakMap([iterable]);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1208,
      1204,
      1340,
      1195
    ]
  },
  {
    "id": 1208,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "What are the differences between WeakMap and Map",
    "shortAnswer": "The main difference is that references to key objects in `Map` are strong while references to key objects in `WeakMap` are weak. i.e, A key object in `WeakMap` can be garbage collected if there is ...",
    "detailedAnswer": "The main difference is that references to key objects in `Map` are strong while references to key objects in `WeakMap` are weak. i.e, A key object in `WeakMap` can be garbage collected if there is no other reference to it.\n      Other differences are,\n\n      1. `Map` can store any key type whereas `WeakMap` can store only collections of key objects\n      2. `WeakMap` does not have size property unlike `Map`\n      3. `WeakMap` does not have methods such as clear, keys, values, entries, forEach.\n      4. `WeakMap` is not iterable.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1190,
      1206,
      1196,
      1159
    ]
  },
  {
    "id": 1209,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "List down the collection of methods available on WeakMap",
    "shortAnswer": "Below are the list of methods available on `WeakMap`, 1. `set(key, value)`: Sets the value for the key in the `WeakMap` object. Returns the `WeakMap` object. 2. `delete(key)`: Removes any value ass...",
    "detailedAnswer": "Below are the list of methods available on `WeakMap`,\n\n      1. `set(key, value)`: Sets the value for the key in the `WeakMap` object. Returns the `WeakMap` object.\n      2. `delete(key)`: Removes any value associated to the key.\n      3. `has(key)`: Returns a Boolean asserting whether a value has been associated to the key in the `WeakMap` object or not.\n      4. `get(key)`: Returns the value associated to the key, or undefined if there is none.\n         Let's see the functionality of all the above methods in an example,\n\n      ```javascript\n      var weakMapObject = new WeakMap();\n      var firstObject = {};\n      var secondObject = {};\n      // set(key, value)\n      weakMapObject.set(firstObject, \"John\");\n      weakMapObject.set(secondObject, 100);\n      console.log(weakMapObject.has(firstObject)); //true\n      console.log(weakMapObject.get(firstObject)); // John\n      weakMapObject.delete(secondObject);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var weakMapObject = new WeakMap();\n      var firstObject = {};\n      var secondObject = {};\n      // set(key, value)\n      weakMapObject.set(firstObject, \"John\");\n      weakMapObject.set(secondObject, 100);\n      console.log(weakMapObject.has(firstObject)); //true\n      console.log(weakMapObject.get(firstObject)); // John\n      weakMapObject.delete(secondObject);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1281,
      1225,
      1124,
      1208
    ]
  },
  {
    "id": 1210,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of uneval",
    "shortAnswer": "The `uneval()` is an builtin function which is used to create a string representation of the source code of an Object. It is a top-level function and is not associated with any object. Let's see th...",
    "detailedAnswer": "The `uneval()` is an builtin function which is used to create a string representation of the source code of an Object. It is a top-level function and is not associated with any object. Let's see the below example to know more about it's functionality,\n\n      ```javascript\n      var a = 1;\n      uneval(a); // returns a String containing 1\n      uneval(function user() {}); // returns \"(function user(){})\"\n      ```\n\n      The `uneval()` function has been deprecated. It is recommended to use `toString()` for functions and `JSON.stringify()` for other cases.\n\n      ```javascript\n      function user() {}\n      console.log(user.toString()); // returns \"(function user(){})\"\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var a = 1;\n      uneval(a); // returns a String containing 1\n      uneval(function user() {}); // returns \"(function user(){})\"",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1098,
      1232,
      1074,
      1131
    ]
  },
  {
    "id": 1211,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you encode an URL",
    "shortAnswer": "The `encodeURI()` function is used to encode complete URI which has special characters except (, / ? : @ & = + $ #) characters. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The `encodeURI()` function is used to encode complete URI which has special characters except (, / ? : @ & = + $ #) characters.\n\n      ```javascript\n      var uri = \"https://mozilla.org/?x=шеллы\";\n      var encoded = encodeURI(uri);\n      console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var uri = \"https://mozilla.org/?x=шеллы\";\n      var encoded = encodeURI(uri);\n      console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1042,
      1103,
      1469,
      1036
    ]
  },
  {
    "id": 1212,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you decode an URL",
    "shortAnswer": "The `decodeURI()` function is used to decode a Uniform Resource Identifier (URI) previously created by `encodeURI()`. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The `decodeURI()` function is used to decode a Uniform Resource Identifier (URI) previously created by `encodeURI()`.\n\n      ```javascript\n      var uri = \"https://mozilla.org/?x=шеллы\";\n      var encoded = encodeURI(uri);\n      console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B\n      try {\n        console.log(decodeURI(encoded)); // \"https://mozilla.org/?x=шеллы\"\n      } catch (e) {\n        // catches a malformed URI\n        console.error(e);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var uri = \"https://mozilla.org/?x=шеллы\";\n      var encoded = encodeURI(uri);\n      console.log(encoded); // https://mozilla.org/?x=%D1%88%D0%B5%D0%BB%D0%BB%D1%8B\n      try {\n        console.log(decodeURI(encoded)); // \"https://mozilla.org/?x=шеллы\"\n      } catch (e) {\n        // catches a malformed URI\n        console.error(e);\n      }",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1046,
      1088,
      1101,
      1034
    ]
  },
  {
    "id": 1213,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "How do you print the contents of web page",
    "shortAnswer": "The `window` object provides a `print()` method which is used to print the contents of the current window. It opens a Print dialog box which lets you choose between various printing options. Let's ...",
    "detailedAnswer": "The `window` object provides a `print()` method which is used to print the contents of the current window. It opens a Print dialog box which lets you choose between various printing options. Let's see the usage of print method in an example,\n\n      ```html\n      <input type=\"button\" value=\"Print\" onclick=\"window.print()\" />\n      ```\n\n      **Note:** In most browsers, it will block while the print dialog is open.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n      <input type=\"button\" value=\"Print\" onclick=\"window.print()\" />",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1461,
      1004,
      1134,
      1137
    ]
  },
  {
    "id": 1214,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between uneval and eval",
    "shortAnswer": "The `uneval` function returns the source of a given object; whereas the `eval` function does the opposite, by evaluating that source code in a different memory area. Let's see an example to clarify...",
    "detailedAnswer": "The `uneval` function returns the source of a given object; whereas the `eval` function does the opposite, by evaluating that source code in a different memory area. Let's see an example to clarify the difference,\n\n      ```javascript\n      var msg = uneval(function greeting() {\n        return \"Hello, Good morning\";\n      });\n      var greeting = eval(msg);\n      greeting(); // returns \"Hello, Good morning\"\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var msg = uneval(function greeting() {\n        return \"Hello, Good morning\";\n      });\n      var greeting = eval(msg);\n      greeting(); // returns \"Hello, Good morning\"",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1377,
      1381,
      1438,
      1382
    ]
  },
  {
    "id": 1215,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is an anonymous function",
    "shortAnswer": "An anonymous function is a function without a name! Anonymous functions are commonly assigned to a variable name or used as a callback function. The syntax would be as below, Let's see the above an...",
    "detailedAnswer": "An anonymous function is a function without a name! Anonymous functions are commonly assigned to a variable name or used as a callback function. The syntax would be as below,\n\n      ```javascript\n      function (optionalParameters) {\n        //do something\n      }\n\n      const myFunction = function(){ //Anonymous function assigned to a variable\n        //do something\n      };\n\n      [1, 2, 3].map(function(element){ //Anonymous function used as a callback function\n        //do something\n      });\n      ```\n\n      Let's see the above anonymous function in an example,\n\n      ```javascript\n      var x = function (a, b) {\n        return a * b;\n      };\n      var z = x(5, 10);\n      console.log(z); // 50\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function (optionalParameters) {\n        //do something\n      }\n\n      const myFunction = function(){ //Anonymous function assigned to a variable\n        //do something\n      };\n\n      [1, 2, 3].map(function(element){ //Anonymous function used as a callback function\n        //do something\n      });",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1014,
      1151,
      1424,
      1467
    ]
  },
  {
    "id": 1216,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the precedence order between local and global variables",
    "shortAnswer": "A local variable takes precedence over a global variable with the same name. Let's see this behavior in an example. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "A local variable takes precedence over a global variable with the same name. Let's see this behavior in an example.\n\n      ```javascript\n      var msg = \"Good morning\";\n      function greeting() {\n        msg = \"Good Evening\";\n        console.log(msg); // Good Evening\n      }\n      greeting();\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var msg = \"Good morning\";\n      function greeting() {\n        msg = \"Good Evening\";\n        console.log(msg); // Good Evening\n      }\n      greeting();",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1019,
      1015,
      1041,
      1448
    ]
  },
  {
    "id": 1217,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are javascript accessors",
    "shortAnswer": "ECMAScript 5 introduced javascript object accessors or computed properties through getters and setters. Getters uses the `get` keyword whereas Setters uses the `set` keyword. **[⬆ Back to Top](#tab...",
    "detailedAnswer": "ECMAScript 5 introduced javascript object accessors or computed properties through getters and setters. Getters uses the `get` keyword whereas Setters uses the `set` keyword.\n\n      ```javascript\n      var user = {\n        firstName: \"John\",\n        lastName: \"Abraham\",\n        language: \"en\",\n        get lang() {\n          return this.language;\n        },\n        set lang(lang) {\n          this.language = lang;\n        },\n      };\n      console.log(user.lang); // getter access lang as en\n      user.lang = \"fr\";\n      console.log(user.lang); // setter used to set lang as fr\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var user = {\n        firstName: \"John\",\n        lastName: \"Abraham\",\n        language: \"en\",\n        get lang() {\n          return this.language;\n        },\n        set lang(lang) {\n          this.language = lang;\n        },\n      };\n      console.log(user.lang); // getter access lang as en\n      user.lang = \"fr\";\n      console.log(user.lang); // setter used to set lang as fr",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1127,
      1262,
      1128,
      1383
    ]
  },
  {
    "id": 1218,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you define property on Object constructor",
    "shortAnswer": "The `Object.defineProperty()` static method is used to define a new property directly on an object, or modify an existing property on an object, and returns the object. Let's see an example to know...",
    "detailedAnswer": "The `Object.defineProperty()` static method is used to define a new property directly on an object, or modify an existing property on an object, and returns the object. Let's see an example to know how to define property,\n\n      ```javascript\n      const newObject = {};\n\n      Object.defineProperty(newObject, \"newProperty\", {\n        value: 100,\n        writable: false,\n      });\n\n      console.log(newObject.newProperty); // 100\n\n      newObject.newProperty = 200; // It throws an error in strict mode due to writable setting\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const newObject = {};\n\n      Object.defineProperty(newObject, \"newProperty\", {\n        value: 100,\n        writable: false,\n      });\n\n      console.log(newObject.newProperty); // 100\n\n      newObject.newProperty = 200; // It throws an error in strict mode due to writable setting",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1261,
      1193,
      1001,
      1204
    ]
  },
  {
    "id": 1219,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between get and defineProperty",
    "shortAnswer": "Both have similar results unless you use classes. If you use `get` the property will be defined on the prototype of the object whereas using `Object.defineProperty()` the property will be defined o...",
    "detailedAnswer": "Both have similar results unless you use classes. If you use `get` the property will be defined on the prototype of the object whereas using `Object.defineProperty()` the property will be defined on the instance it is applied to.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1406,
      1070,
      1157,
      1144
    ]
  },
  {
    "id": 1220,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the advantages of Getters and Setters",
    "shortAnswer": "Below are the list of benefits of Getters and Setters, 1. They provide simpler syntax 2. They are used for defining computed properties, or accessors in JS.",
    "detailedAnswer": "Below are the list of benefits of Getters and Setters,\n\n      1. They provide simpler syntax\n      2. They are used for defining computed properties, or accessors in JS.\n      3. Useful to provide equivalence relation between properties and methods\n      4. They can provide better data quality\n      5. Useful for doing things behind the scenes with the encapsulated logic.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1263,
      1011,
      1001,
      1181
    ]
  },
  {
    "id": 1221,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "Can I add getters and setters using defineProperty method",
    "shortAnswer": "Yes, You can use the `Object.defineProperty()` method to add Getters and Setters. For example, the below counter object uses increment, decrement, add and subtract properties, **[⬆ Back to Top](#ta...",
    "detailedAnswer": "Yes, You can use the `Object.defineProperty()` method to add Getters and Setters. For example, the below counter object uses increment, decrement, add and subtract properties,\n\n      ```javascript\n      var obj = { counter: 0 };\n\n      // Define getters\n      Object.defineProperty(obj, \"increment\", {\n        get: function () {\n          this.counter++;\n          return this.counter;\n        },\n      });\n      Object.defineProperty(obj, \"decrement\", {\n        get: function () {\n          this.counter--;\n          return this.counter;\n        },\n      });\n\n      // Define setters\n      Object.defineProperty(obj, \"add\", {\n        set: function (value) {\n          this.counter += value;\n        },\n      });\n      Object.defineProperty(obj, \"subtract\", {\n        set: function (value) {\n          this.counter -= value;\n        },\n      });\n\n      obj.add = 10;\n      obj.subtract = 5;\n      console.log(obj.increment); //6\n      console.log(obj.decrement); //5\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var obj = { counter: 0 };\n\n      // Define getters\n      Object.defineProperty(obj, \"increment\", {\n        get: function () {\n          this.counter++;\n          return this.counter;\n        },\n      });\n      Object.defineProperty(obj, \"decrement\", {\n        get: function () {\n          this.counter--;\n          return this.counter;\n        },\n      });\n\n      // Define setters\n      Object.defineProperty(obj, \"add\", {\n        set: function (value) {\n          this.counter += value;\n        },\n      });\n      Object.defineProperty(obj, \"subtract\", {\n        set: function (value) {\n          this.counter -= value;\n        },\n      });\n\n      obj.add = 10;\n      obj.subtract = 5;\n      console.log(obj.increment); //6\n      console.log(obj.decrement); //5",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1460,
      1204,
      1126,
      1179
    ]
  },
  {
    "id": 1222,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of switch-case",
    "shortAnswer": "The `switch case` statement in JavaScript is used for decision making purposes. In a few cases, using the `switch case` statement is going to be more convenient than `if-else` statements. The synta...",
    "detailedAnswer": "The `switch case` statement in JavaScript is used for decision making purposes. In a few cases, using the `switch case` statement is going to be more convenient than `if-else` statements. The syntax would be as below,\n\n      ```javascript\n      switch (expression)\n      {\n          case value1:\n              statement1;\n              break;\n          case value2:\n              statement2;\n              break;\n          .\n          .\n          case valueN:\n              statementN;\n              break;\n          default:\n              statementDefault;\n      }\n      ```\n\n      The above multi-way branch statement provides an easy way to dispatch execution to different parts of code based on the value of the expression.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "switch (expression)\n      {\n          case value1:\n              statement1;\n              break;\n          case value2:\n              statement2;\n              break;\n          .\n          .\n          case valueN:\n              statementN;\n              break;\n          default:\n              statementDefault;\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1219,
      1404,
      1003,
      1473
    ]
  },
  {
    "id": 1223,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the conventions to be followed for the usage of switch case",
    "shortAnswer": "Below are the list of conventions should be taken care, 1. The expression can be of type either number or string. 2. Duplicate values are not allowed for the expression.",
    "detailedAnswer": "Below are the list of conventions should be taken care,\n\n      1. The expression can be of type either number or string.\n      2. Duplicate values are not allowed for the expression.\n      3. The default statement is optional. If the expression passed to switch does not match with any case value then the statement within default case will be executed.\n      4. The break statement is used inside the switch to terminate a statement sequence.\n      5. The break statement is optional. But if it is omitted, the execution will continue on into the next case.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1431,
      1158,
      1113,
      1006
    ]
  },
  {
    "id": 1224,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are primitive data types",
    "shortAnswer": "A primitive data type is data that has a primitive value (which has no properties or methods). There are 7 types of primitive data types. 1. string 2. number",
    "detailedAnswer": "A primitive data type is data that has a primitive value (which has no properties or methods). There are 7 types of primitive data types.\n\n      1. string\n      2. number\n      3. boolean\n      4. null\n      5. undefined\n      6. bigint\n      7. symbol\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1288,
      1152,
      1160,
      1174
    ]
  },
  {
    "id": 1225,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What are the different ways to access object properties",
    "shortAnswer": "There are 3 possible ways for accessing the property of an object. 1. **Dot notation:** It uses dot for accessing the properties 2. **Square brackets notation:** It uses square brackets for propert...",
    "detailedAnswer": "There are 3 possible ways for accessing the property of an object.\n\n      1. **Dot notation:** It uses dot for accessing the properties\n\n      ```javascript\n      objectName.property;\n      ```\n\n      2. **Square brackets notation:** It uses square brackets for property access\n\n      ```javascript\n      objectName[\"property\"];\n      ```\n\n      3. **Expression notation:** It uses expression in the square brackets\n\n      ```javascript\n      objectName[expression];\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "objectName.property;",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1002,
      1126,
      1196,
      1205
    ]
  },
  {
    "id": 1226,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the function parameter rules",
    "shortAnswer": "JavaScript functions follow below rules for parameters, 1. The function definitions do not specify data types for parameters. 2. Do not perform type checking on the passed arguments.",
    "detailedAnswer": "JavaScript functions follow below rules for parameters,\n\n      1. The function definitions do not specify data types for parameters.\n      2. Do not perform type checking on the passed arguments.\n      3. Do not check the number of arguments received.\n         i.e, The below function follows the above rules,\n\n      ```javascript\n      function functionName(parameter1, parameter2, parameter3) {\n        console.log(parameter1); // 1\n      }\n      functionName(1);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function functionName(parameter1, parameter2, parameter3) {\n        console.log(parameter1); // 1\n      }\n      functionName(1);",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1244,
      1474,
      1010,
      1012
    ]
  },
  {
    "id": 1227,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is an error object",
    "shortAnswer": "An error object is a built in error object that provides error information when an error occurs. It has two properties: name and message. For example, the below function logs error details, **[⬆ Ba...",
    "detailedAnswer": "An error object is a built in error object that provides error information when an error occurs. It has two properties: name and message. For example, the below function logs error details,\n\n      ```javascript\n      try {\n        greeting(\"Welcome\");\n      } catch (err) {\n        console.log(err.name + \"<br>\" + err.message);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "try {\n        greeting(\"Welcome\");\n      } catch (err) {\n        console.log(err.name + \"<br>\" + err.message);\n      }",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1177,
      1001,
      1241,
      1002
    ]
  },
  {
    "id": 1228,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "When do you get a syntax error",
    "shortAnswer": "A SyntaxError is thrown if you try to evaluate code with a syntax error. For example, the below missing quote for the function parameter throws a syntax error **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "A SyntaxError is thrown if you try to evaluate code with a syntax error. For example, the below missing quote for the function parameter throws a syntax error\n\n      ```javascript\n      try {\n        eval(\"greeting('welcome)\"); // Missing ' will produce an error\n      } catch (err) {\n        console.log(err.name);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "try {\n        eval(\"greeting('welcome)\"); // Missing ' will produce an error\n      } catch (err) {\n        console.log(err.name);\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1404,
      1348,
      1331,
      1298
    ]
  },
  {
    "id": 1229,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the different error names from error object",
    "shortAnswer": "There are 7 different types of error names returned from error object, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "There are 7 different types of error names returned from error object,\n      | Error Name | Description |\n      |---- | ---------\n      | `AggregateError` | An error indicating that multiple errors occurred |\n      | `EvalError` | An error has occurred in the eval() function |\n      | `RangeError` | An error has occurred with a number \"out of range\" |\n      | `ReferenceError` | An error due to an illegal reference|\n      | `SyntaxError` | An error due to a syntax error|\n      | `TypeError` | An error due to a type error |\n      | `URIError` | An error due to encodeURI() |\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1478,
      1129,
      1217,
      1292
    ]
  },
  {
    "id": 1230,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the various statements in error handling",
    "shortAnswer": "Below are the list of statements used in an error handling, 1. **try:** This statement is used to test a block of code for errors 2. **catch:** This statement is used to handle the error",
    "detailedAnswer": "Below are the list of statements used in an error handling,\n\n      1. **try:** This statement is used to test a block of code for errors\n      2. **catch:** This statement is used to handle the error\n      3. **throw:** This statement is used to create custom errors.\n      4. **finally:** This statement is used to execute code after try and catch regardless of the result.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1010,
      1226,
      1067,
      1012
    ]
  },
  {
    "id": 1231,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the two types of loops in javascript",
    "shortAnswer": "1. **Entry Controlled loops:** In this kind of loop type, the test condition is tested before entering the loop body. For example, For Loop and While Loop comes under this category. 2. **Exit Contr...",
    "detailedAnswer": "1. **Entry Controlled loops:** In this kind of loop type, the test condition is tested before entering the loop body. For example, For Loop and While Loop comes under this category.\n      2. **Exit Controlled Loops:** In this kind of loop type, the test condition is tested or evaluated at the end of the loop body. i.e, the loop body will execute at least once irrespective of test condition true or false. For example, do-while loop comes under this category.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1105,
      1324,
      1029,
      1109
    ]
  },
  {
    "id": 1232,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is nodejs",
    "shortAnswer": "Node.js is a server-side platform built on Chrome's JavaScript runtime for easily building fast and scalable network applications. It is an event-based, non-blocking, asynchronous I/O runtime that ...",
    "detailedAnswer": "Node.js is a server-side platform built on Chrome's JavaScript runtime for easily building fast and scalable network applications. It is an event-based, non-blocking, asynchronous I/O runtime that uses Google's V8 JavaScript engine and libuv library.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1102,
      1336,
      1266,
      1143
    ]
  },
  {
    "id": 1233,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the Intl object",
    "shortAnswer": "The `Intl` object is the namespace for the ECMAScript Internationalization API, which provides language sensitive string comparison, number formatting, and date and time formatting. It provides acc...",
    "detailedAnswer": "The `Intl` object is the namespace for the ECMAScript Internationalization API, which provides language sensitive string comparison, number formatting, and date and time formatting. It provides access to several constructors and language sensitive functions.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1284,
      1192,
      1204,
      1225
    ]
  },
  {
    "id": 1234,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you perform language specific date and time formatting",
    "shortAnswer": "You can use the `Intl.DateTimeFormat` object which is a constructor for objects that enable language-sensitive date and time formatting. Let's see this behavior with an example, **[⬆ Back to Top](#...",
    "detailedAnswer": "You can use the `Intl.DateTimeFormat` object which is a constructor for objects that enable language-sensitive date and time formatting. Let's see this behavior with an example,\n\n      ```javascript\n      var date = new Date(Date.UTC(2019, 07, 07, 3, 0, 0));\n      console.log(new Intl.DateTimeFormat(\"en-GB\").format(date)); // 07/08/2019\n      console.log(new Intl.DateTimeFormat(\"en-AU\").format(date)); // 07/08/2019\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var date = new Date(Date.UTC(2019, 07, 07, 3, 0, 0));\n      console.log(new Intl.DateTimeFormat(\"en-GB\").format(date)); // 07/08/2019\n      console.log(new Intl.DateTimeFormat(\"en-AU\").format(date)); // 07/08/2019",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1359,
      1163,
      1097,
      1095
    ]
  },
  {
    "id": 1235,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is an Iterator",
    "shortAnswer": "An iterator is an object which defines a sequence and a return value upon its termination. It implements the Iterator protocol with a `next()` method which returns an object with two properties: `v...",
    "detailedAnswer": "An iterator is an object which defines a sequence and a return value upon its termination. It implements the Iterator protocol with a `next()` method which returns an object with two properties: `value` (the next value in the sequence) and `done` (which is true if the last value in the sequence has been consumed).\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1312,
      1418,
      1419,
      1186
    ]
  },
  {
    "id": 1236,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How does synchronous iteration works",
    "shortAnswer": "Synchronous iteration was introduced in ES6 and it works with below set of components, **Iterable:** It is an object which can be iterated over via a method whose key is Symbol.iterator. **Iterator...",
    "detailedAnswer": "Synchronous iteration was introduced in ES6 and it works with below set of components,\n\n      **Iterable:** It is an object which can be iterated over via a method whose key is Symbol.iterator.\n\n      **Iterator:** It is an object returned by invoking `[Symbol.iterator]()` on an iterable. This iterator object wraps each iterated element in an object and returns it via `next()` method one by one.\n\n      **IteratorResult:** It is an object returned by `next()` method. The object contains two properties; the `value` property contains an iterated element and the `done` property determines whether the element is the last element or not.\n\n      Let's demonstrate synchronous iteration with an array as below\n\n      ```javascript\n      const iterable = [\"one\", \"two\", \"three\"];\n      const iterator = iterable[Symbol.iterator]();\n      console.log(iterator.next()); // { value: 'one', done: false }\n      console.log(iterator.next()); // { value: 'two', done: false }\n      console.log(iterator.next()); // { value: 'three', done: false }\n      console.log(iterator.next()); // { value: 'undefined, done: true }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const iterable = [\"one\", \"two\", \"three\"];\n      const iterator = iterable[Symbol.iterator]();\n      console.log(iterator.next()); // { value: 'one', done: false }\n      console.log(iterator.next()); // { value: 'two', done: false }\n      console.log(iterator.next()); // { value: 'three', done: false }\n      console.log(iterator.next()); // { value: 'undefined, done: true }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1359,
      1106,
      1104,
      1029
    ]
  },
  {
    "id": 1237,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the event loop",
    "shortAnswer": "The event loop is a process that continuously monitors both the call stack and the event queue and checks whether or not the call stack is empty. If the call stack is empty and there are pending ev...",
    "detailedAnswer": "The event loop is a process that continuously monitors both the call stack and the event queue and checks whether or not the call stack is empty. If the call stack is empty and there are pending events in the event queue, the event loop dequeues the event from the event queue and pushes it to the call stack. The call stack executes the event, and any additional events generated during the execution are added to the end of the event queue.\n\n      **Note:** The event loop allows Node.js to perform non-blocking I/O operations, even though JavaScript is single-threaded, by offloading operations to the system kernel whenever possible. Since most modern kernels are multi-threaded, they can handle multiple operations executing in the background.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1385,
      1054,
      1395,
      1396
    ]
  },
  {
    "id": 1238,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the call stack",
    "shortAnswer": "Call Stack is a data structure for javascript interpreters to keep track of function calls(creates execution context) in the program. It has two major actions, 1. Whenever you call a function for i...",
    "detailedAnswer": "Call Stack is a data structure for javascript interpreters to keep track of function calls(creates execution context) in the program. It has two major actions,\n\n      1. Whenever you call a function for its execution, you are pushing it to the stack.\n      2. Whenever the execution is completed, the function is popped out of the stack.\n\n      Let's take an example and it's state representation in a diagram format\n\n      ```javascript\n      function hungry() {\n        eatFruits();\n      }\n      function eatFruits() {\n        return \"I'm eating fruits\";\n      }\n\n      // Invoke the `hungry` function\n      hungry();\n      ```\n\n      The above code processed in a call stack as below,\n\n      3. Add the `hungry()` function to the call stack list and execute the code.\n      4. Add the `eatFruits()` function to the call stack list and execute the code.\n      5. Delete the `eatFruits()` function from our call stack list.\n      6. Delete the `hungry()` function from the call stack list since there are no items anymore.\n\n      ![Screenshot](images/call-stack.png)\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function hungry() {\n        eatFruits();\n      }\n      function eatFruits() {\n        return \"I'm eating fruits\";\n      }\n\n      // Invoke the `hungry` function\n      hungry();",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1056,
      1119,
      1398,
      1171
    ]
  },
  {
    "id": 1239,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the event queue",
    "shortAnswer": "The event queue follows the queue data structure. It stores async callbacks to be added to the call stack. It is also known as the Callback Queue or Macrotask Queue. Whenever the call stack receive...",
    "detailedAnswer": "The event queue follows the queue data structure. It stores async callbacks to be added to the call stack. It is also known as the Callback Queue or Macrotask Queue.\n\n      Whenever the call stack receives an async function, it is moved into the Web API. Based on the function, Web API executes it and awaits the result. Once it is finished, it moves the callback into the event queue (the callback of a promise is moved into the microtask queue).\n\n      The event loop constantly checks whether or not the call stack is empty. Once the call stack is empty and there is a callback in the event queue, the event loop moves the callback into the call stack. But if there is a callback in the microtask queue as well, it is moved first. The microtask queue has a higher priority than the event queue.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1057,
      1052,
      1410,
      1432
    ]
  },
  {
    "id": 1240,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a decorator",
    "shortAnswer": "A decorator is an expression that evaluates to a function and that takes the target, name, and decorator descriptor as arguments. Also, it optionally returns a decorator descriptor to install on th...",
    "detailedAnswer": "A decorator is an expression that evaluates to a function and that takes the target, name, and decorator descriptor as arguments. Also, it optionally returns a decorator descriptor to install on the target object. Let's define admin decorator for user class at design time,\n\n      ```javascript\n      function admin(isAdmin) {\n         return function(target) {\n             target.isAdmin = isAdmin;\n         }\n      }\n\n      @admin(true)\n      class User() {\n      }\n      console.log(User.isAdmin); //true\n\n       @admin(false)\n       class User() {\n       }\n       console.log(User.isAdmin); //false\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function admin(isAdmin) {\n         return function(target) {\n             target.isAdmin = isAdmin;\n         }\n      }\n\n      @admin(true)\n      class User() {\n      }\n      console.log(User.isAdmin); //true\n\n       @admin(false)\n       class User() {\n       }\n       console.log(User.isAdmin); //false",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1158,
      1025,
      1093,
      1112
    ]
  },
  {
    "id": 1241,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the properties of the Intl object",
    "shortAnswer": "Below are the list of properties available on the `Intl` object, 1. **Collator:** These are the objects that enable language-sensitive string comparison. 2. **DateTimeFormat:** These are the object...",
    "detailedAnswer": "Below are the list of properties available on the `Intl` object,\n\n      1. **Collator:** These are the objects that enable language-sensitive string comparison.\n      2. **DateTimeFormat:** These are the objects that enable language-sensitive date and time formatting.\n      3. **ListFormat:** These are the objects that enable language-sensitive list formatting.\n      4. **NumberFormat:** Objects that enable language-sensitive number formatting.\n      5. **PluralRules:** Objects that enable plural-sensitive formatting and language-specific rules for plurals.\n      6. **RelativeTimeFormat:** Objects that enable language-sensitive relative time formatting.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1011,
      1217,
      1127,
      1199
    ]
  },
  {
    "id": 1242,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is an Unary operator",
    "shortAnswer": "The unary(+) operator is used to convert a variable to a number.If the variable cannot be converted, it will still become a number but with the value NaN. Let's see this behavior in an action. **[⬆...",
    "detailedAnswer": "The unary(+) operator is used to convert a variable to a number.If the variable cannot be converted, it will still become a number but with the value NaN. Let's see this behavior in an action.\n\n      ```javascript\n      var x = \"100\";\n      var y = +x;\n      console.log(typeof x, typeof y); // string, number\n\n      var a = \"Hello\";\n      var b = +a;\n      console.log(typeof a, typeof b, b); // string, number, NaN\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var x = \"100\";\n      var y = +x;\n      console.log(typeof x, typeof y); // string, number\n\n      var a = \"Hello\";\n      var b = +a;\n      console.log(typeof a, typeof b, b); // string, number, NaN",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1359,
      1104,
      1100,
      1112
    ]
  },
  {
    "id": 1243,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "How do you sort elements in an array",
    "shortAnswer": "The `sort()` method is used to sort the elements of an array in place and returns the sorted array. The default sort order is ascending, based on the string Unicode order. The example usage would b...",
    "detailedAnswer": "The `sort()` method is used to sort the elements of an array in place and returns the sorted array. The default sort order is ascending, based on the string Unicode order. The example usage would be as below,\n\n      ```javascript\n      var months = [\"Aug\", \"Sep\", \"Jan\", \"June\"];\n      months.sort();\n      console.log(months); //  [\"Aug\", \"Jan\", \"June\", \"Sep\"]\n      ```\n\n      **Beware:** `sort()` is changing the original array.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var months = [\"Aug\", \"Sep\", \"Jan\", \"June\"];\n      months.sort();\n      console.log(months); //  [\"Aug\", \"Jan\", \"June\", \"Sep\"]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1165,
      1394,
      1461,
      1253
    ]
  },
  {
    "id": 1244,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the purpose of compareFunction while sorting arrays",
    "shortAnswer": "The compareFunction is used to define the sort order. If omitted, the array elements are converted to strings, then sorted according to each character's Unicode code point value. Let's take an exam...",
    "detailedAnswer": "The compareFunction is used to define the sort order. If omitted, the array elements are converted to strings, then sorted according to each character's Unicode code point value.\n\n      Let's take an example to see the usage of compareFunction,\n\n      ```javascript\n      let numbers = [1, 2, 5, 3, 4];\n      numbers.sort((a, b) => b - a);\n      console.log(numbers); // [5, 4, 3, 2, 1]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let numbers = [1, 2, 5, 3, 4];\n      numbers.sort((a, b) => b - a);\n      console.log(numbers); // [5, 4, 3, 2, 1]",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1141,
      1020,
      1067,
      1151
    ]
  },
  {
    "id": 1245,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you reverse an array",
    "shortAnswer": "You can use the `reverse()` method to reverse the elements in an array. This method is useful to sort an array in descending order. Let's see the usage of `reverse()` method in an example, **[⬆ Bac...",
    "detailedAnswer": "You can use the `reverse()` method to reverse the elements in an array. This method is useful to sort an array in descending order. Let's see the usage of `reverse()` method in an example,\n\n      ```javascript\n      let numbers = [1, 2, 5, 3, 4];\n      numbers.sort((a, b) => b - a);\n      numbers.reverse();\n      console.log(numbers); // [1, 2, 3, 4 ,5]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let numbers = [1, 2, 5, 3, 4];\n      numbers.sort((a, b) => b - a);\n      numbers.reverse();\n      console.log(numbers); // [1, 2, 3, 4 ,5]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1006,
      1251,
      1005,
      1279
    ]
  },
  {
    "id": 1246,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you find the min and max values in an array",
    "shortAnswer": "You can use `Math.min` and `Math.max` methods on array variables to find the minimum and maximum elements within an array. Let's create two functions to find the min and max value with in an array,...",
    "detailedAnswer": "You can use `Math.min` and `Math.max` methods on array variables to find the minimum and maximum elements within an array. Let's create two functions to find the min and max value with in an array,\n\n      ```javascript\n      var marks = [50, 20, 70, 60, 45, 30];\n      function findMin(arr) {\n        return Math.min.apply(null, arr);\n      }\n      function findMax(arr) {\n        return Math.max.apply(null, arr);\n      }\n\n      console.log(findMin(marks));\n      console.log(findMax(marks));\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var marks = [50, 20, 70, 60, 45, 30];\n      function findMin(arr) {\n        return Math.min.apply(null, arr);\n      }\n      function findMax(arr) {\n        return Math.max.apply(null, arr);\n      }\n\n      console.log(findMin(marks));\n      console.log(findMax(marks));",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1280,
      1357,
      1299,
      1343
    ]
  },
  {
    "id": 1247,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "How do you find the min and max values without Math functions",
    "shortAnswer": "You can write functions which loop through an array comparing each value with the lowest value or highest value to find the min and max values. Let's create those functions to find min and max valu...",
    "detailedAnswer": "You can write functions which loop through an array comparing each value with the lowest value or highest value to find the min and max values. Let's create those functions to find min and max values,\n\n      ```javascript\n      var marks = [50, 20, 70, 60, 45, 30];\n      function findMin(arr) {\n        var length = arr.length;\n        var min = Infinity;\n        while (length--) {\n          if (arr[length] < min) {\n            min = arr[length];\n          }\n        }\n        return min;\n      }\n\n      function findMax(arr) {\n        var length = arr.length;\n        var max = -Infinity;\n        while (length--) {\n          if (arr[length] > max) {\n            max = arr[length];\n          }\n        }\n        return max;\n      }\n\n      console.log(findMin(marks));\n      console.log(findMax(marks));\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var marks = [50, 20, 70, 60, 45, 30];\n      function findMin(arr) {\n        var length = arr.length;\n        var min = Infinity;\n        while (length--) {\n          if (arr[length] < min) {\n            min = arr[length];\n          }\n        }\n        return min;\n      }\n\n      function findMax(arr) {\n        var length = arr.length;\n        var max = -Infinity;\n        while (length--) {\n          if (arr[length] > max) {\n            max = arr[length];\n          }\n        }\n        return max;\n      }\n\n      console.log(findMin(marks));\n      console.log(findMax(marks));",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1467,
      1275,
      1010,
      1082
    ]
  },
  {
    "id": 1248,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is an empty statement and purpose of it",
    "shortAnswer": "The empty statement is a semicolon (;) indicating that no statement will be executed, even if JavaScript syntax requires one. Since there is no action with an empty statement you might think that i...",
    "detailedAnswer": "The empty statement is a semicolon (;) indicating that no statement will be executed, even if JavaScript syntax requires one. Since there is no action with an empty statement you might think that it's usage is quite less, but the empty statement is occasionally useful when you want to create a loop that has an empty body. For example, you can initialize an array with zero values as below,\n\n      ```javascript\n      // Initialize an array a\n      for (let i = 0; i < a.length; a[i++] = 0);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "// Initialize an array a\n      for (let i = 0; i < a.length; a[i++] = 0);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1104,
      1172,
      1096,
      1125
    ]
  },
  {
    "id": 1249,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you get the metadata of a module",
    "shortAnswer": "You can use the `import.meta` object which is a meta-property exposing context-specific meta data to a JavaScript module. It contains information about the current module, such as the module's URL....",
    "detailedAnswer": "You can use the `import.meta` object which is a meta-property exposing context-specific meta data to a JavaScript module. It contains information about the current module, such as the module's URL. In browsers, you might get different meta data than NodeJS.\n\n      ```javascript\n      <script type=\"module\" src=\"welcome-module.js\"></script>;\n      console.log(import.meta); // { url: \"file:///home/user/welcome-module.js\" }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<script type=\"module\" src=\"welcome-module.js\"></script>;\n      console.log(import.meta); // { url: \"file:///home/user/welcome-module.js\" }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1143,
      1321,
      1297,
      1360
    ]
  },
  {
    "id": 1250,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the comma operator",
    "shortAnswer": "The comma operator is used to evaluate each of its operands from left to right and returns the value of the last operand. This is totally different from comma usage within arrays, objects, and func...",
    "detailedAnswer": "The comma operator is used to evaluate each of its operands from left to right and returns the value of the last operand. This is totally different from comma usage within arrays, objects, and function arguments and parameters. For example, the usage for numeric expressions would be as below,\n\n      ```javascript\n      var x = 1;\n      x = (x++, x);\n\n      console.log(x); // 2\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var x = 1;\n      x = (x++, x);\n\n      console.log(x); // 2",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1030,
      1136,
      1095,
      1163
    ]
  },
  {
    "id": 1251,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the advantage of the comma operator",
    "shortAnswer": "It is normally used to include multiple expressions in a location that requires a single expression. One of the common usages of this comma operator is to supply multiple parameters in a `for` loop...",
    "detailedAnswer": "It is normally used to include multiple expressions in a location that requires a single expression. One of the common usages of this comma operator is to supply multiple parameters in a `for` loop. For example, the below for loop uses multiple expressions in a single location using comma operator,\n\n      ```javascript\n      for (var a = 0, b =10; a <= 10; a++, b--)\n      ```\n\n      You can also use the comma operator in a return statement where it processes before returning.\n\n      ```javascript\n      function myFunction() {\n        var a = 1;\n        return (a += 10), a; // 11\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "for (var a = 0, b =10; a <= 10; a++, b--)",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1288,
      1168,
      1116,
      1095
    ]
  },
  {
    "id": 1252,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Beginner",
    "question": "What is typescript",
    "shortAnswer": "TypeScript is a typed superset of JavaScript created by Microsoft that adds optional types, classes and many other features, and compiles to plain JavaScript. Angular is built entirely in TypeScrip...",
    "detailedAnswer": "TypeScript is a typed superset of JavaScript created by Microsoft that adds optional types, classes\n      and many other features, and compiles to plain JavaScript. Angular is built entirely in TypeScript and it is used as the primary language there. You can install it globally as\n\n      ```bash\n      npm install -g typescript\n      ```\n\n      Let's see a simple example of TypeScript usage,\n\n      ```typescript\n      function greeting(name: string): string {\n        return \"Hello, \" + name;\n      }\n\n      let user = \"Sudheer\";\n\n      console.log(greeting(user));\n      ```\n\n      The greeting method allows only string type as argument.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "bash\n      npm install -g typescript",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1134,
      1146,
      1004,
      1374
    ]
  },
  {
    "id": 1253,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "What are the differences between javascript and typescript",
    "shortAnswer": "Below are the list of differences between javascript and typescript, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Below are the list of differences between javascript and typescript,\n\n      | feature             | typescript                            | javascript                                      |\n      | ------------------- | ------------------------------------- | ----------------------------------------------- |\n      | Language paradigm   | Object oriented programming language  | Multi-paradigm language                         |\n      | Typing support      | Supports static typing                | Dynamic typing                                  |\n      | Modules             | Supported                             | Not supported                                   |\n      | Interface           | It has interfaces concept             | Doesn't support interfaces                      |\n      | Optional parameters | Functions support optional parameters | No support of optional parameters for functions |\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1252,
      1004,
      1213,
      1374
    ]
  },
  {
    "id": 1254,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "What are the advantages of typescript over javascript",
    "shortAnswer": "Below are some of the advantages of typescript over javascript, 1. TypeScript is able to find compile time errors at the development time only and it makes sures less runtime errors. Whereas javasc...",
    "detailedAnswer": "Below are some of the advantages of typescript over javascript,\n\n      1. TypeScript is able to find compile time errors at the development time only and it makes sures less runtime errors. Whereas javascript is an interpreted language.\n      2. TypeScript is strongly-typed or supports static typing which allows for checking type correctness at compile time. This is not available in javascript.\n      3. TypeScript compiler can compile the .ts files into ES3,ES4 and ES5 unlike ES6 features of javascript which may not be supported in some browsers.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1134,
      1447,
      1146,
      1252
    ]
  },
  {
    "id": 1255,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is an object initializer",
    "shortAnswer": "An object initializer is an expression that describes the initialization of an Object. The syntax for this expression is represented as a comma-delimited list of zero or more pairs of property name...",
    "detailedAnswer": "An object initializer is an expression that describes the initialization of an Object. The syntax for this expression is represented as a comma-delimited list of zero or more pairs of property names and associated values of an object, enclosed in curly braces ({}). This is also known as literal notation. It is one of the ways to create an object.\n\n      ```javascript\n      var initObject = { a: \"John\", b: 50, c: {} };\n\n      console.log(initObject.a); // John\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var initObject = { a: \"John\", b: 50, c: {} };\n\n      console.log(initObject.a); // John",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1207,
      1008,
      1129,
      1011
    ]
  },
  {
    "id": 1256,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is a constructor method",
    "shortAnswer": "The constructor method is a special method for creating and initializing an object created within a class. If you do not specify a constructor method, a default constructor is used. The example usa...",
    "detailedAnswer": "The constructor method is a special method for creating and initializing an object created within a class. If you do not specify a constructor method, a default constructor is used. The example usage of constructor would be as below,\n\n      ```javascript\n      class Employee {\n        constructor() {\n          this.name = \"John\";\n        }\n      }\n\n      var employeeObject = new Employee();\n\n      console.log(employeeObject.name); // John\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "class Employee {\n        constructor() {\n          this.name = \"John\";\n        }\n      }\n\n      var employeeObject = new Employee();\n\n      console.log(employeeObject.name); // John",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1460,
      1227,
      1218,
      1255
    ]
  },
  {
    "id": 1257,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What happens if you write constructor more than once in a class",
    "shortAnswer": "The \"constructor\" in a class is a special method and it should be defined only once in a class. i.e, If you write a constructor method more than once in a class it will throw a `SyntaxError` error....",
    "detailedAnswer": "The \"constructor\" in a class is a special method and it should be defined only once in a class. i.e, If you write a constructor method more than once in a class it will throw a `SyntaxError` error.\n\n      ```javascript\n       class Employee {\n         constructor() {\n           this.name = \"John\";\n         }\n         constructor() {   //  Uncaught SyntaxError: A class may only have one constructor\n           this.age = 30;\n         }\n       }\n\n       var employeeObject = new Employee();\n\n       console.log(employeeObject.name);\n      ```\n\n      This constructor is called by using the special function call `new` (see example above).\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "class Employee {\n         constructor() {\n           this.name = \"John\";\n         }\n         constructor() {   //  Uncaught SyntaxError: A class may only have one constructor\n           this.age = 30;\n         }\n       }\n\n       var employeeObject = new Employee();\n\n       console.log(employeeObject.name);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1373,
      1369,
      1027,
      1282
    ]
  },
  {
    "id": 1258,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you call the constructor of a parent class",
    "shortAnswer": "You can use the `super` keyword to call the constructor of a parent class. Remember that `super()` must be called before using `this` reference. Otherwise it will cause a reference error. Let's the...",
    "detailedAnswer": "You can use the `super` keyword to call the constructor of a parent class. Remember that `super()` must be called before using `this` reference. Otherwise it will cause a reference error. Let's the usage of it,\n\n      ```javascript\n      class Square extends Rectangle {\n        constructor(length) {\n          super(length, length);\n          this.name = \"Square\";\n        }\n\n        get area() {\n          return this.width * this.height;\n        }\n\n        set area(value) {\n          this.area = value;\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "class Square extends Rectangle {\n        constructor(length) {\n          super(length, length);\n          this.name = \"Square\";\n        }\n\n        get area() {\n          return this.width * this.height;\n        }\n\n        set area(value) {\n          this.area = value;\n        }\n      }",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1220,
      1464,
      1192,
      1203
    ]
  },
  {
    "id": 1259,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you get the prototype of an object",
    "shortAnswer": "You can use the `Object.getPrototypeOf(obj)` method to return the prototype of the specified object. i.e. The value of the internal `prototype` property. If there are no inherited properties then `...",
    "detailedAnswer": "You can use the `Object.getPrototypeOf(obj)` method to return the prototype of the specified object. i.e. The value of the internal `prototype` property. If there are no inherited properties then `null` value is returned.\n\n      ```javascript\n      const newPrototype = {};\n      const newObject = Object.create(newPrototype);\n\n      console.log(Object.getPrototypeOf(newObject) === newPrototype); // true\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const newPrototype = {};\n      const newObject = Object.create(newPrototype);\n\n      console.log(Object.getPrototypeOf(newObject) === newPrototype); // true",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1008,
      1201,
      1233,
      1198
    ]
  },
  {
    "id": 1260,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What happens If I pass string type for getPrototype method",
    "shortAnswer": "In ES5, it will throw a TypeError exception if the obj parameter isn't an object. Whereas in ES2015, the parameter will be coerced to an `Object`. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "In ES5, it will throw a TypeError exception if the obj parameter isn't an object. Whereas in ES2015, the parameter will be coerced to an `Object`.\n\n      ```javascript\n      // ES5\n      Object.getPrototypeOf(\"James\"); // TypeError: \"James\" is not an object\n      // ES2015\n      Object.getPrototypeOf(\"James\"); // String.prototype\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "// ES5\n      Object.getPrototypeOf(\"James\"); // TypeError: \"James\" is not an object\n      // ES2015\n      Object.getPrototypeOf(\"James\"); // String.prototype",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1258,
      1283,
      1464,
      1241
    ]
  },
  {
    "id": 1261,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you set the prototype of one object to another",
    "shortAnswer": "You can use the `Object.setPrototypeOf()` method that sets the prototype (i.e., the internal `Prototype` property) of a specified object to another object or null. For example, if you want to set p...",
    "detailedAnswer": "You can use the `Object.setPrototypeOf()` method that sets the prototype (i.e., the internal `Prototype` property) of a specified object to another object or null. For example, if you want to set prototype of a square object to rectangle object would be as follows,\n\n      ```javascript\n      Object.setPrototypeOf(Square.prototype, Rectangle.prototype);\n      Object.setPrototypeOf({}, null);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Object.setPrototypeOf(Square.prototype, Rectangle.prototype);\n      Object.setPrototypeOf({}, null);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1126,
      1193,
      1179,
      1218
    ]
  },
  {
    "id": 1262,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you check whether an object can be extended or not",
    "shortAnswer": "The `Object.isExtensible()` method is used to determine if an object is extendable or not. i.e, Whether it can have new properties added to it or not. **Note:** By default, all the objects are exte...",
    "detailedAnswer": "The `Object.isExtensible()` method is used to determine if an object is extendable or not. i.e, Whether it can have new properties added to it or not.\n\n      ```javascript\n      const newObject = {};\n      console.log(Object.isExtensible(newObject)); //true\n      ```\n\n      **Note:** By default, all the objects are extendable. i.e, The new properties can be added or modified.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const newObject = {};\n      console.log(Object.isExtensible(newObject)); //true",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1209,
      1257,
      1218,
      1416
    ]
  },
  {
    "id": 1263,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you prevent an object from being extend",
    "shortAnswer": "The `Object.preventExtensions()` method is used to prevent new properties from ever being added to an object. In other words, it prevents future extensions to the object. Let's see the usage of thi...",
    "detailedAnswer": "The `Object.preventExtensions()` method is used to prevent new properties from ever being added to an object. In other words, it prevents future extensions to the object. Let's see the usage of this property,\n\n      ```javascript\n      const newObject = {};\n      Object.preventExtensions(newObject); // NOT extendable\n\n      try {\n        Object.defineProperty(newObject, \"newProperty\", {\n          // Adding new property\n          value: 100,\n        });\n      } catch (e) {\n        console.log(e); // TypeError: Cannot define property newProperty, object is not extensible\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const newObject = {};\n      Object.preventExtensions(newObject); // NOT extendable\n\n      try {\n        Object.defineProperty(newObject, \"newProperty\", {\n          // Adding new property\n          value: 100,\n        });\n      } catch (e) {\n        console.log(e); // TypeError: Cannot define property newProperty, object is not extensible\n      }",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1205,
      1218,
      1179,
      1197
    ]
  },
  {
    "id": 1264,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What are the different ways to make an object non-extensible",
    "shortAnswer": "You can mark an object non-extensible in 3 ways, 1. `Object.preventExtensions` 2. `Object.seal`",
    "detailedAnswer": "You can mark an object non-extensible in 3 ways,\n\n      1. `Object.preventExtensions`\n      2. `Object.seal`\n      3. `Object.freeze`\n\n      ```javascript\n      var newObject = {};\n\n      Object.preventExtensions(newObject); // Prevent objects are non-extensible\n      Object.isExtensible(newObject); // false\n\n      var sealedObject = Object.seal({}); // Sealed objects are non-extensible\n      Object.isExtensible(sealedObject); // false\n\n      var frozenObject = Object.freeze({}); // Frozen objects are non-extensible\n      Object.isExtensible(frozenObject); // false\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var newObject = {};\n\n      Object.preventExtensions(newObject); // Prevent objects are non-extensible\n      Object.isExtensible(newObject); // false\n\n      var sealedObject = Object.seal({}); // Sealed objects are non-extensible\n      Object.isExtensible(sealedObject); // false\n\n      var frozenObject = Object.freeze({}); // Frozen objects are non-extensible\n      Object.isExtensible(frozenObject); // false",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1179,
      1263,
      1201,
      1229
    ]
  },
  {
    "id": 1265,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you define multiple properties on an object",
    "shortAnswer": "The `Object.defineProperties()` method is used to define new or modify existing properties directly on an object and returning the object. Let's define multiple properties on an empty object, **[⬆ ...",
    "detailedAnswer": "The `Object.defineProperties()` method is used to define new or modify existing properties directly on an object and returning the object. Let's define multiple properties on an empty object,\n\n      ```javascript\n      const newObject = {};\n\n      Object.defineProperties(newObject, {\n        newProperty1: {\n          value: \"John\",\n          writable: true,\n        },\n        newProperty2: {},\n      });\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const newObject = {};\n\n      Object.defineProperties(newObject, {\n        newProperty1: {\n          value: \"John\",\n          writable: true,\n        },\n        newProperty2: {},\n      });",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1233,
      1128,
      1208,
      1291
    ]
  },
  {
    "id": 1266,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the MEAN stack",
    "shortAnswer": "The MEAN (MongoDB, Express, AngularJS, and Node.js) stack is the most popular open-source JavaScript software tech stack available for building dynamic web apps where you can write both the server-...",
    "detailedAnswer": "The MEAN (MongoDB, Express, AngularJS, and Node.js) stack is the most popular open-source JavaScript software tech stack available for building dynamic web apps where you can write both the server-side and client-side halves of the web project entirely in JavaScript.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1425,
      1182,
      1152,
      1140
    ]
  },
  {
    "id": 1267,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is obfuscation in javascript",
    "shortAnswer": "Obfuscation is the deliberate act of creating obfuscated javascript code(i.e, source or machine code) that is difficult for humans to understand. It is something similar to encryption, but a machin...",
    "detailedAnswer": "Obfuscation is the deliberate act of creating obfuscated javascript code(i.e, source or machine code) that is difficult for humans to understand. It is something similar to encryption, but a machine can understand the code and execute it.\n      Let's see the below function before Obfuscation,\n\n      ```javascript\n      function greeting() {\n        console.log(\"Hello, welcome to JS world\");\n      }\n      ```\n\n      And after the code Obfuscation, it would be appeared as below,\n\n      ```javascript\n      eval(\n        (function (p, a, c, k, e, d) {\n          e = function (c) {\n            return c;\n          };\n          if (!\"\".replace(/^/, String)) {\n            while (c--) {\n              d[c] = k[c] || c;\n            }\n            k = [\n              function (e) {\n                return d[e];\n              },\n            ];\n            e = function () {\n              return \"\\\\w+\";\n            };\n            c = 1;\n          }\n          while (c--) {\n            if (k[c]) {\n              p = p.replace(new RegExp(\"\\\\b\" + e(c) + \"\\\\b\", \"g\"), k[c]);\n            }\n          }\n          return p;\n        })(\n          \"2 1(){0.3('4, 7 6 5 8')}\",\n          9,\n          9,\n          \"console|greeting|function|log|Hello|JS|to|welcome|world\".split(\"|\"),\n          0,\n          {}\n        )\n      );\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function greeting() {\n        console.log(\"Hello, welcome to JS world\");\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1224,
      1378,
      1438,
      1442
    ]
  },
  {
    "id": 1268,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Why do you need Obfuscation",
    "shortAnswer": "Below are the few reasons for Obfuscation, 1. The Code size will be reduced. So data transfers between server and client will be fast. 2. It hides the business logic from outside world and protects...",
    "detailedAnswer": "Below are the few reasons for Obfuscation,\n\n      1. The Code size will be reduced. So data transfers between server and client will be fast.\n      2. It hides the business logic from outside world and protects the code from others\n      3. Reverse engineering is highly difficult\n      4. The download time will be reduced\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1433,
      1401,
      1408,
      1440
    ]
  },
  {
    "id": 1269,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is Minification",
    "shortAnswer": "Minification is the process of removing all unnecessary characters(empty spaces are removed) and variables will be renamed without changing it's functionality. It is also a type of obfuscation . **...",
    "detailedAnswer": "Minification is the process of removing all unnecessary characters(empty spaces are removed) and variables will be renamed without changing it's functionality. It is also a type of obfuscation .\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1368,
      1370,
      1379,
      1455
    ]
  },
  {
    "id": 1270,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the advantages of minification",
    "shortAnswer": "Normally it is recommended to use minification for heavy traffic and intensive requirements of resources. It reduces file sizes with below benefits, 1. Decreases loading times of a web page 2. Save...",
    "detailedAnswer": "Normally it is recommended to use minification for heavy traffic and intensive requirements of resources. It reduces file sizes with below benefits,\n\n      1. Decreases loading times of a web page\n      2. Saves bandwidth usages\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1463,
      1156,
      1160,
      1250
    ]
  },
  {
    "id": 1271,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the differences between obfuscation and Encryption",
    "shortAnswer": "Below are the main differences between obfuscation and encryption, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Below are the main differences between obfuscation and encryption,\n\n      | Feature            | Obfuscation                                     | Encryption                                                              |\n      | ------------------ | ----------------------------------------------- | ----------------------------------------------------------------------- |\n      | Definition         | Changing the form of any data in any other form | Changing the form of information to an unreadable format by using a key |\n      | A key to decode    | It can be decoded without any key               | It is required                                                          |\n      | Target data format | It will be converted to a complex form          | Converted into an unreadable format                                     |\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1298,
      1160,
      1074,
      1266
    ]
  },
  {
    "id": 1272,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the common tools used for minification",
    "shortAnswer": "There are many online/offline tools to minify the javascript files, 1. Google's Closure Compiler 2. UglifyJS2",
    "detailedAnswer": "There are many online/offline tools to minify the javascript files,\n\n      1. Google's Closure Compiler\n      2. UglifyJS2\n      3. jsmin\n      4. javascript-minifier.com/\n      5. prettydiff.com\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1194,
      1006,
      1338,
      1248
    ]
  },
  {
    "id": 1273,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you perform form validation using javascript",
    "shortAnswer": "JavaScript can be used to perform HTML form validation. For example, if the form field is empty, the function needs to notify, and return false, to prevent the form being submitted. Let's perform u...",
    "detailedAnswer": "JavaScript can be used to perform HTML form validation. For example, if the form field is empty, the function needs to notify, and return false, to prevent the form being submitted.\n      Let's perform user login in an html form,\n\n      ```html\n      <form name=\"myForm\" onsubmit=\"return validateForm()\" method=\"post\">\n        User name:\n        <input type=\"text\" name=\"uname\" />\n        <input type=\"submit\" value=\"Submit\" />\n      </form>\n      ```\n\n      And the validation on user login is below,\n\n      ```javascript\n      function validateForm() {\n        var x = document.forms[\"myForm\"][\"uname\"].value;\n        if (x == \"\") {\n          alert(\"The username shouldn't be empty\");\n          return false;\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n      <form name=\"myForm\" onsubmit=\"return validateForm()\" method=\"post\">\n        User name:\n        <input type=\"text\" name=\"uname\" />\n        <input type=\"submit\" value=\"Submit\" />\n      </form>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1272,
      1404,
      1412,
      1376
    ]
  },
  {
    "id": 1274,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you perform form validation without javascript",
    "shortAnswer": "You can perform HTML form validation automatically without using javascript. The validation enabled by applying the `required` attribute to prevent form submission when the input is empty. **Note:*...",
    "detailedAnswer": "You can perform HTML form validation automatically without using javascript. The validation enabled by applying the `required` attribute to prevent form submission when the input is empty.\n\n      ```html\n      <form method=\"post\">\n        <input type=\"text\" name=\"uname\" required />\n        <input type=\"submit\" value=\"Submit\" />\n      </form>\n      ```\n\n      **Note:** Automatic form validation does not work in Internet Explorer 9 or earlier.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n      <form method=\"post\">\n        <input type=\"text\" name=\"uname\" required />\n        <input type=\"submit\" value=\"Submit\" />\n      </form>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1116,
      1286,
      1337,
      1278
    ]
  },
  {
    "id": 1275,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the DOM methods available for constraint validation",
    "shortAnswer": "The below DOM methods are available for constraint validation on an invalid input, 1. `checkValidity()`: It returns true if an input element contains valid data. 2. `setCustomValidity()`: It is use...",
    "detailedAnswer": "The below DOM methods are available for constraint validation on an invalid input,\n\n      1. `checkValidity()`: It returns true if an input element contains valid data.\n      2. `setCustomValidity()`: It is used to set the `validationMessage` property of an input element.\n         Let's take an user login form with DOM validations\n\n      ```javascript\n      function myFunction() {\n        var userName = document.getElementById(\"uname\");\n        if (!userName.checkValidity()) {\n          document.getElementById(\"message\").innerHTML =\n            userName.validationMessage;\n        } else {\n          document.getElementById(\"message\").innerHTML =\n            \"Entered a valid username\";\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function myFunction() {\n        var userName = document.getElementById(\"uname\");\n        if (!userName.checkValidity()) {\n          document.getElementById(\"message\").innerHTML =\n            userName.validationMessage;\n        } else {\n          document.getElementById(\"message\").innerHTML =\n            \"Entered a valid username\";\n        }\n      }",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1453,
      1445,
      1081,
      1041
    ]
  },
  {
    "id": 1276,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the available constraint validation DOM properties",
    "shortAnswer": "Below are the list of some of the constraint validation DOM properties available, 1. `validity`: It provides a list of boolean properties related to the validity of an input element. 2. `validation...",
    "detailedAnswer": "Below are the list of some of the constraint validation DOM properties available,\n\n      1. `validity`: It provides a list of boolean properties related to the validity of an input element.\n      2. `validationMessage`: It displays the message when the validity is false.\n      3. `willValidate`: It indicates if an input element will be validated or not.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1026,
      1317,
      1141,
      1142
    ]
  },
  {
    "id": 1277,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the validity properties",
    "shortAnswer": "The validity property of an input element provides a set of properties related to the validity of data. 1. `customError`: It returns true, if a custom validity message is set. 2. `patternMismatch`:...",
    "detailedAnswer": "The validity property of an input element provides a set of properties related to the validity of data.\n\n      1. `customError`: It returns true, if a custom validity message is set.\n      2. `patternMismatch`: It returns true, if an element's value does not match its pattern attribute.\n      3. `rangeOverflow`: It returns true, if an element's value is greater than its max attribute.\n      4. `rangeUnderflow`: It returns true, if an element's value is less than its min attribute.\n      5. `stepMismatch`: It returns true, if an element's value is invalid according to step attribute.\n      6. `tooLong`: It returns true, if an element's value exceeds its maxLength attribute.\n      7. `typeMismatch`: It returns true, if an element's value is invalid according to type attribute.\n      8. `valueMissing`: It returns true, if an element with a required attribute has no value.\n      9. `valid`: It returns true, if an element's value is valid.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1364,
      1295,
      1155,
      1076
    ]
  },
  {
    "id": 1278,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Give an example usage of the rangeOverflow property",
    "shortAnswer": "If an element's value is greater than its max attribute then the `rangeOverflow` property is true. For example, the below form submission throws an error if the value is more than 100, **[⬆ Back to...",
    "detailedAnswer": "If an element's value is greater than its max attribute then the `rangeOverflow` property is true. For example, the below form submission throws an error if the value is more than 100,\n\n      ```html\n      <input id=\"age\" type=\"number\" max=\"100\" />\n      <button onclick=\"myOverflowFunction()\">OK</button>\n      ```\n\n      ```javascript\n      function myOverflowFunction() {\n        if (document.getElementById(\"age\").validity.rangeOverflow) {\n          alert(\"The mentioned age is not allowed\");\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n      <input id=\"age\" type=\"number\" max=\"100\" />\n      <button onclick=\"myOverflowFunction()\">OK</button>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1368,
      1145,
      1200,
      1169
    ]
  },
  {
    "id": 1279,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Are enums available in javascript",
    "shortAnswer": "No, javascript does not natively support enums. But there are different kinds of solutions to simulate them even though they may not provide exact equivalents. For example, you can use freeze or se...",
    "detailedAnswer": "No, javascript does not natively support enums. But there are different kinds of solutions to simulate them even though they may not provide exact equivalents. For example, you can use freeze or seal on object,\n\n      ```javascript\n      var DaysEnum = Object.freeze({\"monday\":1, \"tuesday\":2, \"wednesday\":3, ...})\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var DaysEnum = Object.freeze({\"monday\":1, \"tuesday\":2, \"wednesday\":3, ...})",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1109,
      1379,
      1249,
      1304
    ]
  },
  {
    "id": 1280,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is an enum",
    "shortAnswer": "An enum is a type restricting variables to one value from a predefined set of constants. JavaScript has no enums but typescript provides built-in enum support. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "An enum is a type restricting variables to one value from a predefined set of constants. JavaScript has no enums but typescript provides built-in enum support.\n\n      ```javascript\n      enum Color {\n       RED, GREEN, BLUE\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "enum Color {\n       RED, GREEN, BLUE\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1248,
      1323,
      1427,
      1297
    ]
  },
  {
    "id": 1281,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you list all properties of an object",
    "shortAnswer": "You can use the `Object.getOwnPropertyNames()` method which returns an array of all properties found directly in a given object. Let's see the usage of this in an example below: **[⬆ Back to Top](#...",
    "detailedAnswer": "You can use the `Object.getOwnPropertyNames()` method which returns an array of all properties found directly in a given object. Let's see the usage of this in an example below:\n\n      ```javascript\n      const newObject = {\n        a: 1,\n        b: 2,\n        c: 3,\n      };\n\n      console.log(Object.getOwnPropertyNames(newObject));\n      [\"a\", \"b\", \"c\"];\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const newObject = {\n        a: 1,\n        b: 2,\n        c: 3,\n      };\n\n      console.log(Object.getOwnPropertyNames(newObject));\n      [\"a\", \"b\", \"c\"];",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1148,
      1199,
      1092,
      1371
    ]
  },
  {
    "id": 1282,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you get property descriptors of an object",
    "shortAnswer": "You can use the `Object.getOwnPropertyDescriptors()` method which returns all own property descriptors of a given object. The example usage of this method is below, **[⬆ Back to Top](#table-of-cont...",
    "detailedAnswer": "You can use the `Object.getOwnPropertyDescriptors()` method which returns all own property descriptors of a given object. The example usage of this method is below,\n\n      ```javascript\n      const newObject = {\n        a: 1,\n        b: 2,\n        c: 3,\n      };\n      const descriptorsObject = Object.getOwnPropertyDescriptors(newObject);\n      console.log(descriptorsObject.a.writable); //true\n      console.log(descriptorsObject.a.configurable); //true\n      console.log(descriptorsObject.a.enumerable); //true\n      console.log(descriptorsObject.a.value); // 1\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const newObject = {\n        a: 1,\n        b: 2,\n        c: 3,\n      };\n      const descriptorsObject = Object.getOwnPropertyDescriptors(newObject);\n      console.log(descriptorsObject.a.writable); //true\n      console.log(descriptorsObject.a.configurable); //true\n      console.log(descriptorsObject.a.enumerable); //true\n      console.log(descriptorsObject.a.value); // 1",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1233,
      1241,
      1159,
      1124
    ]
  },
  {
    "id": 1283,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the attributes provided by a property descriptor",
    "shortAnswer": "A property descriptor is a record which has the following attributes 1. `value`: The value associated with the property 2. `writable`: Determines whether the value associated with the property can ...",
    "detailedAnswer": "A property descriptor is a record which has the following attributes\n\n      1. `value`: The value associated with the property\n      2. `writable`: Determines whether the value associated with the property can be changed or not\n      3. `configurable`: Returns true if the type of this property descriptor can be changed and if the property can be deleted from the corresponding object.\n      4. `enumerable`: Determines whether the property appears during enumeration of the properties on the corresponding object or not.\n      5. `set`: A function which serves as a setter for the property\n      6. `get`: A function which serves as a getter for the property\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1221,
      1190,
      1227,
      1148
    ]
  },
  {
    "id": 1284,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you extend classes",
    "shortAnswer": "The `extends` keyword is used in class declarations/expressions to create a class which is a child of another class. It can be used to subclass custom classes as well as built-in objects. The synta...",
    "detailedAnswer": "The `extends` keyword is used in class declarations/expressions to create a class which is a child of another class. It can be used to subclass custom classes as well as built-in objects. The syntax would be as below,\n\n      ```javascript\n      class ChildClass extends ParentClass { ... }\n      ```\n\n      Let's take an example of Square subclass from Polygon parent class,\n\n      ```javascript\n      class Square extends Rectangle {\n        constructor(length) {\n          super(length, length);\n          this.name = \"Square\";\n        }\n\n        get area() {\n          return this.width * this.height;\n        }\n\n        set area(value) {\n          this.area = value;\n        }\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "class ChildClass extends ParentClass { ... }",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1283,
      1301,
      1233,
      1369
    ]
  },
  {
    "id": 1285,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do I modify the url without reloading the page",
    "shortAnswer": "The `window.location.href` property will be helpful to modify the url but it reloads the page. HTML5 introduced the `history.pushState()` and `history.replaceState()` methods, which allow you to ad...",
    "detailedAnswer": "The `window.location.href` property will be helpful to modify the url but it reloads the page. HTML5 introduced the `history.pushState()` and `history.replaceState()` methods, which allow you to add and modify history entries, respectively. For example, you can use pushState as below,\n\n      ```javascript\n      window.history.pushState(\"page2\", \"Title\", \"/page2.html\");\n      ```\n\n      This mechanism is used by routing libraries of frameworks like React and Angular in order to simulate the behaviour of a multi-page-website, even though they are only SPA (Single Page Applications).\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "window.history.pushState(\"page2\", \"Title\", \"/page2.html\");",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1038,
      1049,
      1087,
      1024
    ]
  },
  {
    "id": 1286,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you check whether or not an array includes a particular value",
    "shortAnswer": "The `Array#includes()` method is used to determine whether an array includes a particular value among its entries by returning either true or false. Let's see an example to find an element(numeric ...",
    "detailedAnswer": "The `Array#includes()` method is used to determine whether an array includes a particular value among its entries by returning either true or false. Let's see an example to find an element(numeric and string) within an array.\n\n      ```javascript\n      var numericArray = [1, 2, 3, 4];\n      console.log(numericArray.includes(3)); // true\n\n      var stringArray = [\"green\", \"yellow\", \"blue\"];\n      console.log(stringArray.includes(\"blue\")); //true\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var numericArray = [1, 2, 3, 4];\n      console.log(numericArray.includes(3)); // true\n\n      var stringArray = [\"green\", \"yellow\", \"blue\"];\n      console.log(stringArray.includes(\"blue\")); //true",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1145,
      1446,
      1030,
      1143
    ]
  },
  {
    "id": 1287,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you compare scalar arrays",
    "shortAnswer": "You can use length and every method of arrays to compare two scalars (compared directly using `===`) arrays. The combination of these expressions can give the expected result, If you would like to ...",
    "detailedAnswer": "You can use length and every method of arrays to compare two scalars (compared directly using `===`) arrays. The combination of these expressions can give the expected result,\n\n      ```javascript\n      const arrayFirst = [1, 2, 3, 4, 5];\n      const arraySecond = [1, 2, 3, 4, 5];\n      console.log(\n        arrayFirst.length === arraySecond.length &&\n          arrayFirst.every((value, index) => value === arraySecond[index])\n      ); // true\n      ```\n\n      If you would like to compare arrays irrespective of order then you should sort them before,\n\n      ```javascript\n      const arrayFirst = [2, 3, 1, 4, 5];\n      const arraySecond = [1, 2, 3, 4, 5];\n      console.log(\n        arrayFirst.length === arraySecond.length &&\n          arrayFirst\n            .sort()\n            .every((value, index) => value === arraySecond[index])\n      ); //true\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const arrayFirst = [1, 2, 3, 4, 5];\n      const arraySecond = [1, 2, 3, 4, 5];\n      console.log(\n        arrayFirst.length === arraySecond.length &&\n          arrayFirst.every((value, index) => value === arraySecond[index])\n      ); // true",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1184,
      1114,
      1452,
      1272
    ]
  },
  {
    "id": 1288,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "How to get the value from get parameters",
    "shortAnswer": "The `new URL()` object accepts the url string and `searchParams` property of this object can be used to access the get parameters. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The `new URL()` object accepts the url string and `searchParams` property of this object can be used to access the get parameters.\n\n      ```javascript\n      let urlString = \"http://www.some-domain.com/about.html?x=1&y=2&z=3\"; //window.location.href\n      let url = new URL(urlString);\n      let parameterZ = url.searchParams.get(\"z\");\n      console.log(parameterZ); // 3\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let urlString = \"http://www.some-domain.com/about.html?x=1&y=2&z=3\"; //window.location.href\n      let url = new URL(urlString);\n      let parameterZ = url.searchParams.get(\"z\");\n      console.log(parameterZ); // 3",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1425,
      1009,
      1030,
      1029
    ]
  },
  {
    "id": 1289,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you print numbers with commas as thousand separators",
    "shortAnswer": "You can use the `Number.prototype.toLocaleString()` method which returns a string with a language-sensitive representation such as thousand separator, currency etc. of this number. **[⬆ Back to Top...",
    "detailedAnswer": "You can use the `Number.prototype.toLocaleString()` method which returns a string with a language-sensitive representation such as thousand separator, currency etc. of this number.\n\n      ```javascript\n      function convertToThousandFormat(x) {\n        return x.toLocaleString(); // 12,345.679\n      }\n\n      console.log(convertToThousandFormat(12345.6789));\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function convertToThousandFormat(x) {\n        return x.toLocaleString(); // 12,345.679\n      }\n\n      console.log(convertToThousandFormat(12345.6789));",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1399,
      1109,
      1246,
      1161
    ]
  },
  {
    "id": 1290,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between java and javascript",
    "shortAnswer": "Both are totally unrelated programming languages and no relation between them. Java is statically typed, compiled, runs on its own VM. Whereas JavaScript is dynamically typed, interpreted, and runs...",
    "detailedAnswer": "Both are totally unrelated programming languages and no relation between them. Java is statically typed, compiled, runs on its own VM. Whereas JavaScript is dynamically typed, interpreted, and runs in a browser and nodejs environments. Let's see the major differences in a tabular format,\n      | Feature | Java | JavaScript |\n      |---- | ---- | -----\n      | Typed | It's a strongly typed language | It's a dynamic typed language |\n      | Paradigm | Object oriented programming | Prototype based programming |\n      | Scoping | Block scoped | Function-scoped, block scoped since ES6 |\n      | Concurrency | Thread based | event based |\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1160,
      1378,
      1338,
      1272
    ]
  },
  {
    "id": 1291,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "Does JavaScript support namespaces",
    "shortAnswer": "JavaScript doesn’t support namespaces by default. So if you create any element (function, method, object, variable) then it becomes global and pollutes the global namespace. Let's take an example o...",
    "detailedAnswer": "JavaScript doesn’t support namespaces by default. So if you create any element (function, method, object, variable) then it becomes global and pollutes the global namespace. Let's take an example of defining two functions without any namespace,\n\n      ```javascript\n      function func1() {\n        console.log(\"This is a first definition\");\n      }\n      function func1() {\n        console.log(\"This is a second definition\");\n      }\n      func1(); // This is a second definition\n      ```\n\n      It always calls the second function definition. In this case, namespaces will solve the name collision problem.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function func1() {\n        console.log(\"This is a first definition\");\n      }\n      function func1() {\n        console.log(\"This is a second definition\");\n      }\n      func1(); // This is a second definition",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1191,
      1340,
      1258,
      1283
    ]
  },
  {
    "id": 1292,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you declare a namespace",
    "shortAnswer": "Even though JavaScript lacks namespaces, we can use Objects, an IIFE (Immediately Invoked Function Expression) or `let`/`const` to create namespaces. 1. **Using Object Literal Notation:** Let's wra...",
    "detailedAnswer": "Even though JavaScript lacks namespaces, we can use Objects, an IIFE (Immediately Invoked Function Expression) or `let`/`const` to create namespaces.\n\n      1. **Using Object Literal Notation:** Let's wrap variables and functions inside an Object literal which acts as a namespace. After that you can access them using object notation\n\n         ```javascript\n         var namespaceOne = {\n             function func1() {\n                 console.log(\"This is a first definition\");\n             }\n         }\n         var namespaceTwo = {\n               function func1() {\n                   console.log(\"This is a second definition\");\n               }\n           }\n         namespaceOne.func1(); // This is a first definition\n         namespaceTwo.func1(); // This is a second definition\n         ```\n\n      2. **Using IIFE (Immediately invoked function expression):** The outer pair of parentheses of IIFE creates a local scope for all the code inside of it and makes the anonymous function a function expression. Due to that, you can create the same function in two different function expressions to act as a namespace.\n\n         ```javascript\n         (function () {\n           function fun1() {\n             console.log(\"This is a first definition\");\n           }\n           fun1();\n         })();\n\n         (function () {\n           function fun1() {\n             console.log(\"This is a second definition\");\n           }\n           fun1();\n         })();\n         ```\n\n      3. **Using a block and a let/const declaration:** In ECMAScript 6, you can simply use a block and a let declaration to restrict the scope of a variable to a block.\n\n         ```javascript\n         {\n           let myFunction = function fun1() {\n             console.log(\"This is a first definition\");\n           };\n           myFunction();\n         }\n         //myFunction(): ReferenceError: myFunction is not defined.\n\n         {\n           let myFunction = function fun1() {\n             console.log(\"This is a second definition\");\n           };\n           myFunction();\n         }\n         //myFunction(): ReferenceError: myFunction is not defined.\n         ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var namespaceOne = {\n             function func1() {\n                 console.log(\"This is a first definition\");\n             }\n         }\n         var namespaceTwo = {\n               function func1() {\n                   console.log(\"This is a second definition\");\n               }\n           }\n         namespaceOne.func1(); // This is a first definition\n         namespaceTwo.func1(); // This is a second definition",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1201,
      1260,
      1475,
      1464
    ]
  },
  {
    "id": 1293,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you invoke javascript code in an iframe from the parent page",
    "shortAnswer": "Initially iFrame needs to be accessed using either `document.getElementBy` or `window.frames`. After that `contentWindow` property of iFrame gives the access for targetFunction **[⬆ Back to Top](#t...",
    "detailedAnswer": "Initially iFrame needs to be accessed using either `document.getElementBy` or `window.frames`. After that `contentWindow` property of iFrame gives the access for targetFunction\n\n      ```javascript\n      document.getElementById(\"targetFrame\").contentWindow.targetFunction();\n      window.frames[0].frameElement.contentWindow.targetFunction(); // Accessing iframe this way may not work in latest versions chrome and firefox\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "document.getElementById(\"targetFrame\").contentWindow.targetFunction();\n      window.frames[0].frameElement.contentWindow.targetFunction(); // Accessing iframe this way may not work in latest versions chrome and firefox",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1178,
      1314,
      1245,
      1102
    ]
  },
  {
    "id": 1294,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you get the timezone offset of a date object",
    "shortAnswer": "You can use the `getTimezoneOffset` method of the date object. This method returns the time zone difference, in minutes, from current locale (host system settings) to UTC **[⬆ Back to Top](#table-o...",
    "detailedAnswer": "You can use the `getTimezoneOffset` method of the date object. This method returns the time zone difference, in minutes, from current locale (host system settings) to UTC\n\n      ```javascript\n      var offset = new Date().getTimezoneOffset();\n      console.log(offset); // -480\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var offset = new Date().getTimezoneOffset();\n      console.log(offset); // -480",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1159,
      1202,
      1301,
      1193
    ]
  },
  {
    "id": 1295,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you load CSS and JS files dynamically",
    "shortAnswer": "You can create both link and script elements in the DOM and append them as child to head tag. Let's create a function to add script and style resources as below, **[⬆ Back to Top](#table-of-content...",
    "detailedAnswer": "You can create both link and script elements in the DOM and append them as child to head tag. Let's create a function to add script and style resources as below,\n\n      ```javascript\n      function loadAssets(filename, filetype) {\n        if (filetype == \"css\") {\n          // External CSS file\n          var fileReference = document.createElement(\"link\");\n          fileReference.setAttribute(\"rel\", \"stylesheet\");\n          fileReference.setAttribute(\"type\", \"text/css\");\n          fileReference.setAttribute(\"href\", filename);\n        } else if (filetype == \"js\") {\n          // External JavaScript file\n          var fileReference = document.createElement(\"script\");\n          fileReference.setAttribute(\"type\", \"text/javascript\");\n          fileReference.setAttribute(\"src\", filename);\n        }\n        if (typeof fileReference != \"undefined\")\n          document.getElementsByTagName(\"head\")[0].appendChild(fileReference);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function loadAssets(filename, filetype) {\n        if (filetype == \"css\") {\n          // External CSS file\n          var fileReference = document.createElement(\"link\");\n          fileReference.setAttribute(\"rel\", \"stylesheet\");\n          fileReference.setAttribute(\"type\", \"text/css\");\n          fileReference.setAttribute(\"href\", filename);\n        } else if (filetype == \"js\") {\n          // External JavaScript file\n          var fileReference = document.createElement(\"script\");\n          fileReference.setAttribute(\"type\", \"text/javascript\");\n          fileReference.setAttribute(\"src\", filename);\n        }\n        if (typeof fileReference != \"undefined\")\n          document.getElementsByTagName(\"head\")[0].appendChild(fileReference);\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1331,
      1030,
      1268,
      1214
    ]
  },
  {
    "id": 1296,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the different methods to find HTML elements in DOM",
    "shortAnswer": "If you want to access any element in an HTML page, you need to start with accessing the document object. Later you can use any of the below methods to find the HTML element, 1. `document.getElement...",
    "detailedAnswer": "If you want to access any element in an HTML page, you need to start with accessing the document object. Later you can use any of the below methods to find the HTML element,\n\n      1. `document.getElementById(id)`: It finds an element by Id\n      2. `document.getElementsByTagName(name)`: It finds an element by tag name (returns an node list)\n      3. `document.getElementsByClassName(name)`: It finds an element by class name (returns an node list)\n      4. `document.querySelector(cssSelector)`: It finds an element by css selector\n      5. `document.querySelectorAll(cssSelector)`: It finds all elements by css selector (returns a node list)\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1103,
      1034,
      1110,
      1035
    ]
  },
  {
    "id": 1297,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is jQuery",
    "shortAnswer": "jQuery is a popular cross-browser JavaScript library that provides Document Object Model (DOM) traversal, event handling, animations and AJAX interactions by minimizing the discrepancies across bro...",
    "detailedAnswer": "jQuery is a popular cross-browser JavaScript library that provides Document Object Model (DOM) traversal, event handling, animations and AJAX interactions by minimizing the discrepancies across browsers. It is widely famous with its philosophy of “Write less, do more”. For example, you can display welcome message on the page load using jQuery as below,\n\n      ```javascript\n      $(document).ready(function () {\n        // It selects the document and apply the function on page load\n        alert(\"Welcome to jQuery world\");\n      });\n      ```\n\n      **Note:** You can download it from jquery's official site or install it from CDNs, like google.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "$(document).ready(function () {\n        // It selects the document and apply the function on page load\n        alert(\"Welcome to jQuery world\");\n      });",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1286,
      1184,
      1228,
      1025
    ]
  },
  {
    "id": 1298,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What is V8 JavaScript engine",
    "shortAnswer": "V8 is an open source high-performance JavaScript engine used by the Google Chrome browser, written in C++. It is also being used in the node.js project. It implements ECMAScript and WebAssembly, an...",
    "detailedAnswer": "V8 is an open source high-performance JavaScript engine used by the Google Chrome browser, written in C++. It is also being used in the node.js project. It implements ECMAScript and WebAssembly, and runs on Windows 7 or later, macOS 10.12+, and Linux systems that use x64, IA-32, ARM, or MIPS processors.\n      **Note:** It can run standalone, or can be embedded into any C++ application.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1277,
      1182,
      1109,
      1169
    ]
  },
  {
    "id": 1299,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Why do we call javascript as dynamic language",
    "shortAnswer": "JavaScript is a loosely typed or a dynamic language because variables in JavaScript are not directly associated with any particular value type, and any variable can be assigned/reassigned with valu...",
    "detailedAnswer": "JavaScript is a loosely typed or a dynamic language because variables in JavaScript are not directly associated with any particular value type, and any variable can be assigned/reassigned with values of all types.\n\n      ```javascript\n      let age = 50; // age is a number now\n      age = \"old\"; // age is a string now\n      age = true; // age is a boolean\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let age = 50; // age is a number now\n      age = \"old\"; // age is a string now\n      age = true; // age is a boolean",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1368,
      1176,
      1182,
      1219
    ]
  },
  {
    "id": 1300,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a void operator",
    "shortAnswer": "The `void` operator evaluates the given expression and then returns `undefined` (i.e, without returning value). The syntax would be as below, Let's display a message without any redirection or relo...",
    "detailedAnswer": "The `void` operator evaluates the given expression and then returns `undefined` (i.e, without returning value). The syntax would be as below,\n\n      ```javascript\n      void expression;\n      void expression;\n      ```\n\n      Let's display a message without any redirection or reload\n\n      ```javascript\n      <a href=\"javascript:void(alert('Welcome to JS world'))\">\n        Click here to see a message\n      </a>\n      ```\n\n      **Note:** This operator is often used to obtain the undefined primitive value, using `void(0)`. Also it can be used to call asynchronous functions without waiting for the result.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "void expression;\n      void expression;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1386,
      1248,
      1145,
      1009
    ]
  },
  {
    "id": 1301,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "How to set the cursor to wait",
    "shortAnswer": "The cursor can be set to wait in JavaScript by using the property `cursor`. Let's perform this behavior on page load using the below function. and this function invoked on page load **[⬆ Back to To...",
    "detailedAnswer": "The cursor can be set to wait in JavaScript by using the property `cursor`. Let's perform this behavior on page load using the below function.\n\n      ```javascript\n      function myFunction() {\n        window.document.body.style.cursor = \"wait\";\n      }\n      ```\n\n      and this function invoked on page load\n\n      ```html\n      <body onload=\"myFunction()\"></body>\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function myFunction() {\n        window.document.body.style.cursor = \"wait\";\n      }",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1291,
      1405,
      1282,
      1352
    ]
  },
  {
    "id": 1302,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you create an infinite loop",
    "shortAnswer": "You can create infinite loops using for and while loops without using any expressions. The for loop construct or syntax is better approach in terms of ESLint and code optimizer tools, **[⬆ Back to ...",
    "detailedAnswer": "You can create infinite loops using for and while loops without using any expressions. The for loop construct or syntax is better approach in terms of ESLint and code optimizer tools,\n\n      ```javascript\n      for (;;) {}\n      while (true) {}\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "for (;;) {}\n      while (true) {}",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1269,
      1075,
      1073,
      1372
    ]
  },
  {
    "id": 1303,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Why do you need to avoid with statement",
    "shortAnswer": "JavaScript's with statement was intended to provide a shorthand for writing recurring accesses to objects. So it can help reduce file size by reducing the need to repeat a lengthy object reference ...",
    "detailedAnswer": "JavaScript's with statement was intended to provide a shorthand for writing recurring accesses to objects. So it can help reduce file size by reducing the need to repeat a lengthy object reference without performance penalty. Let's take an example where it is used to avoid redundancy when accessing an object several times.\n\n      ```javascript\n      a.b.c.greeting = \"welcome\";\n      a.b.c.age = 32;\n      ```\n\n      Using `with` it turns this into:\n\n      ```javascript\n      with (a.b.c) {\n        greeting = \"welcome\";\n        age = 32;\n      }\n      ```\n\n      But this `with` statement creates performance problems since one cannot predict whether an argument will refer to a real variable or to a property inside the with argument.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "a.b.c.greeting = \"welcome\";\n      a.b.c.age = 32;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1163,
      1240,
      1272,
      1321
    ]
  },
  {
    "id": 1304,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the output of the following for loops",
    "shortAnswer": "The output of the above for loops is 4 4 4 4 and 0 1 2 3 **Explanation:** Due to the event queue/loop of javascript, the `setTimeout` callback function is called after the loop has been executed. S...",
    "detailedAnswer": "```javascript\n      for (var i = 0; i < 4; i++) {\n        // global scope\n        setTimeout(() => console.log(i));\n      }\n\n      for (let i = 0; i < 4; i++) {\n        // block scope\n        setTimeout(() => console.log(i));\n      }\n      ```\n\n      The output of the above for loops is 4 4 4 4 and 0 1 2 3\n\n      **Explanation:** Due to the event queue/loop of javascript, the `setTimeout` callback function is called after the loop has been executed. Since the variable i is declared with the `var` keyword it became a global variable and the value was equal to 4 using iteration when the time `setTimeout` function is invoked. Hence, the output of the second loop is `4 4 4 4`.\n\n      Whereas in the second loop, the variable i is declared as the `let` keyword it becomes a block scoped variable and it holds a new value(0, 1 ,2 3) for each iteration. Hence, the output of the first loop is `0 1 2 3`.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "for (var i = 0; i < 4; i++) {\n        // global scope\n        setTimeout(() => console.log(i));\n      }\n\n      for (let i = 0; i < 4; i++) {\n        // block scope\n        setTimeout(() => console.log(i));\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1164,
      1105,
      1376,
      1214
    ]
  },
  {
    "id": 1305,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "List down some of the features of ES6",
    "shortAnswer": "Below are the list of some new features of ES6, 1. Support for constants or immutable variables 2. Block-scope support for variables, constants and functions",
    "detailedAnswer": "Below are the list of some new features of ES6,\n\n      1. Support for constants or immutable variables\n      2. Block-scope support for variables, constants and functions\n      3. Arrow functions\n      4. Default parameters\n      5. Rest and Spread Parameters\n      6. Template Literals\n      7. Multi-line Strings\n      8. Destructuring Assignment\n      9. Enhanced Object Literals\n      10. Promises\n      11. Classes\n      12. Modules\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1313,
      1428,
      1187,
      1325
    ]
  },
  {
    "id": 1306,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is ES6",
    "shortAnswer": "ES6 is the sixth edition of the javascript language and it was released in June 2015. It was initially known as ECMAScript 6 (ES6) and later renamed to ECMAScript 2015. Almost all the modern browse...",
    "detailedAnswer": "ES6 is the sixth edition of the javascript language and it was released in June 2015. It was initially known as ECMAScript 6 (ES6) and later renamed to ECMAScript 2015. Almost all the modern browsers support ES6 but for the old browsers there are many transpilers, like Babel.js etc.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1186,
      1315,
      1420,
      1439
    ]
  },
  {
    "id": 1307,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "Can I redeclare let and const variables",
    "shortAnswer": "No, you cannot redeclare let and const variables. If you do, it throws below error **Explanation:** The variable declaration with `var` keyword refers to a function scope and the variable is treate...",
    "detailedAnswer": "No, you cannot redeclare let and const variables. If you do, it throws below error\n\n      ```bash\n      Uncaught SyntaxError: Identifier 'someVariable' has already been declared\n      ```\n\n      **Explanation:** The variable declaration with `var` keyword refers to a function scope and the variable is treated as if it were declared at the top of the enclosing scope due to hoisting feature. So all the multiple declarations contributing to the same hoisted variable without any error. Let's take an example of re-declaring variables in the same scope for both var and let/const variables.\n\n      ```javascript\n      var name = \"John\";\n      function myFunc() {\n        var name = \"Nick\";\n        var name = \"Abraham\"; // Re-assigned in the same function block\n        alert(name); // Abraham\n      }\n      myFunc();\n      alert(name); // John\n      ```\n\n      The block-scoped multi-declaration throws syntax error,\n\n      ```javascript\n      let name = \"John\";\n      function myFunc() {\n        let name = \"Nick\";\n        let name = \"Abraham\"; // Uncaught SyntaxError: Identifier 'name' has already been declared\n        alert(name);\n      }\n\n      myFunc();\n      alert(name);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "bash\n      Uncaught SyntaxError: Identifier 'someVariable' has already been declared",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1012,
      1028,
      1453,
      1226
    ]
  },
  {
    "id": 1308,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "Does the `const` variable make the value immutable",
    "shortAnswer": "No, the `const` variable doesn't make the value immutable. But it disallows subsequent assignments(i.e, You can declare with assignment but can't assign another value later) **[⬆ Back to Top](#tabl...",
    "detailedAnswer": "No, the `const` variable doesn't make the value immutable. But it disallows subsequent assignments(i.e, You can declare with assignment but can't assign another value later)\n\n      ```javascript\n      const userList = [];\n      userList.push(\"John\"); // Can mutate even though it can't re-assign\n      console.log(userList); // ['John']\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const userList = [];\n      userList.push(\"John\"); // Can mutate even though it can't re-assign\n      console.log(userList); // ['John']",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1141,
      1083,
      1450,
      1458
    ]
  },
  {
    "id": 1309,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are default parameters",
    "shortAnswer": "In ES5, we need to depend on logical OR operators to handle default values of function parameters. Whereas in ES6, Default function parameters feature allows parameters to be initialized with defau...",
    "detailedAnswer": "In ES5, we need to depend on logical OR operators to handle default values of function parameters. Whereas in ES6, Default function parameters feature allows parameters to be initialized with default values if no value or undefined is passed. Let's compare the behavior with an examples,\n\n      ```javascript\n      //ES5\n      var calculateArea = function (height, width) {\n        height = height || 50;\n        width = width || 60;\n\n        return width * height;\n      };\n      console.log(calculateArea()); //300\n      ```\n\n      The default parameters makes the initialization more simpler,\n\n      ```javascript\n      //ES6\n      var calculateArea = function (height = 50, width = 60) {\n        return width * height;\n      };\n\n      console.log(calculateArea()); //300\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "//ES5\n      var calculateArea = function (height, width) {\n        height = height || 50;\n        width = width || 60;\n\n        return width * height;\n      };\n      console.log(calculateArea()); //300",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1430,
      1009,
      1139,
      1245
    ]
  },
  {
    "id": 1310,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "What are template literals",
    "shortAnswer": "Template literals or template strings are string literals allowing embedded expressions. These are enclosed by the back-tick (`) character instead of double or single quotes. In ES6, this feature e...",
    "detailedAnswer": "Template literals or template strings are string literals allowing embedded expressions. These are enclosed by the back-tick (`) character instead of double or single quotes.\n      In ES6, this feature enables using dynamic expressions as below,\n\n      ```javascript\n      var greeting = `Welcome to JS World, Mr. ${firstName} ${lastName}.`;\n      ```\n\n      In ES5, you need break string like below,\n\n      ```javascript\n      var greeting = 'Welcome to JS World, Mr. ' + firstName + ' ' + lastName.`\n      ```\n\n      **Note:** You can use multi-line strings and string interpolation features with template literals.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var greeting = `Welcome to JS World, Mr. ${firstName} ${lastName}.`;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1305,
      1428,
      1418,
      1325
    ]
  },
  {
    "id": 1311,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "How do you write multi-line strings in template literals",
    "shortAnswer": "In ES5, you would have to use newline escape characters('\\\\n') and concatenation symbols(+) in order to get multi-line strings. Whereas in ES6, You don't need to mention any newline sequence charac...",
    "detailedAnswer": "In ES5, you would have to use newline escape characters('\\\\n') and concatenation symbols(+) in order to get multi-line strings.\n\n      ```javascript\n      console.log(\"This is string sentence 1\\n\" + \"This is string sentence 2\");\n      ```\n\n      Whereas in ES6, You don't need to mention any newline sequence character,\n\n      ```javascript\n      console.log(`This is string sentence\n      'This is string sentence 2`);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(\"This is string sentence 1\\n\" + \"This is string sentence 2\");",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1418,
      1365,
      1316,
      1419
    ]
  },
  {
    "id": 1312,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "What are nesting templates",
    "shortAnswer": "The nesting template is a feature supported within template literals syntax to allow inner backticks inside a placeholder ${ } within the template. For example, the below nesting template is used t...",
    "detailedAnswer": "The nesting template is a feature supported within template literals syntax to allow inner backticks inside a placeholder ${ } within the template. For example, the below nesting template is used to display the icons based on user permissions whereas outer template checks for platform type,\n\n      ```javascript\n      const iconStyles = `icon ${\n        isMobilePlatform()\n          ? \"\"\n          : `icon-${user.isAuthorized ? \"submit\" : \"disabled\"}`\n      }`;\n      ```\n\n      You can write the above use case without nesting template features as well. However, the nesting template feature is more compact and readable.\n\n      ```javascript\n      //Without nesting templates\n      const iconStyles = `icon ${\n        isMobilePlatform()\n          ? \"\"\n          : user.isAuthorized\n          ? \"icon-submit\"\n          : \"icon-disabled\"\n      }`;\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const iconStyles = `icon ${\n        isMobilePlatform()\n          ? \"\"\n          : `icon-${user.isAuthorized ? \"submit\" : \"disabled\"}`\n      }`;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1418,
      1419,
      1306,
      1313
    ]
  },
  {
    "id": 1313,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "What are tagged templates",
    "shortAnswer": "Tagged templates are the advanced form of templates in which tags allow you to parse template literals with a function. The tag function accepts the first parameter as an array of strings and remai...",
    "detailedAnswer": "Tagged templates are the advanced form of templates in which tags allow you to parse template literals with a function. The tag function accepts the first parameter as an array of strings and remaining parameters as expressions. This function can also return manipulated strings based on parameters. Let's see the usage of this tagged template behavior of an IT professional skill set in an organization,\n\n      ```javascript\n      var user1 = \"John\";\n      var skill1 = \"JavaScript\";\n      var experience1 = 15;\n\n      var user2 = \"Kane\";\n      var skill2 = \"JavaScript\";\n      var experience2 = 5;\n\n      function myInfoTag(strings, userExp, experienceExp, skillExp) {\n        var str0 = strings[0]; // \"Mr/Ms. \"\n        var str1 = strings[1]; // \" is a/an \"\n        var str2 = strings[2]; // \"in\"\n\n        var expertiseStr;\n        if (experienceExp > 10) {\n          expertiseStr = \"expert developer\";\n        } else if (skillExp > 5 && skillExp <= 10) {\n          expertiseStr = \"senior developer\";\n        } else {\n          expertiseStr = \"junior developer\";\n        }\n\n        return `${str0}${userExp}${str1}${expertiseStr}${str2}${skillExp}`;\n      }\n\n      var output1 = myInfoTag`Mr/Ms. ${user1} is a/an ${experience1} in ${skill1}`;\n      var output2 = myInfoTag`Mr/Ms. ${user2} is a/an ${experience2} in ${skill2}`;\n\n      console.log(output1); // Mr/Ms. John is a/an expert developer in JavaScript\n      console.log(output2); // Mr/Ms. Kane is a/an junior developer in JavaScript\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var user1 = \"John\";\n      var skill1 = \"JavaScript\";\n      var experience1 = 15;\n\n      var user2 = \"Kane\";\n      var skill2 = \"JavaScript\";\n      var experience2 = 5;\n\n      function myInfoTag(strings, userExp, experienceExp, skillExp) {\n        var str0 = strings[0]; // \"Mr/Ms. \"\n        var str1 = strings[1]; // \" is a/an \"\n        var str2 = strings[2]; // \"in\"\n\n        var expertiseStr;\n        if (experienceExp > 10) {\n          expertiseStr = \"expert developer\";\n        } else if (skillExp > 5 && skillExp <= 10) {\n          expertiseStr = \"senior developer\";\n        } else {\n          expertiseStr = \"junior developer\";\n        }\n\n        return `${str0}${userExp}${str1}${expertiseStr}${str2}${skillExp}`;\n      }\n\n      var output1 = myInfoTag`Mr/Ms. ${user1} is a/an ${experience1} in ${skill1}`;\n      var output2 = myInfoTag`Mr/Ms. ${user2} is a/an ${experience2} in ${skill2}`;\n\n      console.log(output1); // Mr/Ms. John is a/an expert developer in JavaScript\n      console.log(output2); // Mr/Ms. Kane is a/an junior developer in JavaScript",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1365,
      1235,
      1189,
      1439
    ]
  },
  {
    "id": 1314,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are raw strings",
    "shortAnswer": "ES6 provides a raw strings feature using the `String.raw()` method which is used to get the raw string form of template strings. This feature allows you to access the raw strings as they were enter...",
    "detailedAnswer": "ES6 provides a raw strings feature using the `String.raw()` method which is used to get the raw string form of template strings. This feature allows you to access the raw strings as they were entered, without processing escape sequences. For example, the usage would be as below,\n\n      ```javascript\n      var calculationString = String.raw`The sum of numbers is \\n${\n        1 + 2 + 3 + 4\n      }!`;\n      console.log(calculationString); // The sum of numbers is \\n10!\n      ```\n\n      If you don't use raw strings, the newline character sequence will be processed by displaying the output in multiple lines\n\n      ```javascript\n      var calculationString = `The sum of numbers is \\n${1 + 2 + 3 + 4}!`;\n      console.log(calculationString);\n      // The sum of numbers is\n      // 10!\n      ```\n\n      Also, the raw property is available on the first argument to the tag function\n\n      ```javascript\n      function tag(strings) {\n        console.log(strings.raw[0]);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var calculationString = String.raw`The sum of numbers is \\n${\n        1 + 2 + 3 + 4\n      }!`;\n      console.log(calculationString); // The sum of numbers is \\n10!",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1194,
      1273,
      1135,
      1025
    ]
  },
  {
    "id": 1315,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is destructuring assignment",
    "shortAnswer": "The destructuring assignment is a JavaScript expression that makes it possible to unpack values from arrays or properties from objects into distinct variables. Let's get the month values from an ar...",
    "detailedAnswer": "The destructuring assignment is a JavaScript expression that makes it possible to unpack values from arrays or properties from objects into distinct variables.\n      Let's get the month values from an array using destructuring assignment\n\n      ```javascript\n      var [one, two, three] = [\"JAN\", \"FEB\", \"MARCH\"];\n\n      console.log(one); // \"JAN\"\n      console.log(two); // \"FEB\"\n      console.log(three); // \"MARCH\"\n      ```\n\n      and you can get user properties of an object using destructuring assignment,\n\n      ```javascript\n      var { name, age } = { name: \"John\", age: 32 };\n\n      console.log(name); // John\n      console.log(age); // 32\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var [one, two, three] = [\"JAN\", \"FEB\", \"MARCH\"];\n\n      console.log(one); // \"JAN\"\n      console.log(two); // \"FEB\"\n      console.log(three); // \"MARCH\"",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1189,
      1186,
      1306,
      1310
    ]
  },
  {
    "id": 1316,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "What are default values in destructuring assignment",
    "shortAnswer": "A variable can be assigned a default value when the value unpacked from the array or object is undefined during destructuring assignment. It helps to avoid setting default values separately for eac...",
    "detailedAnswer": "A variable can be assigned a default value when the value unpacked from the array or object is undefined during destructuring assignment. It helps to avoid setting default values separately for each assignment. Let's take an example for both arrays and object use cases,\n\n      **Arrays destructuring:**\n\n      ```javascript\n      var x, y, z;\n\n      [x = 2, y = 4, z = 6] = [10];\n      console.log(x); // 10\n      console.log(y); // 4\n      console.log(z); // 6\n      ```\n\n      **Objects destructuring:**\n\n      ```javascript\n      var { x = 2, y = 4, z = 6 } = { x: 10 };\n\n      console.log(x); // 10\n      console.log(y); // 4\n      console.log(z); // 6\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var x, y, z;\n\n      [x = 2, y = 4, z = 6] = [10];\n      console.log(x); // 10\n      console.log(y); // 4\n      console.log(z); // 6",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1306,
      1187,
      1311,
      1186
    ]
  },
  {
    "id": 1317,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "How do you swap variables in destructuring assignment",
    "shortAnswer": "If you don't use destructuring assignment, swapping two values requires a temporary variable. Whereas using a destructuring feature, two variable values can be swapped in one destructuring expressi...",
    "detailedAnswer": "If you don't use destructuring assignment, swapping two values requires a temporary variable. Whereas using a destructuring feature, two variable values can be swapped in one destructuring expression. Let's swap two number variables in array destructuring assignment,\n\n      ```javascript\n      var x = 10,\n        y = 20;\n\n      [x, y] = [y, x];\n      console.log(x); // 20\n      console.log(y); // 10\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var x = 10,\n        y = 20;\n\n      [x, y] = [y, x];\n      console.log(x); // 20\n      console.log(y); // 10",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1020,
      1014,
      1441,
      1041
    ]
  },
  {
    "id": 1318,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are enhanced object literals",
    "shortAnswer": "Object literals make it easy to quickly create objects with properties inside the curly braces. For example, it provides shorter syntax for common object property definition as below. **[⬆ Back to ...",
    "detailedAnswer": "Object literals make it easy to quickly create objects with properties inside the curly braces. For example, it provides shorter syntax for common object property definition as below.\n\n      ```javascript\n      //ES6\n      var x = 10,\n        y = 20;\n      obj = { x, y };\n      console.log(obj); // {x: 10, y:20}\n      //ES5\n      var x = 10,\n        y = 20;\n      obj = { x: x, y: y };\n      console.log(obj); // {x: 10, y:20}\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "//ES6\n      var x = 10,\n        y = 20;\n      obj = { x, y };\n      console.log(obj); // {x: 10, y:20}\n      //ES5\n      var x = 10,\n        y = 20;\n      obj = { x: x, y: y };\n      console.log(obj); // {x: 10, y:20}",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1259,
      1124,
      1233,
      1126
    ]
  },
  {
    "id": 1319,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are dynamic imports",
    "shortAnswer": "The dynamic imports using `import()` function syntax allows us to load modules on demand by using promises or the async/await syntax. Currently this feature is in [stage4 proposal](https://github.c...",
    "detailedAnswer": "The dynamic imports using `import()` function syntax allows us to load modules on demand by using promises or the async/await syntax. Currently this feature is in [stage4 proposal](https://github.com/tc39/proposal-dynamic-import). The main advantage of dynamic imports is reduction of our bundle's sizes, the size/payload response of our requests and overall improvements in the user experience.\n      The syntax of dynamic imports would be as below,\n\n      ```javascript\n      import(\"./Module\").then((Module) => Module.method());\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "import(\"./Module\").then((Module) => Module.method());",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1357,
      1379,
      1408,
      1443
    ]
  },
  {
    "id": 1320,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the use cases for dynamic imports",
    "shortAnswer": "Below are some of the use cases of using dynamic imports over static imports, 1. Import a module on-demand or conditionally. For example, if you want to load a polyfill on legacy browser 2. Compute...",
    "detailedAnswer": "Below are some of the use cases of using dynamic imports over static imports,\n\n      1. Import a module on-demand or conditionally. For example, if you want to load a polyfill on legacy browser\n\n         ```javascript\n         if (isLegacyBrowser()) {\n             import(···)\n             .then(···);\n         }\n         ```\n\n      2. Compute the module specifier at runtime. For example, you can use it for internationalization.\n\n         ```javascript\n         import(`messages_${getLocale()}.js`).then(···);\n         ```\n\n      3. Import a module from within a regular script instead a module.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "if (isLegacyBrowser()) {\n             import(···)\n             .then(···);\n         }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1280,
      1155,
      1172,
      1214
    ]
  },
  {
    "id": 1321,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are typed arrays",
    "shortAnswer": "Typed arrays are array-like objects from ECMAScript 6 API for handling binary data. JavaScript provides 12 Typed array types, 1. Int8Array: An array of 8-bit signed integers 2. Uint8Array: An array...",
    "detailedAnswer": "Typed arrays are array-like objects from ECMAScript 6 API for handling binary data. JavaScript provides 12 Typed array types,\n\n      1. Int8Array: An array of 8-bit signed integers\n      2. Uint8Array: An array of 8-bit unsigned integers\n      3. Uint8ClampedArray: An array of 8-bit unsigned integers clamped to 0-255\n      4. Int16Array: An array of 16-bit signed integers\n      5. Uint16Array: An array of 16-bit unsigned integers\n      6. Int32Array: An array of 32-bit signed integers\n      7. Uint32Array: An array of 32-bit unsigned integers\n      8. BigInt64Array: An array of 64-bit signed BigInts\n      9. BigUint64Array: An array of 64-bit unsigned BigInts\n      10. Float16Array: An array of 16-bit floating point numbers\n      11. Float32Array: An array of 32-bit floating point numbers\n      12. Float64Array: An array of 64-bit floating point numbers\n\n      For example, you can create an array of 8-bit signed integers as below\n\n      ```javascript\n      const a = new Int8Array();\n      // You can pre-allocate n bytes\n      const bytes = 1024;\n      const a = new Int8Array(bytes);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const a = new Int8Array();\n      // You can pre-allocate n bytes\n      const bytes = 1024;\n      const a = new Int8Array(bytes);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1184,
      1009,
      1269,
      1472
    ]
  },
  {
    "id": 1322,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the advantages of module loaders",
    "shortAnswer": "The module loaders provides the below features, 1. Dynamic loading 2. State isolation",
    "detailedAnswer": "The module loaders provides the below features,\n\n      1. Dynamic loading\n      2. State isolation\n      3. Global namespace isolation\n      4. Compilation hooks\n      5. Nested virtualization\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1435,
      1455,
      1470,
      1370
    ]
  },
  {
    "id": 1323,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is collation",
    "shortAnswer": "Collation is used for sorting a set of strings and searching within a set of strings. It is parameterized by locale and aware of Unicode. Let's take comparison and sorting features, 1. **Comparison...",
    "detailedAnswer": "Collation is used for sorting a set of strings and searching within a set of strings. It is parameterized by locale and aware of Unicode. Let's take comparison and sorting features,\n\n      1. **Comparison:**\n\n      ```javascript\n      var list = [\"ä\", \"a\", \"z\"]; // In German,  \"ä\" sorts with \"a\" Whereas in Swedish, \"ä\" sorts after \"z\"\n      var l10nDE = new Intl.Collator(\"de\");\n      var l10nSV = new Intl.Collator(\"sv\");\n      console.log(l10nDE.compare(\"ä\", \"z\") === -1); // true\n      console.log(l10nSV.compare(\"ä\", \"z\") === +1); // true\n      ```\n\n      2. **Sorting:**\n\n      ```javascript\n      var list = [\"ä\", \"a\", \"z\"]; // In German,  \"ä\" sorts with \"a\" Whereas in Swedish, \"ä\" sorts after \"z\"\n      var l10nDE = new Intl.Collator(\"de\");\n      var l10nSV = new Intl.Collator(\"sv\");\n      console.log(list.sort(l10nDE.compare)); // [ \"a\", \"ä\", \"z\" ]\n      console.log(list.sort(l10nSV.compare)); // [ \"a\", \"z\", \"ä\" ]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var list = [\"ä\", \"a\", \"z\"]; // In German,  \"ä\" sorts with \"a\" Whereas in Swedish, \"ä\" sorts after \"z\"\n      var l10nDE = new Intl.Collator(\"de\");\n      var l10nSV = new Intl.Collator(\"sv\");\n      console.log(l10nDE.compare(\"ä\", \"z\") === -1); // true\n      console.log(l10nSV.compare(\"ä\", \"z\") === +1); // true",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1099,
      1116,
      1074,
      1132
    ]
  },
  {
    "id": 1324,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is for...of statement",
    "shortAnswer": "The for...of statement creates a loop iterating over iterable objects or elements such as built-in String, Array, Array-like objects (like arguments or NodeList), TypedArray, Map, Set, and user-def...",
    "detailedAnswer": "The for...of statement creates a loop iterating over iterable objects or elements such as built-in String, Array, Array-like objects (like arguments or NodeList), TypedArray, Map, Set, and user-defined iterables. The basic usage of for...of statement on arrays would be as below,\n\n      ```javascript\n      let arrayIterable = [10, 20, 30, 40, 50];\n\n      for (let value of arrayIterable) {\n        value++;\n        console.log(value); // 11 21 31 41 51\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let arrayIterable = [10, 20, 30, 40, 50];\n\n      for (let value of arrayIterable) {\n        value++;\n        console.log(value); // 11 21 31 41 51\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1378,
      1003,
      1025,
      1115
    ]
  },
  {
    "id": 1325,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is the output of below spread operator array",
    "shortAnswer": "The output of the array is ['J', 'o', 'h', 'n', ' ', 'R', 'e', 's', 'i', 'g'] **Explanation:** The string is an iterable type and the spread operator within an array maps every character of an iter...",
    "detailedAnswer": "```javascript\n      [...\"John Resig\"];\n      ```\n\n      The output of the array is ['J', 'o', 'h', 'n', ' ', 'R', 'e', 's', 'i', 'g']\n\n      **Explanation:** The string is an iterable type and the spread operator within an array maps every character of an iterable to one element. Hence, each character of a string becomes an element within an Array.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "[...\"John Resig\"];",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1235,
      1305,
      1420,
      1189
    ]
  },
  {
    "id": 1326,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "Is PostMessage secure",
    "shortAnswer": "Yes, postMessages can be considered very secure as long as the programmer/developer is careful about checking the origin and source of an arriving message. But if you try to send/receive a message ...",
    "detailedAnswer": "Yes, postMessages can be considered very secure as long as the programmer/developer is careful about checking the origin and source of an arriving message. But if you try to send/receive a message without verifying its source will create cross-site scripting attacks.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1024,
      1078,
      1049,
      1358
    ]
  },
  {
    "id": 1327,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the problems with postmessage target origin as wildcard",
    "shortAnswer": "The second argument of postMessage method specifies which origin is allowed to receive the message. If you use the wildcard “\\*” as an argument then any origin is allowed to receive the message. In...",
    "detailedAnswer": "The second argument of postMessage method specifies which origin is allowed to receive the message. If you use the wildcard “\\*” as an argument then any origin is allowed to receive the message. In this case, there is no way for the sender window to know if the target window is at the target origin when sending the message. If the target window has been navigated to another origin, the other origin would receive the data. Hence, this may lead to XSS vulnerabilities.\n\n      ```javascript\n      targetWindow.postMessage(message, \"*\");\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "targetWindow.postMessage(message, \"*\");",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1044,
      1034,
      1050,
      1328
    ]
  },
  {
    "id": 1328,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "How do you avoid receiving postMessages from attackers",
    "shortAnswer": "Since the listener listens for any message, an attacker can trick the application by sending a message from the attacker’s origin, which gives an impression that the receiver received the message f...",
    "detailedAnswer": "Since the listener listens for any message, an attacker can trick the application by sending a message from the attacker’s origin, which gives an impression that the receiver received the message from the actual sender’s window. You can avoid this issue by validating the origin of the message on the receiver's end using the “message.origin” attribute.\n\n      For example, let's check the sender's origin [http://www.some-sender.com](http://www.some-sender.com) on receiver side [www.some-receiver.com](www.some-receiver.com),\n\n      ```javascript\n      //Listener on http://www.some-receiver.com/\n      window.addEventListener(\"message\", function(message){\n          if(/^http://www\\.some-sender\\.com$/.test(message.origin)){\n               console.log('You received the data from valid sender', message.data);\n         }\n      });\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "//Listener on http://www.some-receiver.com/\n      window.addEventListener(\"message\", function(message){\n          if(/^http://www\\.some-sender\\.com$/.test(message.origin)){\n               console.log('You received the data from valid sender', message.data);\n         }\n      });",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1150,
      1046,
      1044,
      1296
    ]
  },
  {
    "id": 1329,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "Can I avoid using postMessages completely",
    "shortAnswer": "You cannot avoid using postMessages completely(or 100%). Even though your application doesn’t use postMessage considering the risks, a lot of third party scripts use postMessage to communicate with...",
    "detailedAnswer": "You cannot avoid using postMessages completely(or 100%). Even though your application doesn’t use postMessage considering the risks, a lot of third party scripts use postMessage to communicate with the third party service. So your application might be using postMessage without your knowledge.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1017,
      1015,
      1021,
      1081
    ]
  },
  {
    "id": 1330,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "Is postMessages synchronous",
    "shortAnswer": "The postMessages are synchronous in IE8 browser but they are asynchronous in IE9 and all other modern browsers (i.e, IE9+, Firefox, Chrome, Safari).Due to this asynchronous behaviour, we use a call...",
    "detailedAnswer": "The postMessages are synchronous in IE8 browser but they are asynchronous in IE9 and all other modern browsers (i.e, IE9+, Firefox, Chrome, Safari).Due to this asynchronous behaviour, we use a callback mechanism when the postMessage is returned.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1044,
      1033,
      1039,
      1034
    ]
  },
  {
    "id": 1331,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What paradigm is Javascript",
    "shortAnswer": "JavaScript is a multi-paradigm language, supporting imperative/procedural programming, Object-Oriented Programming and functional programming. JavaScript supports Object-Oriented Programming with p...",
    "detailedAnswer": "JavaScript is a multi-paradigm language, supporting imperative/procedural programming, Object-Oriented Programming and functional programming. JavaScript supports Object-Oriented Programming with prototypical inheritance.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1170,
      1223,
      1440,
      1422
    ]
  },
  {
    "id": 1332,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between internal and external javascript",
    "shortAnswer": "**Internal JavaScript:** It is the source code within the script tag. **External JavaScript:** The source code is stored in an external file(stored with .js extension) and referred with in the tag....",
    "detailedAnswer": "**Internal JavaScript:** It is the source code within the script tag.\n      **External JavaScript:** The source code is stored in an external file(stored with .js extension) and referred with in the tag.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1378,
      1169,
      1073,
      1005
    ]
  },
  {
    "id": 1333,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Is JavaScript faster than server side script",
    "shortAnswer": "Yes, JavaScript is faster than server side scripts. Because JavaScript is a client-side script it does not require any web server’s help for its computation or calculation. So JavaScript is always ...",
    "detailedAnswer": "Yes, JavaScript is faster than server side scripts. Because JavaScript is a client-side script it does not require any web server’s help for its computation or calculation. So JavaScript is always faster than any server-side script like ASP, PHP, etc.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1376,
      1345,
      1336,
      1272
    ]
  },
  {
    "id": 1334,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you get the status of a checkbox",
    "shortAnswer": "You can apply the `checked` property on the selected checkbox in the DOM. If the value is `true` it means the checkbox is checked, otherwise it is unchecked. For example, the below HTML checkbox el...",
    "detailedAnswer": "You can apply the `checked` property on the selected checkbox in the DOM. If the value is `true` it means the checkbox is checked, otherwise it is unchecked. For example, the below HTML checkbox element can be access using javascript as below:\n\n      ```html\n      <input type=\"checkbox\" id=\"checkboxname\" value=\"Agree\" />\n      Agree the conditions\n      <br />\n      ```\n\n      ```javascript\n      console.log(document.getElementById(‘checkboxname’).checked); // true or false\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n      <input type=\"checkbox\" id=\"checkboxname\" value=\"Agree\" />\n      Agree the conditions\n      <br />",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1376,
      1266,
      1162,
      1224
    ]
  },
  {
    "id": 1335,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of double tilde operator",
    "shortAnswer": "The double tilde operator(~~) is known as double NOT bitwise operator. This operator is a slightly quicker substitute for Math.floor(). **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The double tilde operator(~~) is known as double NOT bitwise operator. This operator is a slightly quicker substitute for Math.floor().\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1188,
      1370,
      1074,
      1076
    ]
  },
  {
    "id": 1336,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you convert character to ASCII code",
    "shortAnswer": "You can use the `String.prototype.charCodeAt()` method to convert string characters to ASCII numbers. For example, let's find ASCII code for the first letter of 'ABC' string, Whereas `String.fromCh...",
    "detailedAnswer": "You can use the `String.prototype.charCodeAt()` method to convert string characters to ASCII numbers. For example, let's find ASCII code for the first letter of 'ABC' string,\n\n      ```javascript\n      \"ABC\".charCodeAt(0); // returns 65\n      ```\n\n      Whereas `String.fromCharCode()` method converts numbers to equal ASCII characters.\n\n      ```javascript\n      String.fromCharCode(65, 66, 67); // returns 'ABC'\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "\"ABC\".charCodeAt(0); // returns 65",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1214,
      1406,
      1109,
      1070
    ]
  },
  {
    "id": 1337,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is ArrayBuffer",
    "shortAnswer": "An ArrayBuffer object is used to represent a generic, fixed-length raw binary data buffer. You can create it as below, To manipulate an ArrayBuffer, we need to use a “view” object. **[⬆ Back to Top...",
    "detailedAnswer": "An ArrayBuffer object is used to represent a generic, fixed-length raw binary data buffer. You can create it as below,\n\n      ```javascript\n      let buffer = new ArrayBuffer(16); // create a buffer of length 16\n      alert(buffer.byteLength); // 16\n      ```\n\n      To manipulate an ArrayBuffer, we need to use a “view” object.\n\n      ```javascript\n      //Create a DataView referring to the buffer\n      let view = new DataView(buffer);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let buffer = new ArrayBuffer(16); // create a buffer of length 16\n      alert(buffer.byteLength); // 16",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1332,
      1188,
      1427,
      1298
    ]
  },
  {
    "id": 1338,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the output of below string expression",
    "shortAnswer": "The output of the above expression is \"W\". **Explanation:** The bracket notation with specific index on a string returns the character at a specific location. Hence, it returns the character \"W\" of...",
    "detailedAnswer": "```javascript\n      console.log(\"Welcome to JS world\"[0]);\n      ```\n\n      The output of the above expression is \"W\".\n      **Explanation:** The bracket notation with specific index on a string returns the character at a specific location. Hence, it returns the character \"W\" of the string. Since this is not supported in IE7 and below versions, you may need to use the .charAt() method to get the desired result.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(\"Welcome to JS world\"[0]);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1164,
      1286,
      1370,
      1368
    ]
  },
  {
    "id": 1339,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the purpose of Error object",
    "shortAnswer": "The Error constructor creates an error object and the instances of error objects are thrown when runtime errors occur. The Error object can also be used as a base object for user-defined exceptions...",
    "detailedAnswer": "The Error constructor creates an error object and the instances of error objects are thrown when runtime errors occur. The Error object can also be used as a base object for user-defined exceptions. The syntax of error object would be as below,\n\n      ```javascript\n      new Error([message[, fileName[, lineNumber]]])\n      ```\n\n      You can throw user defined exceptions or errors using Error object in try...catch block as below,\n\n      ```javascript\n      try {\n        if (withdraw > balance)\n          throw new Error(\"Oops! You don't have enough balance\");\n      } catch (e) {\n        console.log(e.name + \": \" + e.message);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "new Error([message[, fileName[, lineNumber]]])",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1199,
      1001,
      1202,
      1198
    ]
  },
  {
    "id": 1340,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the purpose of EvalError object",
    "shortAnswer": "The EvalError object indicates an error regarding the global `eval()` function. Even though this exception is not thrown by JavaScript anymore, the EvalError object remains for compatibility. The s...",
    "detailedAnswer": "The EvalError object indicates an error regarding the global `eval()` function. Even though this exception is not thrown by JavaScript anymore, the EvalError object remains for compatibility. The syntax of this expression would be as below,\n\n      ```javascript\n      new EvalError([message[, fileName[, lineNumber]]])\n      ```\n\n      You can throw EvalError with in try...catch block as below,\n\n      ```javascript\n      try {\n        throw new EvalError('Eval function error', 'someFile.js', 100);\n      } catch (e) {\n        console.log(e.message, e.name, e.fileName);              // \"Eval function error\", \"EvalError\", \"someFile.js\"\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "new EvalError([message[, fileName[, lineNumber]]])",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1416,
      1190,
      1227,
      1203
    ]
  },
  {
    "id": 1341,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the list of cases error thrown from non-strict mode to strict mode",
    "shortAnswer": "When you apply 'use strict'; syntax, some of the below cases will throw a SyntaxError before executing the script 1. When you use Octal syntax 2. Using `with` statement",
    "detailedAnswer": "When you apply 'use strict'; syntax, some of the below cases will throw a SyntaxError before executing the script\n\n      1. When you use Octal syntax\n\n      ```javascript\n      var n = 022;\n      ```\n\n      2. Using `with` statement\n      3. When you use delete operator on a variable name\n      4. Using eval or arguments as variable or function argument name\n      5. When you use newly reserved keywords\n      6. When you declare a function in a block and access it from outside of the block\n\n      ```javascript\n      if (someCondition) {\n        function f() {}\n      }\n      f(); // ReferenceError: f is not defined\n      ```\n\n      Hence, the errors from above cases are helpful to avoid errors in development/production environments.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var n = 022;",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1016,
      1071,
      1215,
      1014
    ]
  },
  {
    "id": 1342,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "Do all objects have prototypes",
    "shortAnswer": "No. All objects have prototypes except two exceptions: *  **Object.prototype** itself — This is the base object in the prototype chain, and **its prototype is** `null`. *   **Objects created with**...",
    "detailedAnswer": "No. All objects have prototypes except two exceptions:\n      *  **Object.prototype** itself — This is the base object in the prototype chain, and **its prototype is** `null`.\n      *   **Objects created with** `**Object.create(null)**` — These are deliberately created with **no prototype**, so they don’t inherit from `Object.prototype`.\n\n      All other standard objects do have a prototype.  \n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1460,
      1203,
      1001,
      1196
    ]
  },
  {
    "id": 1343,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between a parameter and an argument",
    "shortAnswer": "Parameter is the variable name of a function definition whereas an argument represents the value given to a function when it is invoked. Let's explain this with a simple function **[⬆ Back to Top](...",
    "detailedAnswer": "Parameter is the variable name of a function definition whereas an argument represents the value given to a function when it is invoked. Let's explain this with a simple function\n\n      ```javascript\n      function myFunction(parameter1, parameter2, parameter3) {\n        console.log(arguments[0]); // \"argument1\"\n        console.log(arguments[1]); // \"argument2\"\n        console.log(arguments[2]); // \"argument3\"\n      }\n      myFunction(\"argument1\", \"argument2\", \"argument3\");\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function myFunction(parameter1, parameter2, parameter3) {\n        console.log(arguments[0]); // \"argument1\"\n        console.log(arguments[1]); // \"argument2\"\n        console.log(arguments[2]); // \"argument3\"\n      }\n      myFunction(\"argument1\", \"argument2\", \"argument3\");",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1080,
      1332,
      1414,
      1279
    ]
  },
  {
    "id": 1344,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of some method in arrays",
    "shortAnswer": "The some() method is used to test whether at least one element in the array passes the test implemented by the provided function. The method returns a boolean value. Let's take an example to test f...",
    "detailedAnswer": "The some() method is used to test whether at least one element in the array passes the test implemented by the provided function. The method returns a boolean value. Let's take an example to test for any odd elements,\n\n      ```javascript\n      var array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n\n      var odd = (element) => element % 2 !== 0;\n\n      console.log(array.some(odd)); // true (the odd element exists)\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var array = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];\n\n      var odd = (element) => element % 2 !== 0;\n\n      console.log(array.some(odd)); // true (the odd element exists)",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1007,
      1279,
      1320,
      1297
    ]
  },
  {
    "id": 1345,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you combine two or more arrays",
    "shortAnswer": "The concat() method is used to join two or more arrays by returning a new array containing all the elements. The syntax would be as below, Let's take an example of array's concatenation with veggie...",
    "detailedAnswer": "The concat() method is used to join two or more arrays by returning a new array containing all the elements. The syntax would be as below,\n\n      ```javascript\n      array1.concat(array2, array3, ..., arrayX)\n      ```\n\n      Let's take an example of array's concatenation with veggies and fruits arrays,\n\n      ```javascript\n      var veggies = [\"Tomato\", \"Carrot\", \"Cabbage\"];\n      var fruits = [\"Apple\", \"Orange\", \"Pears\"];\n      var veggiesAndFruits = veggies.concat(fruits);\n      console.log(veggiesAndFruits); // Tomato, Carrot, Cabbage, Apple, Orange, Pears\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "array1.concat(array2, array3, ..., arrayX)",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1422,
      1293,
      1309,
      1350
    ]
  },
  {
    "id": 1346,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between Shallow and Deep copy",
    "shortAnswer": "There are two ways to copy an object, **Shallow Copy:** Shallow copy is a bitwise copy of an object. A new object is created that has an exact copy of the values in the original object. If any of t...",
    "detailedAnswer": "There are two ways to copy an object,\n\n      **Shallow Copy:**\n      Shallow copy is a bitwise copy of an object. A new object is created that has an exact copy of the values in the original object. If any of the fields of the object are references to other objects, just the reference addresses are copied i.e., only the memory address is copied.\n\n      **Example**\n\n      ```javascript\n      var empDetails = {\n        name: \"John\",\n        age: 25,\n        expertise: \"Software Developer\",\n      };\n      ```\n\n      to create a duplicate\n\n      ```javascript\n      var empDetailsShallowCopy = empDetails; //Shallow copying!\n      ```\n\n      if we change some property value in the duplicate one like this:\n\n      ```javascript\n      empDetailsShallowCopy.name = \"Johnson\";\n      ```\n\n      The above statement will also change the name of `empDetails`, since we have a shallow copy. That means we're losing the original data as well.\n\n      **Deep copy:**\n      A deep copy copies all fields, and makes copies of dynamically allocated memory pointed to by the fields. A deep copy occurs when an object is copied along with the objects to which it refers.\n\n      **Example**\n\n      ```javascript\n      var empDetails = {\n        name: \"John\",\n        age: 25,\n        expertise: \"Software Developer\",\n      };\n      ```\n\n      Create a deep copy by using the properties from the original object into new variable\n\n      ```javascript\n      var empDetailsDeepCopy = {\n        name: empDetails.name,\n        age: empDetails.age,\n        expertise: empDetails.expertise,\n      };\n      ```\n\n      Now if you change `empDetailsDeepCopy.name`, it will only affect `empDetailsDeepCopy` & not `empDetails`\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var empDetails = {\n        name: \"John\",\n        age: 25,\n        expertise: \"Software Developer\",\n      };",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1347,
      1105,
      1157,
      1084
    ]
  },
  {
    "id": 1347,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you create specific number of copies of a string",
    "shortAnswer": "The `repeat()` method is used to construct and return a new string which contains the specified number of copies of the string on which it was called, concatenated together. Remember that this meth...",
    "detailedAnswer": "The `repeat()` method is used to construct and return a new string which contains the specified number of copies of the string on which it was called, concatenated together. Remember that this method has been added to the ECMAScript 2015 specification.\n      Let's take an example of Hello string to repeat it 4 times,\n\n      ```javascript\n      \"Hello\".repeat(4); // 'HelloHelloHelloHello'\n      ```",
    "codeExample": "\"Hello\".repeat(4); // 'HelloHelloHelloHello'",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1378,
      1304,
      1286,
      1343
    ]
  },
  {
    "id": 1348,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you return all matching strings against a regular expression",
    "shortAnswer": "The `matchAll()` method can be used to return an iterator of all results matching a string against a regular expression. For example, the below example returns an array of matching string results a...",
    "detailedAnswer": "The `matchAll()` method can be used to return an iterator of all results matching a string against a regular expression. For example, the below example returns an array of matching string results against a regular expression,\n\n      ```javascript\n      let regexp = /Hello(\\d?)/g;\n      let greeting = \"Hello1Hello2Hello3\";\n\n      let greetingList = [...greeting.matchAll(regexp)];\n\n      console.log(greetingList[0][0]); //Hello1\n      console.log(greetingList[1][0]); //Hello2\n      console.log(greetingList[2][0]); //Hello3\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let regexp = /Hello(\\d?)/g;\n      let greeting = \"Hello1Hello2Hello3\";\n\n      let greetingList = [...greeting.matchAll(regexp)];\n\n      console.log(greetingList[0][0]); //Hello1\n      console.log(greetingList[1][0]); //Hello2\n      console.log(greetingList[2][0]); //Hello3",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1269,
      1003,
      1114,
      1309
    ]
  },
  {
    "id": 1349,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you trim a string at the beginning or ending",
    "shortAnswer": "The `trim` method of string prototype is used to trim on both sides of a string. But if you want to trim especially at the beginning or ending of the string then you can use `trimStart/trimLeft` an...",
    "detailedAnswer": "The `trim` method of string prototype is used to trim on both sides of a string. But if you want to trim especially at the beginning or ending of the string then you can use `trimStart/trimLeft` and `trimEnd/trimRight` methods. Let's see an example of these methods on a greeting message,\n\n      ```javascript\n      var greeting = \"   Hello, Goodmorning!   \";\n\n      console.log(greeting); // \"   Hello, Goodmorning!   \"\n      console.log(greeting.trimStart()); // \"Hello, Goodmorning!   \"\n      console.log(greeting.trimLeft()); // \"Hello, Goodmorning!   \"\n\n      console.log(greeting.trimEnd()); // \"   Hello, Goodmorning!\"\n      console.log(greeting.trimRight()); // \"   Hello, Goodmorning!\"\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var greeting = \"   Hello, Goodmorning!   \";\n\n      console.log(greeting); // \"   Hello, Goodmorning!   \"\n      console.log(greeting.trimStart()); // \"Hello, Goodmorning!   \"\n      console.log(greeting.trimLeft()); // \"Hello, Goodmorning!   \"\n\n      console.log(greeting.trimEnd()); // \"   Hello, Goodmorning!\"\n      console.log(greeting.trimRight()); // \"   Hello, Goodmorning!\"",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1287,
      1245,
      1105,
      1170
    ]
  },
  {
    "id": 1350,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the output of below console statement with unary operator",
    "shortAnswer": "Let's take console statement with unary operator as given below, The output of the above console log statement returns NaN. Because the element is prefixed by the unary operator and the JavaScript ...",
    "detailedAnswer": "Let's take console statement with unary operator as given below,\n\n      ```javascript\n      console.log(+\"Hello\"); // NaN\n      ```\n\n      The output of the above console log statement returns NaN. Because the element is prefixed by the unary operator and the JavaScript interpreter will try to convert that element into a number type. Since the conversion fails, the value of the statement results in NaN value.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(+\"Hello\"); // NaN",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1349,
      1449,
      1454,
      1379
    ]
  },
  {
    "id": 1351,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "Does javascript uses mixins",
    "shortAnswer": "JavaScript does not have built-in support for mixins as a formal language feature. However, developers commonly implement mixins using various patterns to enable code reuse and composition. A mixin...",
    "detailedAnswer": "JavaScript does not have built-in support for mixins as a formal language feature. However, developers commonly implement mixins using various patterns to enable code reuse and composition.\n\n      A mixin is a way to add reusable functionality from one or more objects into a class or another object, without using classical inheritance. It promotes object composition by combining behaviors or properties from different sources into a single destination.",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1203,
      1092,
      1177,
      1207
    ]
  },
  {
    "id": 1352,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "Mixin Example using Object composition",
    "shortAnswer": "Refer to the detailed explanation for a full breakdown of this JavaScript concept.",
    "detailedAnswer": "```javascript\n      // Define a mixin\n      const canEat = {\n        eat() {\n          console.log(\"Eating...\");\n        }\n      };\n\n      const canWalk = {\n        walk() {\n          console.log(\"Walking...\");\n        }\n      };\n\n      const canRead = {\n        read() {\n          console.log(\"Reading...\");\n        }\n      };\n\n      // Create a class\n      class Person {\n        constructor(name) {\n          this.name = name;\n        }\n      }\n\n      // Apply mixins\n      Object.assign(Person.prototype, canEat, canWalk, canRead);\n\n      // Use it\n      const person = new Person(\"Sudheer\");\n      person.eat();  // Output: Eating...\n      person.walk(); // Output: Walking...\n      person.read(); // Output: Reading...\n      ```",
    "codeExample": "// Define a mixin\n      const canEat = {\n        eat() {\n          console.log(\"Eating...\");\n        }\n      };\n\n      const canWalk = {\n        walk() {\n          console.log(\"Walking...\");\n        }\n      };\n\n      const canRead = {\n        read() {\n          console.log(\"Reading...\");\n        }\n      };\n\n      // Create a class\n      class Person {\n        constructor(name) {\n          this.name = name;\n        }\n      }\n\n      // Apply mixins\n      Object.assign(Person.prototype, canEat, canWalk, canRead);\n\n      // Use it\n      const person = new Person(\"Sudheer\");\n      person.eat();  // Output: Eating...\n      person.walk(); // Output: Walking...\n      person.read(); // Output: Reading...",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1092,
      1190,
      1282,
      1229
    ]
  },
  {
    "id": 1353,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Benefits",
    "shortAnswer": "- Avoids deep inheritance hierarchies - Encourages composition over inheritance - Promotes reusable and modular code",
    "detailedAnswer": "- Avoids deep inheritance hierarchies\n      - Encourages composition over inheritance\n      - Promotes reusable and modular code\n  \n      Modern JavaScript favors mixin alternatives like composition, delegation, higher-order functions, and class mixins to promote reusable and modular code. Libraries like Lodash offer utilities for object composition, while frameworks like Vue.js provide built-in mixin features to promote reusable and modular code.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1145,
      1468,
      1172,
      1104
    ]
  },
  {
    "id": 1354,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is a thunk function",
    "shortAnswer": "A thunk is just a function which delays the evaluation of the value. It doesn’t take any arguments but gives the value whenever you invoke the thunk. i.e, It is used not to execute now but it will ...",
    "detailedAnswer": "A thunk is just a function which delays the evaluation of the value. It doesn’t take any arguments but gives the value whenever you invoke the thunk. i.e, It is used not to execute now but it will be sometime in the future. Let's take a synchronous example,\n\n      ```javascript\n      const add = (x, y) => x + y;\n\n      const thunk = () => add(2, 3);\n\n      thunk(); // 5\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const add = (x, y) => x + y;\n\n      const thunk = () => add(2, 3);\n\n      thunk(); // 5",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1023,
      1445,
      1067,
      1018
    ]
  },
  {
    "id": 1355,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "What are asynchronous thunks",
    "shortAnswer": "The asynchronous thunks are useful to make network requests. Let's see an example of network requests, The `getData` function won't be called immediately but it will be invoked only when the data i...",
    "detailedAnswer": "The asynchronous thunks are useful to make network requests. Let's see an example of network requests,\n\n      ```javascript\n      function fetchData(fn) {\n        fetch(\"https://jsonplaceholder.typicode.com/todos/1\")\n          .then((response) => response.json())\n          .then((json) => fn(json));\n      }\n\n      const asyncThunk = function () {\n        return fetchData(function getData(data) {\n          console.log(data);\n        });\n      };\n\n      asyncThunk();\n      ```\n\n      The `getData` function won't be called immediately but it will be invoked only when the data is available from API endpoint. The setTimeout function is also used to make our code asynchronous. The best real time example is redux state management library which uses the asynchronous thunks to delay the actions to dispatch.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function fetchData(fn) {\n        fetch(\"https://jsonplaceholder.typicode.com/todos/1\")\n          .then((response) => response.json())\n          .then((json) => fn(json));\n      }\n\n      const asyncThunk = function () {\n        return fetchData(function getData(data) {\n          console.log(data);\n        });\n      };\n\n      asyncThunk();",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1119,
      1108,
      1432,
      1390
    ]
  },
  {
    "id": 1356,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is the output of below function calls",
    "shortAnswer": "**Code snippet:** **Output:** The output is 40 and NaN. Remember that diameter is a regular function, whereas the value of perimeter is an arrow function. The `this` keyword of a regular function(i...",
    "detailedAnswer": "**Code snippet:**\n\n      ```javascript\n      const circle = {\n        radius: 20,\n        diameter() {\n          return this.radius * 2;\n        },\n        perimeter: () => 2 * Math.PI * this?.radius,\n      };\n      ```\n\n      ```javascript\n      console.log(circle.diameter());\n      console.log(circle.perimeter());\n      ```\n\n      **Output:**\n\n      The output is 40 and NaN. Remember that diameter is a regular function, whereas the value of perimeter is an arrow function. The `this` keyword of a regular function(i.e, diameter) refers to the surrounding scope which is a class(i.e, Shape object). Whereas this keyword of perimeter function refers to the surrounding scope which is a window object. Since there is no radius property on window objects it returns an undefined value and the multiple of number value returns NaN value.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const circle = {\n        radius: 20,\n        diameter() {\n          return this.radius * 2;\n        },\n        perimeter: () => 2 * Math.PI * this?.radius,\n      };",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1151,
      1474,
      1021,
      1028
    ]
  },
  {
    "id": 1357,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "How to remove all line breaks from a string",
    "shortAnswer": "The easiest approach is using regular expressions to detect and replace newlines in the string. In this case, we use replace function along with string to replace with, which in our case is an empt...",
    "detailedAnswer": "The easiest approach is using regular expressions to detect and replace newlines in the string. In this case, we use replace function along with string to replace with, which in our case is an empty string.\n\n      ```javascript\n      function remove_linebreaks( var message ) {\n          return message.replace( /[\\r\\n]+/gm, \"\" );\n      }\n      ```\n\n      In the above expression, g and m are for global and multiline flags.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function remove_linebreaks( var message ) {\n          return message.replace( /[\\r\\n]+/gm, \"\" );\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1156,
      1299,
      1080,
      1076
    ]
  },
  {
    "id": 1358,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Advanced",
    "question": "What is the difference between reflow and repaint",
    "shortAnswer": "A _repaint_ occurs when changes are made which affect the visibility of an element, but not its layout. Examples of this include outline, visibility, or background color. A _reflow_ involves change...",
    "detailedAnswer": "A _repaint_ occurs when changes are made which affect the visibility of an element, but not its layout. Examples of this include outline, visibility, or background color. A _reflow_ involves changes that affect the layout of a portion of the page (or the whole page). Resizing the browser window, changing the font, content changing (such as user typing text), using JavaScript methods involving computed styles, adding or removing elements from the DOM, and changing an element's classes are a few of the things that can trigger reflow. Reflow of an element causes the subsequent reflow of all child and ancestor elements as well as any elements following it in the DOM.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1048,
      1038,
      1387,
      1058
    ]
  },
  {
    "id": 1359,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What happens with negating an array",
    "shortAnswer": "Negating an array with `!` character will coerce the array into a boolean. Since Arrays are considered to be truthy So negating it will return `false`. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Negating an array with `!` character will coerce the array into a boolean. Since Arrays are considered to be truthy So negating it will return `false`.\n\n      ```javascript\n      console.log(![]); // false\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(![]); // false",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1364,
      1090,
      1003,
      1117
    ]
  },
  {
    "id": 1360,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What happens if we add two arrays",
    "shortAnswer": "If you add two arrays together, it will convert them both to strings and concatenate them. For example, the result of adding arrays would be as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "If you add two arrays together, it will convert them both to strings and concatenate them. For example, the result of adding arrays would be as below,\n\n      ```javascript\n      console.log([\"a\"] + [\"b\"]); // \"ab\"\n      console.log([] + []); // \"\"\n      console.log(![] + []); // \"false\", because ![] returns false.\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log([\"a\"] + [\"b\"]); // \"ab\"\n      console.log([] + []); // \"\"\n      console.log(![] + []); // \"false\", because ![] returns false.",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1121,
      1074,
      1145,
      1143
    ]
  },
  {
    "id": 1361,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the output of prepend additive operator on falsy values",
    "shortAnswer": "If you prepend the additive(+) operator on falsy values(null, undefined, NaN, false, \"\"), the falsy value converts to a number value zero. Let's display them on browser console as below, **[⬆ Back ...",
    "detailedAnswer": "If you prepend the additive(+) operator on falsy values(null, undefined, NaN, false, \"\"), the falsy value converts to a number value zero. Let's display them on browser console as below,\n\n      ```javascript\n      console.log(+null); // 0\n      console.log(+undefined); // NaN\n      console.log(+false); // 0\n      console.log(+NaN); // NaN\n      console.log(+\"\"); // 0\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(+null); // 0\n      console.log(+undefined); // NaN\n      console.log(+false); // 0\n      console.log(+NaN); // NaN\n      console.log(+\"\"); // 0",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1298,
      1084,
      1250,
      1153
    ]
  },
  {
    "id": 1362,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you create self string using special characters",
    "shortAnswer": "The self string can be formed with the combination of `[]()!+` characters. You need to remember the below conventions to achieve this pattern. 1. Since Arrays are truthful values, negating the arra...",
    "detailedAnswer": "The self string can be formed with the combination of `[]()!+` characters. You need to remember the below conventions to achieve this pattern.\n\n      1. Since Arrays are truthful values, negating the arrays will produce false: ![] === false\n      2. As per JavaScript coercion rules, the addition of arrays together will toString them: [] + [] === \"\"\n      3. Prepend an array with + operator will convert an array to false, the negation will make it true and finally converting the result will produce value '1': +(!(+[])) === 1\n\n      By applying the above rules, we can derive below conditions\n\n      ```javascript\n      (![] + [] === \"false\" + !+[]) === 1;\n      ```\n\n      Now the character pattern would be created as below,\n\n      ```javascript\n            s               e               l               f\n       ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^\n\n       (![] + [])[3] + (![] + [])[4] + (![] + [])[2] + (![] + [])[0]\n       ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^   ^^^^^^^^^^^^^\n      (![] + [])[+!+[]+!+[]+!+[]] +\n      (![] + [])[+!+[]+!+[]+!+[]+!+[]] +\n      (![] + [])[+!+[]+!+[]] +\n      (![] + [])[+[]]\n      ^^^^^^^^^^^^^^^^^^^^^^^^^^^^^\n      (![]+[])[+!+[]+!+[]+!+[]]+(![]+[])[+!+[]+!+[]+!+[]+!+[]]+(![]+[])[+!+[]+!+[]]+(![]+[])[+[]]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "(![] + [] === \"false\" + !+[]) === 1;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1271,
      1152,
      1349,
      1279
    ]
  },
  {
    "id": 1363,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you remove falsy values from an array",
    "shortAnswer": "You can apply the filter method on the array by passing Boolean as a parameter. This way it removes all falsy values(0, undefined, null, false and \"\") from the array. **[⬆ Back to Top](#table-of-co...",
    "detailedAnswer": "You can apply the filter method on the array by passing Boolean as a parameter. This way it removes all falsy values(0, undefined, null, false and \"\") from the array.\n\n      ```javascript\n      const myArray = [false, null, 1, 5, undefined];\n      myArray.filter(Boolean); // [1, 5] // is same as myArray.filter(x => x);\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const myArray = [false, null, 1, 5, undefined];\n      myArray.filter(Boolean); // [1, 5] // is same as myArray.filter(x => x);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1433,
      1160,
      1009,
      1007
    ]
  },
  {
    "id": 1364,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you get unique values of an array",
    "shortAnswer": "You can get unique values of an array with the combination of `Set` and rest expression/spread(...) syntax. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can get unique values of an array with the combination of `Set` and rest expression/spread(...) syntax.\n\n      ```javascript\n      console.log([...new Set([1, 2, 4, 4, 3])]); // [1, 2, 4, 3]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log([...new Set([1, 2, 4, 4, 3])]); // [1, 2, 4, 3]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1433,
      1030,
      1164,
      1183
    ]
  },
  {
    "id": 1365,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is destructuring aliases",
    "shortAnswer": "Sometimes you would like to have a destructured variable with a different name than the property name. In that case, you'll use a `: newName` to specify a name for the variable. This process is cal...",
    "detailedAnswer": "Sometimes you would like to have a destructured variable with a different name than the property name. In that case, you'll use a `: newName` to specify a name for the variable. This process is called destructuring aliases.\n\n      ```javascript\n      const obj = { x: 1 };\n      // Grabs obj.x as { otherName }\n      const { x: otherName } = obj;\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const obj = { x: 1 };\n      // Grabs obj.x as { otherName }\n      const { x: otherName } = obj;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1419,
      1428,
      1306,
      1235
    ]
  },
  {
    "id": 1366,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you map the array values without using map method",
    "shortAnswer": "You can map the array values without using the `map` method by just using the `from` method of Array. Let's map city names from Countries array, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can map the array values without using the `map` method by just using the `from` method of Array. Let's map city names from Countries array,\n\n      ```javascript\n      const countries = [\n        { name: \"India\", capital: \"Delhi\" },\n        { name: \"US\", capital: \"Washington\" },\n        { name: \"Russia\", capital: \"Moscow\" },\n        { name: \"Singapore\", capital: \"Singapore\" },\n        { name: \"China\", capital: \"Beijing\" },\n        { name: \"France\", capital: \"Paris\" },\n      ];\n\n      const cityNames = Array.from(countries, ({ capital }) => capital);\n      console.log(cityNames); // ['Delhi, 'Washington', 'Moscow', 'Singapore', 'Beijing', 'Paris']\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const countries = [\n        { name: \"India\", capital: \"Delhi\" },\n        { name: \"US\", capital: \"Washington\" },\n        { name: \"Russia\", capital: \"Moscow\" },\n        { name: \"Singapore\", capital: \"Singapore\" },\n        { name: \"China\", capital: \"Beijing\" },\n        { name: \"France\", capital: \"Paris\" },\n      ];\n\n      const cityNames = Array.from(countries, ({ capital }) => capital);\n      console.log(cityNames); // ['Delhi, 'Washington', 'Moscow', 'Singapore', 'Beijing', 'Paris']",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1191,
      1127,
      1148,
      1190
    ]
  },
  {
    "id": 1367,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you empty an array",
    "shortAnswer": "You can empty an array quickly by setting the array length to zero. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can empty an array quickly by setting the array length to zero.\n\n      ```javascript\n      let cities = [\"Singapore\", \"Delhi\", \"London\"];\n      cities.length = 0; // cities becomes []\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let cities = [\"Singapore\", \"Delhi\", \"London\"];\n      cities.length = 0; // cities becomes []",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1163,
      1378,
      1152,
      1116
    ]
  },
  {
    "id": 1368,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you round numbers to certain decimals",
    "shortAnswer": "You can round numbers to a certain number of decimals using `toFixed` method from native javascript. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can round numbers to a certain number of decimals using `toFixed` method from native javascript.\n\n      ```javascript\n      let pie = 3.141592653;\n      pie = pie.toFixed(3); // 3.142\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let pie = 3.141592653;\n      pie = pie.toFixed(3); // 3.142",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1155,
      1399,
      1182,
      1161
    ]
  },
  {
    "id": 1369,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the easiest way to convert an array to an object",
    "shortAnswer": "You can convert an array to an object with the same data using spread(...) operator. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can convert an array to an object with the same data using spread(...) operator.\n\n      ```javascript\n      var fruits = [\"banana\", \"apple\", \"orange\", \"watermelon\"];\n      var fruitsObject = { ...fruits };\n      console.log(fruitsObject); // {0: \"banana\", 1: \"apple\", 2: \"orange\", 3: \"watermelon\"}\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var fruits = [\"banana\", \"apple\", \"orange\", \"watermelon\"];\n      var fruitsObject = { ...fruits };\n      console.log(fruitsObject); // {0: \"banana\", 1: \"apple\", 2: \"orange\", 3: \"watermelon\"}",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1129,
      1092,
      1195,
      1256
    ]
  },
  {
    "id": 1370,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you create an array with some data",
    "shortAnswer": "You can create an array with some data or an array with the same values using `fill` method. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can create an array with some data or an array with the same values using `fill` method.\n\n      ```javascript\n      var newArray = new Array(5).fill(\"0\");\n      console.log(newArray); // [\"0\", \"0\", \"0\", \"0\", \"0\"]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var newArray = new Array(5).fill(\"0\");\n      console.log(newArray); // [\"0\", \"0\", \"0\", \"0\", \"0\"]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1452,
      1437,
      1377,
      1380
    ]
  },
  {
    "id": 1371,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the placeholders from console object",
    "shortAnswer": "Below are the list of placeholders available from console object, 1. %o — It takes an object, 2. %s — It takes a string,",
    "detailedAnswer": "Below are the list of placeholders available from console object,\n\n      1. %o — It takes an object,\n      2. %s — It takes a string,\n      3. %d — It is used for a decimal or integer\n         These placeholders can be represented in the console.log as below\n\n      ```javascript\n      const user = { name: \"John\", id: 1, city: \"Delhi\" };\n      console.log(\n        \"Hello %s, your details %o are available in the object form\",\n        \"John\",\n        user\n      ); // Hello John, your details {name: \"John\", id: 1, city: \"Delhi\"} are available in object\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const user = { name: \"John\", id: 1, city: \"Delhi\" };\n      console.log(\n        \"Hello %s, your details %o are available in the object form\",\n        \"John\",\n        user\n      ); // Hello John, your details {name: \"John\", id: 1, city: \"Delhi\"} are available in object",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1475,
      1205,
      1124,
      1207
    ]
  },
  {
    "id": 1372,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Is it possible to add CSS to console messages",
    "shortAnswer": "Yes, you can apply CSS styles to console messages similar to html text on the web page. The text will be displayed as below, ![Screenshot](images/console-css.png)",
    "detailedAnswer": "Yes, you can apply CSS styles to console messages similar to html text on the web page.\n\n      ```javascript\n      console.log(\n        \"%c The text has blue color, with large font and red background\",\n        \"color: blue; font-size: x-large; background: red\"\n      );\n      ```\n\n      The text will be displayed as below,\n      ![Screenshot](images/console-css.png)\n\n      **Note:** All CSS styles can be applied to console messages.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(\n        \"%c The text has blue color, with large font and red background\",\n        \"color: blue; font-size: x-large; background: red\"\n      );",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1154,
      1288,
      1378,
      1348
    ]
  },
  {
    "id": 1373,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the purpose of dir method of console object",
    "shortAnswer": "The `console.dir()` is used to display an interactive list of the properties of the specified JavaScript object as JSON. The user object displayed in JSON representation ![Screenshot](images/consol...",
    "detailedAnswer": "The `console.dir()` is used to display an interactive list of the properties of the specified JavaScript object as JSON.\n\n      ```javascript\n      const user = { name: \"John\", id: 1, city: \"Delhi\" };\n      console.dir(user);\n      ```\n\n      The user object displayed in JSON representation\n      ![Screenshot](images/console-dir.png)\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const user = { name: \"John\", id: 1, city: \"Delhi\" };\n      console.dir(user);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1318,
      1204,
      1233,
      1133
    ]
  },
  {
    "id": 1374,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "Is it possible to debug HTML elements in console",
    "shortAnswer": "Yes, it is possible to get and debug HTML elements in the console just like inspecting elements. It prints the HTML element in the console, ![Screenshot](images/console-html.png)",
    "detailedAnswer": "Yes, it is possible to get and debug HTML elements in the console just like inspecting elements.\n\n      ```javascript\n      const element = document.getElementsByTagName(\"body\")[0];\n      console.log(element);\n      ```\n\n      It prints the HTML element in the console,\n\n      ![Screenshot](images/console-html.png)\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const element = document.getElementsByTagName(\"body\")[0];\n      console.log(element);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1447,
      1004,
      1243,
      1394
    ]
  },
  {
    "id": 1375,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you display data in a tabular format using console object",
    "shortAnswer": "The `console.table()` is used to display data in the console in a tabular format to visualize complex arrays or objects. The data visualized in a table format, ![Screenshot](images/console-table.png)",
    "detailedAnswer": "The `console.table()` is used to display data in the console in a tabular format to visualize complex arrays or objects.\n\n      ```js\n      const users = [\n        { name: \"John\", id: 1, city: \"Delhi\" },\n        { name: \"Max\", id: 2, city: \"London\" },\n        { name: \"Rod\", id: 3, city: \"Paris\" },\n      ];\n      console.table(users);\n      ```\n\n      The data visualized in a table format,\n\n      ![Screenshot](images/console-table.png)\n      **Not:** Remember that `console.table()` is not supported in IE.\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const users = [\n        { name: \"John\", id: 1, city: \"Delhi\" },\n        { name: \"Max\", id: 2, city: \"London\" },\n        { name: \"Rod\", id: 3, city: \"Paris\" },\n      ];\n      console.table(users);",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1294,
      1265,
      1177,
      1181
    ]
  },
  {
    "id": 1376,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you verify that an argument is a Number or not",
    "shortAnswer": "The combination of IsNaN and isFinite methods are used to confirm whether an argument is a number or not. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The combination of IsNaN and isFinite methods are used to confirm whether an argument is a number or not.\n\n      ```javascript\n      function isNumber(n) {\n        return !isNaN(parseFloat(n)) && isFinite(n);\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function isNumber(n) {\n        return !isNaN(parseFloat(n)) && isFinite(n);\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1222,
      1331,
      1452,
      1298
    ]
  },
  {
    "id": 1377,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you create copy to clipboard button",
    "shortAnswer": "You need to select the content(using .select() method) of the input element and execute the copy command with execCommand (i.e, execCommand('copy')). You can also execute other system commands like...",
    "detailedAnswer": "You need to select the content(using .select() method) of the input element and execute the copy command with execCommand (i.e, execCommand('copy')). You can also execute other system commands like cut and paste.\n\n      ```javascript\n      document.querySelector(\"#copy-button\").onclick = function () {\n        // Select the content\n        document.querySelector(\"#copy-input\").select();\n        // Copy to the clipboard\n        document.execCommand(\"copy\");\n      };\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "document.querySelector(\"#copy-button\").onclick = function () {\n        // Select the content\n        document.querySelector(\"#copy-input\").select();\n        // Copy to the clipboard\n        document.execCommand(\"copy\");\n      };",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1287,
      1297,
      1289,
      1335
    ]
  },
  {
    "id": 1378,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the shortcut to get timestamp",
    "shortAnswer": "You can use `new Date().getTime()` to get the current timestamp. There is an alternative shortcut to get the value. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use `new Date().getTime()` to get the current timestamp. There is an alternative shortcut to get the value.\n\n      ```javascript\n      console.log(+new Date());\n      console.log(Date.now());\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(+new Date());\n      console.log(Date.now());",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1156,
      1084,
      1353,
      1345
    ]
  },
  {
    "id": 1379,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you flattening multi dimensional arrays",
    "shortAnswer": "Flattening bi-dimensional arrays is trivial with Spread operator. But you can make it work with multi-dimensional arrays by recursive calls, Also you can use the `flat` method of Array.",
    "detailedAnswer": "Flattening bi-dimensional arrays is trivial with Spread operator.\n\n      ```javascript\n      const biDimensionalArr = [11, [22, 33], [44, 55], [66, 77], 88, 99];\n      const flattenArr = [].concat(...biDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]\n      ```\n\n      But you can make it work with multi-dimensional arrays by recursive calls,\n\n      ```javascript\n      function flattenMultiArray(arr) {\n        const flattened = [].concat(...arr);\n        return flattened.some((item) => Array.isArray(item))\n          ? flattenMultiArray(flattened)\n          : flattened;\n      }\n      const multiDimensionalArr = [\n        11,\n        [22, 33],\n        [44, [55, 66, [77, [88]], 99]],\n      ];\n      const flatArr = flattenMultiArray(multiDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]\n      ```\n\n      Also you can use the `flat` method of Array.\n\n      ```javascript\n      const arr = [1, [2, 3], 4, 5, [6, 7]];\n      const fllattenArr = arr.flat(); // [1, 2, 3, 4, 5, 6, 7]\n\n      // And for multiDimensional arrays\n      const multiDimensionalArr = [\n        11,\n        [22, 33],\n        [44, [55, 66, [77, [88]], 99]],\n      ];\n      const oneStepFlat = multiDimensionalArr.flat(1); // [11, 22, 33, 44, [55, 66, [77, [88]], 99]]\n      const towStep = multiDimensionalArr.flat(2); // [11, 22, 33, 44, 55, 66, [77, [88]], 99]\n      const fullyFlatArray = multiDimensionalArr.flat(Infinity); // [11, 22, 33, 44, 55, 66, 77, 88, 99]\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const biDimensionalArr = [11, [22, 33], [44, 55], [66, 77], 88, 99];\n      const flattenArr = [].concat(...biDimensionalArr); // [11, 22, 33, 44, 55, 66, 77, 88, 99]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1334,
      1274,
      1407,
      1287
    ]
  },
  {
    "id": 1380,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the easiest multi condition checking",
    "shortAnswer": "You can use `indexOf` to compare input with multiple values instead of checking each value as one condition. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "You can use `indexOf` to compare input with multiple values instead of checking each value as one condition.\n\n      ```javascript\n      // Verbose approach\n      if (\n        input === \"first\" ||\n        input === 1 ||\n        input === \"second\" ||\n        input === 2\n      ) {\n        someFunction();\n      }\n      // Shortcut\n      if ([\"first\", 1, \"second\", 2].indexOf(input) !== -1) {\n        someFunction();\n      }\n      ```\n\n      **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "// Verbose approach\n      if (\n        input === \"first\" ||\n        input === 1 ||\n        input === \"second\" ||\n        input === 2\n      ) {\n        someFunction();\n      }\n      // Shortcut\n      if ([\"first\", 1, \"second\", 2].indexOf(input) !== -1) {\n        someFunction();\n      }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1099,
      1005,
      1122,
      1162
    ]
  },
  {
    "id": 1381,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you capture browser back button",
    "shortAnswer": "The `beforeunload` event is triggered when the window, the document and its resources are about to be unloaded. This event is helpful to warn users about losing the current data and detect back but...",
    "detailedAnswer": "The `beforeunload` event is triggered when the window, the document and its resources are about to be unloaded. This event is helpful to warn users about losing the current data and detect back button event.\n\n      ```javascript\n      window.addEventListener(\"beforeunload\", () => {\n        console.log(\"Clicked browser back button\");\n      });\n      ```\n\n      You can also use `popstate` event to detect the browser back button.\n      **Note:** The history entry has been activated using `history.pushState` method.\n\n      ```javascript\n      window.addEventListener(\"popstate\", () => {\n        console.log(\"Clicked browser back button\");\n        box.style.backgroundColor = \"white\";\n      });\n\n      const box = document.getElementById(\"div\");\n\n      box.addEventListener(\"click\", () => {\n        box.style.backgroundColor = \"blue\";\n        window.history.pushState({}, null, null);\n      });\n      ```\n\n\n    In the preceeding code, When the box element clicked, its background color appears in blue color and changed to while color upon clicking the browser back button using `popstate` event handler. The `state` property of `popstate` contains the copy of history entry's state object.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "window.addEventListener(\"beforeunload\", () => {\n        console.log(\"Clicked browser back button\");\n      });",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1155,
      1111,
      1072,
      1097
    ]
  },
  {
    "id": 1382,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you disable right click in the web page",
    "shortAnswer": "The right click on the page can be disabled by returning false from the `oncontextmenu` attribute on the body element. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The right click on the page can be disabled by returning false from the `oncontextmenu` attribute on the body element.\n\n     ```html\n     <body oncontextmenu=\"return false;\"></body>\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n     <body oncontextmenu=\"return false;\"></body>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1153,
      1245,
      1468,
      1422
    ]
  },
  {
    "id": 1383,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are wrapper objects",
    "shortAnswer": "Primitive Values like string,number and boolean don't have properties and methods but they are temporarily converted or coerced to an object(Wrapper object) when you try to perform actions on them....",
    "detailedAnswer": "Primitive Values like string,number and boolean don't have properties and methods but they are temporarily converted or coerced to an object(Wrapper object) when you try to perform actions on them. For example, if you apply toUpperCase() method on a primitive string value, it does not throw an error but returns uppercase of the string.\n\n     ```javascript\n     let name = \"john\";\n\n     console.log(name.toUpperCase()); // Behind the scenes treated as console.log(new String(name).toUpperCase());\n     ```\n\n     i.e, Every primitive except null and undefined have Wrapper Objects and the list of wrapper objects are String,Number,Boolean,Symbol and BigInt.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let name = \"john\";\n\n     console.log(name.toUpperCase()); // Behind the scenes treated as console.log(new String(name).toUpperCase());",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1203,
      1209,
      1001,
      1002
    ]
  },
  {
    "id": 1384,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is AJAX",
    "shortAnswer": "AJAX stands for Asynchronous JavaScript and XML and it is a group of related technologies(HTML, CSS, JavaScript, XMLHttpRequest API etc) used to display data asynchronously. i.e. We can send data t...",
    "detailedAnswer": "AJAX stands for Asynchronous JavaScript and XML and it is a group of related technologies(HTML, CSS, JavaScript, XMLHttpRequest API etc) used to display data asynchronously. i.e. We can send data to the server and get data from the server without reloading the web page.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1034,
      1327,
      1387,
      1024
    ]
  },
  {
    "id": 1385,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What are the different ways to deal with Asynchronous Code",
    "shortAnswer": "Below are the list of different ways to deal with Asynchronous code. 1. Callbacks 2. Promises",
    "detailedAnswer": "Below are the list of different ways to deal with Asynchronous code.\n\n     1. Callbacks\n     2. Promises\n     3. Async/await\n     4. Third-party libraries such as async.js,bluebird etc\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1239,
      1062,
      1052,
      1094
    ]
  },
  {
    "id": 1386,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "How to cancel a fetch request",
    "shortAnswer": "Until a few days back, One shortcoming of native promises is no direct way to cancel a fetch request. But the new `AbortController` from js specification allows you to use a signal to abort one or ...",
    "detailedAnswer": "Until a few days back, One shortcoming of native promises is no direct way to cancel a fetch request. But the new `AbortController` from js specification allows you to use a signal to abort one or multiple fetch calls.\n     The basic flow of cancelling a fetch request would be as below,\n\n     1. Create an `AbortController` instance\n     2. Get the signal property of an instance and pass the signal as a fetch option for signal\n     3. Call the AbortController's abort property to cancel all fetches that use that signal\n        For example, passing the same signal to multiple fetch calls will cancel all requests with that signal,\n\n     ```javascript\n     const controller = new AbortController();\n     const { signal } = controller;\n\n     fetch(\"http://localhost:8000\", { signal })\n       .then((response) => {\n         console.log(`Request 1 is complete!`);\n       })\n       .catch((e) => {\n         if (e.name === \"AbortError\") {\n           // We know it's been canceled!\n         }\n       });\n\n     fetch(\"http://localhost:8000\", { signal })\n       .then((response) => {\n         console.log(`Request 2 is complete!`);\n       })\n       .catch((e) => {\n         if (e.name === \"AbortError\") {\n           // We know it's been canceled!\n         }\n       });\n\n     // Wait 2 seconds to abort both requests\n     setTimeout(() => controller.abort(), 2000);\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const controller = new AbortController();\n     const { signal } = controller;\n\n     fetch(\"http://localhost:8000\", { signal })\n       .then((response) => {\n         console.log(`Request 1 is complete!`);\n       })\n       .catch((e) => {\n         if (e.name === \"AbortError\") {\n           // We know it's been canceled!\n         }\n       });\n\n     fetch(\"http://localhost:8000\", { signal })\n       .then((response) => {\n         console.log(`Request 2 is complete!`);\n       })\n       .catch((e) => {\n         if (e.name === \"AbortError\") {\n           // We know it's been canceled!\n         }\n       });\n\n     // Wait 2 seconds to abort both requests\n     setTimeout(() => controller.abort(), 2000);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1157,
      1005,
      1168,
      1224
    ]
  },
  {
    "id": 1387,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is web speech API",
    "shortAnswer": "Web speech API is used to enable modern browsers recognize and synthesize speech(i.e, voice data into web apps). This API was introduced by W3C Community in the year 2012. It has two main parts: 1....",
    "detailedAnswer": "Web speech API is used to enable modern browsers recognize and synthesize speech(i.e, voice data into web apps). This API was introduced by W3C Community in the year 2012. It has two main parts:\n\n     1. **SpeechRecognition (Asynchronous Speech Recognition or Speech-to-Text):** It provides the ability to recognize voice context from an audio input and respond accordingly. This is accessed by the `SpeechRecognition` interface.\n        The example below shows how to use this API to get text from speech,\n\n     ```javascript\n     window.SpeechRecognition =\n       window.webkitSpeechRecognition || window.SpeechRecognition; // webkitSpeechRecognition for Chrome and SpeechRecognition for FF\n     const recognition = new window.SpeechRecognition();\n     recognition.onresult = (event) => {\n       // SpeechRecognitionEvent type\n       const speechToText = event.results[0][0].transcript;\n       console.log(speechToText);\n     };\n     recognition.start();\n     ```\n\n     In this API, browser is going to ask you for permission to use your microphone\n\n     2. **SpeechSynthesis (Text-to-Speech):** It provides the ability to recognize voice context from an audio input and respond. This is accessed by the `SpeechSynthesis` interface.\n        For example, the below code is used to get voice/speech from text,\n\n     ```javascript\n     if (\"speechSynthesis\" in window) {\n       var speech = new SpeechSynthesisUtterance(\"Hello World!\");\n       speech.lang = \"en-US\";\n       window.speechSynthesis.speak(speech);\n     }\n     ```\n\n     The above examples can be tested on chrome(33+) browser's developer console.\n     **Note:** This API is still a working draft and only available in Chrome and Firefox browsers(ofcourse Chrome only implemented the specification)\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "window.SpeechRecognition =\n       window.webkitSpeechRecognition || window.SpeechRecognition; // webkitSpeechRecognition for Chrome and SpeechRecognition for FF\n     const recognition = new window.SpeechRecognition();\n     recognition.onresult = (event) => {\n       // SpeechRecognitionEvent type\n       const speechToText = event.results[0][0].transcript;\n       console.log(speechToText);\n     };\n     recognition.start();",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1040,
      1462,
      1024,
      1212
    ]
  },
  {
    "id": 1388,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is minimum timeout throttling",
    "shortAnswer": "Both browser and NodeJS javascript environments throttles with a minimum delay that is greater than 0ms. That means even though setting a delay of 0ms will not happen instantaneously. **Browsers:**...",
    "detailedAnswer": "Both browser and NodeJS javascript environments throttles with a minimum delay that is greater than 0ms. That means even though setting a delay of 0ms will not happen instantaneously.\n     **Browsers:** They have a minimum delay of 4ms. This throttle occurs when successive calls are triggered due to callback nesting(certain depth) or after a certain number of successive intervals.\n     Note: The older browsers have a minimum delay of 10ms.\n     **Nodejs:** They have a minimum delay of 1ms. This throttle happens when the delay is larger than 2147483647 or less than 1.\n     The best example to explain this timeout throttling behavior is the order of below code snippet.\n\n     ```javascript\n     function runMeFirst() {\n       console.log(\"My script is initialized\");\n     }\n     setTimeout(runMeFirst, 0);\n     console.log(\"Script loaded\");\n     ```\n\n     and the output would be in\n\n     ```cmd\n     Script loaded\n     My script is initialized\n     ```\n\n     If you don't use `setTimeout`, the order of logs will be sequential.\n\n     ```javascript\n     function runMeFirst() {\n       console.log(\"My script is initialized\");\n     }\n     runMeFirst();\n     console.log(\"Script loaded\");\n     ```\n\n     and the output is,\n\n     ```cmd\n     My script is initialized\n     Script loaded\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function runMeFirst() {\n       console.log(\"My script is initialized\");\n     }\n     setTimeout(runMeFirst, 0);\n     console.log(\"Script loaded\");",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1064,
      1410,
      1392,
      1171
    ]
  },
  {
    "id": 1389,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "How do you implement zero timeout in modern browsers",
    "shortAnswer": "You can't use setTimeout(fn, 0) to execute the code immediately due to minimum delay of greater than 0ms. But you can use window.postMessage() to achieve this behavior. **[⬆ Back to Top](#table-of-...",
    "detailedAnswer": "You can't use setTimeout(fn, 0) to execute the code immediately due to minimum delay of greater than 0ms. But you can use window.postMessage() to achieve this behavior.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1052,
      1055,
      1064,
      1118
    ]
  },
  {
    "id": 1390,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "What are tasks in event loop",
    "shortAnswer": "A task is any javascript code/program which is scheduled to be run by the standard mechanisms such as initially starting to run a program, run an event callback, or an interval or timeout being fir...",
    "detailedAnswer": "A task is any javascript code/program which is scheduled to be run by the standard mechanisms such as initially starting to run a program, run an event callback, or an interval or timeout being fired. All these tasks are scheduled on a task queue.\n     Below are the list of use cases to add tasks to the task queue,\n\n     1. When a new javascript program is executed directly from console or running by the `<script>` element, the task will be added to the task queue.\n     2. When an event fires, the event callback added to task queue\n     3. When a setTimeout or setInterval is reached, the corresponding callback added to task queue\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1055,
      1056,
      1064,
      1107
    ]
  },
  {
    "id": 1391,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is microtask",
    "shortAnswer": "A microtask is a type of JavaScript callback that is scheduled to run immediately after the currently executing script and before the next event loop tick. Microtasks are executed after the current...",
    "detailedAnswer": "A microtask is a type of JavaScript callback that is scheduled to run immediately after the currently executing script and before the next event loop tick. Microtasks are executed after the current task completes and before any new tasks (macrotasks) are run. This ensures a fast and predictable update cycle.\n\n     Common sources of microtasks stored in the microtask queue include:\n\n     1. **Promises:**\n        When a Promise is resolved or rejected, its `.then()`, `.catch()`, and `.finally()` callbacks are placed in the microtask queue.\n\n        ```javascript\n        Promise.resolve().then(() => {\n         console.log('Microtask from a Promise');\n        });\n        ```\n\n      2. **queueMicrotask():**\n     \n         A method that explicitly schedules a function to be run in the microtask queue.\n\n         ```javascript\n          queueMicrotask(() => {\n             console.log('Microtask from  queueMicrotask');\n           });\n         ```\n\n      3. **MutationObserver callbacks:**\n\n         Observers changes in the DOM and triggers a callback as a microtask.\n\n         ```javascript\n            const observer = new MutationObserver(() => {\n              console.log('Microtask from MutationObserver');\n            })\n            observer.observe(document.body, {childList: true});\n         ```\n\n      4. **await:**  \n         Await internally uses Promises, so the code after `await` is scheduled as a microtask.\n\n         ```javascript\n          async function asyncFunction() {\n            await null;\n            console.log('Microtask from Await'); // Schedule this code as microtask\n          }\n         ```\n     **Note:** All of these microtasks are processed in the same turn of the event loop.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Promise.resolve().then(() => {\n         console.log('Microtask from a Promise');\n        });",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1451,
      1062,
      1171,
      1397
    ]
  },
  {
    "id": 1392,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "What are different event loops",
    "shortAnswer": "In JavaScript, there are multiple event loops that can be used depending on the context of your application. The most common event loops are: 1. The Browser Event Loop 2. The Node.js Event Loop",
    "detailedAnswer": "In JavaScript, there are multiple event loops that can be used depending on the context of your application. The most common event loops are:\n\n     1. The Browser Event Loop\n     2. The Node.js Event Loop\n\n- Browser Event Loop: The Browser Event Loop is used in client-side JavaScript applications and is responsible for handling events that occur within the browser environment, such as user interactions (clicks, keypresses, etc.), HTTP requests, and other asynchronous actions.\n\n- The Node.js Event Loop is used in server-side JavaScript applications and is responsible for handling events that occur within the Node.js runtime environment, such as file I/O, network I/O, and other asynchronous actions.\n\n  **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1239,
      1238,
      1108,
      1052
    ]
  },
  {
    "id": 1393,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the purpose of queueMicrotask",
    "shortAnswer": "The `queueMicrotask` function is used to schedule a microtask, which is a function that will be executed asynchronously in the microtask queue. The purpose of `queueMicrotask` is to ensure that a f...",
    "detailedAnswer": "The `queueMicrotask` function is used to schedule a microtask, which is a function that will be executed asynchronously in the microtask queue. The purpose of `queueMicrotask` is to ensure that a function is executed after the current task has finished, but before the browser performs any rendering or handles user events.\n\n     Example:\n\n     ```javascript\n     console.log(\"Start\"); //1\n\n     queueMicrotask(() => {\n       console.log(\"Inside microtask\"); // 3\n     });\n\n     console.log(\"End\"); //2\n     ```\n\n     By using queueMicrotask, you can ensure that certain tasks or callbacks are executed at the earliest opportunity during the JavaScript event loop, making it useful for performing work that needs to be done asynchronously but with higher priority than regular `setTimeout` or `setInterval` callbacks.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(\"Start\"); //1\n\n     queueMicrotask(() => {\n       console.log(\"Inside microtask\"); // 3\n     });\n\n     console.log(\"End\"); //2",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1432,
      1392,
      1410,
      1057
    ]
  },
  {
    "id": 1394,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "How do you use javascript libraries in typescript file",
    "shortAnswer": "It is known that not all JavaScript libraries or frameworks have TypeScript declaration files. But if you still want to use libraries or frameworks in your TypeScript files without getting compilat...",
    "detailedAnswer": "It is known that not all JavaScript libraries or frameworks have TypeScript declaration files. But if you still want to use libraries or frameworks in your TypeScript files without getting compilation errors, the only solution is `declare` keyword along with a variable declaration. For example, let's imagine you have a library called `customLibrary` that doesn’t have a TypeScript declaration and have a namespace called `customLibrary` in the global namespace. You can use this library in typescript code as below,\n\n     ```javascript\n     declare var customLibrary;\n     ```\n\n     In the runtime, typescript will provide the type to the `customLibrary` variable as `any` type. The another alternative without using declare keyword is below\n\n     ```javascript\n     var customLibrary: any;\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "declare var customLibrary;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1461,
      1252,
      1243,
      1447
    ]
  },
  {
    "id": 1395,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "What are the differences between promises and observables",
    "shortAnswer": "Some of the major difference in a tabular form **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Some of the major difference in a tabular form\n\n     | Promises                                                           | Observables                                                                              |\n     | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------- |\n     | Emits only a single value at a time                                | Emits multiple values over a period of time(stream of values ranging from 0 to multiple) |\n     | Eager in nature; they are going to be called immediately           | Lazy in nature; they require subscription to be invoked                                  |\n     | Promise is always asynchronous even though it resolved immediately | Observable can be either synchronous or asynchronous                                     |\n     | Doesn't provide any operators                                      | Provides operators such as map, forEach, filter, reduce, retry, and retryWhen etc        |\n     | Cannot be canceled                                                 | Canceled by using unsubscribe() method                                                   |\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1397,
      1238,
      1389,
      1392
    ]
  },
  {
    "id": 1396,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is heap",
    "shortAnswer": "Heap(Or memory heap) is the memory location where objects are stored when we define variables. i.e, This is the place where all the memory allocations and de-allocation take place. Both heap and ca...",
    "detailedAnswer": "Heap(Or memory heap) is the memory location where objects are stored when we define variables. i.e, This is the place where all the memory allocations and de-allocation take place. Both heap and call-stack are two containers of JS runtime.\n     Whenever runtime comes across variables and function declarations in the code it stores them in the Heap.\n\n     ![Screenshot](images/heap.png)\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1395,
      1055,
      1056,
      1237
    ]
  },
  {
    "id": 1397,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is an event table",
    "shortAnswer": "Event Table is a data structure that stores and keeps track of all the events which will be executed asynchronously like after some time interval or after the resolution of some API requests. i.e W...",
    "detailedAnswer": "Event Table is a data structure that stores and keeps track of all the events which will be executed asynchronously like after some time interval or after the resolution of some API requests. i.e Whenever you call a setTimeout function or invoke async operation, it is added to the Event Table.\n     It doesn't not execute functions on it’s own. The main purpose of the event table is to keep track of events and send them to the Event Queue as shown in the below diagram.\n\n     ![Screenshot](images/event-table.png)\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1390,
      1066,
      1451,
      1392
    ]
  },
  {
    "id": 1398,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is a microTask queue",
    "shortAnswer": "Microtask Queue is the new queue where all the tasks initiated by promise objects get processed before the callback queue. The microtasks queue are processed before the next rendering and painting ...",
    "detailedAnswer": "Microtask Queue is the new queue where all the tasks initiated by promise objects get processed before the callback queue.\n     The microtasks queue are processed before the next rendering and painting jobs. But if these microtasks are running for a long time then it leads to visual degradation.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1054,
      1062,
      1410,
      1393
    ]
  },
  {
    "id": 1399,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between shim and polyfill",
    "shortAnswer": "A shim is a library that brings a new API to an older environment, using only the means of that environment. It isn't necessarily restricted to a web application. For example, es5-shim.js is used t...",
    "detailedAnswer": "A shim is a library that brings a new API to an older environment, using only the means of that environment. It isn't necessarily restricted to a web application. For example, es5-shim.js is used to emulate ES5 features on older browsers (mainly pre IE9).\n     Whereas polyfill is a piece of code (or plugin) that provides the technology that you, the developer, expect the browser to provide natively.\n     In a simple sentence, a polyfill is a shim for a browser API.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1152,
      1030,
      1153,
      1407
    ]
  },
  {
    "id": 1400,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you detect primitive or non primitive value type",
    "shortAnswer": "In JavaScript, primitive types include boolean, string, number, BigInt, null, Symbol and undefined. Whereas non-primitive types include the Objects. But you can easily identify them with the below ...",
    "detailedAnswer": "In JavaScript, primitive types include boolean, string, number, BigInt, null, Symbol and undefined. Whereas non-primitive types include the Objects. But you can easily identify them with the below function,\n\n     ```javascript\n     var myPrimitive = 30;\n     var myNonPrimitive = {};\n     function isPrimitive(val) {\n       return Object(val) !== val;\n     }\n\n     isPrimitive(myPrimitive);\n     isPrimitive(myNonPrimitive);\n     ```\n\n     If the value is a primitive data type, the Object constructor creates a new wrapper object for the value. But If the value is a non-primitive data type (an object), the Object constructor will give the same object.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var myPrimitive = 30;\n     var myNonPrimitive = {};\n     function isPrimitive(val) {\n       return Object(val) !== val;\n     }\n\n     isPrimitive(myPrimitive);\n     isPrimitive(myNonPrimitive);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1232,
      1120,
      1188,
      1304
    ]
  },
  {
    "id": 1401,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is babel",
    "shortAnswer": "Babel is a JavaScript transpiler to convert ECMAScript 2015+ code into a backwards compatible version of JavaScript in current and older browsers or environments. Some of the main features are list...",
    "detailedAnswer": "Babel is a JavaScript transpiler to convert ECMAScript 2015+ code into a backwards compatible version of JavaScript in current and older browsers or environments. Some of the main features are listed below,\n\n     1. Transform syntax\n     2. Polyfill features that are missing in your target environment (using @babel/polyfill)\n     3. Source code transformations (or codemods)\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1153,
      1336,
      1333,
      1286
    ]
  },
  {
    "id": 1402,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "Is Node.js completely single threaded",
    "shortAnswer": "Node is a single thread, but some of the functions included in the Node.js standard library(e.g, fs module functions) are not single threaded. i.e, Their logic runs outside of the Node.js single th...",
    "detailedAnswer": "Node is a single thread, but some of the functions included in the Node.js standard library(e.g, fs module functions) are not single threaded. i.e, Their logic runs outside of the Node.js single thread to improve the speed and performance of a program.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1138,
      1014,
      1215,
      1017
    ]
  },
  {
    "id": 1403,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the common use cases of observables",
    "shortAnswer": "Some of the most common use cases of observables are web sockets with push notifications, user input changes, repeating intervals, etc **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Some of the most common use cases of observables are web sockets with push notifications, user input changes, repeating intervals, etc\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1114,
      1279,
      1093,
      1006
    ]
  },
  {
    "id": 1404,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is RxJS",
    "shortAnswer": "RxJS (Reactive Extensions for JavaScript) is a library for implementing reactive programming using observables that makes it easier to compose asynchronous or callback-based code. It also provides ...",
    "detailedAnswer": "RxJS (Reactive Extensions for JavaScript) is a library for implementing reactive programming using observables that makes it easier to compose asynchronous or callback-based code. It also provides utility functions for creating and working with observables.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1302,
      1300,
      1449,
      1362
    ]
  },
  {
    "id": 1405,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the difference between Function constructor and function declaration",
    "shortAnswer": "The functions which are created with `Function constructor` do not create closures to their creation contexts but they are always created in the global scope. i.e, the function can access its own l...",
    "detailedAnswer": "The functions which are created with `Function constructor` do not create closures to their creation contexts but they are always created in the global scope. i.e, the function can access its own local variables and global scope variables only. Whereas function declarations can access outer function variables(closures) too.\n\n     Let's see this difference with an example,\n\n     **Function Constructor:**\n\n     ```javascript\n     var a = 100;\n     function createFunction() {\n       var a = 200;\n       return new Function(\"return a;\");\n     }\n     console.log(createFunction()()); // 100\n     ```\n\n     **Function declaration:**\n\n     ```javascript\n     var a = 100;\n     function createFunction() {\n       var a = 200;\n       return function func() {\n         return a;\n       };\n     }\n     console.log(createFunction()()); // 200\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var a = 100;\n     function createFunction() {\n       var a = 200;\n       return new Function(\"return a;\");\n     }\n     console.log(createFunction()()); // 100",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1197,
      1202,
      1229,
      1241
    ]
  },
  {
    "id": 1406,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is a Short circuit condition",
    "shortAnswer": "Short circuit conditions are meant for condensed way of writing simple if statements. Let's demonstrate the scenario using an example. If you would like to login to a portal with an authentication ...",
    "detailedAnswer": "Short circuit conditions are meant for condensed way of writing simple if statements. Let's demonstrate the scenario using an example. If you would like to login to a portal with an authentication condition, the expression would be as below,\n\n     ```javascript\n     if (authenticate) {\n       loginToPorta();\n     }\n     ```\n\n     Since the javascript logical operators evaluated from left to right, the above expression can be simplified using && logical operator\n\n     ```javascript\n     authenticate && loginToPorta();\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "if (authenticate) {\n       loginToPorta();\n     }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1169,
      1297,
      1319,
      1361
    ]
  },
  {
    "id": 1407,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the easiest way to resize an array",
    "shortAnswer": "The length property of an array is useful to resize or empty an array quickly. Let's apply length property on number array to resize the number of elements from 5 to 2, and the array can be emptied...",
    "detailedAnswer": "The length property of an array is useful to resize or empty an array quickly. Let's apply length property on number array to resize the number of elements from 5 to 2,\n\n     ```javascript\n     var array = [1, 2, 3, 4, 5];\n     console.log(array.length); // 5\n\n     array.length = 2;\n     console.log(array.length); // 2\n     console.log(array); // [1,2]\n     ```\n\n     and the array can be emptied too\n\n     ```javascript\n     var array = [1, 2, 3, 4, 5];\n     array.length = 0;\n     console.log(array.length); // 0\n     console.log(array); // []\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var array = [1, 2, 3, 4, 5];\n     console.log(array.length); // 5\n\n     array.length = 2;\n     console.log(array.length); // 2\n     console.log(array); // [1,2]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1324,
      1232,
      1093,
      1070
    ]
  },
  {
    "id": 1408,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is an observable",
    "shortAnswer": "An Observable is basically a function that can return a stream of values either synchronously or asynchronously to an observer over time. The consumer can get the value by calling `subscribe()` met...",
    "detailedAnswer": "An Observable is basically a function that can return a stream of values either synchronously or asynchronously to an observer over time. The consumer can get the value by calling `subscribe()` method.\n     Let's look at a simple example of an Observable\n\n     ```javascript\n     import { Observable } from \"rxjs\";\n\n     const observable = new Observable((observer) => {\n       setTimeout(() => {\n         observer.next(\"Message from a Observable!\");\n       }, 3000);\n     });\n\n     observable.subscribe((value) => console.log(value));\n     ```\n\n     ![Screenshot](images/observables.png)\n\n     **Note:** Observables are not part of the JavaScript language yet but they are being proposed to be added to the language\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "import { Observable } from \"rxjs\";\n\n     const observable = new Observable((observer) => {\n       setTimeout(() => {\n         observer.next(\"Message from a Observable!\");\n       }, 3000);\n     });\n\n     observable.subscribe((value) => console.log(value));",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1025,
      1160,
      1443,
      1376
    ]
  },
  {
    "id": 1409,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the difference between function and class declarations",
    "shortAnswer": "The main difference between function declarations and class declarations is `hoisting`. The function declarations are hoisted but not class declarations. **Classes:** **Constructor Function:**",
    "detailedAnswer": "The main difference between function declarations and class declarations is `hoisting`. The function declarations are hoisted but not class declarations.\n\n     **Classes:**\n\n     ```javascript\n     const user = new User(); // ReferenceError\n\n     class User {}\n     ```\n\n     **Constructor Function:**\n\n     ```javascript\n     const user = new User(); // No error\n\n     function User() {}\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const user = new User(); // ReferenceError\n\n     class User {}",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1259,
      1203,
      1129,
      1229
    ]
  },
  {
    "id": 1410,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is an async function",
    "shortAnswer": "An async function is a function declared with the `async` keyword which enables asynchronous, promise-based behavior to be written in a cleaner style by avoiding promise chains. These functions can...",
    "detailedAnswer": "An async function is a function declared with the `async` keyword which enables asynchronous, promise-based behavior to be written in a cleaner style by avoiding promise chains. These functions can contain zero or more `await` expressions.\n\n     Let's take a below async function example,\n\n     ```javascript\n     async function logger() {\n       let data = await fetch(\"http://someapi.com/users\"); // pause until fetch returns\n       console.log(data);\n     }\n     logger();\n     ```\n\n     It is basically syntax sugar over ES2015 promises and generators.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "async function logger() {\n       let data = await fetch(\"http://someapi.com/users\"); // pause until fetch returns\n       console.log(data);\n     }\n     logger();",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1389,
      1396,
      1055,
      1411
    ]
  },
  {
    "id": 1411,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "How do you prevent promises swallowing errors",
    "shortAnswer": "While using asynchronous code, JavaScript’s ES6 promises can make your life a lot easier without having callback pyramids and error handling on every second line. But Promises have some pitfalls an...",
    "detailedAnswer": "While using asynchronous code, JavaScript’s ES6 promises can make your life a lot easier without having callback pyramids and error handling on every second line. But Promises have some pitfalls and the biggest one is swallowing errors by default.\n\n     Let's say you expect to print an error to the console for all the below cases,\n\n     ```javascript\n     Promise.resolve(\"promised value\").then(function () {\n       throw new Error(\"error\");\n     });\n\n     Promise.reject(\"error value\").catch(function () {\n       throw new Error(\"error\");\n     });\n\n     new Promise(function (resolve, reject) {\n       throw new Error(\"error\");\n     });\n     ```\n\n     But there are many modern JavaScript environments that won't print any errors. You can fix this problem in different ways,\n\n     1. **Add catch block at the end of each chain:** You can add catch block to the end of each of your promise chains\n\n        ```javascript\n        Promise.resolve(\"promised value\")\n          .then(function () {\n            throw new Error(\"error\");\n          })\n          .catch(function (error) {\n            console.error(error.stack);\n          });\n        ```\n\n        But it is quite difficult to type for each promise chain and verbose too.\n\n     2. **Add done method:** You can replace first solution's then and catch blocks with done method\n\n        ```javascript\n        Promise.resolve(\"promised value\").done(function () {\n          throw new Error(\"error\");\n        });\n        ```\n\n        Let's say you want to fetch data using HTTP and later perform processing on the resulting data asynchronously. You can write `done` block as below,\n\n        ```javascript\n        getDataFromHttp()\n          .then(function (result) {\n            return processDataAsync(result);\n          })\n          .done(function (processed) {\n            displayData(processed);\n          });\n        ```\n\n        In future, if the processing library API changed to synchronous then you can remove `done` block as below,\n\n        ```javascript\n        getDataFromHttp().then(function (result) {\n          return displayData(processDataAsync(result));\n        });\n        ```\n\n        and then you forgot to add `done` block to `then` block leads to silent errors.\n\n     3. **Extend ES6 Promises by Bluebird:**\n        Bluebird extends the ES6 Promises API to avoid the issue in the second solution. This library has a “default” onRejection handler which will print all errors from rejected Promises to stderr. After installation, you can process unhandled rejections\n\n        ```javascript\n        Promise.onPossiblyUnhandledRejection(function (error) {\n          throw error;\n        });\n        ```\n\n        and discard a rejection, just handle it with an empty catch\n\n        ```javascript\n        Promise.reject(\"error value\").catch(function () {});\n        ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Promise.resolve(\"promised value\").then(function () {\n       throw new Error(\"error\");\n     });\n\n     Promise.reject(\"error value\").catch(function () {\n       throw new Error(\"error\");\n     });\n\n     new Promise(function (resolve, reject) {\n       throw new Error(\"error\");\n     });",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1392,
      1062,
      1057,
      1171
    ]
  },
  {
    "id": 1412,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is deno",
    "shortAnswer": "Deno is a simple, modern and secure runtime for JavaScript and TypeScript that uses V8 JavaScript engine and the Rust programming language. It solves the inherent problems of Node.Js and has been o...",
    "detailedAnswer": "Deno is a simple, modern and secure runtime for JavaScript and TypeScript that uses V8 JavaScript engine and the Rust programming language. It solves the inherent problems of Node.Js and has been officially released in May 2018. Unlike Node.JS, by default Deno executes the code in a sandbox, which means that runtime has no access to below areas:\n\n     1. The file system\n     2. The network\n     3. Execution of other scripts\n     4. The environment variables\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1005,
      1076,
      1438,
      1219
    ]
  },
  {
    "id": 1413,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "How do you make an object iterable in javascript",
    "shortAnswer": "By default, plain objects are not iterable. But you can make the object iterable by defining a `Symbol.iterator` property on it. Let's demonstrate this with an example, The above process can be sim...",
    "detailedAnswer": "By default, plain objects are not iterable. But you can make the object iterable by defining a `Symbol.iterator` property on it.\n\n     Let's demonstrate this with an example,\n\n     ```javascript\n     const collection = {\n       one: 1,\n       two: 2,\n       three: 3,\n       [Symbol.iterator]() {\n         const values = Object.keys(this);\n         let i = 0;\n         return {\n           next: () => {\n             return {\n               value: this[values[i++]],\n               done: i > values.length,\n             };\n           },\n         };\n       },\n     };\n\n     const iterator = collection[Symbol.iterator]();\n\n     console.log(iterator.next()); // → {value: 1, done: false}\n     console.log(iterator.next()); // → {value: 2, done: false}\n     console.log(iterator.next()); // → {value: 3, done: false}\n     console.log(iterator.next()); // → {value: undefined, done: true}\n     ```\n\n     The above process can be simplified using a generator function,\n\n     ```javascript\n     const collection = {\n       one: 1,\n       two: 2,\n       three: 3,\n       [Symbol.iterator]: function* () {\n         for (let key in this) {\n           yield this[key];\n         }\n       },\n     };\n     const iterator = collection[Symbol.iterator]();\n     console.log(iterator.next()); // {value: 1, done: false}\n     console.log(iterator.next()); // {value: 2, done: false}\n     console.log(iterator.next()); // {value: 3, done: false}\n     console.log(iterator.next()); // {value: undefined, done: true}\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const collection = {\n       one: 1,\n       two: 2,\n       three: 3,\n       [Symbol.iterator]() {\n         const values = Object.keys(this);\n         let i = 0;\n         return {\n           next: () => {\n             return {\n               value: this[values[i++]],\n               done: i > values.length,\n             };\n           },\n         };\n       },\n     };\n\n     const iterator = collection[Symbol.iterator]();\n\n     console.log(iterator.next()); // → {value: 1, done: false}\n     console.log(iterator.next()); // → {value: 2, done: false}\n     console.log(iterator.next()); // → {value: 3, done: false}\n     console.log(iterator.next()); // → {value: undefined, done: true}",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1199,
      1126,
      1282,
      1375
    ]
  },
  {
    "id": 1414,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What is a Proper Tail Call",
    "shortAnswer": "First, we should know about tail call before talking about \"Proper Tail Call\". A tail call is a subroutine or function call performed as the final action of a calling function. Whereas **Proper tai...",
    "detailedAnswer": "First, we should know about tail call before talking about \"Proper Tail Call\". A tail call is a subroutine or function call performed as the final action of a calling function. Whereas **Proper tail call(PTC)** is a technique where the program or code will not create additional stack frames for a recursion when the function call is a tail call.\n\n     For example, the below classic or head recursion of factorial function relies on stack for each step. Each step need to be processed upto `n * factorial(n - 1)`\n\n     ```javascript\n     function factorial(n) {\n       if (n === 0) {\n         return 1;\n       }\n       return n * factorial(n - 1);\n     }\n     console.log(factorial(5)); //120\n     ```\n\n     But if you use Tail recursion functions, they keep passing all the necessary data it needs down the recursion without relying on the stack.\n\n     ```javascript\n     function factorial(n, acc = 1) {\n       if (n === 0) {\n         return acc;\n       }\n       return factorial(n - 1, n * acc);\n     }\n     console.log(factorial(5)); //120\n     ```\n\n     The above pattern returns the same output as the first one. But the accumulator keeps track of total as an argument without using stack memory on recursive calls.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function factorial(n) {\n       if (n === 0) {\n         return 1;\n       }\n       return n * factorial(n - 1);\n     }\n     console.log(factorial(5)); //120",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1164,
      1380,
      1154,
      1136
    ]
  },
  {
    "id": 1415,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Intermediate",
    "question": "How do you check an object is a promise or not",
    "shortAnswer": "If you don't know if a value is a promise or not, wrapping the value as `Promise.resolve(value)` which returns a promise Another way is to check for `.then()` handler type **[⬆ Back to Top](#table-...",
    "detailedAnswer": "If you don't know if a value is a promise or not, wrapping the value as `Promise.resolve(value)` which returns a promise\n\n     ```javascript\n     function isPromise(object) {\n       if (Promise && Promise.resolve) {\n         return Promise.resolve(object) == object;\n       } else {\n         throw \"Promise not supported in your environment\";\n       }\n     }\n\n     var i = 1;\n     var promise = new Promise(function (resolve, reject) {\n       resolve();\n     });\n\n     console.log(isPromise(i)); // false\n     console.log(isPromise(promise)); // true\n     ```\n\n     Another way is to check for `.then()` handler type\n\n     ```javascript\n     function isPromise(value) {\n       return Boolean(value && typeof value.then === \"function\");\n     }\n     var i = 1;\n     var promise = new Promise(function (resolve, reject) {\n       resolve();\n     });\n\n     console.log(isPromise(i)); // false\n     console.log(isPromise(promise)); // true\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function isPromise(object) {\n       if (Promise && Promise.resolve) {\n         return Promise.resolve(object) == object;\n       } else {\n         throw \"Promise not supported in your environment\";\n       }\n     }\n\n     var i = 1;\n     var promise = new Promise(function (resolve, reject) {\n       resolve();\n     });\n\n     console.log(isPromise(i)); // false\n     console.log(isPromise(promise)); // true",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1118,
      1057,
      1056,
      1355
    ]
  },
  {
    "id": 1416,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "How to detect if a function is called as constructor",
    "shortAnswer": "You can use `new.target` pseudo-property to detect whether a function was called as a constructor(using the new operator) or as a regular function call. 1. If a constructor or function invoked usin...",
    "detailedAnswer": "You can use `new.target` pseudo-property to detect whether a function was called as a constructor(using the new operator) or as a regular function call.\n\n     1. If a constructor or function invoked using the new operator, new.target returns a reference to the constructor or function.\n     2. For function calls, new.target is undefined.\n\n     ```javascript\n     function Myfunc() {\n       if (new.target) {\n         console.log(\"called with new\");\n       } else {\n         console.log(\"not called with new\");\n       }\n     }\n\n     new Myfunc(); // called with new\n     Myfunc(); // not called with new\n     Myfunc.call({}); // not called with new\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function Myfunc() {\n       if (new.target) {\n         console.log(\"called with new\");\n       } else {\n         console.log(\"not called with new\");\n       }\n     }\n\n     new Myfunc(); // called with new\n     Myfunc(); // not called with new\n     Myfunc.call({}); // not called with new",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1027,
      1241,
      1196,
      1477
    ]
  },
  {
    "id": 1417,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are the differences between arguments object and rest parameter",
    "shortAnswer": "There are three main differences between arguments object and rest parameters 1. The arguments object is an array-like but not an array. Whereas the rest parameters are array instances. 2. The argu...",
    "detailedAnswer": "There are three main differences between arguments object and rest parameters\n\n     1. The arguments object is an array-like but not an array. Whereas the rest parameters are array instances.\n     2. The arguments object does not support methods such as sort, map, forEach, or pop. Whereas these methods can be used in rest parameters.\n     3. The rest parameters are only the ones that haven’t been given a separate name, while the arguments object contains all arguments passed to the function\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1148,
      1413,
      1203,
      1265
    ]
  },
  {
    "id": 1418,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Intermediate",
    "question": "What are the differences between spread operator and rest parameter",
    "shortAnswer": "Rest parameter collects all remaining elements into an array. Whereas Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. i.e, Rest paramet...",
    "detailedAnswer": "Rest parameter collects all remaining elements into an array. Whereas Spread operator allows iterables( arrays / objects / strings ) to be expanded into single arguments/elements. i.e, Rest parameter is opposite to the spread operator.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1186,
      1311,
      1420,
      1235
    ]
  },
  {
    "id": 1419,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Advanced",
    "question": "What are the different kinds of generators",
    "shortAnswer": "There are five kinds of generators, 1. **Generator function declaration:** 2. **Generator function expressions:**",
    "detailedAnswer": "There are five kinds of generators,\n\n     1. **Generator function declaration:**\n\n        ```javascript\n        function* myGenFunc() {\n          yield 1;\n          yield 2;\n          yield 3;\n        }\n        const genObj = myGenFunc();\n        ```\n\n     2. **Generator function expressions:**\n\n        ```javascript\n        const myGenFunc = function* () {\n          yield 1;\n          yield 2;\n          yield 3;\n        };\n        const genObj = myGenFunc();\n        ```\n\n     3. **Generator method definitions in object literals:**\n\n        ```javascript\n        const myObj = {\n          *myGeneratorMethod() {\n            yield 1;\n            yield 2;\n            yield 3;\n          },\n        };\n        const genObj = myObj.myGeneratorMethod();\n        ```\n\n     4. **Generator method definitions in class:**\n\n        ```javascript\n        class MyClass {\n          *myGeneratorMethod() {\n            yield 1;\n            yield 2;\n            yield 3;\n          }\n        }\n        const myObject = new MyClass();\n        const genObj = myObject.myGeneratorMethod();\n        ```\n\n     5. **Generator as a computed property:**\n\n        ```javascript\n        const SomeObj = {\n          *[Symbol.iterator]() {\n            yield 1;\n            yield 2;\n            yield 3;\n          },\n        };\n\n        console.log(Array.from(SomeObj)); // [ 1, 2, 3 ]\n        ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function* myGenFunc() {\n          yield 1;\n          yield 2;\n          yield 3;\n        }\n        const genObj = myGenFunc();",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1189,
      1310,
      1365,
      1312
    ]
  },
  {
    "id": 1420,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Advanced",
    "question": "What are the built-in iterables",
    "shortAnswer": "Below are the list of built-in iterables in javascript, 1. Arrays and TypedArrays 2. Strings: Iterate over each character or Unicode code-points",
    "detailedAnswer": "Below are the list of built-in iterables in javascript,\n\n     1. Arrays and TypedArrays\n     2. Strings: Iterate over each character or Unicode code-points\n     3. Maps: iterate over its key-value pairs\n     4. Sets: iterates over their elements\n     5. arguments: An array-like special variable in functions\n     6. DOM collection such as NodeList\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1365,
      1325,
      1311,
      1189
    ]
  },
  {
    "id": 1421,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the differences between for...of and for...in statements",
    "shortAnswer": "Both for...in and for...of statements iterate over js data structures. The only difference is over what they iterate: 1. for..in iterates over all enumerable property keys of an object 2. for..of i...",
    "detailedAnswer": "Both for...in and for...of statements iterate over js data structures. The only difference is over what they iterate:\n\n     1. for..in iterates over all enumerable property keys of an object\n     2. for..of iterates over the values of an iterable object.\n\n     Let's explain this difference with an example,\n\n     ```javascript\n     let arr = [\"a\", \"b\", \"c\"];\n\n     arr.newProp = \"newVlue\";\n\n     // key are the property keys\n     for (let key in arr) {\n       console.log(key); // 0, 1, 2 & newProp\n     }\n\n     // value are the property values\n     for (let value of arr) {\n       console.log(value); // a, b, c\n     }\n     ```\n\n     Since for..in loop iterates over the keys of the object, the first loop logs 0, 1, 2 and newProp while iterating over the array object. The for..of loop iterates over the values of a arr data structure and logs a, b, c in the console.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let arr = [\"a\", \"b\", \"c\"];\n\n     arr.newProp = \"newVlue\";\n\n     // key are the property keys\n     for (let key in arr) {\n       console.log(key); // 0, 1, 2 & newProp\n     }\n\n     // value are the property values\n     for (let value of arr) {\n       console.log(value); // a, b, c\n     }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1404,
      1223,
      1009,
      1117
    ]
  },
  {
    "id": 1422,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you define instance and non-instance properties",
    "shortAnswer": "The Instance properties must be defined inside of class methods. For example, name and age properties defined inside constructor as below, But Static(class) and prototype data properties must be de...",
    "detailedAnswer": "The Instance properties must be defined inside of class methods. For example, name and age properties defined inside constructor as below,\n\n     ```javascript\n     class Person {\n       constructor(name, age) {\n         this.name = name;\n         this.age = age;\n       }\n     }\n     ```\n\n     But Static(class) and prototype data properties must be defined outside of the ClassBody declaration. Let's assign the age value for Person class as below,\n\n     ```javascript\n     Person.staticAge = 30;\n     Person.prototype.prototypeAge = 40;\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "class Person {\n       constructor(name, age) {\n         this.name = name;\n         this.age = age;\n       }\n     }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1105,
      1178,
      1414,
      1170
    ]
  },
  {
    "id": 1423,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between isNaN and Number.isNaN?",
    "shortAnswer": "1. **isNaN**: The global function `isNaN` converts the argument to a Number and returns true if the resulting value is NaN. 2. **Number.isNaN**: This method does not convert the argument. But it re...",
    "detailedAnswer": "1. **isNaN**: The global function `isNaN` converts the argument to a Number and returns true if the resulting value is NaN.\n     2. **Number.isNaN**: This method does not convert the argument. But it returns true when the type is a Number and value is NaN.\n\n     Let's see the difference with an example,\n\n     ```javascript\n     isNaN(‘hello’);   // true\n     Number.isNaN('hello'); // false\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "isNaN(‘hello’);   // true\n     Number.isNaN('hello'); // false",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1153,
      1279,
      1273,
      1346
    ]
  },
  {
    "id": 1424,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "How to invoke an IIFE without any extra brackets?",
    "shortAnswer": "Immediately Invoked Function Expressions(IIFE) requires a pair of parenthesis to wrap the function which contains set of statements. Since both IIFE and void operator discard the result of an expre...",
    "detailedAnswer": "Immediately Invoked Function Expressions(IIFE) requires a pair of parenthesis to wrap the function which contains set of statements.\n\n     ```js\n     (function (dt) {\n       console.log(dt.toLocaleTimeString());\n     })(new Date());\n     ```\n\n     Since both IIFE and void operator discard the result of an expression, you can avoid the extra brackets using `void operator` for IIFE as below,\n\n     ```js\n     void (function (dt) {\n       console.log(dt.toLocaleTimeString());\n     })(new Date());\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "(function (dt) {\n       console.log(dt.toLocaleTimeString());\n     })(new Date());",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1226,
      1402,
      1020,
      1067
    ]
  },
  {
    "id": 1425,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "Is that possible to use expressions in switch cases?",
    "shortAnswer": "You might have seen expressions used in switch condition but it is also possible to use for switch cases by assigning true value for the switch condition. Let's see the weather condition based on t...",
    "detailedAnswer": "You might have seen expressions used in switch condition but it is also possible to use for switch cases by assigning true value for the switch condition. Let's see the weather condition based on temperature as an example,\n\n     ```js\n     const weather = (function getWeather(temp) {\n       switch (true) {\n         case temp < 0:\n           return \"freezing\";\n         case temp < 10:\n           return \"cold\";\n         case temp < 24:\n           return \"cool\";\n         default:\n           return \"unknown\";\n       }\n     })(10);\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const weather = (function getWeather(temp) {\n       switch (true) {\n         case temp < 0:\n           return \"freezing\";\n         case temp < 10:\n           return \"cold\";\n         case temp < 24:\n           return \"cool\";\n         default:\n           return \"unknown\";\n       }\n     })(10);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1273,
      1231,
      1157,
      1266
    ]
  },
  {
    "id": 1426,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the easiest way to ignore promise errors?",
    "shortAnswer": "The easiest and safest way to ignore promise errors is void that error. This approach is ESLint friendly too. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "The easiest and safest way to ignore promise errors is void that error. This approach is ESLint friendly too.\n\n     ```js\n     await promise.catch((e) => void e);\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "await promise.catch((e) => void e);",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1119,
      1395,
      1108,
      1054
    ]
  },
  {
    "id": 1427,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do style the console output using CSS?",
    "shortAnswer": "You can add CSS styling to the console output using the CSS format content specifier %c. The console string message can be appended after the specifier and CSS style in another argument. Let's prin...",
    "detailedAnswer": "You can add CSS styling to the console output using the CSS format content specifier %c. The console string message can be appended after the specifier and CSS style in another argument. Let's print the red color text using console.log and CSS specifier as below,\n\n     ```js\n     console.log(\"%cThis is a red text\", \"color:red\");\n     ```\n\n     It is also possible to add more styles for the content. For example, the font-size can be modified for the above text\n\n     ```js\n     console.log(\n       \"%cThis is a red text with bigger font\",\n       \"color:red; font-size:20px\"\n     );\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(\"%cThis is a red text\", \"color:red\");",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1297,
      1104,
      1073,
      1125
    ]
  },
  {
    "id": 1428,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is nullish coalescing operator (??)?",
    "shortAnswer": "It is a logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand. This can be contrasted with...",
    "detailedAnswer": "It is a logical operator that returns its right-hand side operand when its left-hand side operand is null or undefined, and otherwise returns its left-hand side operand. This can be contrasted with the logical OR (||) operator, which returns the right-hand side operand if the left operand is any falsy value, not only null or undefined.\n\n     ```js\n     console.log(null ?? true); // true\n     console.log(false ?? true); // false\n     console.log(undefined ?? true); // true\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(null ?? true); // true\n     console.log(false ?? true); // false\n     console.log(undefined ?? true); // true",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1311,
      1419,
      1312,
      1418
    ]
  },
  {
    "id": 1429,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you group and nest console output?",
    "shortAnswer": "The `console.group()` can be used to group related log messages to be able to easily read the logs and use console.groupEnd()to close the group. Along with this, you can also nest groups which allo...",
    "detailedAnswer": "The `console.group()` can be used to group related log messages to be able to easily read the logs and use console.groupEnd()to close the group. Along with this, you can also nest groups which allows to output message in hierarchical manner.\n\n     For example, if you’re logging a user’s details:\n\n     ```js\n     console.group(\"User Details\");\n     console.log(\"name: Sudheer Jonna\");\n     console.log(\"job: Software Developer\");\n\n     // Nested Group\n     console.group(\"Address\");\n     console.log(\"Street: Commonwealth\");\n     console.log(\"City: Los Angeles\");\n     console.log(\"State: California\");\n\n     // Close nested group\n     console.groupEnd();\n\n     // Close outer group\n     console.groupEnd();\n     ```\n\n     You can also use `console.groupCollapsed()` instead of `console.group()` if you want the groups to be collapsed by default.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.group(\"User Details\");\n     console.log(\"name: Sudheer Jonna\");\n     console.log(\"job: Software Developer\");\n\n     // Nested Group\n     console.group(\"Address\");\n     console.log(\"Street: Commonwealth\");\n     console.log(\"City: Los Angeles\");\n     console.log(\"State: California\");\n\n     // Close nested group\n     console.groupEnd();\n\n     // Close outer group\n     console.groupEnd();",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1246,
      1357,
      1200,
      1158
    ]
  },
  {
    "id": 1430,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between dense and sparse arrays?",
    "shortAnswer": "An array contains items at each index starting from first(0) to last(array.length - 1) is called as Dense array. Whereas if at least one item is missing at any index, the array is called as sparse....",
    "detailedAnswer": "An array contains items at each index starting from first(0) to last(array.length - 1) is called as Dense array. Whereas if at least one item is missing at any index, the array is called as sparse.\n\n     Let's see the below two kind of arrays,\n\n     ```js\n     const avengers = [\"Ironman\", \"Hulk\", \"CaptainAmerica\"];\n     console.log(avengers[0]); // 'Ironman'\n     console.log(avengers[1]); // 'Hulk'\n     console.log(avengers[2]); // 'CaptainAmerica'\n     console.log(avengers.length); // 3\n\n     const justiceLeague = [\"Superman\", \"Aquaman\", , \"Batman\"];\n     console.log(justiceLeague[0]); // 'Superman'\n     console.log(justiceLeague[1]); // 'Aquaman'\n     console.log(justiceLeague[2]); // undefined\n     console.log(justiceLeague[3]); // 'Batman'\n     console.log(justiceLeague.length); // 4\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const avengers = [\"Ironman\", \"Hulk\", \"CaptainAmerica\"];\n     console.log(avengers[0]); // 'Ironman'\n     console.log(avengers[1]); // 'Hulk'\n     console.log(avengers[2]); // 'CaptainAmerica'\n     console.log(avengers.length); // 3\n\n     const justiceLeague = [\"Superman\", \"Aquaman\", , \"Batman\"];\n     console.log(justiceLeague[0]); // 'Superman'\n     console.log(justiceLeague[1]); // 'Aquaman'\n     console.log(justiceLeague[2]); // undefined\n     console.log(justiceLeague[3]); // 'Batman'\n     console.log(justiceLeague.length); // 4",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1372,
      1116,
      1113,
      1029
    ]
  },
  {
    "id": 1431,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What are the different ways to create sparse arrays?",
    "shortAnswer": "There are 4 different ways to create sparse arrays in JavaScript 1. **Array literal:** Omit a value when using the array literal 2. **Array() constructor:** Invoking Array(length) or new Array(length)",
    "detailedAnswer": "There are 4 different ways to create sparse arrays in JavaScript\n\n     1. **Array literal:** Omit a value when using the array literal\n        ```js\n        const justiceLeague = [\"Superman\", \"Aquaman\", , \"Batman\"];\n        console.log(justiceLeague); // ['Superman', 'Aquaman', empty ,'Batman']\n        ```\n     2. **Array() constructor:** Invoking Array(length) or new Array(length)\n        ```js\n        const array = Array(3);\n        console.log(array); // [empty, empty ,empty]\n        ```\n     3. **Delete operator:** Using delete array[index] operator on the array\n        ```js\n        const justiceLeague = [\"Superman\", \"Aquaman\", \"Batman\"];\n        delete justiceLeague[1];\n        console.log(justiceLeague); // ['Superman', empty, ,'Batman']\n        ```\n     4. **Increase length property:** Increasing length property of an array\n        ```js\n        const justiceLeague = [\"Superman\", \"Aquaman\", \"Batman\"];\n        justiceLeague.length = 5;\n        console.log(justiceLeague); // ['Superman', 'Aquaman', 'Batman', empty, empty]\n        ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const justiceLeague = [\"Superman\", \"Aquaman\", , \"Batman\"];\n        console.log(justiceLeague); // ['Superman', 'Aquaman', empty ,'Batman']",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1470,
      1006,
      1160,
      1157
    ]
  },
  {
    "id": 1432,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "What is the difference between setTimeout, setImmediate and process.nextTick?",
    "shortAnswer": "1. **Set Timeout:** setTimeout() is to schedule execution of a one-time callback after delay milliseconds. 2. **Set Immediate:** The setImmediate function is used to execute a function right after ...",
    "detailedAnswer": "1. **Set Timeout:** setTimeout() is to schedule execution of a one-time callback after delay milliseconds.\n     2. **Set Immediate:** The setImmediate function is used to execute a function right after the current event loop finishes.\n     3. **Process NextTick:** If process.nextTick() is called in a given phase, all the callbacks passed to process.nextTick() will be resolved before the event loop continues. This will block the event loop and create I/O Starvation if process.nextTick() is called recursively.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1355,
      1063,
      1397,
      1171
    ]
  },
  {
    "id": 1433,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you reverse an array without modifying original array?",
    "shortAnswer": "The `reverse()` method reverses the order of the elements in an array but it mutates the original array. Let's take a simple example to demonistrate this case, There are few solutions that won't mu...",
    "detailedAnswer": "The `reverse()` method reverses the order of the elements in an array but it mutates the original array. Let's take a simple example to demonistrate this case,\n\n     ```javascript\n     const originalArray = [1, 2, 3, 4, 5];\n     const newArray = originalArray.reverse();\n\n     console.log(newArray); // [ 5, 4, 3, 2, 1]\n     console.log(originalArray); // [ 5, 4, 3, 2, 1]\n     ```\n\n     There are few solutions that won't mutate the original array. Let's take a look.\n\n     1. **Using slice and reverse methods:**\n        In this case, just invoke the `slice()` method on the array to create a shallow copy followed by `reverse()` method call on the copy.\n\n        ```javascript\n        const originalArray = [1, 2, 3, 4, 5];\n        const newArray = originalArray.slice().reverse(); //Slice an array gives a new copy\n\n        console.log(originalArray); // [1, 2, 3, 4, 5]\n        console.log(newArray); // [ 5, 4, 3, 2, 1]\n        ```\n\n     2. **Using spread and reverse methods:**\n        In this case, let's use the spread syntax (...) to create a copy of the array followed by `reverse()` method call on the copy.\n\n        ```javascript\n        const originalArray = [1, 2, 3, 4, 5];\n        const newArray = [...originalArray].reverse();\n\n        console.log(originalArray); // [1, 2, 3, 4, 5]\n        console.log(newArray); // [ 5, 4, 3, 2, 1]\n        ```\n\n     3. **Using reduce and spread methods:**\n        Here execute a reducer function on an array elements and append the accumulated array on right side using spread syntax\n\n        ```javascript\n        const originalArray = [1, 2, 3, 4, 5];\n        const newArray = originalArray.reduce((accumulator, value) => {\n          return [value, ...accumulator];\n        }, []);\n\n        console.log(originalArray); // [1, 2, 3, 4, 5]\n        console.log(newArray); // [ 5, 4, 3, 2, 1]\n        ```\n\n     4. **Using reduceRight and spread methods:**\n        Here execute a right reducer function(i.e. opposite direction of reduce method) on an array elements and append the accumulated array on left side using spread syntax\n\n        ```javascript\n        const originalArray = [1, 2, 3, 4, 5];\n        const newArray = originalArray.reduceRight((accumulator, value) => {\n          return [...accumulator, value];\n        }, []);\n\n        console.log(originalArray); // [1, 2, 3, 4, 5]\n        console.log(newArray); // [ 5, 4, 3, 2, 1]\n        ```\n\n     5. **Using reduceRight and push methods:**\n        Here execute a right reducer function(i.e. opposite direction of reduce method) on an array elements and push the iterated value to the accumulator\n\n        ```javascript\n        const originalArray = [1, 2, 3, 4, 5];\n        const newArray = originalArray.reduceRight((accumulator, value) => {\n          accumulator.push(value);\n          return accumulator;\n        }, []);\n\n        console.log(originalArray); // [1, 2, 3, 4, 5]\n        console.log(newArray); // [ 5, 4, 3, 2, 1]\n        ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const originalArray = [1, 2, 3, 4, 5];\n     const newArray = originalArray.reverse();\n\n     console.log(newArray); // [ 5, 4, 3, 2, 1]\n     console.log(originalArray); // [ 5, 4, 3, 2, 1]",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1271,
      1304,
      1277,
      1350
    ]
  },
  {
    "id": 1434,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you create custom HTML element?",
    "shortAnswer": "The creation of custom HTML elements involves two main steps, 1. **Define your custom HTML element:** First you need to define some custom class by extending HTMLElement class. After that define yo...",
    "detailedAnswer": "The creation of custom HTML elements involves two main steps,\n\n     1. **Define your custom HTML element:** First you need to define some custom class by extending HTMLElement class.\n        After that define your component properties (styles,text etc) using `connectedCallback` method.\n        **Note:** The browser exposes a function called `customElements.define` inorder to reuse the element.\n        ```javascript\n        class CustomElement extends HTMLElement {\n          connectedCallback() {\n            this.innerHTML = \"This is a custom element\";\n          }\n        }\n        customElements.define(\"custom-element\", CustomElement);\n        ```\n     2. **Use custom element just like other HTML element:** Declare your custom element as a HTML tag.\n\n     ```javascript\n        <body>\n             <custom-element>\n        </body>\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "class CustomElement extends HTMLElement {\n          connectedCallback() {\n            this.innerHTML = \"This is a custom element\";\n          }\n        }\n        customElements.define(\"custom-element\", CustomElement);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1245,
      1323,
      1007,
      1164
    ]
  },
  {
    "id": 1435,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What is global execution context?",
    "shortAnswer": "The global execution context is the default or first execution context that is created by the JavaScript engine before any code is executed(i.e, when the file first loads in the browser). All the g...",
    "detailedAnswer": "The global execution context is the default or first execution context that is created by the JavaScript engine before any code is executed(i.e, when the file first loads in the browser). All the global code that is not inside a function or object will be executed inside this global execution context. Since JS engine is single threaded there will be only one global environment and there will be only one global execution context.\n\n     For example, the below code other than code inside any function or object is executed inside the global execution context.\n\n     ```javascript\n     var x = 10;\n\n     function A() {\n       console.log(\"Start function A\");\n\n       function B() {\n         console.log(\"In function B\");\n       }\n\n       B();\n     }\n\n     A();\n\n     console.log(\"GlobalContext\");\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "var x = 10;\n\n     function A() {\n       console.log(\"Start function A\");\n\n       function B() {\n         console.log(\"In function B\");\n       }\n\n       B();\n     }\n\n     A();\n\n     console.log(\"GlobalContext\");",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1401,
      1269,
      1109,
      1270
    ]
  },
  {
    "id": 1436,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Advanced",
    "question": "What is function execution context?",
    "shortAnswer": "Whenever a function is invoked, the JavaScript engine creates a different type of Execution Context known as a Function Execution Context (FEC) within the Global Execution Context (GEC) to evaluate...",
    "detailedAnswer": "Whenever a function is invoked, the JavaScript engine creates a different type of Execution Context known as a Function Execution Context (FEC) within the Global Execution Context (GEC) to evaluate and execute the code within that function.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1329,
      1141,
      1341,
      1015
    ]
  },
  {
    "id": 1437,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is debouncing?",
    "shortAnswer": "Debouncing is a programming technique used to limit how often a function is executed. Specifically, it ensures that a function is only triggered after a certain amount of time has passed since it w...",
    "detailedAnswer": "Debouncing is a programming technique used to limit how often a function is executed. Specifically, it ensures that a function is only triggered after a certain amount of time has passed since it was last invoked. This prevents unnecessary or excessive function calls, which can help optimize performance and reduce unnecessary CPU usage or API requests.\n\n    For example, when a user types in a search box, you typically want to wait until they’ve finished typing before fetching suggestions. Without debouncing, an API call would be triggered on every keystroke, potentially causing performance issues. With debouncing, the function call is postponed until the user stops typing for a specified period (e.g., 300ms). If the user types again before this time elapses, the timer resets.\n\n    **Typical use cases for debouncing include:**\n\n    *   Search box suggestions (wait until typing pauses before fetching results)\n    *   Auto-saving text fields (save only after the user stops typing)\n    *   Preventing double-clicks on buttons\n    *   Handling window resize or scroll events efficiently\n\n    **Example Debounce Function:**\n\n    JavaScript\n\n    ```css\n    function debounce(func, timeout = 500) {\n      let timer;\n      return function (...args) {\n        clearTimeout(timer);\n        timer = setTimeout(() => {\n          func.apply(this, args);\n        }, timeout);\n      };\n    }\n    ```\n\n    **Usage Example:**\n\n    JavaScript\n\n    ```css\n    function fetchResults() {\n      console.log(\"Fetching input suggestions\");\n    }\n    const processChange = debounce(fetchResults, 300);\n\n    // Attach to input element\n    <input type=\"text\" onkeyup=\"processChange()\" />\n\n    // Attach to button\n    <button onclick=\"processChange()\">Click me</button>\n\n    // Attach to window event\n    window.addEventListener(\"scroll\", processChange);\n    ```\n\n    **How it works:**  \n    When `processChange` is invoked (e.g., by typing or clicking), any pending execution is canceled, and the function is scheduled to run after the specified delay. If another event occurs before the delay is up, the timer resets, and the function will only run after events have stopped for the delay duration.\n\n    Debouncing is an essential tool for improving user experience and application performance, especially when dealing with events that can fire rapidly and repeatedly.\n\n **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "css\n    function debounce(func, timeout = 500) {\n      let timer;\n      return function (...args) {\n        clearTimeout(timer);\n        timer = setTimeout(() => {\n          func.apply(this, args);\n        }, timeout);\n      };\n    }",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1277,
      1090,
      1007,
      1188
    ]
  },
  {
    "id": 1438,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is throttling?",
    "shortAnswer": "Throttling is a programming technique used to control the rate at which a function is executed. When an event is triggered continuously—such as during window resizing, scrolling, or mouse movement—...",
    "detailedAnswer": "Throttling is a programming technique used to control the rate at which a function is executed. When an event is triggered continuously—such as during window resizing, scrolling, or mouse movement—throttling ensures that the associated event handler is not called more often than a specified interval. This helps improve performance by reducing the number of expensive function calls and preventing performance bottlenecks.\n\n      **Common use cases:**\n\n      *   Window resize events\n      *   Scroll events\n      *   Mouse movement or drag events\n      *   API rate limiting\n\n      **How does throttling work?**  \n      Throttling will execute the function at most once every specified time interval, ignoring additional calls until the interval has passed.\n\n      **Example: Throttle Implementation and Usage**\n\n      JavaScript\n\n      ```css\n      // Simple throttle function: allows 'func' to run at most once every 'limit' ms\n      function throttle(func, limit) {\n        let inThrottle = false;\n        return function(...args) {\n          if (!inThrottle) {\n            func.apply(this, args);\n            inThrottle = true;\n            setTimeout(() => (inThrottle = false), limit);\n          }\n        };\n      }\n\n      // Usage: throttling a scroll event handler\n      function handleScrollAnimation() {\n        console.log('Scroll event triggered');\n      }\n\n      window.addEventListener(\n        \"scroll\",\n        throttle(handleScrollAnimation, 100) // Will run at most once every 100ms\n      );\n      ```\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "css\n      // Simple throttle function: allows 'func' to run at most once every 'limit' ms\n      function throttle(func, limit) {\n        let inThrottle = false;\n        return function(...args) {\n          if (!inThrottle) {\n            func.apply(this, args);\n            inThrottle = true;\n            setTimeout(() => (inThrottle = false), limit);\n          }\n        };\n      }\n\n      // Usage: throttling a scroll event handler\n      function handleScrollAnimation() {\n        console.log('Scroll event triggered');\n      }\n\n      window.addEventListener(\n        \"scroll\",\n        throttle(handleScrollAnimation, 100) // Will run at most once every 100ms\n      );",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1443,
      1377,
      1425,
      1437
    ]
  },
  {
    "id": 1439,
    "subject": "JavaScript",
    "topic": "ES6+ Features",
    "difficulty": "Beginner",
    "question": "What is optional chaining?",
    "shortAnswer": "According to MDN official docs, the optional chaining operator (?.) permits reading the value of a property located deep within a chain of connected objects without having to expressly validate tha...",
    "detailedAnswer": "According to MDN official docs, the optional chaining operator (?.) permits reading the value of a property located deep within a chain of connected objects without having to expressly validate that each reference in the chain is valid.\n\n     The ?. operator is like the . chaining operator, except that instead of causing an error if a reference is nullish (null or undefined), the expression short-circuits with a return value of undefined. When used with function calls, it returns undefined if the given function does not exist.\n\n     ```js\n     const adventurer = {\n       name: \"Alice\",\n       cat: {\n         name: \"Dinah\",\n       },\n     };\n\n     const dogName = adventurer.dog?.name;\n     console.log(dogName);\n     // expected output: undefined\n\n     console.log(adventurer.someNonExistentMethod?.());\n     // expected output: undefined\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const adventurer = {\n       name: \"Alice\",\n       cat: {\n         name: \"Dinah\",\n       },\n     };\n\n     const dogName = adventurer.dog?.name;\n     console.log(dogName);\n     // expected output: undefined\n\n     console.log(adventurer.someNonExistentMethod?.());\n     // expected output: undefined",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1235,
      1365,
      1189,
      1313
    ]
  },
  {
    "id": 1440,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What is an environment record?",
    "shortAnswer": "According to ECMAScript specification 262 (9.1): > [Environment Record](https://262.ecma-international.org/12.0/#sec-environment-records) is a specification type used to define the association of I...",
    "detailedAnswer": "According to ECMAScript specification 262 (9.1):\n\n     > [Environment Record](https://262.ecma-international.org/12.0/#sec-environment-records) is a specification type used to define the association of Identifiers to specific variables and functions, based upon the lexical nesting structure of ECMAScript code.\n\n     Usually an Environment Record is associated with some specific syntactic structure of ECMAScript code such as a FunctionDeclaration, a BlockStatement, or a Catch clause of a TryStatement.\n\n     Each time such code is evaluated, a new Environment Record is created to record the identifier bindings that are created by that code.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1319,
      1222,
      1070,
      1007
    ]
  },
  {
    "id": 1441,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "How to verify if a variable is an array?",
    "shortAnswer": "It is possible to check if a variable is an array instance using 3 different ways, 1. Array.isArray() method: The `Array.isArray(value)` utility function is used to determine whether value is an ar...",
    "detailedAnswer": "It is possible to check if a variable is an array instance using 3 different ways,\n\n     1. Array.isArray() method:\n\n        The `Array.isArray(value)` utility function is used to determine whether value is an array or not. This function returns a true boolean value if the variable is an array and a false value if it is not.\n\n        ```javascript\n        const numbers = [1, 2, 3];\n        const user = { name: \"John\" };\n        Array.isArray(numbers); // true\n        Array.isArray(user); //false\n        ```\n\n     2. instanceof operator:\n\n        The instanceof operator is used to check the type of an array at run time. It returns true if the type of a variable is an Array other false for other type.\n\n        ```javascript\n        const numbers = [1, 2, 3];\n        const user = { name: \"John\" };\n        console.log(numbers instanceof Array); // true\n        console.log(user instanceof Array); // false\n        ```\n\n     3. Checking constructor type:\n\n        The constructor property of the variable is used to determine whether the variable Array type or not.\n\n        ```javascript\n        const numbers = [1, 2, 3];\n        const user = { name: \"John\" };\n        console.log(numbers.constructor === Array); // true\n        console.log(user.constructor === Array); // false\n        ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const numbers = [1, 2, 3];\n        const user = { name: \"John\" };\n        Array.isArray(numbers); // true\n        Array.isArray(user); //false",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1215,
      1448,
      1018,
      1147
    ]
  },
  {
    "id": 1442,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is pass by value and pass by reference?",
    "shortAnswer": "Pass-by-value creates a new space in memory and makes a copy of a value. Primitives such as string, number, boolean etc will actually create a new copy. Hence, updating one value doesn't impact the...",
    "detailedAnswer": "Pass-by-value creates a new space in memory and makes a copy of a value. Primitives such as string, number, boolean etc will actually create a new copy. Hence, updating one value doesn't impact the other value. i.e, The values are independent of each other.\n\n     ```javascript\n     let a = 5;\n     let b = a;\n\n     b++;\n     console.log(a, b); //5, 6\n     ```\n\n     In the above code snippet, the value of `a` is assigned to `b` and the variable `b` has been incremented. Since there is a new space created for variable `b`, any update on this variable doesn't impact the variable `a`.\n\n     Pass by reference doesn't create a new space in memory but the new variable adopts a memory address of an initial variable. Non-primitives such as objects, arrays and functions gets the reference of the initiable variable. i.e, updating one value will impact the other variable.\n\n     ```javascript\n     let user1 = {\n       name: \"John\",\n       age: 27,\n     };\n     let user2 = user1;\n     user2.age = 30;\n\n     console.log(user1.age, user2.age); // 30, 30\n     ```\n\n     In the above code snippet, updating the `age` property of one object will impact the other property due to the same reference.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let a = 5;\n     let b = a;\n\n     b++;\n     console.log(a, b); //5, 6",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1320,
      1135,
      1178,
      1109
    ]
  },
  {
    "id": 1443,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the differences between primitives and non-primitives?",
    "shortAnswer": "JavaScript language has both primitives and non-primitives but there are few differences between them as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "JavaScript language has both primitives and non-primitives but there are few differences between them as below,\n\n     | Primitives                 | Non-primitives       |\n     | -------------------------- | -------------------- |\n     | These types are predefined | Created by developer |\n     | These are immutable        | Mutable              |\n     | Compare by value           | Compare by reference |\n     | Stored in Stack            | Stored in heap       |\n     | Contain certain value      | Can contain NULL too |\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1376,
      1105,
      1164,
      1025
    ]
  },
  {
    "id": 1444,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "How do you create your own bind method using either call or apply method?",
    "shortAnswer": "The custom bind function needs to be created on Function prototype inorder to use it as other builtin functions. This custom function should return a function similar to original bind method and th...",
    "detailedAnswer": "The custom bind function needs to be created on Function prototype inorder to use it as other builtin functions. This custom function should return a function similar to original bind method and the implementation of inner function needs to use apply method call.\n\n     The function which is going to bind using custom `myOwnBind` method act as the attached function(`boundTargetFunction`) and argument as the object for `apply` method call.\n\n     ```js\n     Function.prototype.myOwnBind = function (whoIsCallingMe) {\n       if (typeof this !== \"function\") {\n         throw new Error(this + \"cannot be bound as it's not callable\");\n       }\n       const boundTargetFunction = this;\n       return function () {\n         boundTargetFunction.apply(whoIsCallingMe, arguments);\n       };\n     };\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "Function.prototype.myOwnBind = function (whoIsCallingMe) {\n       if (typeof this !== \"function\") {\n         throw new Error(this + \"cannot be bound as it's not callable\");\n       }\n       const boundTargetFunction = this;\n       return function () {\n         boundTargetFunction.apply(whoIsCallingMe, arguments);\n       };\n     };",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1174,
      1075,
      1279,
      1168
    ]
  },
  {
    "id": 1445,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the differences between pure and impure functions?",
    "shortAnswer": "Some of the major differences between pure and impure function are as below, **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Some of the major differences between pure and impure function are as below,\n\n| Pure function                       | Impure function                                                        |\n| ----------------------------------- | ---------------------------------------------------------------------- |\n| It has no side effects              | It causes side effects                                                 |\n| It is always return the same result | It returns different result on each call                               |\n| Easy to read and debug              | Difficult to read and debug because they are affected by external code |\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1081,
      1012,
      1474,
      1010
    ]
  },
  {
    "id": 1446,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is referential transparency?",
    "shortAnswer": "An expression in javascript that can be replaced by its value without affecting the behaviour of the program is called referential transparency. Pure functions are referentially transparent. **[⬆ B...",
    "detailedAnswer": "An expression in javascript that can be replaced by its value without affecting the behaviour of the program is called referential transparency. Pure functions are referentially transparent.\n\n```javascript\nconst add = (x, y) => x + y;\nconst multiplyBy2 = (x) => x * 2;\n\n//Now add (2, 3) can be replaced by 5.\n\nmultiplyBy2(add(2, 3));\n```\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const add = (x, y) => x + y;\nconst multiplyBy2 = (x) => x * 2;\n\n//Now add (2, 3) can be replaced by 5.\n\nmultiplyBy2(add(2, 3));",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1277,
      1070,
      1084,
      1098
    ]
  },
  {
    "id": 1447,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "What are the possible side-effects in javascript?",
    "shortAnswer": "A side effect is the modification of the state through the invocation of a function or expression. These side effects make our function impure by default. Below are some side effects which make fun...",
    "detailedAnswer": "A side effect is the modification of the state through the invocation of a function or expression. These side effects make our function impure by default. Below are some side effects which make function impure,\n\n- Making an HTTP request. Asynchronous functions such as fetch and promise are impure.\n- DOM manipulations\n- Mutating the input data\n- Printing to a screen or console: For example, console.log() and alert()\n- Fetching the current time\n- Math.random() calls: Modifies the internal state of Math object\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1253,
      1004,
      1461,
      1137
    ]
  },
  {
    "id": 1448,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are compose and pipe functions?",
    "shortAnswer": "The \"compose\" and \"pipe\" are two techniques commonly used in functional programming to simplify complex operations and make code more readable. They are not native to JavaScript and higher-order fu...",
    "detailedAnswer": "The \"compose\" and \"pipe\" are two techniques commonly used in functional programming to simplify complex operations and make code more readable. They are not native to JavaScript and higher-order functions. the `compose()` applies right to left any number of functions to the output of the previous function.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1068,
      1450,
      1014,
      1083
    ]
  },
  {
    "id": 1449,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is module pattern?",
    "shortAnswer": "Module pattern is a designed pattern used to wrap a set of variables and functions together in a single scope returned as an object. JavaScript doesn't have access specifiers similar to other langu...",
    "detailedAnswer": "Module pattern is a designed pattern used to wrap a set of variables and functions together in a single scope returned as an object. JavaScript doesn't have access specifiers similar to other languages(Java, Python, etc) to provide private scope. It uses IIFE (Immediately invoked function expression) to allow for private scopes. i.e., a closure that protect variables and methods.\n\n     The module pattern looks like below,\n\n     ```javascript\n     (function () {\n       // Private variables or functions goes here.\n\n       return {\n         // Return public variables or functions here.\n       };\n     })();\n     ```\n\n     Let's see an example of a module pattern for an employee with private and public access,\n\n     ```javascript\n     const createEmployee = (function () {\n       // Private\n       const name = \"John\";\n       const department = \"Sales\";\n       const getEmployeeName = () => name;\n       const getDepartmentName = () => department;\n\n       // Public\n       return {\n         name,\n         department,\n         getName: () => getEmployeeName(),\n         getDepartment: () => getDepartmentName(),\n       };\n     })();\n\n     console.log(createEmployee.name);\n     console.log(createEmployee.department);\n     console.log(createEmployee.getName());\n     console.log(createEmployee.getDepartment());\n     ```\n\n     **Note:** It mimic the concepts of classes with private variables and methods.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "(function () {\n       // Private variables or functions goes here.\n\n       return {\n         // Return public variables or functions here.\n       };\n     })();",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1236,
      1076,
      1156,
      1030
    ]
  },
  {
    "id": 1450,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is Function Composition?",
    "shortAnswer": "It is an approach where the result of one function is passed on to the next function, which is passed to another until the final function is executed for the final result. **[⬆ Back to Top](#table-...",
    "detailedAnswer": "It is an approach where the result of one function is passed on to the next function, which is passed to another until the final function is executed for the final result.\n\n     ```javascript\n     //example\n     const double = (x) => x * 2;\n     const square = (x) => x * x;\n\n     var output1 = double(2);\n     var output2 = square(output1);\n     console.log(output2);\n\n     var output_final = square(double(2));\n     console.log(output_final);\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "//example\n     const double = (x) => x * 2;\n     const square = (x) => x * x;\n\n     var output1 = double(2);\n     var output2 = square(output1);\n     console.log(output2);\n\n     var output_final = square(double(2));\n     console.log(output_final);",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1069,
      1071,
      1022,
      1010
    ]
  },
  {
    "id": 1451,
    "subject": "JavaScript",
    "topic": "Async & Event Loop",
    "difficulty": "Beginner",
    "question": "How to use await outside of async function prior to ES2022?",
    "shortAnswer": "Prior to ES2022, if you attempted to use an await outside of an async function resulted in a SyntaxError. But you can fix this issue with an alternative IIFE (Immediately Invoked Function Expressio...",
    "detailedAnswer": "Prior to ES2022, if you attempted to use an await outside of an async function resulted in a SyntaxError.\n\n     ```javascript\n     await Promise.resolve(console.log(\"Hello await\")); // SyntaxError: await is only valid in async function\n     ```\n\n     But you can fix this issue with an alternative IIFE (Immediately Invoked Function Expression) to get access to the feature.\n\n     ```javascript\n     (async function () {\n       await Promise.resolve(console.log(\"Hello await\")); // Hello await\n     })();\n     ```\n\n     In ES2022, you can write top-level await without writing any hacks.\n\n     ```javascript\n     await Promise.resolve(console.log(\"Hello await\")); //Hello await\n     ```\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "await Promise.resolve(console.log(\"Hello await\")); // SyntaxError: await is only valid in async function",
    "interviewTip": "Walk the interviewer through the Event Loop, Call Stack, Web APIs, Macrotask Queue, and Microtask Queue (Promises take precedence).",
    "relatedQuestions": [
      1390,
      1393,
      1055,
      1063
    ]
  },
  {
    "id": 1452,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the purpose of the this keyword in JavaScript?",
    "shortAnswer": "The `this` keyword in JavaScript refers to **the object that is executing the current function**. Its value is determined by **how a function is called**, not where it is defined.  `this` is essent...",
    "detailedAnswer": "The `this` keyword in JavaScript refers to **the object that is executing the current function**. Its value is determined by **how a function is called**, not where it is defined.  `this` is essential for writing object-oriented and event-driven code, as it allows methods to interact with the data of the object they belong to.\n\n\n  **Example 1: this in a Global Context**\n\n  ```javascript\n  console.log(this);\n  ```\n\n  - In a global context, this refers to the global object (e.g., window in a browser).\n\n  **Example 2: this in a Function**\n\n  ```javascript\n  function displayThis() {\n    console.log(this);\n  }\n\n  displayThis();\n  ```\n\n  - In a regular function, this refers to the global object(window in browser and global in nodejs) for non-strict mode.  In strict mode, it's value is undefined.\n\n  **Example 3: this in a Method**\n\n  ```javascript\n  const person = {\n    name: \"John\",\n    greet: function () {\n      console.log(\"Hello, \" + this.name);\n    },\n  };\n\n  person.greet();\n  ```\n\n  - In a method, this refers to the object that owns the method (person in the case).\n\n  **Example 4: this in an Event Handler**\n\n  ```javascript\n   document.getElementById(\"myButton\").addEventListener(\"click\", function () {\n            console.log(this);\n   });\n  ```\n\n  - In an event handler, this refers to the element that triggered the event (the button in this case).\n\n  **Example 5: `this` with Arrow Functions**\n\n  ```javascript\n        const obj = {\n          age: 42,\n          regular: function() { console.log(this.age); },\n          arrow: () => { console.log(this.age); }\n        };\n        obj.regular(); // 42 (this refers to obj)\n        obj.arrow();   // undefined (this refers to the outer scope, not obj)\n  ```\n  - Arrow functions do not have their own `this` binding; they inherit it from their surrounding (lexical) context.\n\n  **Example 6: this in Constructor Functions / Classes**\n    \n  ```javascript\n    function Person(name) {\n      this.name = name;\n    }\n    \n    const p1 = new Person('Sudheer');\n    console.log(p1.name); // Sudheer\n  ```\n   - When used with new, this refers to the newly created object.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "console.log(this);",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1434,
      1079,
      1099,
      1152
    ]
  },
  {
    "id": 1453,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the uses of closures?",
    "shortAnswer": "Closures are a powerful feature in programming languages like JavaScript. They allow functions to retain access to variables from their containing (enclosing) scope even after the outer function ha...",
    "detailedAnswer": "Closures are a powerful feature in programming languages like JavaScript. They allow functions to retain access to variables from their containing (enclosing) scope even after the outer function has finished executing. This means that a function defined within another function can access variables from the outer function, even if the outer function has already returned.\n     Here are some common use cases of closures:\n\n- Data Privacy: Closures can be used to create private variables and methods. By defining variables within a function's scope and returning inner functions that have access to those variables, you can create a form of encapsulation, limiting access to certain data or functionality.\n\n- Function Factories: Closures are often used to create functions with pre-set parameters. This is useful when you need to create multiple functions with similar behavior but different configurations.\n\n- Callback Functions: Closures are frequently used in asynchronous programming, such as handling event listeners or AJAX requests. The inner function captures variables from the outer scope and can access them when the callback is invoked.\n\n- Memoization: Closures can be used for memoization, a technique to optimize performance by caching the results of expensive function calls. The inner function can remember the results of previous calls and return the cached result if the same input is provided again.\n\n- iterators and Generators: Closures can be used to create iterators and generators, which are essential for working with collections of data in modern JavaScript.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1448,
      1028,
      1010,
      1012
    ]
  },
  {
    "id": 1454,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What are the phases of execution context?",
    "shortAnswer": "The execution context in JavaScript is a data structure that stores the information necessary for executing a piece of code. It includes the code itself, the values of the variables used in the cod...",
    "detailedAnswer": "The execution context in JavaScript is a data structure that stores the information necessary for executing a piece of code. It includes the code itself, the values of the variables used in the code, and the scope chain. The scope chain is a list of objects that are used to resolve variable names.\n\nThe execution context has two phases:\n\n- Creation phase: In this phase, the JavaScript engine creates the execution context and sets up the script's environment. This includes creating the variable object and the scope chain.\n- Execution phase: In this phase, the JavaScript engine executes the code in the execution context. This includes evaluating expressions, assigning values to variables, and calling functions.\n\nThe execution context is created when a function is called. The function's code is then executed in the execution context. When the function returns, the execution context is destroyed.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1287,
      1332,
      1280,
      1090
    ]
  },
  {
    "id": 1455,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What are the possible reasons for memory leaks?",
    "shortAnswer": "Memory leaks can lead to poor performance, slow loading times and even crashes in web applications. Some of the common causes of memory leaks are listed below, 1. The execessive usage of global var...",
    "detailedAnswer": "Memory leaks can lead to poor performance, slow loading times and even crashes in web applications. Some of the common causes of memory leaks are listed below,\n\n     1. The execessive usage of global variables or omitting the `var` keyword in local scope.\n     2. Forgetting to clear the timers set up by `setTimeout` or `setInterval`.\n     3. Closures retain references to variables from their parent scope, which leads to variables might not garbage collected even they are no longer used.",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1322,
      1125,
      1030,
      1093
    ]
  },
  {
    "id": 1456,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What are the optimization techniques of V8 engine?",
    "shortAnswer": "V8 engine uses the below optimization techniques. 1. **Inline expansion:** It is a compiler optimization by replacing the function calls with the corresponding function blocks. 2. **Copy elision:**...",
    "detailedAnswer": "V8 engine uses the below optimization techniques.\n\n     1. **Inline expansion:** It is a compiler optimization by replacing the function calls with the corresponding function blocks.\n     2. **Copy elision:** This is a compiler optimization method to prevent expensive extra objects from being duplicated or copied.\n     3. **Inline caching:** It is a runtime optimization technique where it caches the execution of older tasks those can be lookup while executing the same task in the future.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1109,
      1223,
      1152,
      1378
    ]
  },
  {
    "id": 1457,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the examples of built-in higher order functions?",
    "shortAnswer": "There are several built-in higher order functions exists on arrays, strings, DOM and promise methods in javascript. These higher order functions provides significant level of abstraction. The list ...",
    "detailedAnswer": "There are several built-in higher order functions exists on arrays, strings, DOM and promise methods in javascript. These higher order functions provides significant level of abstraction. The list of functions on these categories are listed below,\n\n     1. **arrays:** map, filter, reduce, sort, forEach, some etc.\n     2. **DOM**: The DOM method `element.addEventListener(type, handler)` also accepts the function handler as a second argument.\n     3. **Strings:** replace() method.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1151,
      1023,
      1010,
      1142
    ]
  },
  {
    "id": 1458,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Intermediate",
    "question": "What are the benefits higher order functions?",
    "shortAnswer": "The main benefits of higher order functions are: 1. Abstraction 2. Reusability",
    "detailedAnswer": "The main benefits of higher order functions are:\n     1. Abstraction\n     2. Reusability\n     3. Immutability\n     4. Modularity\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1068,
      1022,
      1457,
      1019
    ]
  },
  {
    "id": 1459,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "How do you create polyfills for map, filter and reduce methods?",
    "shortAnswer": "The polyfills for array methods such as map, filter and reduce methods can be created using array prototype. 1.  **map:** The built-in `Array.map` method syntax will be helpful to write polyfill. T...",
    "detailedAnswer": "The polyfills for array methods such as map, filter and reduce methods can be created using array prototype.\n\n1.  **map:**\n\n    The built-in `Array.map` method syntax will be helpful to write polyfill. The map method takes the callback function as an argument and that callback function can have below three arguments passed into it.\n\n    i. Current value\n    ii. Index of current value(optional)\n    iii. array(optional)\n\n    The syntax would like below,\n\n    ```js\n    let newArray = arr.map(callback(currentValue[, index, arr) {\n       // return new array after executing the code\n    })\n    ```\n\n    Let's build our map polyfill based on the above syntax,\n\n    ```js\n    Array.prototype.myMap = function (cb) {\n      let newArr = [];\n      for (let i = 0; i < this.length; i++) {\n        newArr.push(cb(this[i], i, this));\n      }\n      return newArr;\n    };\n\n    const nums = [1, 2, 3, 4, 5];\n    const multiplyByTwo = nums.myMap((x) => x * 2);\n    console.log(multiplyByTwo); // [2, 4, 6, 8, 10]\n    ```\n\n    In the above code, custom method name 'myMap' has been used to avoid conflicts with built-in method.\n\n2.  **filter:**\n    Similar to map method, `Array.filter` method takes callback function as an argument and the callback function can have three agurguments passed into it.\n\n        i. Current value\n        ii. Index of current value(optional)\n        iii. array(optional)\n\n    The syntax looks like below,\n\n    ```js\n    let newArray = arr.filter(callback(currentValue[, index, arr) {\n      // return new array whose elements satisfy the callback conditions\n    })\n    ```\n\n    Let's build our filter polyfill based on the above syntax,\n\n    ```js\n    Array.prototype.myFilter = function (cb) {\n      let newArr = [];\n      for (let i = 0; i < this.length; i++) {\n        if (cb(this[i], i, this)) {\n          newArr.push(this[i]);\n        }\n      }\n      return newArr;\n    };\n\n    const nums = [1, 2, 3, 4, 5, 6];\n    const evenNums = nums.myFilter((x) => x % 2);\n    console.log(evenNums); // [2, 4, 6]\n    ```\n\n3.  **reduce:**\n\n          The built-in `Array.reduce` method syntax will be helpful to write our own polyfill. The reduce method takes the callback function as first argument and the initial value as second argument.\n\n          The callback function can have four arguments passed into it.\n          i. Accumulator\n          ii. Current value\n          iii. Index of current value(optional)\n          iv. array(optional)\n\n        The syntax would like below,\n\n        ```js\n        arr.reduce(callback((acc, curr, i, arr) => {}), initValue);\n        ```\n        Let's build our reduce polyfill based on the above syntax,\n\n        ```js\n        Array.prototype.myReduce = function(cb, initialValue) {\n            let accumulator = initialValue;\n            for(let i=0; i< this.length; i++) {\n                accumulator = accumulator ? cb(accumulator, this[i], i, this) : this[i];\n            }\n            return accumulator;\n        }\n          const nums = [1, 2, 3, 4, 5, 6];\n          const sum = nums.myReduce((acc, curr, i, arr) => {\n            return acc += curr\n          }, 0);\n          console.log(sum); // 21\n        ```\n\n    **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let newArray = arr.map(callback(currentValue[, index, arr) {\n       // return new array after executing the code\n    })",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1340,
      1220,
      1195,
      1255
    ]
  },
  {
    "id": 1460,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the difference between map and forEach functions?",
    "shortAnswer": "Both map and forEach functions are used to iterate over an arrays but there are some differences in their functionality. 1. **Returning values:** The `map` method returns a new array with transform...",
    "detailedAnswer": "Both map and forEach functions are used to iterate over an arrays but there are some differences in their functionality.\n\n    1. **Returning values:** The `map` method returns a new array with transformed elements whereas `forEach` method returns `undefined` even though both of them are doing the same job.\n\n    ```javascript\n      const arr = [1, 2, 3, 4, 5];\n      arr.map(x => x * x); // [1, 4, 9, 16, 25]\n      arr.forEach(x => x * x); //\n\n      The `forEach()` method in JavaScript always returns undefined. This is because forEach() is used to iterate over arrays and perform side effects on each element, rather than returning a `new array or transforming the original array`\n    ```\n\n    2. **Chaining methods:** The `map` method is chainable. i.e, It can be attached with `reduce`, `filter`, `sort` and other methods as well. Whereas `forEach` cannot be attached with any other methods because it returns `undefined` value.\n\n    ```javascript\n    const arr = [1, 2, 3, 4, 5];\n    arr.map((x) => x * x).reduce((total, cur) => total + cur); // 55\n    arr.forEach((x) => x * x).reduce((total, cur) => total + cur); //Uncaught TypeError: Cannot read properties of undefine(reading 'reduce')\n    ```\n\n    3. **Mutation:** The `map` method doesn't mutate the original array by returning new array. Whereas `forEach` method also doesn't mutate the original array but it's callback is allowed to mutate the original array.\n\n    **Note:** Both these methods existed since ES5 onwards.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const arr = [1, 2, 3, 4, 5];\n      arr.map(x => x * x); // [1, 4, 9, 16, 25]\n      arr.forEach(x => x * x); //\n\n      The `forEach()` method in JavaScript always returns undefined. This is because forEach() is used to iterate over arrays and perform side effects on each element, rather than returning a `new array or transforming the original array`",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1339,
      1258,
      1459,
      1177
    ]
  },
  {
    "id": 1461,
    "subject": "JavaScript",
    "topic": "TypeScript Integration",
    "difficulty": "Intermediate",
    "question": "Give an example of statements affected by automatic semicolon insertion?",
    "shortAnswer": "The javascript parser will automatically add a semicolon while parsing the source code. For example, the below common statements affected by Automatic Semicolon Insertion(ASI). 1. An empty statemen...",
    "detailedAnswer": "The javascript parser will automatically add a semicolon while parsing the source code. For example, the below common statements affected by Automatic Semicolon Insertion(ASI).\n\n     1. An empty statement\n     2. var statement\n     3. An expression statement\n     4. do-while statement\n     5. continue statement\n     6. break statement\n     7. return statement\n     8. throw statement\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1254,
      1137,
      1374,
      1252
    ]
  },
  {
    "id": 1462,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "What are the event phases of a browser?",
    "shortAnswer": "There are 3 phases in the lifecycle of an event propagation in JavaScript, 1. **Capturing phase:** This phase goes down gradually from the top of the DOM tree to the target element when a nested el...",
    "detailedAnswer": "There are 3 phases in the lifecycle of an event propagation in JavaScript,\n\n     1. **Capturing phase:** This phase goes down gradually from the top of the DOM tree to the target element when a nested element clicked. Before the click event reaching the final destination element, the click event of each parent's element must be triggered.\n\n     2. **Target phase:** This is the phase where the event originally occurred reached the target element .\n\n     3. **Bubbling phase:** This is reverse of the capturing phase. In this pase, the event bubbles up from the target element through it's parent element, an ancestor and goes all the way to the global window object.\n\n     The pictorial representation of these 3 event phases in DOM looks like below,\n\n     ![Screenshot](images/event-flow.png)\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1088,
      1038,
      1326,
      1150
    ]
  },
  {
    "id": 1463,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Advanced",
    "question": "What are the real world use cases of proxy?",
    "shortAnswer": "Proxies are not used in regular day to day JavaScript work but they enabled many exciting programming patterns. Some of the real world use cases are listed below, 1. Vue3 used proxy concept to impl...",
    "detailedAnswer": "Proxies are not used in regular day to day JavaScript work but they enabled many exciting programming patterns. Some of the real world use cases are listed below,\n\n     1. Vue3 used proxy concept to implement reactive state\n     2. SolidJS implemented reactive stores\n     3. Immerjs built upon proxy to track updates to immutable updates\n     4. ZenStack improved Prisma ORM for access control layer\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1172,
      1104,
      1132,
      1144
    ]
  },
  {
    "id": 1464,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are hidden classes?",
    "shortAnswer": "Since JavaScript is a dynamic programming language, you can add or remove properties and methods from objects on the fly at runtime. This nature of JavaScript increases the dynamic dictionary looku...",
    "detailedAnswer": "Since JavaScript is a dynamic programming language, you can add or remove properties and methods from objects on the fly at runtime. This nature of JavaScript increases the dynamic dictionary lookups(because objects implemented as HashTables in memory) for retrieving a property on an object.\n\n     Let's consider the following example to see how the additional properties `age` and `gender` added at runtime.\n\n     ```javascript\n     function Person(name) {\n       this.name = name;\n     }\n\n     var person1 = new Person(\"John\");\n     var person2 = new Person(\"Randy\");\n\n     person1.age = 40;\n     person1.gender = \"Male\";\n\n     person2.gender = \"Female\";\n     person2.age = 50;\n     ```\n\n     As a result, this behavior leads to lower JavaScript performance compared to the contiguous buffer method used in non-dynamic languages. The V8 engine provided a solution named **hidden classes** to optimize the access time when retrieving a property on an object. This optimization is achieved by sharing hidden classes among objects created in a similar fashion. These hidden classes are attached to each and every object to track its shape.\n\n     When V8 engine sees the constructor function(e.g, Person) is declared, it creates a hidden class (let's say Class01) without any offsets. Once the first property assignment statement (`this.name = name`) is executed, V8 engine will create a new hidden class (let's say Class02), inheriting all properties from the previous hidden class (Class01), and assign the property to offset 0. This process enables compiler to skip dictionary lookup when you try to retrieve the same property(i.e, name). Instead, V8 will directly point to Class02. The same procedure happens when you add new properties to the object.\n\n     For example, adding `age` and `gender` properties to `Person` constructor leads to transition of hidden classes(Class02 -> Class03 -> Class04). If you create a second object(Person2) based on the same Person object, both Class01 and Class02 hidden classes are going to be shared. However, the hidden classes Class03 and Class04 cannot be shared because second object has been modified with a different order of properties assignment.\n\n     Since both the objects(person1 and person2) do not share the hidden classes, now V8 engine cannot use **Inline Caching** technique for the faster access of properties.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function Person(name) {\n       this.name = name;\n     }\n\n     var person1 = new Person(\"John\");\n     var person2 = new Person(\"Randy\");\n\n     person1.age = 40;\n     person1.gender = \"Male\";\n\n     person2.gender = \"Female\";\n     person2.age = 50;",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1179,
      1256,
      1128,
      1283
    ]
  },
  {
    "id": 1465,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is inline caching?",
    "shortAnswer": "Inline caching is an optimization technique based on the observation that repeated calls to same function tends to occur on same type of objects. The V8 compiler stores a cache of the type of objec...",
    "detailedAnswer": "Inline caching is an optimization technique based on the observation that repeated calls to same function tends to occur on same type of objects. The V8 compiler stores a cache of the type of objects that were passed as a parameter in recent method calls. Upon next time when same function is called, compiler can directly search for the type in cache.\n\nLet's consider an example where the compiler stores the shape type in cache for repeated calls in the loop.\n\n```js\nlet shape = { width: 30, height: 20 }; // Compiler store the type in cache as { width: <int>, height: <int>} after repeated calls\n\nfunction area(obj) {\n  //Calculate area\n}\nfor (let i = 0; i < 100; i++) {\n  area(shape);\n}\n```\n\nAfter few successful calls of the same area method to its same hidden class, V8 engine omits the hidden class lookup and simply adds the offset of the property to the object pointer itself. As a result, it increases the execution speed.\n\nThere are mainly 3 types of inline caching possible:\n\n1. Monomorphic: This is a optimized caching technique in which there can be always same type of objects passed.\n2. Polymorphic: This ia slightly optimized caching technique in which limited number of different types of objects can be passed.\n3. Megamorphic: It is an unoptimized caching in which any number of different objects can be passed.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let shape = { width: 30, height: 20 }; // Compiler store the type in cache as { width: <int>, height: <int>} after repeated calls\n\nfunction area(obj) {\n  //Calculate area\n}\nfor (let i = 0; i < 100; i++) {\n  area(shape);\n}",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1338,
      1360,
      1295,
      1245
    ]
  },
  {
    "id": 1466,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What are the different ways to execute external scripts?",
    "shortAnswer": "There are three different ways to execute external scripts, 1. async: The script is downloaded in parallel to parsing the page, and executed as soon as it is available even before parsing completes...",
    "detailedAnswer": "There are three different ways to execute external scripts,\n\n     1. async: The script is downloaded in parallel to parsing the page, and executed as soon as it is available even before parsing completes. The parsing of the page is going to be interuppted once the script is downloaded completely and then the script is executed. Thereafter, the parsing of the remaining page will continue.\n\n        The syntax for async usage is as shown below,\n\n        ```html\n        <script src=\"demo.js\" async></script>\n        ```\n\n     2. defer: The script is downloaded in parallel to parsing the page, and executed after the page has finished parsing.\n\n        The syntax for defer usage is as shown below,\n\n        ```html\n        <script src=\"demo.js\" defer></script>\n        ```\n\n     3. Neither async or defer: The script is downloaded and executed immediately by blocking parsing of the page until the script execution is completed.\n\n     **Note:** You should only use either async or defer attribute if the `src` attribute is present.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "html\n        <script src=\"demo.js\" async></script>",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1378,
      1188,
      1136,
      1117
    ]
  },
  {
    "id": 1467,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is Lexical Scope?",
    "shortAnswer": "Lexical scope is the ability for a function scope to access variables from the parent scope. **[⬆ Back to Top](#table-of-contents)**",
    "detailedAnswer": "Lexical scope is the ability for a function scope to access variables from the parent scope.\n\n     ```js\n     <script>\n             function x(){\n               var a=10;\n               function y(){\n                   console.log(a); // will print a , because of lexical scope, it will first look 'a' in\n               //its local memory space and then in its parent functions memory space\n               }\n               y();\n           }\n           x();\n     </script>\n     ```\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "<script>\n             function x(){\n               var a=10;\n               function y(){\n                   console.log(a); // will print a , because of lexical scope, it will first look 'a' in\n               //its local memory space and then in its parent functions memory space\n               }\n               y();\n           }\n           x();\n     </script>",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1010,
      1017,
      1022,
      1216
    ]
  },
  {
    "id": 1468,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "How to detect system dark mode in javascript?",
    "shortAnswer": "The combination of `Window.matchMedia()` utility method along with media query is used to check if the user has selected a dark color scheme in their operating system settings or not. The CSS media...",
    "detailedAnswer": "The combination of `Window.matchMedia()` utility method along with media query is used to check if the user has selected a dark color scheme in their operating system settings or not. The CSS media query `prefers-color-scheme` needs to be passed to identify system color theme.\n\n     The following javascript code describes the usage,\n\n     ```javascript\n     const hasDarkColorScheme = () =>\n       window.matchMedia &&\n       window.matchMedia(\"(prefers-color-scheme: dark)\").matches;\n     ```\n\n     You can also watch changes to system color scheme using `addEventListener`,\n\n     ```javascript\n     window\n       .matchMedia(\"(prefers-color-scheme: dark)\")\n       .addEventListener(\"change\", (event) => {\n         const theme = event.matches ? \"dark\" : \"light\";\n       });\n     ```\n\n     **Note:** The matchMedia method returns **MediaQueryList** object stores information from a media query.\n\n     **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const hasDarkColorScheme = () =>\n       window.matchMedia &&\n       window.matchMedia(\"(prefers-color-scheme: dark)\").matches;",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1408,
      1465,
      1470,
      1446
    ]
  },
  {
    "id": 1469,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Beginner",
    "question": "What is the purpose of requestAnimationFrame method?",
    "shortAnswer": "The requestAnimationFrame() method in JavaScript is used to schedule a function to be called before the next repaint of the browser window, allowing you to create smooth, efficient animations. It's...",
    "detailedAnswer": "The requestAnimationFrame() method in JavaScript is used to schedule a function to be called before the next repaint of the browser window, allowing you to create smooth, efficient animations. It's primarily used for animations and visual updates, making it an essential tool for improving performance when you're animating elements on the web.\n\n```javascript\nconst element = document.getElementById(\"myElement\");\nfunction animate() {\n  let currentPosition = parseInt(window.getComputedStyle(element).left, 10);\n\n  // Move the element 2px per frame\n  currentPosition += 2;\n  element.style.left = currentPosition + \"px\";\n  // If the element hasn't moved off-screen, request the next frame\n  if (currentPosition < window.innerWidth) {\n    requestAnimationFrame(animate);\n  }\n}\n// Start the animation\nrequestAnimationFrame(animate);\n```\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const element = document.getElementById(\"myElement\");\nfunction animate() {\n  let currentPosition = parseInt(window.getComputedStyle(element).left, 10);\n\n  // Move the element 2px per frame\n  currentPosition += 2;\n  element.style.left = currentPosition + \"px\";\n  // If the element hasn't moved off-screen, request the next frame\n  if (currentPosition < window.innerWidth) {\n    requestAnimationFrame(animate);\n  }\n}\n// Start the animation\nrequestAnimationFrame(animate);",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1327,
      1326,
      1039,
      1040
    ]
  },
  {
    "id": 1470,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is the difference between substring and substr methods?",
    "shortAnswer": "Both `substring` and `substr` are used to extract parts of a string, but there are subtle differences between the substring() and substr() methods in terms of **syntax** and **behavior**. 1. `subst...",
    "detailedAnswer": "Both `substring` and `substr` are used to extract parts of a string, but there are subtle differences between the substring() and substr() methods in terms of **syntax** and **behavior**.\n\n     1. `substring(start, end)`\n         - **Parameters:**\n             - `start`: The index to start extracting (inclusive).\n             - `end`: The index to stop extracting (exclusive).\n         - **Behavior:**\n             - If `start > end`, it **swaps the arguments**.\n             - Negative values are treated as `0`.\n\n         ```javascript\n          let str = \"Hello World\";\n          console.log(str.substring(0, 5));   // \"Hello\"\n          console.log(str.substring(5, 0));   // \"Hello\" (swapped)\n          console.log(str.substring(-3, 4));  // \"Hell\" (negative = 0)\n         ```\n     2. `substr(start, length)` _(Deprecated)_\n\n         - **Parameters:**\n           - `start`: The index to start extracting.\n           - `length`: The number of characters to extract.\n         - **Behavior:**\n           - If `start` is negative, it counts from the **end** of the string.\n           - If `length` is omitted, it extracts to the end of the string.\n\n         ```javascript\n         let str = \"Hello World\"; console.log(str.substr(0, 5)); // \"Hello\" \n         console.log(str.substr(-5, 3)); // \"Wor\" (starts from 'W')`\n         ```\n         **Note:** substr() is considered a legacy feature in ECMAScript, so it is best to avoid using it if possible.\n\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let str = \"Hello World\";\n          console.log(str.substring(0, 5));   // \"Hello\"\n          console.log(str.substring(5, 0));   // \"Hello\" (swapped)\n          console.log(str.substring(-3, 4));  // \"Hell\" (negative = 0)",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1442,
      1143,
      1266,
      1184
    ]
  },
  {
    "id": 1471,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "How to find the number of parameters expected by a function?",
    "shortAnswer": "The function's object has a **length** property which tells you how many formal parameters expected by a function. This is a static value defined by the function, not the number of arguments the fu...",
    "detailedAnswer": "The function's object has a **length** property which tells you how many formal parameters expected by a function. This is a static value defined by the function, not the number of arguments the function is called with(**arguments.length**). The basic usage of length propery is,\n\n```javascript\nfunction multiply(x, y) {\n  return x * y;\n}\n\nfunction sum(a, b, c) {\n  return a + b + c;\n}\n\nconsole.log(multiply.length); //2\nconsole.log(sum.length); //3\n```\n\nBut there are few important rules which needs to be noted while using length property.\n\n1. **Default values:** Only the parameters which exists before a default value are considered.\n   ```javascript\n   function sum(a, b = 2, c = 3) {\n     return a + b + c;\n   }\n   console.log(sum.length); // 1\n   ```\n2. **Rest params:** The rest parameters are excluded with in length property.\n   ```javascript\n   function sum(a, b, ...moreArgs) {\n     let total = a + b;\n     for (const arg of moreArgs) {\n       total += arg;\n     }\n     return total;\n   }\n   console.log(sum.length); // 2\n   ```\n3. **Destructuring patterns:** Each destructuring pattern counted as a single parameter.\n\n   ```javascript\n   function func([a, b], { x, y }) {\n     console.log(a + b, x, y);\n   }\n\n   console.log(func.length); // 2\n   ```\n\n**Note:** The Function constructor is itself a function object and it has a length property of 1.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "function multiply(x, y) {\n  return x * y;\n}\n\nfunction sum(a, b, c) {\n  return a + b + c;\n}\n\nconsole.log(multiply.length); //2\nconsole.log(sum.length); //3",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1019,
      1402,
      1467,
      1028
    ]
  },
  {
    "id": 1472,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Beginner",
    "question": "What is globalThis, and what is the importance of it?",
    "shortAnswer": "Nowadays JavaScript language is used in a wide variety of environments and each environment has its own object model. Due to this fact, there are different ways(syntax) to access the global object....",
    "detailedAnswer": "Nowadays JavaScript language is used in a wide variety of environments and each environment has its own object model. Due to this fact, there are different ways(syntax) to access the global object.\n\n     1. In web browser, the global object is accessible via `window`, `self`, or `frames`.\n     2. In Node environment, you have to use `global`.\n     3. In Web workers, the global object is available through `self`.\n\nThe `globalThis` property provides a standard way of accessing the global object without writing various code snippet to support multiple environments. For example, the global object retuned from multiple environments as shown below,\n\n```javascript\n//1. browser environment\nconsole.log(globalThis); // => Window {...}\n\n//2. node.js environment\nconsole.log(globalThis); // => Object [global] {...}\n\n//3. web worker environment\nconsole.log(globalThis); // => DedicatedWorkerGlobalScope {...}\n```\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "//1. browser environment\nconsole.log(globalThis); // => Window {...}\n\n//2. node.js environment\nconsole.log(globalThis); // => Object [global] {...}\n\n//3. web worker environment\nconsole.log(globalThis); // => DedicatedWorkerGlobalScope {...}",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1360,
      1378,
      1214,
      1158
    ]
  },
  {
    "id": 1473,
    "subject": "JavaScript",
    "topic": "Core JavaScript",
    "difficulty": "Intermediate",
    "question": "What are the array mutation methods?",
    "shortAnswer": "JavaScript array methods can be categorized into two groups: 1. Mutating methods: These are the methods that directly modify the original array. 1. Non-mutating methods: These methods return a new ...",
    "detailedAnswer": "JavaScript array methods can be categorized into two groups:\n1. Mutating methods: These are the methods that directly modify the original array.\n1. Non-mutating methods: These methods return a new array without altering the original one.\n\nThere are 9 methods in total that mutate the arrays,\n\n1.  **push:** Adds one or more elements to the end of the array and returns the new length.\n2.  **pop:** Removes the last element from the array and returns that element.\n3.  **unshift:** Adds one or more elements to the beginning of the array and returns the new length..\n4.  **shift:** Removes the first element from the array and returns that element.\n5.  **splice:** Adds or removes elements from the array at a specific index position.\n6.  **sort:** Sorts the elements of the array in-place based on a given sorting criteria.\n7.  **reverse:** Reverses the order of elements in the given array.\n8.  **fill:** Fills all elements of the array with a specific value.\n9.  **copyWithIn:** Copies a sequence of elements within the array to a specified target index in the same array.\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Be prepared to explain the core JS engine mechanics for this concept. Highlight browser compatibility, garbage collection implications, or ES6+ syntax evolution.",
    "relatedQuestions": [
      1073,
      1037,
      1003,
      1076
    ]
  },
  {
    "id": 1474,
    "subject": "JavaScript",
    "topic": "Functions & Scope",
    "difficulty": "Beginner",
    "question": "What is module scope in JavaScript?",
    "shortAnswer": "Module scope is a feature introduced with ES6 (ES2015) modules that creates a scope specific to a module file, isolating variables and functions declared within it from the global scope and other m...",
    "detailedAnswer": "Module scope is a feature introduced with ES6 (ES2015) modules that creates a scope specific to a module file, isolating variables and functions declared within it from the global scope and other modules. Variables and functions declared in a module are private by default and can only be accessed by other modules if they are explicitly exported.\n\nKey characteristics of module scope:\n\n1.  Variables declared in a module are scoped to that module only.\n2.  Each module has its own top-level scope\n3.  Variables and functions need to be explicitly exported to be used in other modules\n4.  The global scope cannot access module variables unless they are explicitly exported and imported\n5.  Modules are always executed in strict mode\n\n```javascript\n// moduleA.js\n\n// This variable is PRIVATE to moduleA. It's like a tool inside a closed box.\nconst privateVariable = \"I am private\";\n\n// This variable is PUBLIC because it's exported. Others can use it when they import moduleA.\nexport const publicVariable = \"I am public\";\n\n// PUBLIC function because it's exported. But it can still access privateVariable inside moduleA.\nexport function publicFunction() {\n  console.log(privateVariable); // ✅ This works because we're inside the same module.\n  return \"Hello from publicFunction!\";\n}\n\n// moduleB.js\n\n// Importing PUBLIC items from moduleA.\nimport { publicVariable, publicFunction } from \"./moduleA.js\";\n\nconsole.log(publicVariable); // ✅ \"I am public\" - Works because it's exported.\nconsole.log(publicFunction()); // ✅ \"Hello from publicFunction!\" - Works as well.\n\n// ❌ This will cause an ERROR because privateVariable was NOT exported from moduleA.\n// console.log(privateVariable);   // ❌ ReferenceError: privateVariable is not defined\n```\n\nCommon use cases and benefits:\n\n- Encapsulation of module-specific code\n- Prevention of global scope pollution\n- Better code organization and maintenance\n- Explicit dependency management\n- Protection of private implementation details\n\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "// moduleA.js\n\n// This variable is PRIVATE to moduleA. It's like a tool inside a closed box.\nconst privateVariable = \"I am private\";\n\n// This variable is PUBLIC because it's exported. Others can use it when they import moduleA.\nexport const publicVariable = \"I am public\";\n\n// PUBLIC function because it's exported. But it can still access privateVariable inside moduleA.\nexport function publicFunction() {\n  console.log(privateVariable); // ✅ This works because we're inside the same module.\n  return \"Hello from publicFunction!\";\n}\n\n// moduleB.js\n\n// Importing PUBLIC items from moduleA.\nimport { publicVariable, publicFunction } from \"./moduleA.js\";\n\nconsole.log(publicVariable); // ✅ \"I am public\" - Works because it's exported.\nconsole.log(publicFunction()); // ✅ \"Hello from publicFunction!\" - Works as well.\n\n// ❌ This will cause an ERROR because privateVariable was NOT exported from moduleA.\n// console.log(privateVariable);   // ❌ ReferenceError: privateVariable is not defined",
    "interviewTip": "Explain hoisting, scope chain, and execution context. Be ready to write a closure example on the whiteboard showing lexical scoping.",
    "relatedQuestions": [
      1329,
      1354,
      1014,
      1441
    ]
  },
  {
    "id": 1475,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Intermediate",
    "question": "What are shadowing and illegal shadowing?",
    "shortAnswer": "Both **shadowing** and **illegal shadowing** refer to how variable names can \"hide\" or override others within nested scopes. **Shadowing** occurs when a variable declared within a certain scope (li...",
    "detailedAnswer": "Both **shadowing** and **illegal shadowing** refer to how variable names can \"hide\" or override others within nested scopes.\n\n     **Shadowing** occurs when a variable declared within a certain scope (like a function or block) has the same name as a variable declared in an outer scope. The inner variable shadows the outer one — meaning, the inner variable takes precedence in its own scope.\n\n     Let's take an example where the inner `a` inside `func()` shadows the outer variable `a`.\n\n      ```javascript\n      let a = 10;\n\n      function func() {\n        let a = 20; // Shadows the outer 'a'\n        console.log(a); // 20\n      }\n\n      func();\n      console.log(a); // 10\n      ```\n\n     **Illegal shadowing** in JavaScript refers to a syntax error that happens when you try to declare a block-scoped variable (`let` or `const`) with the same name as a variable declared using `var` in the same or an overlapping scope. \n\n     For example, if you declare both block-scoped variable and function scoped variable using the same name inside a function causes an illegal shadowing.\n\n      ```javascript\n      function test() {\n        var a = 10;\n        let a = 20; // SyntaxError: Identifier 'a' has already been declared\n      }\n      ```\n    \n      As an another example, if you declare a variable with `let` or `const` in an outer scope, and then try to redeclare it with `var` inside a nested block, JavaScript throws an error — even though `var` is supposed to be function-scoped. Since the var appears in a block, it ends up trying to overwrite the `let` in the outer scope, which causes a conflict.\n\n      ```javascript\n      let a = 10;\n      {\n        var a = 20; // SyntaxError: Identifier 'a' has already been declared\n        console.log(a);\n      }\n      ```\n**[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "let a = 10;\n\n      function func() {\n        let a = 20; // Shadows the outer 'a'\n        console.log(a); // 20\n      }\n\n      func();\n      console.log(a); // 10",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1259,
      1133,
      1179,
      1177
    ]
  },
  {
    "id": 1476,
    "subject": "JavaScript",
    "topic": "DOM & Web APIs",
    "difficulty": "Intermediate",
    "question": "Why is it important to remove event listeners after use?",
    "shortAnswer": "In JavaScript, you need to be mindful of removing event listeners to avoid memory leaks — especially in long-lived apps like single-page applications (SPAs) or when working with frameworks/librarie...",
    "detailedAnswer": "In JavaScript, you need to be mindful of removing event listeners to avoid memory leaks — especially in long-lived apps like single-page applications (SPAs) or when working with frameworks/libraries. Eventhough JavaScript has automatic garbage collection, memory leaks can still happen if:\n\n  1. A DOM element is removed, but a listener still references it.\n  2. A callback (event listener) holds a reference to a large object or closure that can't be cleaned up.\n  3. Global objects like window, document etc retain listeners indefinitely unless manually removed.\n\n  So if you add any event listeners to DOM element, it is a good practice to remove it after its usage as shown below,\n\n  ```javascript\n     const button = document.getElementById(\"btn\");\n\n      function handleClick() {\n        console.log(\"Clicked!\");\n      }\n\n      button.addEventListener(\"click\", handleClick);\n\n      // Always remove when done\n      button.removeEventListener(\"click\", handleClick);\n  ```\n\n  **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "const button = document.getElementById(\"btn\");\n\n      function handleClick() {\n        console.log(\"Clicked!\");\n      }\n\n      button.addEventListener(\"click\", handleClick);\n\n      // Always remove when done\n      button.removeEventListener(\"click\", handleClick);",
    "interviewTip": "Discuss performance optimization like debouncing/throttling, reducing repaints/reflows, and caching strategies (Service Workers vs Web Storage).",
    "relatedQuestions": [
      1036,
      1358,
      1051,
      1077
    ]
  },
  {
    "id": 1477,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Advanced",
    "question": "What is structuredClone and how is it used for deep copying objects?",
    "shortAnswer": "In JavaScript, `structuredClone()` is a built-in method used to create a **deep copy** of a value. It safely clones nested objects, arrays, Maps, Sets, Dates, TypedArrays, and even circular referen...",
    "detailedAnswer": "In JavaScript, `structuredClone()` is a built-in method used to create a **deep copy** of a value. It safely clones nested objects, arrays, Maps, Sets, Dates, TypedArrays, and even circular references — without sharing references to the original value. This prevents accidental mutations and makes it useful for state management and data processing.\n\n       For example, the below snippet demonstrates deep cloning of a nested object,\n\n        ```javascript\n           const originalObject = {\n             name: \"Deep Copy Test\",\n             nested: {\n            value: 10,\n            list: [1, 2, 3]\n  },\n};\n\n    const deepCopy = structuredClone(originalObject);\n\n    // Modify cloned value\n    deepCopy.nested.value = 99;\n    deepCopy.nested.list.push(4);\n    console.log(originalObject.nested.value); // 10\n    console.log(deepCopy.nested.value);       // 99\n    console.log(originalObject.nested.list);  // [1, 2, 3]\n    console.log(deepCopy.nested.list);        // [1, 2, 3, 4]\n   \n   **[⬆ Back to Top](#table-of-contents)**",
    "codeExample": "",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1256,
      1218,
      1124,
      1227
    ]
  },
  {
    "id": 1478,
    "subject": "JavaScript",
    "topic": "Objects & Prototypes",
    "difficulty": "Beginner",
    "question": "What is the difference between const and Object.freeze",
    "shortAnswer": "The main difference is that `const` applies to **variables** (bindings), while `Object.freeze()` applies to **values** (objects). 1. **`const`**: Prevents the reassignment of a variable identifier....",
    "detailedAnswer": "The main difference is that `const` applies to **variables** (bindings), while `Object.freeze()` applies to **values** (objects).\n\n     1. **`const`**: Prevents the reassignment of a variable identifier. It ensures that the variable name always points to the same memory reference. However, if the variable holds an object or array, the *contents* of that object can still be modified.\n     2. **`Object.freeze()`**: Prevents the modification of an object's properties. It makes the object immutable (you cannot add, remove, or change properties), but it does not affect the variable assignment itself (unless the variable is also declared with `const`).\n\n     **Example:**\n\n     ```javascript\n       // Case 1: Using const (Reassignment prevented, Mutation allowed)\n       const person = { name: \"John\" };\n       person.name = \"Doe\"; // ✅ Allowed: The object is mutable\n       console.log(person.name); // \"Doe\"\n\n       // person = { name: \"Jane\" }; // ❌ Error: Assignment to constant variable\n\n       // Case 2: Using Object.freeze (Reassignment allowed, Mutation prevented)\n       let profile = { name: \"John\" };\n       Object.freeze(profile);\n\n       profile.name = \"Doe\"; // ❌ Ignored (or throws TypeError in strict mode)\n       console.log(profile.name); // \"John\"\n\n       profile = { name: \"Jane\" }; // ✅ Allowed: 'profile' is declared with 'let'\n       console.log(profile.name); // \"Jane\"\n       \n\n      **[⬆ Back to Top](#table-of-contents)**\n\n\n<!-- QUESTIONS_END -->\n### Coding Exercise\n\n#### 1. What is the output of below code\n\n```javascript\nvar car = new Vehicle(\"Honda\", \"white\", \"2010\", \"UK\");\nconsole.log(car);\n\nfunction Vehicle(model, color, year, country) {\n  this.model = model;\n  this.color = color;\n  this.year = year;\n  this.country = country;\n}\n```\n\n- 1: Undefined\n- 2: ReferenceError\n- 3: null\n- 4: {model: \"Honda\", color: \"white\", year: \"2010\", country: \"UK\"}\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe function declarations are hoisted similar to any variables. So the placement for `Vehicle` function declaration doesn't make any difference.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 2. What is the output of below code\n\n```javascript\nfunction foo() {\n  let x = (y = 0);\n  x++;\n  y++;\n  return x;\n}\n\nconsole.log(foo(), typeof x, typeof y);\n```\n\n- 1: 1, undefined and undefined\n- 2: ReferenceError: X is not defined\n- 3: 1, undefined and number\n- 4: 1, number and number\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nOf course the return value of `foo()` is 1 due to the increment operator. But the statement `let x = y = 0` declares a local variable x. Whereas y declared as a global variable accidentally. This statement is equivalent to,\n\n```javascript\nlet x;\nwindow.y = 0;\nx = window.y;\n```\n\nSince the block scoped variable x is undefined outside of the function, the type will be undefined too. Whereas the global variable `y` is available outside the function, the value is 0 and type is number.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 3. What is the output of below code\n\n```javascript\nfunction main() {\n  console.log(\"A\");\n  setTimeout(function print() {\n    console.log(\"B\");\n  }, 0);\n  console.log(\"C\");\n}\nmain();\n```\n\n- 1: A, B and C\n- 2: B, A and C\n- 3: A and C\n- 4: A, C and B\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe statements order is based on the event loop mechanism. The order of statements follows the below order,\n\n1. At first, the main function is pushed to the stack.\n2. Then the browser pushes the first statement of the main function( i.e, A's console.log) to the stack, executing and popping out immediately.\n3. But `setTimeout` statement moved to Browser API to apply the delay for callback.\n4. In the meantime, C's console.log added to stack, executed and popped out.\n5. The callback of `setTimeout` moved from Browser API to message queue.\n6. The `main` function popped out from stack because there are no statements to execute\n7. The callback moved from message queue to the stack since the stack is empty.\n8. The `console.log` for B is added to the stack and display on the console.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 4. What is the output of below equality check\n\n```javascript\nconsole.log(0.1 + 0.2 === 0.3);\n```\n\n- 1: false\n- 2: true\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nThis is due to the float point math problem. Since the floating point numbers are encoded in binary format, the addition operations on them lead to rounding errors. Hence, the comparison of floating points doesn't give expected results.\nYou can find more details about the explanation here [0.30000000000000004.com/](https://0.30000000000000004.com/)\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 5. What is the output of below code\n\n```javascript\nvar y = 1;\nif (function f() {}) {\n  y += typeof f;\n}\nconsole.log(y);\n```\n\n- 1: 1function\n- 2: 1object\n- 3: ReferenceError\n- 4: 1undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe main points in the above code snippets are,\n\n1. You can see function expression instead function declaration inside if statement. So it always returns true.\n2. Since it is not declared(or assigned) anywhere, f is undefined and typeof f is undefined too.\n\nIn other words, it is same as\n\n```javascript\nvar y = 1;\nif (\"foo\") {\n  y += typeof f;\n}\nconsole.log(y);\n```\n\n**Note:** It returns 1object for MS Edge browser\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 6. What is the output of below code\n\n```javascript\nfunction foo() {\n  return;\n  {\n    message: \"Hello World\";\n  }\n}\nconsole.log(foo());\n```\n\n- 1: Hello World\n- 2: Object {message: \"Hello World\"}\n- 3: Undefined\n- 4: SyntaxError\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nThis is a semicolon issue. Normally semicolons are optional in JavaScript. So if there are any statements(in this case, return) missing semicolon, it is automatically inserted immediately. Hence, the function returned as undefined.\n\nWhereas if the opening curly brace is along with the return keyword then the function is going to be returned as expected.\n\n```javascript\nfunction foo() {\n  return {\n    message: \"Hello World\",\n  };\n}\nconsole.log(foo()); // {message: \"Hello World\"}\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 7. What is the output of below code\n\n```javascript\nvar myChars = [\"a\", \"b\", \"c\", \"d\"];\ndelete myChars[0];\nconsole.log(myChars);\nconsole.log(myChars[0]);\nconsole.log(myChars.length);\n```\n\n- 1: [empty, 'b', 'c', 'd'], empty, 3\n- 2: [null, 'b', 'c', 'd'], empty, 3\n- 3: [empty, 'b', 'c', 'd'], undefined, 4\n- 4: [null, 'b', 'c', 'd'], undefined, 4\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nThe `delete` operator will delete the object property but it will not reindex the array or change its length. So the number or elements or length of the array won't be changed.\nIf you try to print myChars then you can observe that it doesn't set an undefined value, rather the property is removed from the array. The newer versions of Chrome use `empty` instead of `undefined` to make the difference a bit clearer.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 8. What is the output of below code in latest Chrome\n\n```javascript\nvar array1 = new Array(3);\nconsole.log(array1);\n\nvar array2 = [];\narray2[2] = 100;\nconsole.log(array2);\n\nvar array3 = [, , ,];\nconsole.log(array3);\n```\n\n- 1: [undefined × 3], [undefined × 2, 100], [undefined × 3]\n- 2: [empty × 3], [empty × 2, 100], [empty × 3]\n- 3: [null × 3], [null × 2, 100], [null × 3]\n- 4: [], [100], []\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nThe latest chrome versions display `sparse array`(they are filled with holes) using this empty x n notation. Whereas the older versions have undefined x n notation.\n**Note:** The latest version of FF displays `n empty slots` notation.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 9. What is the output of below code\n\n```javascript\nconst obj = {\n  prop1: function () {\n    return 0;\n  },\n  prop2() {\n    return 1;\n  },\n  [\"prop\" + 3]() {\n    return 2;\n  },\n};\n\nconsole.log(obj.prop1());\nconsole.log(obj.prop2());\nconsole.log(obj.prop3());\n```\n\n- 1: 0, 1, 2\n- 2: 0, { return 1 }, 2\n- 3: 0, { return 1 }, { return 2 }\n- 4: 0, 1, undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nES6 provides method definitions and property shorthands for objects. So both prop2 and prop3 are treated as regular function values.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 10. What is the output of below code\n\n```javascript\nconsole.log(1 < 2 < 3);\nconsole.log(3 > 2 > 1);\n```\n\n- 1: true, true\n- 2: true, false\n- 3: SyntaxError, SyntaxError,\n- 4: false, false\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nThe important point is that if the statement contains the same operators(e.g, < or >) then it can be evaluated from left to right.\nThe first statement follows the below order,\n\n1. console.log(1 < 2 < 3);\n2. console.log(true < 3);\n3. console.log(1 < 3); // True converted as `1` during comparison\n4. True\n\nWhereas the second statement follows the below order,\n\n1. console.log(3 > 2 > 1);\n2. console.log(true > 1);\n3. console.log(1 > 1); // False converted as `0` during comparison\n4. False\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 11. What is the output of below code in non-strict mode\n\n```javascript\nfunction printNumbers(first, second, first) {\n  console.log(first, second, first);\n}\nprintNumbers(1, 2, 3);\n```\n\n- 1: 1, 2, 3\n- 2: 3, 2, 3\n- 3: SyntaxError: Duplicate parameter name not allowed in this context\n- 4: 1, 2, 1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nIn non-strict mode, the regular JavaScript functions allow duplicate named parameters. The above code snippet has duplicate parameters on 1st and 3rd parameters.\nThe value of the first parameter is mapped to the third argument which is passed to the function. Hence, the 3rd argument overrides the first parameter.\n\n**Note:** In strict mode, duplicate parameters will throw a Syntax Error.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 12. What is the output of below code\n\n```javascript\nconst printNumbersArrow = (first, second, first) => {\n  console.log(first, second, first);\n};\nprintNumbersArrow(1, 2, 3);\n```\n\n- 1: 1, 2, 3\n- 2: 3, 2, 3\n- 3: SyntaxError: Duplicate parameter name not allowed in this context\n- 4: 1, 2, 1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nUnlike regular functions, the arrow functions doesn't not allow duplicate parameters in either strict or non-strict mode. So you can see `SyntaxError` in the console.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 13. What is the output of below code\n\n```javascript\nconst arrowFunc = () => arguments.length;\nconsole.log(arrowFunc(1, 2, 3));\n```\n\n- 1: ReferenceError: arguments is not defined\n- 2: 3\n- 3: undefined\n- 4: null\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nArrow functions do not have an `arguments, super, this, or new.target` bindings. So any reference to `arguments` variable tries to resolve to a binding in a lexically enclosing environment. In this case, the arguments variable is not defined outside of the arrow function. Hence, you will receive a reference error.\n\nWhere as the normal function provides the number of arguments passed to the function\n\n```javascript\nconst func = function () {\n  return arguments.length;\n};\nconsole.log(func(1, 2, 3));\n```\n\nBut If you still want to use an arrow function then rest operator on arguments provides the expected arguments\n\n```javascript\nconst arrowFunc = (...args) => args.length;\nconsole.log(arrowFunc(1, 2, 3));\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 14. What is the output of below code\n\n```javascript\nconsole.log(String.prototype.trimLeft.name === \"trimLeft\");\nconsole.log(String.prototype.trimLeft.name === \"trimStart\");\n```\n\n- 1: True, False\n- 2: False, True\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nIn order to be consistent with functions like `String.prototype.padStart`, the standard method name for trimming the whitespaces is considered as `trimStart`. Due to web web compatibility reasons, the old method name 'trimLeft' still acts as an alias for 'trimStart'. Hence, the prototype for 'trimLeft' is always 'trimStart'\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 15. What is the output of below code\n\n```javascript\nconsole.log(Math.max());\n```\n\n- 1: undefined\n- 2: Infinity\n- 3: 0\n- 4: -Infinity\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\n-Infinity is the initial comparant because almost every other value is bigger. So when no arguments are provided, -Infinity is going to be returned.\n**Note:** Zero number of arguments is a valid case.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 16. What is the output of below code\n\n```javascript\nconsole.log(10 == [10]);\nconsole.log(10 == [[[[[[[10]]]]]]]);\n```\n\n- 1: True, True\n- 2: True, False\n- 3: False, False\n- 4: False, True\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nAs per the comparison algorithm in the ECMAScript specification(ECMA-262), the above expression converted into JS as below\n\n```javascript\n10 === Number([10].valueOf().toString()); // 10\n```\n\nSo it doesn't matter about number brackets([]) around the number, it is always converted to a number in the expression.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 17. What is the output of below code\n\n```javascript\nconsole.log(10 + \"10\");\nconsole.log(10 - \"10\");\n```\n\n- 1: 20, 0\n- 2: 1010, 0\n- 3: 1010, 10-10\n- 4: NaN, NaN\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nThe concatenation operator(+) is applicable for both number and string types. So if any operand is string type then both operands concatenated as strings. Whereas subtract(-) operator tries to convert the operands as number type.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 18. What is the output of below code\n\n```javascript\nconsole.log([0] == false);\nif ([0]) {\n  console.log(\"I'm True\");\n} else {\n  console.log(\"I'm False\");\n}\n```\n\n- 1: True, I'm True\n- 2: True, I'm False\n- 3: False, I'm True\n- 4: False, I'm False\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nIn comparison operators, the expression `[0]` converted to Number([0].valueOf().toString()) which is resolved to false. Whereas `[0]` just becomes a truthy value without any conversion because there is no comparison operator.\n\n</p>\n</details>\n\n#### 19. What is the output of below code\n\n```javascript\nconsole.log([1, 2] + [3, 4]);\n```\n\n- 1: [1,2,3,4]\n- 2: [1,2][3,4]\n- 3: SyntaxError\n- 4: 1,23,4\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe + operator is not meant or defined for arrays. So it converts arrays into strings and concatenates them.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 20. What is the output of below code\n\n```javascript\nconst numbers = new Set([1, 1, 2, 3, 4]);\nconsole.log(numbers);\n\nconst browser = new Set(\"Firefox\");\nconsole.log(browser);\n```\n\n- 1: {1, 2, 3, 4}, {\"F\", \"i\", \"r\", \"e\", \"f\", \"o\", \"x\"}\n- 2: {1, 2, 3, 4}, {\"F\", \"i\", \"r\", \"e\", \"o\", \"x\"}\n- 3: [1, 2, 3, 4], [\"F\", \"i\", \"r\", \"e\", \"o\", \"x\"]\n- 4: {1, 1, 2, 3, 4}, {\"F\", \"i\", \"r\", \"e\", \"f\", \"o\", \"x\"}\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nSince `Set` object is a collection of unique values, it won't allow duplicate values in the collection. At the same time, it is case sensitive data structure.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 21. What is the output of below code\n\n```javascript\nconsole.log(NaN === NaN);\n```\n\n- 1: True\n- 2: False\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nJavaScript follows IEEE 754 spec standards. As per this spec, NaNs are never equal for floating-point numbers.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 22. What is the output of below code\n\n```javascript\nlet numbers = [1, 2, 3, 4, NaN];\nconsole.log(numbers.indexOf(NaN));\n```\n\n- 1: 4\n- 2: NaN\n- 3: SyntaxError\n- 4: -1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe `indexOf` uses strict equality operator(===) internally and `NaN === NaN` evaluates to false. Since indexOf won't be able to find NaN inside an array, it returns -1 always.\nBut you can use `Array.prototype.findIndex` method to find out the index of NaN in an array or You can use `Array.prototype.includes` to check if NaN is present in an array or not.\n\n```javascript\nlet numbers = [1, 2, 3, 4, NaN];\nconsole.log(numbers.findIndex(Number.isNaN)); // 4\n\nconsole.log(numbers.includes(NaN)); // true\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 23. What is the output of below code\n\n```javascript\nlet [a, ...b, c] = [1, 2, 3, 4, 5];\nconsole.log(a, b, c);\n```\n\n- 1: 1, [2, 3, 4, 5]\n- 2: 1, {2, 3, 4, 5}\n- 3: SyntaxError\n- 4: 1, [2, 3, 4]\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nWhen using rest parameters, trailing commas are not allowed and will throw a SyntaxError.\nIf you remove the trailing comma and last element then it displays 1st answer\n\n```javascript\nlet [a, ...b] = [1, 2, 3, 4, 5];\nconsole.log(a, b); // 1, [2, 3, 4, 5]\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 25. What is the output of below code\n\n```javascript\nasync function func() {\n  return 10;\n}\nconsole.log(func());\n```\n\n- 1: Promise {\\<fulfilled\\>: 10}\n- 2: 10\n- 3: SyntaxError\n- 4: Promise {\\<rejected\\>: 10}\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nAsync functions always return a promise. But even if the return value of an async function is not explicitly a promise, it will be implicitly wrapped in a promise. The above async function is equivalent to below expression,\n\n```javascript\nfunction func() {\n  return Promise.resolve(10);\n}\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 26. What is the output of below code\n\n```javascript\nasync function func() {\n  await 10;\n}\nconsole.log(func());\n```\n\n- 1: Promise {\\<fulfilled\\>: 10}\n- 2: 10\n- 3: SyntaxError\n- 4: Promise {\\<resolved\\>: undefined}\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe await expression returns value 10 with promise resolution and the code after each await expression can be treated as existing in a `.then` callback. In this case, there is no return expression at the end of the function. Hence, the default return value of `undefined` is returned as the resolution of the promise. The above async function is equivalent to below expression,\n\n```javascript\nfunction func() {\n  return Promise.resolve(10).then(() => undefined);\n}\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 27. What is the output of below code\n\n```javascript\nfunction delay() {\n  return new Promise(resolve => setTimeout(resolve, 2000));\n}\n\nasync function delayedLog(item) {\n  await delay();\n  console.log(item);\n}\n\nasync function processArray(array) {\n  array.forEach(item => {\n    await delayedLog(item);\n  })\n}\n\nprocessArray([1, 2, 3, 4]);\n```\n\n- 1: SyntaxError\n- 2: 1, 2, 3, 4\n- 3: 4, 4, 4, 4\n- 4: 4, 3, 2, 1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nEven though “processArray” is an async function, the anonymous function that we use for `forEach` is synchronous. If you use await inside a synchronous function then it throws a syntax error.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 28. What is the output of below code\n\n```javascript\nfunction delay() {\n  return new Promise((resolve) => setTimeout(resolve, 2000));\n}\n\nasync function delayedLog(item) {\n  await delay();\n  console.log(item);\n}\n\nasync function process(array) {\n  array.forEach(async (item) => {\n    await delayedLog(item);\n  });\n  console.log(\"Process completed!\");\n}\nprocess([1, 2, 3, 5]);\n```\n\n- 1: 1 2 3 5 and Process completed!\n- 2: 5 5 5 5 and Process completed!\n- 3: Process completed! and 5 5 5 5\n- 4: Process completed! and 1 2 3 5\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe forEach method will not wait until all items are finished but it just runs the tasks and goes next. Hence, the last statement is displayed first followed by a sequence of promise resolutions.\n\nBut you control the array sequence using for..of loop,\n\n```javascript\nasync function processArray(array) {\n  for (const item of array) {\n    await delayedLog(item);\n  }\n  console.log(\"Process completed!\");\n}\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 29. What is the output of below code\n\n```javascript\nvar set = new Set();\nset.add(\"+0\").add(\"-0\").add(NaN).add(undefined).add(NaN);\nconsole.log(set);\n```\n\n- 1: Set(4) {\"+0\", \"-0\", NaN, undefined}\n- 2: Set(3) {\"+0\", NaN, undefined}\n- 3: Set(5) {\"+0\", \"-0\", NaN, undefined, NaN}\n- 4: Set(4) {\"+0\", NaN, undefined, NaN}\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nSet has few exceptions from equality check,\n\n1. All NaN values are equal\n2. Both +0 and -0 considered as different values\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 30. What is the output of below code\n\n```javascript\nconst sym1 = Symbol(\"one\");\nconst sym2 = Symbol(\"one\");\n\nconst sym3 = Symbol.for(\"two\");\nconst sym4 = Symbol.for(\"two\");\n\nconsole.log(sym1 === sym2, sym3 === sym4);\n```\n\n- 1: true, true\n- 2: true, false\n- 3: false, true\n- 4: false, false\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nSymbol follows below conventions,\n\n1. Every symbol value returned from Symbol() is unique irrespective of the optional string.\n2. `Symbol.for()` function creates a symbol in a global symbol registry list. But it doesn't necessarily create a new symbol on every call, it checks first if a symbol with the given key is already present in the registry and returns the symbol if it is found. Otherwise a new symbol created in the registry.\n\n**Note:** The symbol description is just useful for debugging purposes.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 31. What is the output of below code\n\n```javascript\nconst sym1 = new Symbol(\"one\");\nconsole.log(sym1);\n```\n\n- 1: SyntaxError\n- 2: one\n- 3: Symbol('one')\n- 4: Symbol\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\n`Symbol` is a just a standard function and not an object constructor(unlike other primitives new Boolean, new String and new Number). So if you try to call it with the new operator will result in a TypeError\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 32. What is the output of below code\n\n```javascript\nlet myNumber = 100;\nlet myString = \"100\";\n\nif (!typeof myNumber === \"string\") {\n  console.log(\"It is not a string!\");\n} else {\n  console.log(\"It is a string!\");\n}\n\nif (!typeof myString === \"number\") {\n  console.log(\"It is not a number!\");\n} else {\n  console.log(\"It is a number!\");\n}\n```\n\n- 1: SyntaxError\n- 2: It is not a string!, It is not a number!\n- 3: It is not a string!, It is a number!\n- 4: It is a string!, It is a number!\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe return value of `typeof myNumber` or `typeof myString` is always a truthy value (either \"number\" or \"string\"). The ! operator operates on either `typeof myNumber` or `typeof myString`, converting them to boolean values. Since the value of both `!typeof myNumber` and `!typeof myString` is false, the if condition fails, and control goes to else block.\n\nTo make the ! operator operate on the equality expression, one needs to add parentheses:\n\n```\nif (!(typeof myNumber === \"string\"))\n```\n\nOr simply use the inequality operator:\n\n```\nif (typeof myNumber !== \"string\")\n```\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 33. What is the output of below code\n\n```javascript\nconsole.log(\n  JSON.stringify({ myArray: [\"one\", undefined, function () {}, Symbol(\"\")] })\n);\nconsole.log(\n  JSON.stringify({ [Symbol.for(\"one\")]: \"one\" }, [Symbol.for(\"one\")])\n);\n```\n\n- 1: {\"myArray\":['one', undefined, {}, Symbol]}, {}\n- 2: {\"myArray\":['one', null,null,null]}, {}\n- 3: {\"myArray\":['one', null,null,null]}, \"{ [Symbol.for('one')]: 'one' }, [Symbol.for('one')]\"\n- 4: {\"myArray\":['one', undefined, function(){}, Symbol('')]}, {}\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nThe symbols has below constraints,\n\n1. The undefined, Functions, and Symbols are not valid JSON values. So those values are either omitted (in an object) or changed to null (in an array). Hence, it returns null values for the value array.\n2. All Symbol-keyed properties will be completely ignored. Hence it returns an empty object({}).\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 34. What is the output of below code\n\n```javascript\nclass A {\n  constructor() {\n    console.log(new.target.name);\n  }\n}\n\nclass B extends A {\n  constructor() {\n    super();\n  }\n}\n\nnew A();\nnew B();\n```\n\n- 1: A, A\n- 2: A, B\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nUsing constructors, `new.target` refers to the constructor (points to the class definition of class which is initialized) that was directly invoked by new. This also applies to the case if the constructor is in a parent class and was delegated from a child constructor.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 35. What is the output of below code\n\n```javascript\nconst [x, ...y, z] = [1, 2, 3, 4];\nconsole.log(x, y, z);\n```\n\n- 1: 1, [2, 3], 4\n- 2: 1, [2, 3, 4], undefined\n- 3: 1, [2], 3\n- 4: SyntaxError\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nIt throws a syntax error because the rest element should not have a trailing comma. You should always consider using a rest operator as the last element.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 36. What is the output of below code\n\n```javascript\nconst { a: x = 10, b: y = 20 } = { a: 30 };\n\nconsole.log(x);\nconsole.log(y);\n```\n\n- 1: 30, 20\n- 2: 10, 20\n- 3: 10, undefined\n- 4: 30, undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nThe object property follows below rules,\n\n1. The object properties can be retrieved and assigned to a variable with a different name\n2. The property assigned a default value when the retrieved value is `undefined`\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 37. What is the output of below code\n\n```javascript\nfunction area({ length = 10, width = 20 }) {\n  console.log(length * width);\n}\n\narea();\n```\n\n- 1: 200\n- 2: Error\n- 3: undefined\n- 4: 0\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nIf you leave out the right-hand side assignment for the destructuring object, the function will look for at least one argument to be supplied when invoked. Otherwise you will receive an error `Error: Cannot read property 'length' of undefined` as mentioned above.\n\nYou can avoid the error with either of the below changes,\n\n1. **Pass at least an empty object:**\n\n```javascript\nfunction area({ length = 10, width = 20 }) {\n  console.log(length * width);\n}\n\narea({});\n```\n\n2. **Assign default empty object:**\n\n```javascript\nfunction area({ length = 10, width = 20 } = {}) {\n  console.log(length * width);\n}\n\narea();\n```\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 38. What is the output of below code\n\n```javascript\nconst props = [\n  { id: 1, name: \"John\" },\n  { id: 2, name: \"Jack\" },\n  { id: 3, name: \"Tom\" },\n];\n\nconst [, , { name }] = props;\nconsole.log(name);\n```\n\n- 1: Tom\n- 2: Error\n- 3: undefined\n- 4: John\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nIt is possible to combine Array and Object destructuring. In this case, the third element in the array props accessed first followed by name property in the object.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 39. What is the output of below code\n\n```javascript\nfunction checkType(num = 1) {\n  console.log(typeof num);\n}\n\ncheckType();\ncheckType(undefined);\ncheckType(\"\");\ncheckType(null);\n```\n\n- 1: number, undefined, string, object\n- 2: undefined, undefined, string, object\n- 3: number, number, string, object\n- 4: number, number, number, number\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nIf the function argument is set implicitly(not passing argument) or explicitly to undefined, the value of the argument is the default parameter. Whereas for other falsy values('' or null), the value of the argument is passed as a parameter.\n\nHence, the result of function calls categorized as below,\n\n1. The first two function calls logs number type since the type of default value is number\n2. The type of '' and null values are string and object type respectively.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 40. What is the output of below code\n\n```javascript\nfunction add(item, items = []) {\n  items.push(item);\n  return items;\n}\n\nconsole.log(add(\"Orange\"));\nconsole.log(add(\"Apple\"));\n```\n\n- 1: ['Orange'], ['Orange', 'Apple']\n- 2: ['Orange'], ['Apple']\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nSince the default argument is evaluated at call time, a new object is created each time the function is called. So in this case, the new array is created and an element pushed to the default empty array.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 41. What is the output of below code\n\n```javascript\nfunction greet(greeting, name, message = greeting + \" \" + name) {\n  console.log([greeting, name, message]);\n}\n\ngreet(\"Hello\", \"John\");\ngreet(\"Hello\", \"John\", \"Good morning!\");\n```\n\n- 1: SyntaxError\n- 2: ['Hello', 'John', 'Hello John'], ['Hello', 'John', 'Good morning!']\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nSince parameters defined earlier are available to later default parameters, this code snippet doesn't throw any error.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 42. What is the output of below code\n\n```javascript\nfunction outer(f = inner()) {\n  function inner() {\n    return \"Inner\";\n  }\n}\nouter();\n```\n\n- 1: ReferenceError\n- 2: Inner\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nThe functions and variables declared in the function body cannot be referred from default value parameter initializers. If you still try to access, it throws a run-time ReferenceError(i.e, `inner` is not defined).\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 43. What is the output of below code\n\n```javascript\nfunction myFun(x, y, ...manyMoreArgs) {\n  console.log(manyMoreArgs);\n}\n\nmyFun(1, 2, 3, 4, 5);\nmyFun(1, 2);\n```\n\n- 1: [3, 4, 5], undefined\n- 2: SyntaxError\n- 3: [3, 4, 5], []\n- 4: [3, 4, 5], [undefined]\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nThe rest parameter is used to hold the remaining parameters of a function and it becomes an empty array if the argument is not provided.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 44. What is the output of below code\n\n```javascript\nconst obj = { key: \"value\" };\nconst array = [...obj];\nconsole.log(array);\n```\n\n- 1: ['key', 'value']\n- 2: TypeError\n- 3: []\n- 4: ['key']\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nSpread syntax can be applied only to iterable objects. By default, Objects are not iterable, but they become iterable when used in an Array, or with iterating functions such as `map(), reduce(), and assign()`. If you still try to do it, it still throws `TypeError: obj is not iterable`.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 45. What is the output of below code\n\n```javascript\nfunction* myGenFunc() {\n  yield 1;\n  yield 2;\n  yield 3;\n}\nvar myGenObj = new myGenFunc();\nconsole.log(myGenObj.next().value);\n```\n\n- 1: 1\n- 2: undefined\n- 3: SyntaxError\n- 4: TypeError\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nGenerators are not constructible type. But if you still proceed to do, there will be an error saying \"TypeError: myGenFunc is not a constructor\"\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 46. What is the output of below code\n\n```javascript\nfunction* yieldAndReturn() {\n  yield 1;\n  return 2;\n  yield 3;\n}\n\nvar myGenObj = yieldAndReturn();\nconsole.log(myGenObj.next());\nconsole.log(myGenObj.next());\nconsole.log(myGenObj.next());\n```\n\n- 1: { value: 1, done: false }, { value: 2, done: true }, { value: undefined, done: true }\n- 2: { value: 1, done: false }, { value: 2, done: false }, { value: undefined, done: true }\n- 3: { value: 1, done: false }, { value: 2, done: true }, { value: 3, done: true }\n- 4: { value: 1, done: false }, { value: 2, done: false }, { value: 3, done: true }\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nA return statement in a generator function will make the generator finish. If a value is returned, it will be set as the value property of the object and done property to true. When a generator is finished, subsequent next() calls return an object of this form: `{value: undefined, done: true}`.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 47. What is the output of below code\n\n```javascript\nconst myGenerator = (function* () {\n  yield 1;\n  yield 2;\n  yield 3;\n})();\nfor (const value of myGenerator) {\n  console.log(value);\n  break;\n}\n\nfor (const value of myGenerator) {\n  console.log(value);\n}\n```\n\n- 1: 1,2,3 and 1,2,3\n- 2: 1,2,3 and 4,5,6\n- 3: 1 and 1\n- 4: 1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe generator should not be re-used once the iterator is closed. i.e, Upon exiting a loop(on completion or using break & return), the generator is closed and trying to iterate over it again does not yield any more results. Hence, the second loop doesn't print any value.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 48. What is the output of below code\n\n```javascript\nconst num = 0o38;\nconsole.log(num);\n```\n\n- 1: SyntaxError\n- 2: 38\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nIf you use an invalid number(outside of 0-7 range) in the octal literal, JavaScript will throw a SyntaxError. In ES5, it treats the octal literal as a decimal number.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 49. What is the output of below code\n\n```javascript\nconst squareObj = new Square(10);\nconsole.log(squareObj.area);\n\nclass Square {\n  constructor(length) {\n    this.length = length;\n  }\n\n  get area() {\n    return this.length * this.length;\n  }\n\n  set area(value) {\n    this.area = value;\n  }\n}\n```\n\n- 1: 100\n- 2: ReferenceError\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nUnlike function declarations, class declarations are not hoisted. i.e, First You need to declare your class and then access it, otherwise it will throw a ReferenceError \"Uncaught ReferenceError: Square is not defined\".\n\n**Note:** Class expressions also applies to the same hoisting restrictions of class declarations.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 50. What is the output of below code\n\n```javascript\nfunction Person() {}\n\nPerson.prototype.walk = function () {\n  return this;\n};\n\nPerson.run = function () {\n  return this;\n};\n\nlet user = new Person();\nlet walk = user.walk;\nconsole.log(walk());\n\nlet run = Person.run;\nconsole.log(run());\n```\n\n- 1: undefined, undefined\n- 2: Person, Person\n- 3: SyntaxError\n- 4: Window, Window\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nWhen a regular or prototype method is called without a value for **this**, the methods return an initial this value if the value is not undefined. Otherwise global window object will be returned. In our case, the initial `this` value is undefined so both methods return window objects.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 51. What is the output of below code\n\n```javascript\nclass Vehicle {\n  constructor(name) {\n    this.name = name;\n  }\n\n  start() {\n    console.log(`${this.name} vehicle started`);\n  }\n}\n\nclass Car extends Vehicle {\n  start() {\n    console.log(`${this.name} car started`);\n    super.start();\n  }\n}\n\nconst car = new Car(\"BMW\");\nconsole.log(car.start());\n```\n\n- 1: SyntaxError\n- 2: BMW vehicle started, BMW car started\n- 3: BMW car started, BMW vehicle started\n- 4: BMW car started, BMW car started\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nThe super keyword is used to call methods of a superclass. Unlike other languages the super invocation doesn't need to be a first statement. i.e, The statements will be executed in the same order of code.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 52. What is the output of below code\n\n```javascript\nconst USER = { age: 30 };\nUSER.age = 25;\nconsole.log(USER.age);\n```\n\n- 1: 30\n- 2: 25\n- 3: Uncaught TypeError\n- 4: SyntaxError\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nEven though we used constant variables, the content of it is an object and the object's contents (e.g properties) can be altered. Hence, the change is going to be valid in this case.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 53. What is the output of below code\n\n```javascript\nconsole.log(\"🙂\" === \"🙂\");\n```\n\n- 1: false\n- 2: true\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nEmojis are unicodes and the unicode for smile symbol is \"U+1F642\". The unicode comparison of same emojies is equivalent to string comparison. Hence, the output is always true.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 54. What is the output of below code?\n\n```javascript\nconsole.log(typeof typeof typeof true);\n```\n\n- 1: string\n- 2: boolean\n- 3: NaN\n- 4: number\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nThe typeof operator on any primitive returns a string value. So even if you apply the chain of typeof operators on the return value, it is always string.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 55. What is the output of below code?\n\n```javascript\nlet zero = new Number(0);\n\nif (zero) {\n  console.log(\"If\");\n} else {\n  console.log(\"Else\");\n}\n```\n\n- 1: If\n- 2: Else\n- 3: NaN\n- 4: SyntaxError\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\n1. The type of operator on new Number always returns object. i.e, typeof new Number(0) --> object.\n2. Objects are always truthy in if block\n\nHence the above code block always goes to if section.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 55. What is the output of below code in non strict mode?\n\n```javascript\nlet msg = \"Good morning!!\";\n\nmsg.name = \"John\";\n\nconsole.log(msg.name);\n```\n\n- 1: \"\"\n- 2: Error\n- 3: John\n- 4: Undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nIt returns undefined for non-strict mode and returns Error for strict mode. In non-strict mode, the wrapper object is going to be created and get the mentioned property. But the object get disappeared after accessing the property in next line.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 56. What is the output of below code?\n\n```javascript\nlet count = 10;\n\n(function innerFunc() {\n  if (count === 10) {\n    let count = 11;\n    console.log(count);\n  }\n  console.log(count);\n})();\n```\n\n- 1: 11, 10\n- 2: 11, 11\n- 3: 10, 11\n- 4: 10, 10\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\n11 and 10 is logged to the console.\n\nThe innerFunc is a closure which captures the count variable from the outerscope. i.e, 10. But the conditional has another local variable `count` which overwrites the ourter `count` variable. So the first console.log displays value 11.\nWhereas the second console.log logs 10 by capturing the count variable from outerscope.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 57. What is the output of below code ?\n\n- 1: console.log(true && 'hi');\n- 2: console.log(true && 'hi' && 1);\n- 3: console.log(true && '' && 0);\n\n<details><summary><b>Answer</b></summary>\n\n- 1: hi\n- 2: 1\n- 3: ''\n\nReason : The operator returns the value of the first falsy operand encountered when evaluating from left to right, or the value of the last operand if they are all truthy.\n\n**Note:** Below these values are consider as falsy value\n\n- 1: 0\n- 2: ''\n- 3: null\n- 4: undefined\n- 5: NAN\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 58. What is the output of below code ?\n\n```javascript\nlet arr = [1, 2, 3];\nlet str = \"1,2,3\";\n\nconsole.log(arr == str);\n```\n\n- 1: false\n- 2: Error\n- 3: true\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nArrays have their own implementation of `toString` method that returns a comma-separated list of elements. So the above code snippet returns true. In order to avoid conversion of array type, we should use === for comparison.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 59. What is the output of below code?\n\n```javascript\ngetMessage();\n\nvar getMessage = () => {\n  console.log(\"Good morning\");\n};\n```\n\n- 1: Good morning\n- 2: getMessage is not a function\n- 3: getMessage is not defined\n- 4: Undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nHoisting will move variables and functions to be the top of scope. Even though getMessage is an arrow function the above function will considered as a variable due to it's variable declaration or assignment. So the variables will have undefined value in memory phase and throws an error '`getMessage` is not a function' at the code execution phase.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 60. What is the output of below code?\n\n```javascript\nlet quickPromise = Promise.resolve();\n\nquickPromise.then(() => console.log(\"promise finished\"));\n\nconsole.log(\"program finished\");\n```\n\n- 1: program finished\n- 2: Cannot predict the order\n- 3: program finished, promise finished\n- 4: promise finished, program finished\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nEven though a promise is resolved immediately, it won't be executed immediately because its **.then/catch/finally** handlers or callbacks(aka task) are pushed into the queue. Whenever the JavaScript engine becomes free from the current program, it pulls a task from the queue and executes it. This is the reason why last statement is printed first before the log of promise handler.\n\n**Note:** We call the above queue as \"MicroTask Queue\"\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 61. What is the output of below code?\n\n```javascript\nconsole\n  .log(\"First line\")\n  [(\"a\", \"b\", \"c\")].forEach((element) => console.log(element));\nconsole.log(\"Third line\");\n```\n\n- 1: `First line`, then print `a, b, c` in a new line, and finally print `Third line` as next line\n- 2: `First line`, then print `a, b, c` in a first line, and print `Third line` as next line\n- 3: Missing semi-colon error\n- 4: Cannot read properties of undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nWhen JavaScript encounters a line break without a semicolon, the JavaScript parser will automatically add a semicolon based on a set of rules called `Automatic Semicolon Insertion` which determines whether line break as end of statement or not to insert semicolon. But it does not assume a semicolon before square brackets [...]. So the first two lines considered as a single statement as below.\n\n```javascript\nconsole\n  .log(\"First line\")\n  [(\"a\", \"b\", \"c\")].forEach((element) => console.log(element));\n```\n\nHence, there will be **cannot read properties of undefined** error while applying the array square bracket on log function.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 62. Write a function that returns a random HEX color\n\n<details><summary><b>Solution 1 (Iterative generation)</b></summary>\n<p>\n\n```javascript\nconst HEX_ALPHABET = [\n  \"0\",\n  \"1\",\n  \"2\",\n  \"3\",\n  \"4\",\n  \"5\",\n  \"6\",\n  \"7\",\n  \"8\",\n  \"9\",\n  \"a\",\n  \"b\",\n  \"c\",\n  \"d\",\n  \"e\",\n  \"f\",\n];\nconst HEX_PREFIX = \"#\";\nconst HEX_LENGTH = 6;\n\nfunction generateRandomHex() {\n  let randomHex = \"\";\n\n  for (let i = 0; i < HEX_LENGTH; i++) {\n    const randomIndex = Math.floor(Math.random() * HEX_ALPHABET.length);\n    randomHex += HEX_ALPHABET[randomIndex];\n  }\n\n  return HEX_PREFIX + randomHex;\n}\n```\n\n</p>\n\n</details>\n\n<details><summary><b>Solution 2 (One-liner)</b></summary>\n<p>\n\n```javascript\nconst HEX_PREFIX = \"#\";\nconst HEX_RADIX = 16;\nconst HEX_LENGTH = 6;\n\nfunction generateRandomHex() {\n  return (\n    HEX_PREFIX +\n    Math.floor(Math.random() * 0xffffff)\n      .toString(HEX_RADIX)\n      .padStart(HEX_LENGTH, \"0\")\n  );\n}\n```\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 63. What is the output of below code?\n\n```javascript\nvar of = [\"of\"];\nfor (var of of of) {\n  console.log(of);\n}\n```\n\n- 1: of\n- 2: SyntaxError: Unexpected token of\n- 3: SyntaxError: Identifier 'of' has already been declared\n- 4: ReferenceError: of is not defined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nIn JavaScript, `of` is not considered as a reserved keyword. So the variable declaration with `of` is accepted and prints the array value `of` using for..of loop.\n\nBut if you use reserved keyword such as `in` then there will be a syntax error saying `SyntaxError: Unexpected token in`,\n\n```javascript\nvar in = ['in'];\nfor(var in in in) {\n  console.log(in[in]);\n}\n```\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 64. What is the output of below code?\n\n```javascript\nconst numbers = [11, 25, 31, 23, 33, 18, 200];\nnumbers.sort();\nconsole.log(numbers);\n```\n\n- 1: [11, 18, 23, 25, 31, 33, 200]\n- 2: [11, 18, 200, 23, 25, 31, 33]\n- 3: [11, 25, 31, 23, 33, 18, 200]\n- 4: Cannot sort numbers\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nBy default, the sort method sorts elements alphabetically. This is because elemented converted to strings and strings compared in UTF-16 code units order. Hence, you will see the above numbers not sorted as expected. In order to sort numerically just supply a comparator function which handles numeric sorts.\n\n```javascript\nconst numbers = [11, 25, 31, 23, 33, 18, 200];\nnumbers.sort((a, b) => a - b);\nconsole.log(numbers);\n```\n\n**Note:** Sort() method changes the original array.\n\n</p>\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 65. What is the output order of below code?\n\n```javascript\nsetTimeout(() => {\n  console.log(\"1\");\n}, 0);\nPromise.resolve(\"hello\").then(() => console.log(\"2\"));\nconsole.log(\"3\");\n```\n\n- 1: 1, 2, 3\n- 2: 1, 3, 2\n- 3: 3, 1, 2\n- 4: 3, 2, 1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nWhen the JavaScript engine parses the above code, the first two statements are asynchronous which will be executed later and third statement is synchronous statement which will be moved to callstack, executed and prints the number 3 in the console. Next, Promise is native in ES6 and it will be moved to Job queue which has high priority than callback queue in the execution order. At last, since setTimeout is part of WebAPI the callback function moved to callback queue and executed. Hence, you will see number 2 printed first followed by 1.\n\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 66. What is the output of below code?\n\n```javascript\nconsole.log(name);\nconsole.log(message());\nvar name = \"John\";\n(function message() {\n  console.log(\"Hello John: Welcome\");\n});\n```\n\n- 1: John, Hello John: Welcome\n- 2: undefined, Hello John, Welcome\n- 3: Reference error: name is not defined, Reference error: message is not defined\n- 4: undefined, Reference error: message is not defined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nIIFE(Immediately Invoked Function Expression) is just like any other function expression which won't be hoisted. Hence, there will be a reference error for message call.\nThe behavior would be the same with below function expression of message1,\n\n```javascript\nconsole.log(name);\nconsole.log(message());\nvar name = 'John';\nvar message = function () {\n   console.log('Hello John: Welcome');\n});\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 67. What is the output of below code?\n\n```javascript\nmessage();\n\nfunction message() {\n  console.log(\"Hello\");\n}\nfunction message() {\n  console.log(\"Bye\");\n}\n```\n\n- 1: Reference error: message is not defined\n- 2: Hello\n- 3: Bye\n- 4: Compile time error\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nAs part of hoisting, initially JavaScript Engine or compiler will store first function in heap memory but later rewrite or replaces with redefined function content.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 68. What is the output of below code?\n\n```javascript\nvar currentCity = \"NewYork\";\n\nvar changeCurrentCity = function () {\n  console.log(\"Current City:\", currentCity);\n  var currentCity = \"Singapore\";\n  console.log(\"Current City:\", currentCity);\n};\n\nchangeCurrentCity();\n```\n\n- 1: NewYork, Singapore\n- 2: NewYork, NewYork\n- 3: undefined, Singapore\n- 4: Singapore, Singapore\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nDue to hositing feature, the variables declared with `var` will have `undefined` value in the creation phase so the outer variable `currentCity` will get same `undefined` value. But after few lines of code JavaScript engine found a new function call(`changeCurrentCity()`) to update the current city with `var` re-declaration. Since each function call will create a new execution context, the same variable will have `undefined` value before the declaration and new value(`Singapore`) after the declaration. Hence, the value `undefined` print first followed by new value `Singapore` in the execution phase.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 69. What is the output of below code in an order?\n\n```javascript\nfunction second() {\n  var message;\n  console.log(message);\n}\n\nfunction first() {\n  var message = \"first\";\n  second();\n  console.log(message);\n}\n\nvar message = \"default\";\nfirst();\nconsole.log(message);\n```\n\n- 1: undefined, first, default\n- 2: default, default, default\n- 3: first, first, default\n- 4: undefined, undefined, undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nEach context(global or functional) has it's own variable environment and the callstack of variables in a LIFO order. So you can see the message variable value from second, first functions in an order followed by global context message variable value at the end.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 70. What is the output of below code?\n\n```javascript\nvar expressionOne = function functionOne() {\n  console.log(\"functionOne\");\n};\nfunctionOne();\n```\n\n- 1: functionOne is not defined\n- 2: functionOne\n- 3: console.log(\"functionOne\")\n- 4: undefined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nThe function call `functionOne` is not going to be part of scope chain and it has it's own execution context with the enclosed variable environment. i.e, It won't be accessed from global context. Hence, there will be an error while invoking the function as `functionOne is not defined`.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 71. What is the output of below code?\n\n```javascript\nconst user = {\n  name: \"John\",\n  eat() {\n    console.log(this);\n    var eatFruit = function () {\n      console.log(this);\n    };\n    eatFruit();\n  },\n};\nuser.eat();\n```\n\n- 1: {name: \"John\", eat: f}, {name: \"John\", eat: f}\n- 2: Window {...}, Window {...}\n- 3: {name: \"John\", eat: f}, undefined\n- 4: {name: \"John\", eat: f}, Window {...}\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\n`this` keyword is dynamic scoped but not lexically scoped . In other words, it doesn't matter where `this` has been written but how it has been invoked really matter. In the above code snippet, the `user` object invokes `eat` function so `this` keyword refers to `user` object but `eatFruit` has been invoked by `eat` function and `this` will have default `Window` object.\n\nThe above pit fall fixed by three ways,\n\n1. In ES6, the arrow function will make `this` keyword as lexically scoped. Since the surrounding object of `this` object is `user` object, the `eatFruit` function will contain `user` object for `this` object.\n\n```javascript\nconst user = {\n  name: \"John\",\n  eat() {\n    console.log(this);\n    var eatFruit = () => {\n      console.log(this);\n    };\n    eatFruit();\n  },\n};\nuser.eat();\n```\n\nThe next two solutions have been used before ES6 introduced.\n\n2.  It is possible create a reference of `this` into a separate variable and use that new variable inplace of `this` keyword inside `eatFruit` function. This is a common practice in jQuery and AngularJS before ES6 introduced.\n\n```javascript\nconst user = {\n  name: \"John\",\n  eat() {\n    console.log(this);\n    var self = this;\n    var eatFruit = () => {\n      console.log(self);\n    };\n    eatFruit();\n  },\n};\nuser.eat();\n```\n\n3. The `eatFruit` function can bind explicitly with `this` keyword where it refers `Window` object.\n\n```javascript\nconst user = {\n  name: \"John\",\n  eat() {\n    console.log(this);\n    var eatFruit = function () {\n      console.log(this);\n    };\n    return eatFruit.bind(this);\n  },\n};\nuser.eat()();\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 72. What is the output of below code?\n\n```javascript\nlet message = \"Hello World!\";\nmessage[0] = \"J\";\nconsole.log(message);\n\nlet name = \"John\";\nname = name + \" Smith\";\nconsole.log(name);\n```\n\n- 1: Jello World!, John Smith\n- 2: Jello World!, John\n- 3: Hello World!, John Smith\n- 4: Hello World!, John\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nIn JavaScript, primitives are immutable i.e. there is no way to change a primitive value once it gets created. So when you try to update the string's first character, there is no change in the string value and prints the same initial value `Hello World!`. Whereas in the later example, the concatenated value is re-assigned to the same variable which will result into creation of new memory block with the reference pointing to `John Smith` value and the old memory block value(`John`) will be garbage collected.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 73. What is the output of below code?\n\n```javascript\nlet user1 = {\n  name: \"Jacob\",\n  age: 28,\n};\n\nlet user2 = {\n  name: \"Jacob\",\n  age: 28,\n};\n\nconsole.log(user1 === user2);\n```\n\n- 1: True\n- 2: False\n- 3: Compile time error\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nIn JavaScript, the variables such as objects, arrays and functions comes under pass by reference. When you try to compare two objects with same content, it is going to compare memory address or reference of those variables. These variables always create separate memory blocks hence the comparison is always going to return false value.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 74. What is the output of below code?\n\n```javascript\nfunction greeting() {\n  setTimeout(function () {\n    console.log(message);\n  }, 5000);\n  const message = \"Hello, Good morning\";\n}\ngreeting();\n```\n\n- 1: Undefined\n- 2: Reference error:\n- 3: Hello, Good morning\n- 4: null\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nThe variable `message` is still treated as closure(since it has been used in inner function) eventhough it has been declared after setTimeout function. The function with in setTimeout function will be sent to WebAPI and the variable declaration executed with in 5 seconds with the assigned value. Hence, the text declared for the variable will be displayed.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 75. What is the output of below code?\n\n```javascript\nconst a = new Number(10);\nconst b = 10;\nconsole.log(a === b);\n```\n\n- 1: False\n- 2: True\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nEventhough both variables `a` and `b` refer a number value, the first declaration is based on constructor function and the type of the variable is going to be `object` type. Whereas the second declaration is primitive assignment with a number and the type is `number` type. Hence, the equality operator `===` will output `false` value.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 76. What is the type of below function?\n\n```javascript\nfunction add(a, b) {\n  console.log(\"The input arguments are: \", a, b);\n  return a + b;\n}\n```\n\n- 1: Pure function\n- 2: Impure function\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nEventhough the above function returns the same result for the same arguments(input) that are passed in the function, the `console.log()` statement causes a function to have side effects because it affects the state of an external code. i.e, the `console` object's state and depends on it to perform the job. Hence, the above function considered as impure function.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 77. What is the output of below code?\n\n```javascript\nconst promiseOne = new Promise((resolve, reject) => setTimeout(resolve, 4000));\nconst promiseTwo = new Promise((resolve, reject) => setTimeout(reject, 4000));\n\nPromise.all([promiseOne, promiseTwo]).then((data) => console.log(data));\n```\n\n- 1: [{status: \"fulfilled\", value: undefined}, {status: \"rejected\", reason: undefined}]\n- 2: [{status: \"fulfilled\", value: undefined}, Uncaught(in promise)]\n- 3: Uncaught (in promise)\n- 4: [Uncaught(in promise), Uncaught(in promise)]\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nThe above promises settled at the same time but one of them resolved and other one rejected. When you use `.all` method on these promises, the result will be short circuted by throwing an error due to rejection in second promise. But If you use `.allSettled` method then result of both the promises will be returned irrespective of resolved or rejected promise status without throwing any error.\n\n```javascript\nPromise.allSettled([promiseOne, promiseTwo]).then((data) => console.log(data));\n```\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 78. What is the output of below code?\n\n```javascript\ntry {\n  setTimeout(() => {\n    console.log(\"try block\");\n    throw new Error(`An exception is thrown`);\n  }, 1000);\n} catch (err) {\n  console.log(\"Error: \", err);\n}\n```\n\n- 1: try block, Error: An exception is thrown\n- 2: Error: An exception is thrown\n- 3: try block, Uncaught Error: Exception is thrown\n- 4: Uncaught Error: Exception is thrown\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nIf you put `setTimeout` and `setInterval` methods inside the try clause and an exception is thrown, the catch clause will not catch any of them. This is because the try...catch statement works synchronously, and the function in the above code is executed asynchronously after a certain period of time. Hence, you will see runtime exception without catching the error. To resolve this issue, you have to put the try...catch block inside the function as below,\n\n```javascript\nsetTimeout(() => {\n  try {\n    console.log(\"try block\");\n    throw new Error(`An exception is thrown`);\n  } catch (err) {\n    console.log(\"Error: \", err);\n  }\n}, 1000);\n```\n\nYou can use `.catch()` function in promises to avoid these issues with asynchronous code.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 79. What is the output of below code?\n\n```javascript\nlet a = 10;\nif (true) {\n  let a = 20;\n  console.log(a, \"inside\");\n}\nconsole.log(a, \"outside\");\n```\n\n- 1: 20, \"inside\" and 20, \"outside\"\n- 2: 20, \"inside\" and 10, \"outside\"\n- 3: 10, \"inside\" and 10, \"outside\"\n- 4: 10, \"inside\" and 20, \"outside\"\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 2\n\nThe variable \"a\" declared inside \"if\" has block scope and does not affect the value of the outer \"a\" variable.\n\n</p>\n</details>\n\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 80. What is the output of below code?\n\n```javascript\nlet arr = [1, 2, 3, 4, 5, -6, 7];\narr.length = 0;\nconsole.log(arr);\n```\n\n- 1: 0\n- 2: Undefined\n- 3: null\n- 4: [ ]\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe length of the array 'arr' has been set to 0, so the array becomes empty.\n\n</p>\n</details>\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 81. How do you verify two strings are anagrams or not?\n\nAn anagram is a word or phrase formed by rearranging all the letters of a different word or phrase exactly once. For example, the anagrams of \"eat\" word are \"tea\" and \"ate\".\n\nYou can split each word into characters, followed by sort action and later join them back. After that you can compare those two words to verify whether those two words are anagrams or not.\n\n```javascript\nfunction verifyAnagrams(word1, word2) {\n  return word1.split(\"\").sort().join(\"\") === word2.split(\"\").sort().join(\"\");\n}\nconsole.log(verifyAnagrams(\"eat\", \"ate\"));\n```\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 82. What is the output of below code?\n\n```javascript\nprintHello();\n\nprintMessage();\n\nfunction printHello() {\n  console.log(\"Hello\");\n\n  function printMessage() {\n    console.log(\"Good day\");\n  }\n}\n```\n\n- 1: Hello, Good day\n- 2: Reference Error: printHello is not defined, Reference Error: printMessage is not defined\n- 3: Reference Error: printHello is not defined, Good day\n- 4: Hello, Reference Error: printMessage is not defined\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 4\n\nThe function `printHello` is hoisted to the top of the global scope and prints \"Hello\" to the console. Even `printMessage` function is hoisted, but it is lifted to the local scope(in \"printHello\") it was declared in. That is the reason you will endup with reference error for second function call.\n\nBut if the second function is invoked in the first function itself, there won't be any reference error.\n\n```javascript\nprintHello();\n\nfunction printHello() {\n  printMessage();\n  console.log(\"Hello\");\n\n  function printMessage() {\n    console.log(\"Good day\");\n  }\n}\n```\n\n</p>\n</details>\n---\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 83. What is the time taken to execute below timeout callback?\n\n```javascript\nconsole.log(\"Start code\");\n\nsetTimeout(function () {\n  console.log(\"Callback code\");\n}, 5000);\n\nconsole.log(\"After callback\");\n\nlet startTime = new Date().getTime();\nlet endTime = startTime;\n\nwhile (endTime <= startTime + 10000) {\n  endTime = new Date().getTime();\n}\n\nconsole.log(\"End code\");\n```\n\n- 1: > 10 sec\n- 2: Immediately\n- 3: < 10 sec\n- 4: <= 5sec\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nEven though there is a timer of 5 seconds supplied to `setTimeout` callback, it won't get executed until the main thread is free and finished executing the remaining part of the code. In this example, the remaining code(while loop) takes 10seconds to finish it's execution. In the mean time, the callback will be stored in callback queue upon completion of its 5 seconds timer. After 10 seconds, the callback will be moved to callstack because the callstack is empty by poping out global execution context.\n\n</p>\n</details>\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 84. What is the output of below code?\n\n```javascript\nlet arr = [\"wöchentlich\", \"Woche\", \"wäre\", \"Wann\"];\nconsole.log(arr.sort());\n```\n\n- 1: ['wöchentlich','Woche', 'wäre', 'Wann']\n- 2: ['Wann', 'wäre', 'Woche', 'wöchentlich']\n- 3: ['Wann', 'Woche', 'wäre', 'wöchentlich']\n- 4: ['wäre', 'Wann', 'wöchentlich','Woche']\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nJavaScript has a native method sort that allows sorting an array of elements in-place. It will treat each element as a string and sort it alphabetically. But if you try to sort an array of strings which has non-ASCII characters, you will receive a strange result. This is because characters with an accent have higher character codes.\n\nIn this case, the sort order of an array is ['Wann', 'Woche', 'wäre', 'wöchentlich'].\n\nIf you want to sort an array of string values which has non-ASCII characters in an ascending order, there are two possible options like **localeCompare** and **Intl.Collator** provided by ECMAScript Internationalization API.\n\n**localeCompare:**\n\n```javascript\nlet arr = [\"wöchentlich\", \"Woche\", \"wäre\", \"Wann\"];\nconsole.log(arr.sort((a, b) => a.localeCompare(b))); //['Wann', 'wäre', 'Woche', 'wöchentlich']\n```\n\n**Intl.Collator:**\n\n```javascript\nlet arr = [\"wöchentlich\", \"Woche\", \"wäre\", \"Wann\"];\nconsole.log(arr.sort(Intl.Collator().compare)); //['Wann', 'wäre', 'Woche', 'wöchentlich']\n```\n\n</p>\n</details>\n\n**[⬆ Back to Top](#table-of-contents)**\n\n#### 85. What is the output of below code?\n\n```javascript\nfunction func(a, b = 2) {\n  console.log(arguments.length);\n}\n\nfunc(undefined);\nfunc();\n```\n\n- 1: 1, 0\n- 2: 0, 0\n- 3: 0, 1\n- 4: 1, 1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 1\n\nIf a function is called with `undefined`, the `undefined` value is treated as a parameter. But if the function is not passed with any parameters, the `arguments` object doesn't include any argument eventhough the function has default function parameter. Hence, the function invocation with `undefined` has one argument and function call without any arguments has 0 arguments.\n\n</p>\n</details>\n\n#### 86. What is the output of below code?\n\n```javascript\nconst numbers = [1, 2, 3];\n\n// Count how many numbers are odd\nlet xorAccumulator = numbers.reduce((sum, value) => {\n  return sum + (value % 2);\n}, 0);\n\n// IIFE applying XOR of each element shifted by its index\n(function(arr) {\n  for (let index = 0; index < arr.length; index++) {\n    xorAccumulator ^= (arr[index] << index);\n  }\n})(numbers);\n\nconsole.log(xorAccumulator);\n\n```\n\n- 1: 5\n- 2: 7\n- 3: 11\n- 4: 1\n\n<details><summary><b>Answer</b></summary>\n<p>\n\n##### Answer: 3\n\nThis question is really showcasing how JavaScript mixes array reduction with low-level bitwise tricks. The code first uses .reduce() to turn the array into a single value by counting how many elements are odd, then an IIFE immediately kicks in and loops through the array again, shifting each number left by its index and XOR-ing it into the accumulator. The whole vibe is about understanding how reduction works for summarizing arrays and how bit shifting plus XOR can transform values in a way that feels mathematical rather than typical JS.\n</p>\n</details>\n\n**[⬆ Back to Top](#table-of-contents)**\n\n## Disclaimer\n\nThe questions provided in this repository are the summary of frequently asked questions across numerous companies. We cannot guarantee that these questions will actually be asked during your interview process, nor should you focus on memorizing all of them. The primary purpose is for you to get a sense of what some companies might ask — do not get discouraged if you don't know the answer to all of them ⁠— that is ok!\n\nGood luck with your interview 😊\n\n---",
    "codeExample": "// Case 1: Using const (Reassignment prevented, Mutation allowed)\n       const person = { name: \"John\" };\n       person.name = \"Doe\"; // ✅ Allowed: The object is mutable\n       console.log(person.name); // \"Doe\"\n\n       // person = { name: \"Jane\" }; // ❌ Error: Assignment to constant variable\n\n       // Case 2: Using Object.freeze (Reassignment allowed, Mutation prevented)\n       let profile = { name: \"John\" };\n       Object.freeze(profile);\n\n       profile.name = \"Doe\"; // ❌ Ignored (or throws TypeError in strict mode)\n       console.log(profile.name); // \"John\"\n\n       profile = { name: \"Jane\" }; // ✅ Allowed: 'profile' is declared with 'let'\n       console.log(profile.name); // \"Jane\"\n       \n\n      **[⬆ Back to Top](#table-of-contents)**\n\n\n<!-- QUESTIONS_END -->\n### Coding Exercise\n\n#### 1. What is the output of below code",
    "interviewTip": "Understand prototypal inheritance vs class-based inheritance. Be ready to explain Object.create, prototype pollution, or descriptor settings.",
    "relatedQuestions": [
      1257,
      1351,
      1369,
      1459
    ]
  }
];
