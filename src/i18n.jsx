import { createContext, useContext, useEffect, useMemo, useState, useCallback } from 'react'

const STORAGE_KEY = 'webdev-deck-lang'

export function toPersianDigits(value) {
  return String(value).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[d])
}

const en = {
  // Chrome / overview
  overviewHint: 'O overview',
  overviewTitle: 'All slides · press Esc to close',
  slideNavigation: 'Slide navigation',
  previousSlide: 'Previous slide',
  nextSlide: 'Next slide',
  actPrefix: 'Act',
  act1Name: 'Act I — From Computer to Website',
  act2Name: 'Act II — Interactive Profile Card',
  act3Name: 'Act III — JavaScript Foundations',
  act4Name: 'Act IV — Deeper JavaScript',

  // Shared person
  personName: 'Hosein Seifi',
  personRole: 'Beginner Web Developer',
  personBio: "I'm learning how websites are built.",
  personInitials: 'HS',
  follow: 'Follow',
  following: 'Following ✓',
  contact: 'Contact',

  // Slide 1
  s1: {
    title: 'From Computer to Website',
    kicker: 'Act I · Web Development Fundamentals',
    lede: "By the end of today, you'll understand every step of this journey.",
    n1: 'Computer',
    n2: 'OS & Programs',
    n3: 'Network',
    n4: 'Internet',
    n5: 'Website',
  },

  // Slide 2
  s2: {
    title: 'Inside a Computer',
    kicker: 'Hardware foundations',
    lede: 'Think of a computer like a restaurant kitchen. Every part has a job.',
    cpuTitle: 'CPU — The Chef',
    cpuBody: 'Does all the thinking and calculating. Fast and in charge.',
    ramTitle: 'RAM — The Counter',
    ramBody: "Holds what you're working on right now. Gone when power is off.",
    storageTitle: 'Storage — The Pantry',
    storageBody: 'Saves everything long-term. Files stay here when the computer sleeps.',
    softwareTitle: 'Software — The Recipes',
    softwareBody: 'Instructions that tell hardware what to do. No physical form.',
    prompt: 'Quick prompt:',
    promptQ: 'Name one thing happening in your computer\'s RAM right now.',
  },

  // Slide 3
  s3: {
    title: 'The Operating System',
    kicker: 'The manager of everything',
    lede: 'The OS is the restaurant manager — it makes sure everyone works together smoothly.',
    manager: 'Manager',
    hardware: 'Hardware',
    files: 'Files',
    programs: 'Programs',
    card1Title: 'Manages Hardware',
    card1Body: 'Talks to CPU, RAM, screen, keyboard',
    card2Title: 'Organizes Files',
    card2Body: 'Keeps your documents, photos, code in order',
    card3Title: 'Runs Programs',
    card3Body: 'Opens apps, allocates memory, handles crashes',
    prompt: 'Quick prompt:',
    promptQ: 'Which OS are you using right now — and how do you know?',
  },

  // Slide 4
  s4: {
    title: 'How a Program Runs',
    kicker: 'Behind the scenes',
    lede: 'Every time you open an app, the OS follows these steps behind the scenes.',
    step1: 'Open File',
    step2: 'OS Creates Process',
    step3: 'Instructions Run',
    step4: 'Result Appears',
    codeLabel: 'A tiny JavaScript example',
    afterCode: 'The OS runs this. The CPU reads each line. The result appears instantly.',
    processTitle: "What's a process?",
    processBody:
      "A process is just a running program. Open Chrome three times — that's three processes. The OS juggles them all.",
    prompt: 'Quick prompt:',
    promptQ: 'How many apps are open on your device right now? Each one is a process!',
  },

  // Slide 5
  s5: {
    title: 'Files, Folders & the Terminal',
    kicker: 'Talking to the OS',
    lede: 'A web project looks like this:',
    pathNote: 'Every file has a path (its address) and an extension (its type).',
    extStruct: 'Structure',
    extStyle: 'Style',
    extBehavior: 'Behavior',
    termTitle: 'Safe beginner terminal commands',
    cmPwd: '# where am I?',
    cmLs: '# list files here',
    cmCd: '# move into folder',
    cmUp: '# go back up',
    cmMk: '# create a folder',
    termNote: 'The terminal is just a text-based way to talk to your OS — like texting instead of calling.',
    prompt: 'Try it:',
    promptQ: 'Open your terminal and type',
    promptQ2: 'What path do you see?',
  },

  // Slide 6
  s6: {
    title: 'Network Basics',
    kicker: 'Connecting the world',
    lede: 'How does data get from your device to the rest of the world?',
    device: 'Device',
    deviceDesc: 'Your device sends the request',
    router: 'Router (LAN)',
    routerDesc: 'Shares data across your local network',
    isp: 'ISP',
    ispDesc: 'Connects you to the wider internet',
    internet: 'Internet',
    internetDesc: 'Routes data across the globe',
    lanTitle: 'LAN — Local Network',
    lanBody: 'Devices in the same building sharing one router. Fast, private, nearby.',
    netTitle: 'The Internet',
    netBody:
      'Millions of networks connected together. Your ISP is the door between your LAN and the world.',
    prompt: 'Quick prompt:',
    promptQ: 'What devices at home are on the same LAN right now?',
  },

  // Slide 7
  s7: {
    title: 'The Life of a Packet ✉️',
    kicker: 'The centrepiece',
    lede:
      'When you send the word "HELLO" across the internet, it doesn\'t travel as one big chunk. It breaks apart, travels in pieces, and rebuilds at the other end.',
    split: 'Split',
    splitT: 'Message divided into small pieces: HE · LL · O',
    label: 'Label',
    labelT: 'Each piece gets an order number: 1, 2, 3 + destination address',
    send: 'Send',
    sendT: 'Device hands all packets to the router',
    travel: 'Travel',
    travelT: 'Packets may take different routes across the internet',
    reassemble: 'Reassemble',
    reassembleT: 'Destination sorts by number → rebuilds "HELLO" ✅',
    analogyTitle: 'Real-life analogy',
    analogyBody:
      'Imagine sending three numbered delivery boxes to the same house. Box 3 arrives first, then Box 1, then Box 2. You unpack them in order — and the gift is complete.',
    activityTitle: 'Classroom activity!',
    activityBody:
      'Each student gets a numbered card (1–5). The teacher removes card 3.',
    tcpTeam: 'TCP team:',
    tcpTeamBody: 'must request card 3 back and rebuild 1-2-3-4-5 before continuing.',
    udpTeam: 'UDP team:',
    udpTeamBody: 'immediately uses 1-2-4-5 and keeps playing.',
  },

  // Slide 8
  s8: {
    title: 'What If a Packet Gets Lost?',
    kicker: 'Reliability vs speed',
    lede: 'Two strategies: TCP vs UDP',
    ask: 'First, ask yourself:',
    askQ: 'Would you rather wait for the missing piece — or continue with the newest update?',
    tcpHead: 'TCP — Downloading a Photo',
    tcp1: 'Packets 1, 2, 3 are sent',
    tcp2: 'Packet 2 is lost ❌',
    tcp3: 'Receiver: "Packet 2 is missing!"',
    tcp4: 'Packet 2 is sent again ✅',
    tcp5: 'Complete photo opens correctly 🖼️',
    tcpFoot:
      'TCP checks delivery and replaces missing pieces. Use when complete, correct data matters.',
    udpHead: 'UDP — Online Multiplayer Game',
    udp1: 'Position updates A, B, C are sent',
    udp2: 'Update B is lost ❌',
    udp3: 'Game does NOT pause to recover B',
    udp4: 'Uses update C — newest position ✅',
    udp5: 'Game continues without lag 🕹️',
    udpFoot:
      'UDP keeps moving without waiting. Useful when low delay and fresh information matter.',
  },

  // Slide 9
  s9: {
    title: 'DNS, Clients & Servers',
    kicker: 'Names and numbers',
    lede: 'You type google.com — but computers only understand numbers. How does that work?',
    typeDomain: 'Type domain',
    dnsLookup: 'DNS lookup',
    sendReq: 'Send request',
    toIp: 'to that IP',
    serverResp: 'Server responds',
    pageArrives: 'page arrives',
    dnsTitle: 'DNS = Address Book',
    dnsBody1: 'DNS translates',
    dnsBody2: 'Just like saving "Mom" in contacts instead of memorizing her number.',
    clientServer: 'Client vs Server',
    client: 'Client 💻',
    clientDesc: '— Your browser — asks for things',
    server: 'Server 🏢',
    serverDesc: '— Remote computer — sends things back',
    prompt: 'Quick prompt:',
    promptQ: 'When you open Instagram, who is the client and who is the server?',
  },

  // Slide 10
  s10: {
    title: 'The Browser Builds the Page',
    kicker: 'Act I finale',
    lede: 'Three languages work together every time a webpage loads.',
    htmlTitle: 'HTML — Structure 🏗️',
    htmlBody: 'The skeleton. Headings, paragraphs, buttons — the raw content.',
    cssTitle: 'CSS — Appearance 🎨',
    cssBody: 'Colors, fonts, layouts. Makes the skeleton look beautiful.',
    jsTitle: 'JavaScript — Behavior ⚡',
    jsBody: 'Clicks, animations, live data. Makes the page do things.',
    demoLabel: 'Mini profile card demo',
    clickMe: 'click me ⚡',
    recap: 'Recap — three quick questions',
    q1: '1 · What does DNS do?',
    a1: 'Translates domain names into IP addresses',
    q2: '2 · What are the three web languages?',
    a2: 'HTML (structure) · CSS (style) · JS (behavior)',
    q3: '3 · TCP or UDP for a video call?',
    a3: 'UDP — a tiny delay is fine; stalling the call is not!',
  },

  // Slide 11
  s11: {
    title: 'Build Your First Profile Card',
    titleTop: 'Build Your First Interactive',
    titleBottom: 'Profile Card',
    kicker: 'Act II · Build something real',
    lede: 'HTML, CSS & JavaScript — working together to create something real.',
    htmlDesc: 'Creates the structure',
    cssDesc: 'Adds style & color',
    jsDesc: 'Makes it interactive',
    closing:
      "By the end of class, you'll have built a real, working profile card for Hosein Seifi — a beginner web developer.",
  },

  // Slide 12
  s12: {
    title: 'The Three Languages Work Together',
    kicker: 'Roles & responsibilities',
    lede: 'Think of building a house. Each language has a distinct, essential role.',
    htmlTitle: 'HTML — The Structure',
    htmlBody:
      'Walls, floors, and rooms. HTML defines what exists on the page — headings, images, buttons, and text.',
    cssTitle: 'CSS — The Decoration',
    cssBody:
      'Paint, furniture, and style. CSS controls how everything looks — colors, fonts, spacing, and layout.',
    jsTitle: 'JavaScript — The Electricity',
    jsBody:
      'Lights, switches, and moving parts. JavaScript makes things respond — clicks, counters, and live updates.',
    prompt: 'Try it:',
    promptQ: 'Open browser DevTools on any webpage and spot the three languages in action.',
  },

  // Slide 13
  s13: {
    title: 'Create Your First HTML Page',
    kicker: 'Every page starts here',
    lede: 'Save this file as index.html. The browser reads it top to bottom.',
    partsTitle: 'What each part does',
    doctype: 'Tells the browser: "This is HTML5."',
    head: 'Invisible settings — title, links to CSS.',
    body: 'Everything the user actually sees.',
    prompt: 'Try it:',
    promptQ: 'Change the',
    promptQ2: 'text, save, and refresh the browser.',
  },

  // Slide 14
  s14: {
    title: 'Build the Profile Structure with HTML',
    kicker: 'Semantic markup',
    semanticTitle: 'Semantic HTML for the card',
    wireTitle: 'Live wireframe — nesting depth',
    keyConcepts: 'Key HTML concepts',
    openClose: 'Opening & Closing Tags',
    openCloseBody: '— always in pairs.',
    nesting: 'Nesting',
    nestingBody: 'Tags inside tags create structure — like folders inside folders.',
    attrs: 'Attributes',
    attrsBody: 'class, src, alt, href — extra information on a tag.',
    semantic: 'Semantic Tags',
    semanticBody: 'article, header, section, footer — meaningful names, not just divs.',
  },

  // Slide 15
  s15: {
    title: 'Style the Card with CSS',
    kicker: 'Making it beautiful',
    lede: 'CSS anatomy: selector → property → value',
    rule1: 'Rounds the card corners — gives it a modern, soft look.',
    rule2: 'Adds a subtle violet glow — lifts the card off the page.',
    rule3: 'Applies the lavender accent to headings and buttons.',
    prompt: 'Try it:',
    promptQ: 'Remove the profile-card class in DevTools and watch the styles disappear.',
  },

  // Slide 16
  s16: {
    title: 'The CSS Box Model',
    kicker: 'Layout fundamentals',
    lede: 'Every HTML element is a box. Understanding how boxes are sized is the key to controlling layout.',
    analogyTitle: 'A real-world analogy — hover a layer',
    contentTitle: '📦 Content = Product',
    contentBody: "The actual item — Hosein's name, photo, or text.",
    paddingTitle: '🫧 Padding = Bubble Wrap',
    paddingBody: 'Space inside the box — keeps content from touching the edges.',
    borderTitle: '🟫 Border = The Box',
    borderBody: 'The visible edge around the element.',
    marginTitle: '📏 Margin = Space Between Boxes',
    marginBody: 'Pushes this element away from its neighbors.',
    controlsLabel: 'Box model value controls',
    pagePreview: 'Interactive box model inside an HTML page',
    increase: 'Increase',
    decrease: 'Decrease',
    prompt: 'Try it:',
    promptQ: 'In DevTools, increase padding on the card and watch it grow outward.',
  },

  // Slide 17
  s17: {
    title: 'Layout & Responsive Design',
    kicker: 'One layout, many screens',
    lede: 'Flexbox: place avatar beside the info',
    flexTitle: 'display: flex',
    flexBody: 'Turns the container into a flexible row.',
    alignTitle: 'align-items: center',
    alignBody: 'Vertically centers the avatar and text.',
    gapTitle: 'gap',
    gapBody: 'Adds consistent space between flex children.',
    mediaTitle: '@media',
    mediaBody: 'Detects screen width and switches the layout — no extra libraries needed.',
    desktop: 'Desktop (Row) — Avatar left, name aligned',
    mobile: 'Mobile (Column) — stacked',
    note: 'The media query detects screen width and switches the layout — no extra libraries needed.',
    prompt: 'Try it:',
    promptQ: 'Drag your browser window narrow and watch the card reflow into a column.',
  },

  // Slide 18
  s18: {
    title: 'JavaScript & the DOM',
    kicker: 'The live document',
    lede: "The DOM is the browser's live family tree of your page. JavaScript finds any element and changes it instantly.",
    toolsTitle: 'Core tools you\'ll use',
    variable: 'Variable',
    variableBody: 'A named container:',
    function: 'Function',
    functionBody: 'A reusable action:',
    htmlDom: 'HTML Builds DOM',
    htmlDomBody: 'Browser parses markup into a live tree of nodes.',
    query: 'Query Selector',
    queryBody: "document.querySelector('h1') finds the heading node.",
    update: 'Update textContent',
    updateBody: 'Change the node — the page updates instantly.',
    prompt: 'Try it:',
    promptQ: 'Type',
    promptQ2: 'in the DevTools Console.',
  },

  // Slide 19
  s19: {
    title: 'Events Make the Card Interactive',
    kicker: 'Making it interactive',
    lede: 'Three interactive buttons — click them live!',
    beat1: 'Event: Click',
    beat2: 'Listener Runs',
    beat3: 'Page Update',
    patternTitle: 'The pattern is always the same',
    p1: '1 · Event',
    p1b: 'User clicks a button',
    p2: '2 · Function runs',
    p2b: 'Your code executes',
    p3: '3 · Page updates',
    p3b: 'DOM reflects the change',
    light: '☀️ Light',
    dark: '🌙 Dark',
    prompt: 'Try it:',
    promptQ: 'Add',
    promptQ2: 'inside the handler and check the Console tab.',
  },

  // Slide 20
  s20: {
    title: 'Your Complete Profile Card 🎉',
    kicker: 'You built it!',
    htmlBody: 'Created the structure — article, header, section, footer, button',
    cssBody: 'Added appearance — lavender colors, rounded card, Flexbox layout, media query',
    jsBody: 'Powered behavior — Follow toggle, Like counter, Dark Mode switch',
    challengeLabel: 'Choose Your Challenge',
    c1t: 'Show / Hide Bio',
    c1d: 'Toggle the biography paragraph with a button click.',
    c2t: 'Swap Profile Image',
    c2d: 'Change the avatar src when the card is clicked.',
    c3t: 'Validate a Contact Field',
    c3d: "Check that an email input isn't empty before submitting.",
    knowledgeLabel: 'Quick Knowledge Check — click to reveal',
    q1: 'Which language would you use to change the background color of a button?',
    a1: 'CSS — use the background or background-color property on the button selector.',
    q2: 'What does document.querySelector do?',
    a2: 'It finds the first element in the DOM that matches a CSS selector, so JS can read or change it.',
    q3: 'Which CSS property makes elements sit side by side in a row?',
    a3: 'display: flex (or Flexbox). Flex children sit in a row by default.',
    answer: 'Answer',
    clickReveal: 'click to reveal',
  },

  s21: {
    title: 'JavaScript Makes the Web Move',
    kicker: 'Act III · JavaScript foundations',
    lede: 'JavaScript reads what happened, makes a decision, and changes what the user sees.',
    engineLabel: 'The JavaScript runtime loop',
    read: 'Read the event',
    think: 'Run the logic',
    change: 'Update the page',
    p1: 'Values', p2: 'Logic', p3: 'Events', p4: 'Async',
  },
  s22: {
    title: 'Values Live in Variables',
    kicker: 'Data & memory',
    lede: 'A variable is a named place for a value. The value still has its own type.',
    memory: 'JavaScript memory — choose a type',
    constBody: 'Use by default. The name cannot point to another value.',
    letBody: 'Use when the value must change over time.',
  },
  s23: {
    title: 'Code Can Make Decisions',
    kicker: 'Conditions & branches',
    lede: 'Move the score. JavaScript follows exactly one path through the decision tree.',
    scoreLabel: 'Quiz score',
    excellent: 'Excellent!', keepGoing: 'Keep going', retry: 'Try again',
  },
  s24: {
    title: 'Functions Turn Logic into Tools',
    kicker: 'Input → work → output',
    lede: 'Change the inputs and watch the same reusable function calculate a new result.',
    price: 'Price ($)', discount: 'Discount (%)', reusable: 'reusable logic', returnValue: 'return value',
    name: 'Function name', parameters: 'Parameters', return: 'Returned result',
  },
  s25: {
    title: 'Arrays, Lists & Iteration',
    kicker: 'One item at a time',
    lede: 'An array stores the data. A loop visits every value. Each iteration builds one list item.',
    arrayLabel: 'Array', arrayBody: 'An ordered collection of values',
    loopLabel: 'Iteration', loopBody: 'Repeat the same instructions for each value',
    listLabel: 'HTML list', listBody: 'The result rendered into the page',
    currentValue: 'Current value', finished: 'loop finished', emptyList: 'The list is empty',
    reset: 'Reset', iteration: 'Iterations', nextIteration: 'Run next iteration →', complete: 'Complete ✓',
  },
  s26: {
    title: 'Objects Describe Real Things',
    kicker: 'Key–value data',
    lede: 'Click a property to inspect how JavaScript reads structured data.',
    expression: 'JavaScript expression', valueType: 'value type',
    dotBody: ' reads a known key', bracketBody: ' reads a dynamic key', copyBody: ' creates a shallow copy',
  },
  s27: {
    title: 'JavaScript Talks to the DOM',
    kicker: 'From code to interface',
    lede: 'Select an element, change a property, and the browser paints the new result.',
    defaultHeading: 'Build something useful', changedHeading: 'The DOM is alive! ⚡',
    previewBody: 'This content is controlled by JavaScript.',
    changeText: 'Change text', toggleClass: 'Toggle class', toggleElement: 'Show / hide',
  },
  s28: {
    title: 'Events Drive State Changes',
    kicker: 'Interaction loop',
    lede: 'Every interaction follows the same loop: event → handler → state → render.',
    event: 'Event', handler: 'Handler', state: 'State', render: 'Render', screenUpdates: 'screen updates',
    liveCounter: 'Live counter', reset: 'Reset',
  },
  s29: {
    title: 'Async JavaScript Waits Without Freezing',
    kicker: 'Promises, APIs & await',
    lede: 'Run the request. The interface stays responsive while data travels to an API and back.',
    callStack: 'Call stack', idle: 'Ready', pending: 'Promise pending…', response: 'Response received', fulfilled: 'Promise fulfilled ✓',
    loading: 'Loading…', runRequest: 'Run async request',
  },
  s30: {
    title: 'Build with JavaScript Thinking',
    kicker: 'Act III finale · mini app',
    lede: 'This tiny task board combines the complete JavaScript loop. Click tasks and filter the data.',
    miniApp: 'Interactive capstone', taskBoard: 'Learning tasks',
    task1: 'Understand variables', task2: 'Practice array methods', task3: 'Build a DOM project',
    all: 'All', active: 'Active', done: 'Done',
    data: 'Data', logic: 'Logic', interaction: 'Interaction', interface: 'Interface',
    closing: 'JavaScript is not syntax to memorize.',
    closingBody: 'It is a way to model data, make decisions, and turn user actions into useful interfaces.',
  },
  s31: {
    title: 'How JavaScript Executes Your Code', kicker: 'Act IV · advanced JavaScript',
    lede: 'Every function call creates an execution context and enters the call stack. Step through the stack.',
    callStack: 'Call stack · last in, first out', context: 'Current execution context', pop: '← Return', push: 'Call function →',
    oneAtATime: 'JavaScript runs one stack frame at a time on the main thread.', rule: 'The stack explains execution order',
    ruleBody: 'A function is pushed when called and popped when it returns. A blocked frame blocks everything beneath it.',
  },
  s32: {
    title: 'Closures Remember Their Environment', kicker: 'Scope that survives',
    lede: 'Two functions can share the same code while keeping completely separate private state.',
    factory: 'function factory', closure: 'A closure is function + remembered scope',
    closureBody: 'The returned function keeps access to count even after createCounter has finished running.',
  },
  s33: {
    title: 'Objects Delegate Through Prototypes', kicker: 'Classes beneath the syntax',
    lede: 'When a property is missing, JavaScript walks the prototype chain until it finds the value or reaches null.',
    endChain: 'end of chain', lookup: 'Property lookup', notFound: 'undefined — not found',
    classBody: ' creates instances', prototypeBody: ' shares methods', extendsBody: ' links prototype chains',
  },
  s34: {
    title: 'Compose Data Transformations', kicker: 'Functional pipelines',
    lede: 'Build complex results from small, predictable transformations. Click each stage of the pipeline.',
    raw: 'raw data',
  },
  s35: {
    title: 'Immutability Makes Change Predictable', kicker: 'References & state',
    lede: 'Compare mutating one object with creating a new version that preserves the old state.',
    mutate: 'Mutate object', copy: 'Create copy', runUpdate: 'Apply update', safe: 'Predictable update', risky: 'Shared reference changed',
    safeBody: 'A new reference makes change detection, undo, and debugging reliable.', riskyBody: 'Every consumer of the old reference sees an unexpected change.',
  },
  s36: {
    title: 'Design for Errors, Not Just Success', kicker: 'Exceptions & debugging',
    lede: 'Edit the JSON, run it, and watch try/catch turn failures into controlled application states.',
    ready: 'Ready to parse payload', missingEmail: 'Required property "email" is missing', valid: 'Valid payload ✓',
    run: 'Run parser', caught: 'Error caught — application still running', output: 'Successful output',
    tryBody: ' run risky code', throwBody: ' signal invalid state', catchBody: ' recover or report',
  },
  s37: {
    title: 'The Event Loop Chooses What Runs Next', kicker: 'Stack, microtasks & tasks',
    lede: 'The source order is not the output order. Step through JavaScript’s scheduling rules.',
    stack: 'Call stack', microtasks: 'Microtask queue', tasks: 'Task queue', output: 'Console order',
    reset: 'Reset', next: 'Run next →', complete: 'Complete ✓',
  },
  s38: {
    title: 'Coordinate Concurrent Promises', kicker: 'Promise composition',
    lede: 'Independent requests can run together. Promise.all resolves when every result is ready.',
    done: 'fulfilled', pending: 'pending…', waiting: 'not started', allReady: 'All results ready ✓', waitingAll: 'Waiting for every promise',
    runParallel: 'Run requests in parallel',
  },
  s39: {
    title: 'Modules Create Clear Boundaries', kicker: 'Architecture at file level',
    lede: 'Split a system by responsibility, export a small public API, and compose modules at the entry point.',
    selectedModule: 'Selected module', exportBody: ' exposes a public API', importBody: ' declares a dependency', moduleBody: ' owns one responsibility',
  },
  s40: {
    title: 'Think in Systems, Not Snippets', kicker: 'Act IV finale · architecture capstone',
    lede: 'A maintainable application connects UI, actions, state, and async services through an explicit data flow.',
    ui: 'user intent', state: 'single source of truth', eventLog: 'Event log',
    mentalModel: 'Execution model', mentalBody: 'Know the stack, scope, and queues.',
    dataFlow: 'Predictable data flow', dataBody: 'Transform input without hidden mutation.',
    resilience: 'Resilience', resilienceBody: 'Handle errors and async failure states.',
    structure: 'Architecture', structureBody: 'Compose focused modules with clear contracts.',
  },
}

const fa = {
  overviewHint: 'O نمای کلی',
  overviewTitle: 'همهٔ اسلایدها · Esc را بزنید تا بسته شود',
  slideNavigation: 'پیمایش اسلایدها',
  previousSlide: 'اسلاید قبلی',
  nextSlide: 'اسلاید بعدی',
  actPrefix: 'پرده‌',
  act1Name: 'پردهٔ I — از رایانه تا وب‌سایت',
  act2Name: 'پردهٔ II — کارت پروفایل تعاملی',
  act3Name: 'پردهٔ III — پایه‌های جاوااسکریپت',
  act4Name: 'پردهٔ IV — جاوااسکریپت عمیق‌تر',

  personName: 'حسین سیفی',
  personRole: 'توسعه‌دهندهٔ وب مبتدی',
  personBio: 'دارم یاد می‌گیرم وب‌سایت‌ها چطور ساخته می‌شوند.',
  personInitials: 'HS',
  follow: 'دنبال کردن',
  following: 'دنبال‌شده ✓',
  contact: 'تماس',

  s1: {
    title: 'از رایانه تا وب‌سایت',
    kicker: 'پردهٔ I · مبانی توسعهٔ وب',
    lede: 'تا پایان امروز، هر قدم این مسیر را می‌فهمید.',
    n1: 'رایانه',
    n2: 'سیستم‌عامل و برنامه‌ها',
    n3: 'شبکه',
    n4: 'اینترنت',
    n5: 'وب‌سایت',
  },

  s2: {
    title: 'درون یک رایانه',
    kicker: 'مبانی سخت‌افزار',
    lede: 'رایانه را مثل آشپزخانهٔ یک رستوران تصور کنید. هر بخش یک کار دارد.',
    cpuTitle: 'CPU — سرآشپز',
    cpuBody: 'همهٔ فکر کردن و محاسبه را انجام می‌دهد. سریع و مسئول.',
    ramTitle: 'RAM — پیشخوان',
    ramBody: 'چیزهایی را نگه می‌دارد که همین الان با آن‌ها کار می‌کنید. با خاموش شدن برق پاک می‌شود.',
    storageTitle: 'Storage — انبار',
    storageBody: 'همه‌چیز را بلندمدت ذخیره می‌کند. فایل‌ها وقتی رایانه می‌خوابد هم می‌مانند.',
    softwareTitle: 'Software — دستور پخت‌ها',
    softwareBody: 'دستورهایی که به سخت‌افزار می‌گویند چه کار کند. شکل فیزیکی ندارد.',
    prompt: 'سؤال سریع:',
    promptQ: 'یک چیز که همین الان در RAM رایانه‌تان در حال اجراست نام ببرید.',
  },

  s3: {
    title: 'سیستم‌عامل',
    kicker: 'مدیر همه‌چیز',
    lede: 'سیستم‌عامل مثل مدیر رستوران است — مطمئن می‌شود همه با هم روان کار کنند.',
    manager: 'مدیر',
    hardware: 'سخت‌افزار',
    files: 'فایل‌ها',
    programs: 'برنامه‌ها',
    card1Title: 'مدیریت سخت‌افزار',
    card1Body: 'با CPU، RAM، صفحه و صفحه‌کلید حرف می‌زند',
    card2Title: 'مرتب‌سازی فایل‌ها',
    card2Body: 'اسناد، عکس‌ها و کدتان را منظم نگه می‌دارد',
    card3Title: 'اجرای برنامه‌ها',
    card3Body: 'اپ‌ها را باز می‌کند، حافظه می‌دهد، کرش‌ها را مدیریت می‌کند',
    prompt: 'سؤال سریع:',
    promptQ: 'الان کدام سیستم‌عامل را استفاده می‌کنید — و از کجا می‌دانید؟',
  },

  s4: {
    title: 'یک برنامه چطور اجرا می‌شود',
    kicker: 'پشت صحنه',
    lede: 'هر بار که اپی را باز می‌کنید، سیستم‌عامل این مراحل را پشت صحنه طی می‌کند.',
    step1: 'باز کردن فایل',
    step2: 'سیستم‌عامل Process می‌سازد',
    step3: 'دستورها اجرا می‌شوند',
    step4: 'نتیجه ظاهر می‌شود',
    codeLabel: 'یک مثال کوچک JavaScript',
    afterCode: 'سیستم‌عامل این را اجرا می‌کند. CPU هر خط را می‌خواند. نتیجه فوری ظاهر می‌شود.',
    processTitle: 'Process چیست؟',
    processBody:
      'Process فقط یک برنامهٔ در حال اجراست. سه بار Chrome را باز کنید — سه process دارید. سیستم‌عامل همه را مدیریت می‌کند.',
    prompt: 'سؤال سریع:',
    promptQ: 'الان چند اپ روی دستگاهتان باز است؟ هر کدام یک process است!',
  },

  s5: {
    title: 'فایل‌ها، پوشه‌ها و ترمینال',
    kicker: 'حرف زدن با سیستم‌عامل',
    lede: 'یک پروژهٔ وب این‌شکلی است:',
    pathNote: 'هر فایل یک path (آدرس) و یک extension (نوع) دارد.',
    extStruct: 'ساختار',
    extStyle: 'ظاهر',
    extBehavior: 'رفتار',
    termTitle: 'دستورهای امن ترمینال برای مبتدی',
    cmPwd: '# کجا هستم؟',
    cmLs: '# فایل‌های اینجا را لیست کن',
    cmCd: '# برو داخل پوشه',
    cmUp: '# یک سطح برگرد بالا',
    cmMk: '# یک پوشه بساز',
    termNote: 'ترمینال فقط راهی متنی برای حرف زدن با سیستم‌عامل است — مثل پیامک به‌جای تماس.',
    prompt: 'امتحان کنید:',
    promptQ: 'ترمینال را باز کنید و تایپ کنید',
    promptQ2: 'چه pathی می‌بینید؟',
  },

  s6: {
    title: 'مبانی شبکه',
    kicker: 'وصل کردن دنیا',
    lede: 'داده چطور از دستگاه شما به بقیهٔ دنیا می‌رسد؟',
    device: 'دستگاه',
    deviceDesc: 'دستگاه شما درخواست را می‌فرستد',
    router: 'Router (LAN)',
    routerDesc: 'داده را در شبکهٔ محلی‌تان پخش می‌کند',
    isp: 'ISP',
    ispDesc: 'شما را به اینترنت وسیع‌تر وصل می‌کند',
    internet: 'اینترنت',
    internetDesc: 'داده را در سراسر جهان مسیر‌دهی می‌کند',
    lanTitle: 'LAN — شبکهٔ محلی',
    lanBody: 'دستگاه‌های یک ساختمان که یک router را شریک‌اند. سریع، خصوصی، نزدیک.',
    netTitle: 'اینترنت',
    netBody:
      'میلیون‌ها شبکه که به هم وصل‌اند. ISP شما درِ بین LAN و دنیاست.',
    prompt: 'سؤال سریع:',
    promptQ: 'الان در خانه کدام دستگاه‌ها روی یک LAN هستند؟',
  },

  s7: {
    title: 'زندگی یک Packet ✉️',
    kicker: 'قلب موضوع',
    lede:
      'وقتی کلمهٔ «HELLO» را در اینترنت می‌فرستید، به‌صورت یک تکهٔ بزرگ سفر نمی‌کند. تکه‌تکه می‌شود، راه می‌رود، و در مقصد دوباره ساخته می‌شود.',
    split: 'تقسیم',
    splitT: 'پیام به تکه‌های کوچک: HE · LL · O',
    label: 'برچسب',
    labelT: 'هر تکه شمارهٔ ترتیب می‌گیرد: ۱، ۲، ۳ + آدرس مقصد',
    send: 'ارسال',
    sendT: 'دستگاه همهٔ packetها را به router می‌دهد',
    travel: 'سفر',
    travelT: 'Packetها ممکن است مسیرهای مختلف در اینترنت بگیرند',
    reassemble: 'بازسازی',
    reassembleT: 'مقصد بر اساس شماره مرتب می‌کند → «HELLO» را می‌سازد ✅',
    analogyTitle: 'تشبیه واقعی',
    analogyBody:
      'سه جعبهٔ شماره‌دار را به یک خانه بفرستید. جعبهٔ ۳ اول می‌رسد، بعد ۱، بعد ۲. به‌ترتیب بازشان می‌کنید — هدیه کامل می‌شود.',
    activityTitle: 'فعالیت کلاسی!',
    activityBody: 'هر دانش‌آموز یک کارت شماره‌دار (۱ تا ۵) می‌گیرد. معلم کارت ۳ را برمی‌دارد.',
    tcpTeam: 'تیم TCP:',
    tcpTeamBody: 'باید کارت ۳ را دوباره بخواهد و ۱-۲-۳-۴-۵ را بسازد، بعد ادامه دهد.',
    udpTeam: 'تیم UDP:',
    udpTeamBody: 'فوراً با ۱-۲-۴-۵ ادامه می‌دهد و بازی می‌کند.',
  },

  s8: {
    title: 'اگر یک Packet گم شود؟',
    kicker: 'قابلیت اطمینان در برابر سرعت',
    lede: 'دو استراتژی: TCP در برابر UDP',
    ask: 'اول از خودتان بپرسید:',
    askQ: 'ترجیح می‌دهید برای تکهٔ گم‌شده صبر کنید — یا با تازه‌ترین به‌روزرسانی ادامه دهید؟',
    tcpHead: 'TCP — دانلود یک عکس',
    tcp1: 'Packetهای ۱، ۲، ۳ فرستاده می‌شوند',
    tcp2: 'Packet ۲ گم می‌شود ❌',
    tcp3: 'گیرنده: «Packet ۲ نیست!»',
    tcp4: 'Packet ۲ دوباره فرستاده می‌شود ✅',
    tcp5: 'عکس کامل درست باز می‌شود 🖼️',
    tcpFoot:
      'TCP تحویل را چک می‌کند و تکه‌های گم‌شده را جایگزین می‌کند. وقتی دادهٔ کامل و درست مهم است.',
    udpHead: 'UDP — بازی آنلاین چندنفره',
    udp1: 'به‌روزرسانی موقعیت A، B، C فرستاده می‌شود',
    udp2: 'به‌روزرسانی B گم می‌شود ❌',
    udp3: 'بازی برای برگرداندن B متوقف نمی‌شود',
    udp4: 'از C استفاده می‌کند — تازه‌ترین موقعیت ✅',
    udp5: 'بازی بدون لگ ادامه می‌یابد 🕹️',
    udpFoot:
      'UDP بدون صبر کردن جلو می‌رود. وقتی تأخیر کم و اطلاعات تازه مهم است.',
  },

  s9: {
    title: 'DNS، Client و Server',
    kicker: 'نام‌ها و عددها',
    lede: 'google.com را تایپ می‌کنید — اما رایانه‌ها فقط عدد می‌فهمند. چطور؟',
    typeDomain: 'دامنه را تایپ کن',
    dnsLookup: 'جستجوی DNS',
    sendReq: 'ارسال درخواست',
    toIp: 'به آن IP',
    serverResp: 'Server پاسخ می‌دهد',
    pageArrives: 'صفحه می‌رسد',
    dnsTitle: 'DNS = دفترچهٔ آدرس',
    dnsBody1: 'DNS ترجمه می‌کند',
    dnsBody2: 'مثل ذخیره کردن «مامان» در مخاطبین به‌جای حفظ کردن شماره‌اش.',
    clientServer: 'Client در برابر Server',
    client: 'Client 💻',
    clientDesc: '— مرورگر شما — چیزها را می‌خواهد',
    server: 'Server 🏢',
    serverDesc: '— رایانهٔ دور — چیزها را برمی‌گرداند',
    prompt: 'سؤال سریع:',
    promptQ: 'وقتی اینستاگرام را باز می‌کنید، client کیست و server کیست؟',
  },

  s10: {
    title: 'مرورگر صفحه را می‌سازد',
    kicker: 'پایان پردهٔ I',
    lede: 'هر بار که یک صفحه بارگذاری می‌شود، سه زبان با هم کار می‌کنند.',
    htmlTitle: 'HTML — ساختار 🏗️',
    htmlBody: 'اسکلت. عنوان‌ها، پاراگراف‌ها، دکمه‌ها — محتوای خام.',
    cssTitle: 'CSS — ظاهر 🎨',
    cssBody: 'رنگ‌ها، فونت‌ها، چیدمان. اسکلت را زیبا می‌کند.',
    jsTitle: 'JavaScript — رفتار ⚡',
    jsBody: 'کلیک‌ها، انیمیشن‌ها، دادهٔ زنده. صفحه را زنده می‌کند.',
    demoLabel: 'دموی کوچک کارت پروفایل',
    clickMe: 'کلیک کن ⚡',
    recap: 'مرور — سه سؤال سریع',
    q1: '۱ · DNS چه کار می‌کند؟',
    a1: 'نام دامنه را به آدرس IP ترجمه می‌کند',
    q2: '۲ · سه زبان وب کدام‌اند؟',
    a2: 'HTML (ساختار) · CSS (ظاهر) · JS (رفتار)',
    q3: '۳ · برای تماس ویدیویی TCP یا UDP؟',
    a3: 'UDP — تأخیر خیلی کم اشکالی ندارد؛ متوقف شدن تماس نه!',
  },

  s11: {
    title: 'اولین کارت پروفایل تعاملی‌تان را بسازید',
    titleTop: 'اولین کارت پروفایل',
    titleBottom: 'تعاملی‌تان را بسازید',
    kicker: 'پردهٔ II · چیزی واقعی بسازید',
    lede: 'HTML، CSS و JavaScript — با هم چیزی واقعی می‌سازند.',
    htmlDesc: 'ساختار را می‌سازد',
    cssDesc: 'ظاهر و رنگ می‌دهد',
    jsDesc: 'آن را تعاملی می‌کند',
    closing:
      'تا پایان کلاس، یک کارت پروفایل واقعی و کار برای حسین سیفی — یک توسعه‌دهندهٔ وب مبتدی — ساخته‌اید.',
  },

  s12: {
    title: 'سه زبان با هم کار می‌کنند',
    kicker: 'نقش‌ها و مسئولیت‌ها',
    lede: 'ساخت خانه را تصور کنید. هر زبان نقش متمایز و ضروری خودش را دارد.',
    htmlTitle: 'HTML — ساختار',
    htmlBody:
      'دیوارها، کف‌ها و اتاق‌ها. HTML مشخص می‌کند چه چیزی روی صفحه هست — عنوان، تصویر، دکمه و متن.',
    cssTitle: 'CSS — دکور',
    cssBody:
      'رنگ، مبلمان و سبک. CSS کنترل می‌کند همه‌چیز چطور دیده شود — رنگ، فونت، فاصله و چیدمان.',
    jsTitle: 'JavaScript — برق',
    jsBody:
      'چراغ‌ها، کلیدها و قسمت‌های متحرک. JavaScript واکنش می‌سازد — کلیک، شمارنده و به‌روزرسانی زنده.',
    prompt: 'امتحان کنید:',
    promptQ: 'DevTools مرورگر را روی هر صفحه‌ای باز کنید و سه زبان را در عمل ببینید.',
  },

  s13: {
    title: 'اولین صفحهٔ HTML را بسازید',
    kicker: 'هر صفحه از اینجا شروع می‌شود',
    lede: 'این فایل را به‌نام index.html ذخیره کنید. مرورگر آن را از بالا به پایین می‌خواند.',
    partsTitle: 'هر بخش چه کار می‌کند',
    doctype: 'به مرورگر می‌گوید: «این HTML5 است.»',
    head: 'تنظیمات نامرئی — عنوان، لینک به CSS.',
    body: 'همه‌چیزی که کاربر واقعاً می‌بیند.',
    prompt: 'امتحان کنید:',
    promptQ: 'متن',
    promptQ2: 'را عوض کنید، ذخیره کنید و مرورگر را رفرش کنید.',
  },

  s14: {
    title: 'ساختار پروفایل را با HTML بسازید',
    kicker: 'نشانه‌گذاری معنایی',
    semanticTitle: 'HTML معنایی برای کارت',
    wireTitle: 'وایرفریم زنده — عمق تودرتویی',
    keyConcepts: 'مفاهیم کلیدی HTML',
    openClose: 'تگ باز و بسته',
    openCloseBody: '— همیشه جفت.',
    nesting: 'تودرتویی',
    nestingBody: 'تگ داخل تگ ساختار می‌سازد — مثل پوشه داخل پوشه.',
    attrs: 'ویژگی‌ها (Attributes)',
    attrsBody: 'class، src، alt، href — اطلاعات اضافه روی یک تگ.',
    semantic: 'تگ‌های معنایی',
    semanticBody: 'article، header، section، footer — نام‌های معنادار، نه فقط div.',
  },

  s15: {
    title: 'کارت را با CSS استایل دهید',
    kicker: 'زیبا کردنش',
    lede: 'آناتومی CSS: selector → property → value',
    rule1: 'گوشه‌های کارت را گرد می‌کند — ظاهر مدرن و نرم.',
    rule2: 'درخشش بنفش ملایم می‌دهد — کارت را از صفحه بلند می‌کند.',
    rule3: 'رنگ یاسی را روی عنوان‌ها و دکمه‌ها می‌گذارد.',
    prompt: 'امتحان کنید:',
    promptQ: 'کلاس profile-card را در DevTools حذف کنید و ببینید استایل‌ها ناپدید می‌شوند.',
  },

  s16: {
    title: 'مدل جعبهٔ CSS',
    kicker: 'مبانی چیدمان',
    lede: 'هر عنصر HTML یک جعبه است. فهم اندازهٔ جعبه‌ها کلید کنترل چیدمان است.',
    analogyTitle: 'تشبیه واقعی — روی یک لایه بروید',
    contentTitle: '📦 Content = کالا',
    contentBody: 'خودِ کالا — نام حسین، عکس یا متن.',
    paddingTitle: '🫧 Padding = حباب محافظ',
    paddingBody: 'فضای داخل جعبه — محتوا به لبه‌ها نمی‌چسبد.',
    borderTitle: '🟫 Border = خودِ جعبه',
    borderBody: 'لبهٔ دیدنی دور عنصر.',
    marginTitle: '📏 Margin = فاصله بین جعبه‌ها',
    marginBody: 'این عنصر را از همسایه‌ها دور می‌کند.',
    controlsLabel: 'کنترل مقدارهای مدل جعبه',
    pagePreview: 'مدل جعبهٔ تعاملی درون یک صفحهٔ HTML',
    increase: 'افزایش',
    decrease: 'کاهش',
    prompt: 'امتحان کنید:',
    promptQ: 'در DevTools، padding کارت را زیاد کنید و ببینید به بیرون بزرگ می‌شود.',
  },

  s17: {
    title: 'چیدمان و طراحی واکنش‌گرا',
    kicker: 'یک چیدمان، صفحه‌های زیاد',
    lede: 'Flexbox: آواتار را کنار اطلاعات بگذارید',
    flexTitle: 'display: flex',
    flexBody: 'ظرف را به یک ردیف انعطاف‌پذیر تبدیل می‌کند.',
    alignTitle: 'align-items: center',
    alignBody: 'آواتار و متن را عمودی وسط‌چین می‌کند.',
    gapTitle: 'gap',
    gapBody: 'فاصلهٔ یکنواخت بین فرزندان flex می‌گذارد.',
    mediaTitle: '@media',
    mediaBody: 'عرض صفحه را تشخیص می‌دهد و چیدمان را عوض می‌کند — بدون کتابخانهٔ اضافه.',
    desktop: 'دسکتاپ (ردیف) — آواتار چپ، نام هم‌تراز',
    mobile: 'موبایل (ستون) — روی هم',
    note: 'media query عرض صفحه را تشخیص می‌دهد و چیدمان را عوض می‌کند — بدون کتابخانهٔ اضافه.',
    prompt: 'امتحان کنید:',
    promptQ: 'پنجرهٔ مرورگر را باریک کنید و ببینید کارت به ستون تبدیل می‌شود.',
  },

  s18: {
    title: 'JavaScript و DOM',
    kicker: 'سند زنده',
    lede:
      'DOM درخت خانوادگی زندهٔ صفحه در مرورگر است. JavaScript هر عنصر را پیدا می‌کند و فوری عوضش می‌کند.',
    toolsTitle: 'ابزارهای اصلی که استفاده می‌کنید',
    variable: 'متغیر (Variable)',
    variableBody: 'یک ظرف نام‌دار:',
    function: 'تابع (Function)',
    functionBody: 'یک عمل قابل استفادهٔ مجدد:',
    htmlDom: 'HTML درخت DOM را می‌سازد',
    htmlDomBody: 'مرورگر نشانه‌گذاری را به درخت زندهٔ nodeها تبدیل می‌کند.',
    query: 'Query Selector',
    queryBody: "document.querySelector('h1') گره عنوان را پیدا می‌کند.",
    update: 'به‌روزرسانی textContent',
    updateBody: 'node را عوض کنید — صفحه فوری به‌روز می‌شود.',
    prompt: 'امتحان کنید:',
    promptQ: 'تایپ کنید',
    promptQ2: 'در Console مربوط به DevTools.',
  },

  s19: {
    title: 'Eventها کارت را تعاملی می‌کنند',
    kicker: 'تعاملی کردن',
    lede: 'سه دکمهٔ تعاملی — همین الان کلیک کنید!',
    beat1: 'Event: کلیک',
    beat2: 'Listener اجرا می‌شود',
    beat3: 'صفحه به‌روز می‌شود',
    patternTitle: 'الگو همیشه یکی است',
    p1: '۱ · Event',
    p1b: 'کاربر روی دکمه کلیک می‌کند',
    p2: '۲ · Function اجرا می‌شود',
    p2b: 'کد شما اجرا می‌شود',
    p3: '۳ · صفحه به‌روز می‌شود',
    p3b: 'DOM تغییر را نشان می‌دهد',
    light: '☀️ روشن',
    dark: '🌙 تیره',
    prompt: 'امتحان کنید:',
    promptQ: 'اضافه کنید',
    promptQ2: 'داخل handler و تب Console را چک کنید.',
  },

  s20: {
    title: 'کارت پروفایل کامل شما 🎉',
    kicker: 'ساختیدش!',
    htmlBody: 'ساختار را ساخت — article، header، section، footer، button',
    cssBody: 'ظاهر را داد — رنگ‌های یاسی، کارت گرد، چیدمان Flexbox، media query',
    jsBody: 'رفتار را داد — سوییچ Follow، شمارندهٔ Like، سوییچ Dark Mode',
    challengeLabel: 'چالش‌تان را انتخاب کنید',
    c1t: 'نمایش / پنهان کردن Bio',
    c1d: 'پاراگراف بیوگرافی را با کلیک دکمه سوییچ کنید.',
    c2t: 'عوض کردن تصویر پروفایل',
    c2d: 'با کلیک روی کارت، src آواتار را عوض کنید.',
    c3t: 'اعتبارسنجی فیلد تماس',
    c3d: 'قبل از ارسال چک کنید فیلد ایمیل خالی نباشد.',
    knowledgeLabel: 'آزمون سریع دانش — کلیک برای دیدن پاسخ',
    q1: 'برای عوض کردن رنگ پس‌زمینهٔ یک دکمه از کدام زبان استفاده می‌کنید؟',
    a1: 'CSS — از propertyهای background یا background-color روی selector دکمه.',
    q2: 'document.querySelector چه کار می‌کند؟',
    a2: 'اولین عنصری در DOM را پیدا می‌کند که با یک CSS selector جور باشد تا JS بتواند بخواند یا عوضش کند.',
    q3: 'کدام property در CSS عنصرها را کنار هم در یک ردیف می‌گذارد؟',
    a3: 'display: flex (یا Flexbox). فرزندان flex به‌طور پیش‌فرض در ردیف می‌نشینند.',
    answer: 'پاسخ',
    clickReveal: 'کلیک برای دیدن',
  },

  s21: {
    title: 'جاوااسکریپت وب را به حرکت درمی‌آورد',
    kicker: 'پردهٔ III · پایه‌های جاوااسکریپت',
    lede: 'جاوااسکریپت اتفاق را می‌خواند، تصمیم می‌گیرد و چیزی را که کاربر می‌بیند تغییر می‌دهد.',
    engineLabel: 'چرخهٔ اجرای جاوااسکریپت',
    read: 'خواندن رویداد', think: 'اجرای منطق', change: 'به‌روزرسانی صفحه',
    p1: 'مقدارها', p2: 'منطق', p3: 'رویدادها', p4: 'ناهمگام',
  },
  s22: {
    title: 'مقدارها در متغیرها زندگی می‌کنند',
    kicker: 'داده و حافظه',
    lede: 'متغیر یک جای نام‌دار برای نگهداری مقدار است. هر مقدار نوع خودش را دارد.',
    memory: 'حافظهٔ جاوااسکریپت — یک نوع را انتخاب کنید',
    constBody: 'انتخاب پیش‌فرض؛ نام نمی‌تواند به مقدار دیگری اشاره کند.',
    letBody: 'وقتی مقدار باید در طول زمان تغییر کند استفاده می‌شود.',
  },
  s23: {
    title: 'کد می‌تواند تصمیم بگیرد',
    kicker: 'شرط‌ها و شاخه‌ها',
    lede: 'امتیاز را جابه‌جا کنید. جاوااسکریپت دقیقاً یکی از مسیرهای درخت تصمیم را می‌رود.',
    scoreLabel: 'امتیاز آزمون', excellent: 'عالی!', keepGoing: 'ادامه بده', retry: 'دوباره تلاش کن',
  },
  s24: {
    title: 'تابع‌ها منطق را به ابزار تبدیل می‌کنند',
    kicker: 'ورودی ← پردازش ← خروجی',
    lede: 'ورودی‌ها را تغییر دهید و ببینید یک تابع قابل‌استفادهٔ مجدد نتیجه‌ای تازه می‌سازد.',
    price: 'قیمت ($)', discount: 'تخفیف (%)', reusable: 'منطق قابل استفادهٔ مجدد', returnValue: 'مقدار خروجی',
    name: 'نام تابع', parameters: 'پارامترها', return: 'نتیجهٔ برگشتی',
  },
  s25: {
    title: 'آرایه‌ها، فهرست‌ها و تکرار',
    kicker: 'هر بار یک آیتم',
    lede: 'آرایه داده را نگه می‌دارد. حلقه هر مقدار را می‌بیند و هر تکرار یک آیتم فهرست می‌سازد.',
    arrayLabel: 'آرایه', arrayBody: 'مجموعه‌ای مرتب از مقدارها',
    loopLabel: 'تکرار', loopBody: 'اجرای دستورهای یکسان برای هر مقدار',
    listLabel: 'فهرست HTML', listBody: 'نتیجه‌ای که در صفحه رندر می‌شود',
    currentValue: 'مقدار فعلی', finished: 'حلقه تمام شد', emptyList: 'فهرست خالی است',
    reset: 'شروع دوباره', iteration: 'تکرارها', nextIteration: 'اجرای تکرار بعدی ←', complete: 'کامل شد ✓',
  },
  s26: {
    title: 'آبجکت‌ها چیزهای واقعی را توصیف می‌کنند',
    kicker: 'دادهٔ کلید–مقدار',
    lede: 'روی یک ویژگی کلیک کنید تا ببینید جاوااسکریپت دادهٔ ساخت‌یافته را چگونه می‌خواند.',
    expression: 'عبارت جاوااسکریپت', valueType: 'نوع مقدار',
    dotBody: ' کلید مشخص را می‌خواند', bracketBody: ' کلید پویا را می‌خواند', copyBody: ' یک کپی سطحی می‌سازد',
  },
  s27: {
    title: 'جاوااسکریپت با DOM حرف می‌زند',
    kicker: 'از کد تا رابط',
    lede: 'یک عنصر را انتخاب کنید، ویژگی‌اش را تغییر دهید و نتیجهٔ تازه را در مرورگر ببینید.',
    defaultHeading: 'یک چیز مفید بساز', changedHeading: 'DOM زنده است! ⚡',
    previewBody: 'این محتوا با جاوااسکریپت کنترل می‌شود.',
    changeText: 'تغییر متن', toggleClass: 'تغییر کلاس', toggleElement: 'نمایش / پنهان',
  },
  s28: {
    title: 'رویدادها وضعیت را تغییر می‌دهند',
    kicker: 'چرخهٔ تعامل',
    lede: 'هر تعامل یک چرخه دارد: رویداد ← هندلر ← وضعیت ← رندر.',
    event: 'رویداد', handler: 'هندلر', state: 'وضعیت', render: 'رندر', screenUpdates: 'صفحه تازه می‌شود',
    liveCounter: 'شمارندهٔ زنده', reset: 'ریست',
  },
  s29: {
    title: 'جاوااسکریپت ناهمگام بدون توقف منتظر می‌ماند',
    kicker: 'Promise، API و await',
    lede: 'درخواست را اجرا کنید. هنگام رفت‌وبرگشت داده به API، رابط همچنان پاسخ‌گو می‌ماند.',
    callStack: 'پشتهٔ فراخوانی', idle: 'آماده', pending: 'Promise در انتظار…', response: 'پاسخ رسید', fulfilled: 'Promise انجام شد ✓',
    loading: 'در حال بارگذاری…', runRequest: 'اجرای درخواست ناهمگام',
  },
  s30: {
    title: 'با ذهنیت جاوااسکریپت بسازید',
    kicker: 'پایان پردهٔ III · اپ کوچک',
    lede: 'این برد کوچک تمام چرخهٔ جاوااسکریپت را ترکیب می‌کند. روی کارها کلیک و داده را فیلتر کنید.',
    miniApp: 'پروژهٔ تعاملی', taskBoard: 'کارهای یادگیری',
    task1: 'درک متغیرها', task2: 'تمرین متدهای آرایه', task3: 'ساخت پروژهٔ DOM',
    all: 'همه', active: 'فعال', done: 'انجام‌شده',
    data: 'داده', logic: 'منطق', interaction: 'تعامل', interface: 'رابط',
    closing: 'جاوااسکریپت فقط سینتکسی برای حفظ کردن نیست.',
    closingBody: 'روشی برای مدل‌سازی داده، تصمیم‌گیری و تبدیل کارهای کاربر به رابط‌های مفید است.',
  },
  s31: {
    title: 'جاوااسکریپت کد را چگونه اجرا می‌کند', kicker: 'پردهٔ IV · جاوااسکریپت پیشرفته',
    lede: 'هر فراخوانی تابع یک محیط اجرا می‌سازد و وارد پشته می‌شود. اجرای پشته را مرحله‌به‌مرحله ببینید.',
    callStack: 'پشتهٔ فراخوانی · آخرین ورودی، اولین خروجی', context: 'محیط اجرای فعلی', pop: '← بازگشت', push: 'فراخوانی تابع ←',
    oneAtATime: 'جاوااسکریپت در رشتهٔ اصلی هر بار یک فریم پشته را اجرا می‌کند.', rule: 'پشته ترتیب اجرا را توضیح می‌دهد',
    ruleBody: 'تابع هنگام فراخوانی وارد پشته و هنگام بازگشت خارج می‌شود. فریم مسدود همهٔ فریم‌های زیرش را متوقف می‌کند.',
  },
  s32: {
    title: 'Closure محیط خود را به یاد می‌سپارد', kicker: 'Scope ماندگار',
    lede: 'دو تابع می‌توانند کد یکسان داشته باشند ولی وضعیت خصوصی کاملاً جدا نگه دارند.',
    factory: 'کارخانهٔ تابع', closure: 'Closure یعنی تابع + scope به‌یادمانده',
    closureBody: 'تابع برگشتی حتی پس از پایان createCounter همچنان به count دسترسی دارد.',
  },
  s33: {
    title: 'آبجکت‌ها از Prototype ارث می‌برند', kicker: 'زیر پوستهٔ Class',
    lede: 'اگر ویژگی پیدا نشود، جاوااسکریپت زنجیرهٔ prototype را تا پیدا کردن مقدار یا رسیدن به null طی می‌کند.',
    endChain: 'پایان زنجیره', lookup: 'جست‌وجوی ویژگی', notFound: 'undefined — پیدا نشد',
    classBody: ' نمونه می‌سازد', prototypeBody: ' متدها را به اشتراک می‌گذارد', extendsBody: ' زنجیره‌ها را پیوند می‌دهد',
  },
  s34: {
    title: 'تبدیل‌های داده را ترکیب کنید', kicker: 'خط لولهٔ تابعی',
    lede: 'نتیجهٔ پیچیده را از تبدیل‌های کوچک و قابل پیش‌بینی بسازید. روی مراحل خط لوله کلیک کنید.', raw: 'دادهٔ خام',
  },
  s35: {
    title: 'تغییرناپذیری، تغییر را قابل پیش‌بینی می‌کند', kicker: 'Reference و State',
    lede: 'تغییر مستقیم یک آبجکت را با ساخت نسخه‌ای تازه که وضعیت قبلی را حفظ می‌کند مقایسه کنید.',
    mutate: 'تغییر مستقیم', copy: 'ساخت کپی', runUpdate: 'اجرای تغییر', safe: 'تغییر قابل پیش‌بینی', risky: 'Reference مشترک تغییر کرد',
    safeBody: 'Reference تازه، تشخیص تغییر، undo و دیباگ را قابل اعتماد می‌کند.', riskyBody: 'همهٔ مصرف‌کننده‌های reference قدیمی تغییر ناخواسته را می‌بینند.',
  },
  s36: {
    title: 'برای خطا طراحی کنید، نه فقط موفقیت', kicker: 'Exception و دیباگ',
    lede: 'JSON را ویرایش و اجرا کنید؛ try/catch شکست را به وضعیت کنترل‌شده تبدیل می‌کند.',
    ready: 'آمادهٔ خواندن payload', missingEmail: 'ویژگی الزامی email وجود ندارد', valid: 'داده معتبر است ✓',
    run: 'اجرای parser', caught: 'خطا گرفته شد — برنامه هنوز فعال است', output: 'خروجی موفق',
    tryBody: ' اجرای کد پرخطر', throwBody: ' اعلام وضعیت نامعتبر', catchBody: ' بازیابی یا گزارش',
  },
  s37: {
    title: 'Event Loop انتخاب می‌کند چه چیزی بعدی اجرا شود', kicker: 'پشته، Microtask و Task',
    lede: 'ترتیب کد با ترتیب خروجی یکسان نیست. قانون‌های زمان‌بندی را مرحله‌به‌مرحله ببینید.',
    stack: 'پشتهٔ فراخوانی', microtasks: 'صف Microtask', tasks: 'صف Task', output: 'ترتیب Console',
    reset: 'شروع دوباره', next: 'اجرای بعدی ←', complete: 'کامل شد ✓',
  },
  s38: {
    title: 'Promiseهای هم‌زمان را هماهنگ کنید', kicker: 'ترکیب Promise',
    lede: 'درخواست‌های مستقل می‌توانند با هم اجرا شوند. Promise.all وقتی همه آماده باشند resolve می‌شود.',
    done: 'انجام شد', pending: 'در انتظار…', waiting: 'شروع نشده', allReady: 'همهٔ نتیجه‌ها آماده‌اند ✓', waitingAll: 'انتظار برای همهٔ Promiseها',
    runParallel: 'اجرای هم‌زمان درخواست‌ها',
  },
  s39: {
    title: 'Moduleها مرزهای روشن می‌سازند', kicker: 'معماری در سطح فایل',
    lede: 'سیستم را بر اساس مسئولیت تقسیم، API عمومی کوچکی export و ماژول‌ها را در نقطهٔ ورود ترکیب کنید.',
    selectedModule: 'ماژول انتخاب‌شده', exportBody: ' API عمومی را نمایان می‌کند', importBody: ' وابستگی را اعلام می‌کند', moduleBody: ' مالک یک مسئولیت است',
  },
  s40: {
    title: 'سیستمی فکر کنید، نه تکه‌کدی', kicker: 'پایان پردهٔ IV · پروژهٔ معماری',
    lede: 'برنامهٔ قابل نگهداری، UI، action، state و سرویس‌های async را با جریان دادهٔ روشن پیوند می‌دهد.',
    ui: 'قصد کاربر', state: 'منبع واحد حقیقت', eventLog: 'گزارش رویداد',
    mentalModel: 'مدل اجرا', mentalBody: 'پشته، scope و صف‌ها را بشناسید.',
    dataFlow: 'جریان دادهٔ قابل پیش‌بینی', dataBody: 'ورودی را بدون تغییر پنهان تبدیل کنید.',
    resilience: 'پایداری', resilienceBody: 'خطاها و شکست async را مدیریت کنید.',
    structure: 'معماری', structureBody: 'ماژول‌های متمرکز با قرارداد روشن بسازید.',
  },
}

const dict = { en, fa }

const LangContext = createContext(null)

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      return saved === 'fa' || saved === 'en' ? saved : 'en'
    } catch {
      return 'en'
    }
  })

  const setLang = useCallback((next) => {
    setLangState(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      /* ignore */
    }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang === 'fa' ? 'fa' : 'en'
    document.documentElement.dir = lang === 'fa' ? 'rtl' : 'ltr'
  }, [lang])

  const t = useMemo(() => {
    const table = dict[lang] || en
    return table
  }, [lang])

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t,
      isRtl: lang === 'fa',
      fmtNum: (n, pad = 0) => {
        let s = String(n)
        if (pad) s = s.padStart(pad, '0')
        return lang === 'fa' ? toPersianDigits(s) : s
      },
    }),
    [lang, setLang, t]
  )

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>
}

export function useLang() {
  const ctx = useContext(LangContext)
  if (!ctx) throw new Error('useLang must be used within LangProvider')
  return ctx
}
