/* Dev & EditHub assistant knowledge base.
   Local only: every answer is generated in the browser from this file. */
window.DEVHUB_KB = {
  suggestions: ['Where should I start?', 'Java roadmap', 'Free notes', 'DBMS notes', 'Java vs Python'],

  urduWords: ['kya', 'kaise', 'kaisay', 'kahan', 'chahiye', 'chahye', 'batao', 'bataye', 'seekh', 'sikho', 'sikhna', 'mujhe', 'mera', 'hai', 'hain', 'karun', 'karu', 'karo', 'bhai', 'acha', 'theek', 'shukriya', 'salam', 'assalam', 'nahi', 'haan', 'karna', 'kaisey', 'madad', 'help', 'samajh'],

  intents: [
    {
      id: 'greeting',
      k: ['hi', 'hello', 'hey', 'salam', 'assalam', 'aoa', 'hola', 'good morning', 'good evening'],
      a: 'Salam! 👋 I\'m the EditHub assistant. I can help you choose a roadmap, find free notes and PDFs, follow a tutorial, or get in touch.<br><br>Ask in <strong>English or Roman Urdu</strong> — for example “Java roadmap”, “free notes” or “DBMS notes kahan hain?”',
      l: [{ t: 'All roadmaps', u: 'roadmaps/index.html' }, { t: 'Free notes', u: 'notes/index.html' }],
      c: ['Where should I start?', 'Java roadmap', 'Free notes', 'DBMS notes']
    },
    {
      id: 'thanks',
      k: ['thanks', 'thank you', 'thx', 'shukriya', 'shukria', 'jazak', 'great', 'awesome', 'nice'],
      a: 'You\'re welcome! 🚀 If you tell me your goal — job, university, or building a website — I can point you to the exact next step.',
      l: [{ t: 'Roadmaps', u: 'roadmaps/index.html' }],
      c: ['Where should I start?', 'DSA roadmap', 'Web development']
    },
    {
      id: 'bye',
      k: ['bye', 'goodbye', 'khuda hafiz', 'allah hafiz', 'see you'],
      a: 'Allah Hafiz! 👋 Come back whenever you need a roadmap or a note. Keep coding a little every day.',
      l: [],
      c: ['Java roadmap', 'Free notes']
    },
    {
      id: 'start',
      k: ['start', 'begin', 'beginner', 'beginner friendly', 'where should i start', 'how to start', 'first language', 'which language', 'kaise start', 'kaha se start', 'shuru', 'new to programming', 'zero'],
      a: 'Pick <strong>one</strong> path and finish two small projects before switching. The shortest route depends on your goal:<ul><li><strong>Build websites fast</strong> → HTML &amp; CSS → JavaScript → Git</li><li><strong>CS degree + interviews</strong> → Java → OOP → DSA</li><li><strong>Automation / data</strong> → Python → projects → libraries</li></ul>Most beginners quit because they collect resources instead of finishing one roadmap. Choose one and give it 60–90 minutes a day.',
      l: [{ t: 'Web development roadmap', u: 'roadmaps/web-development.html' }, { t: 'Java roadmap', u: 'roadmaps/java.html' }, { t: 'Python roadmap', u: 'roadmaps/python.html' }, { t: 'DSA roadmap', u: 'roadmaps/dsa.html' }],
      c: ['Web development', 'Java roadmap', 'Python roadmap', 'Which language first?'],
      ur: 'Bilkul — pehle ek hi roadmap pakrein. “Web development”, “Java” ya “Python” likh kar main aapko us ka pura path de sakta hoon.'
    },
    {
      id: 'java',
      k: ['java', 'jdk', 'jvm', 'jre', 'spring boot', 'java developer'],
      a: '<strong>Java</strong> is a strong first language for CS and interviews. Follow this order:<ul><li>Basics — variables, loops, arrays</li><li>OOP — classes, inheritance, interfaces</li><li>Collections — ArrayList, HashMap, Set</li><li>File I/O, exceptions, threads</li><li>DSA + 2–3 console/GUI projects</li></ul>Full roadmap: <strong>6–8 weeks</strong> at 1–2 hours/day. Free PDFs: Programming Fundamentals and OOP.',
      l: [{ t: 'Java roadmap', u: 'roadmaps/java.html' }, { t: 'Java fundamentals PDF', u: 'notes/PF.pdf' }, { t: 'OOP in Java PDF', u: 'notes/OOP.pdf' }, { t: 'DSA roadmap', u: 'roadmaps/dsa.html' }],
      c: ['Java notes', 'Java roadmap phases', 'Java vs Python', 'Java projects'],
      ur: 'Java ke liye pehle basics phir OOP — aur sath sath DSA. Neeche roadmap aur free PDFs hain.'
    },
    {
      id: 'python',
      k: ['python', 'django', 'flask', 'pandas', 'numpy', 'automation'],
      a: '<strong>Python</strong> is the fastest language to become productive in. Path:<ul><li>Syntax, data types, control flow</li><li>Lists, dicts, sets, functions</li><li>OOP, modules, virtual environments</li><li>Pick a track: web (Flask/Django), data (Pandas), or automation</li></ul>Plan for <strong>6–7 weeks</strong>. Build a CLI tool, a scraper, and one small web app.',
      l: [{ t: 'Python roadmap', u: 'roadmaps/python.html' }, { t: 'Python vs Java', u: 'tutorials/java-vs-python.html' }, { t: 'All notes', u: 'notes/index.html' }],
      c: ['Python roadmap phases', 'Python vs Java', 'Python projects'],
      ur: 'Python seekhna sab se aasan hai — 6 se 7 hafte ka plan hai. Roadmap neeche hai.'
    },
    {
      id: 'javascript',
      k: ['javascript', 'js', 'es6', 'dom', 'react', 'vue', 'node', 'nodejs', 'async', 'promise'],
      a: '<strong>JavaScript</strong> is the language of the browser. Learn it in this order:<ul><li>Variables, functions, arrays, objects</li><li>DOM and events — build small UI pieces</li><li>ES6+, modules, destructuring</li><li>Async: callbacks → promises → async/await</li><li>Fetch API, then one framework (React or Vue)</li></ul>Give it <strong>6–8 weeks</strong>. Do not start React before you can build a to-do app in plain JS.',
      l: [{ t: 'JavaScript roadmap', u: 'roadmaps/javascript.html' }, { t: 'Web development roadmap', u: 'roadmaps/web-development.html' }, { t: 'Git & GitHub guide', u: 'tutorials/git-github-beginners.html' }],
      c: ['JavaScript roadmap phases', 'Web development', 'Git & GitHub']
    },
    {
      id: 'webdev',
      k: ['web development', 'web dev', 'website', 'web developer', 'frontend', 'front end', 'full stack', 'fullstack', 'html', 'css', 'responsive'],
      a: 'The practical web development path:<ol><li><strong>HTML &amp; CSS</strong> — semantic pages, Flexbox, Grid, responsive design (2–4 weeks)</li><li><strong>JavaScript</strong> — DOM, events, fetch, async (6–8 weeks)</li><li><strong>Git &amp; GitHub</strong> — version control and deployment</li><li><strong>One backend</strong> — PHP/MySQL or Node</li><li><strong>Three portfolio projects</strong> — not tutorials</li></ol>Build a personal site, a small dashboard, and one CRUD app. That is what gets interviews.',
      l: [{ t: 'Web development roadmap', u: 'roadmaps/web-development.html' }, { t: 'HTML & CSS roadmap', u: 'roadmaps/html-css.html' }, { t: 'JavaScript roadmap', u: 'roadmaps/javascript.html' }, { t: 'Web notes PDF', u: 'notes/WE.pdf' }],
      c: ['HTML & CSS roadmap', 'JavaScript roadmap', 'Web notes PDF'],
      ur: 'Web development: HTML/CSS se shuru karein, phir JavaScript, phir Git. Neeche pura roadmap hai.'
    },
    {
      id: 'htmlcss',
      k: ['html', 'css', 'flexbox', 'grid', 'responsive', 'semantic html', 'sass'],
      a: '<strong>HTML &amp; CSS</strong> is a 2–4 week foundation. Learn semantic tags, forms, the box model, Flexbox, CSS Grid, and mobile-first media queries. Then clone 3 real layouts without a framework. CSS is mostly practice — not memorisation.',
      l: [{ t: 'HTML & CSS roadmap', u: 'roadmaps/html-css.html' }, { t: 'Web development roadmap', u: 'roadmaps/web-development.html' }, { t: 'Web notes PDF', u: 'notes/WE.pdf' }],
      c: ['CSS project ideas', 'JavaScript roadmap', 'Web notes PDF']
    },
    {
      id: 'dsa',
      k: ['dsa', 'data structure', 'data structures', 'algorithm', 'algorithms', 'leetcode', 'interview', 'coding interview', 'complexity', 'big o'],
      a: '<strong>DSA</strong> is what turns “I know syntax” into “I can solve problems”. Order:<ul><li>Arrays, strings, two pointers, hashing</li><li>Recursion, sorting, binary search</li><li>Stacks, queues, linked lists</li><li>Trees, BST, heaps</li><li>Graphs, BFS/DFS, dynamic programming</li></ul>Do <strong>100–150 problems</strong> alongside the theory. Interview prep usually takes 6–10 weeks.',
      l: [{ t: 'DSA roadmap', u: 'roadmaps/dsa.html' }, { t: 'DSA notes PDF', u: 'notes/DSA.pdf' }, { t: 'DSA beginner guide', u: 'tutorials/dsa-beginner-guide.html' }],
      c: ['DSA roadmap phases', 'DSA notes PDF', 'DSA for interviews'],
      ur: 'DSA ke liye arrays aur hashing se shuru karein, phir trees/graphs. 100–150 problems ka target rakhein.'
    },
    {
      id: 'sql',
      k: ['sql', 'mysql', 'database', 'databases', 'dbms', 'query', 'queries', 'join', 'normalization', 'primary key'],
      a: '<strong>SQL</strong> is one of the highest-return skills you can learn in a month. Path:<ul><li>SELECT, WHERE, ORDER BY, LIMIT</li><li>JOINs (inner, left, right) and GROUP BY</li><li>Subqueries, CTEs, window functions</li><li>Keys, relationships, normalization</li><li>Indexes and query performance</li></ul>Practise on a real schema — a shop or student database. Plan 4–6 weeks.',
      l: [{ t: 'SQL roadmap', u: 'roadmaps/sql.html' }, { t: 'SQL basics tutorial', u: 'tutorials/sql-basics.html' }, { t: 'All notes', u: 'notes/index.html' }],
      c: ['SQL roadmap phases', 'SQL practice', 'DBMS notes']
    },
    {
      id: 'php',
      k: ['php', 'laravel', 'backend', 'back end', 'server side', 'mysql php'],
      a: '<strong>PHP</strong> is still one of the easiest ways to build a database-backed site. Learn syntax, functions, arrays, OOP, then PDO/MySQL, then one framework (Laravel). A CRUD app with login is the perfect first project. Plan 5–6 weeks after HTML/CSS basics.',
      l: [{ t: 'PHP roadmap', u: 'roadmaps/php.html' }, { t: 'SQL roadmap', u: 'roadmaps/sql.html' }, { t: 'Web development roadmap', u: 'roadmaps/web-development.html' }],
      c: ['PHP roadmap phases', 'SQL roadmap', 'Backend projects']
    },
    {
      id: 'git',
      k: ['git', 'github', 'version control', 'commit', 'branch', 'merge', 'pull request', 'repository', 'repo'],
      a: '<strong>Git &amp; GitHub</strong> is a 1–2 week skill that every developer needs. Learn <code>init → add → commit → branch → merge → remote → push → pull request</code>. Put every project on GitHub with a README, screenshots, and setup steps. That profile is your resume.',
      l: [{ t: 'Git & GitHub roadmap', u: 'roadmaps/git-github.html' }, { t: 'Git & GitHub tutorial', u: 'tutorials/git-github-beginners.html' }],
      c: ['Git commands', 'GitHub profile tips', 'Projects to build']
    },
    {
      id: 'notes',
      k: ['notes', 'note', 'pdf', 'download', 'downloads', 'study material', 'handwritten', 'book', 'books', 'past paper', 'past papers'],
      a: 'All notes are <strong>free PDFs</strong> — no sign-up:<ul><li>Programming Fundamentals (Java)</li><li>OOP in Java</li><li>Data Structures &amp; Algorithms</li><li>Web Development Essentials</li><li>Introduction to ICT</li><li>SAUS past papers</li></ul>Open the notes hub to preview and download any of them.',
      l: [{ t: 'Notes hub', u: 'notes/index.html' }, { t: 'Java fundamentals PDF', u: 'notes/PF.pdf' }, { t: 'OOP PDF', u: 'notes/OOP.pdf' }, { t: 'DSA PDF', u: 'notes/DSA.pdf' }],
      c: ['Java notes', 'OOP notes', 'DSA notes', 'Web notes'],
      ur: 'Tamam notes free PDF mein hain — sign-up ki zaroorat nahi. Neeche notes hub ka link hai.'
    },
    {
      id: 'contact',
      k: ['contact', 'email', 'hire', 'hiring', 'freelance', 'freelancer', 'job', 'internship', 'work with', 'reach', 'message', 'collaboration'],
      a: 'You can reach me at <strong>devandedithub@gmail.com</strong>. I\'m open to junior frontend roles, internships, freelance websites, and Java/desktop projects. For a faster reply, include your project, timeline, and budget in the first email.',
      l: [{ t: 'Contact page', u: 'contact.html' }, { t: 'About me', u: 'about.html' }],
      c: ['What services do you offer?', 'See projects', 'Send an email']
    },
    {
      id: 'about',
      k: ['about', 'who are you', 'who made', 'owner', 'creator', 'dev and edithub', 'edithub', 'your story', 'experience'],
      a: 'Dev &amp; EditHub is a free programming education platform built by a CS student from Shikarpur, Sindh, Pakistan. The goal is simple: replace scattered resources with clear roadmaps, tested notes, and practical projects. Everything is free and built in public.',
      l: [{ t: 'About page', u: 'about.html' }, { t: 'Project gallery', u: 'about.html#gallery' }, { t: 'Contact', u: 'contact.html' }],
      c: ['What services do you offer?', 'See projects', 'GitHub profile']
    },
    {
      id: 'free',
      k: ['free', 'price', 'pricing', 'cost', 'paid', 'fees', 'fee', 'subscription', 'sign up', 'signup', 'login', 'account', 'register'],
      a: 'Everything on Dev &amp; EditHub is <strong>100% free</strong>: roadmaps, PDF notes, and tutorials. There is no account, no paywall, and no email required to download. The only optional thing is the contact form if you want to hire me.',
      l: [{ t: 'Roadmaps', u: 'roadmaps/index.html' }, { t: 'Notes', u: 'notes/index.html' }, { t: 'Tutorials', u: 'tutorials/index.html' }],
      c: ['Where should I start?', 'Free notes', 'Tutorials']
    },
    {
      id: 'certificate',
      k: ['certificate', 'certification', 'degree', 'diploma', 'cv', 'resume'],
      a: 'There are no certificates right now — the focus is on free notes and roadmaps. For a resume, finish 2–3 real projects, publish them on GitHub with a README, and write one paragraph about what you built and why. That is stronger than most online certificates.',
      l: [{ t: 'Projects to build', u: 'roadmaps/web-development.html#projects' }, { t: 'Git & GitHub', u: 'roadmaps/git-github.html' }],
      c: ['Projects to build', 'GitHub tips']
    },
    {
      id: 'time',
      k: ['how long', 'duration', 'time', 'weeks', 'months', 'kitna waqt', 'kitna time'],
      a: 'Typical timelines at 1–2 focused hours a day:<ul><li>HTML &amp; CSS — 2–4 weeks</li><li>JavaScript — 6–8 weeks</li><li>Java — 6–8 weeks</li><li>Python — 6–7 weeks</li><li>DSA — 6–10 weeks</li><li>SQL — 4–6 weeks</li><li>Git &amp; GitHub — 1–2 weeks</li></ul>Consistency beats long weekend sessions. 90 minutes a day for 30 days is about 45 hours.',
      l: [{ t: 'All roadmaps', u: 'roadmaps/index.html' }],
      c: ['Where should I start?', 'DSA roadmap', 'SQL roadmap']
    },
    {
      id: 'projects',
      k: ['project', 'projects', 'portfolio', 'build', 'practice', 'ideas'],
      a: 'Projects that actually get noticed:<ul><li><strong>Beginner:</strong> personal site, calculator, to-do app, weather app with fetch</li><li><strong>Intermediate:</strong> student CRUD app with login, expense tracker, quiz app</li><li><strong>Java:</strong> library management, attendance system (Swing + JDBC)</li><li><strong>DSA:</strong> visualiser, pathfinding demo, small game</li></ul>Ship one project at a time: README, screenshots, live link, and a short “what I learned” section.',
      l: [{ t: 'Web projects guide', u: 'roadmaps/web-development.html#projects' }, { t: 'Java roadmap', u: 'roadmaps/java.html#projects' }, { t: 'Git & GitHub', u: 'tutorials/git-github-beginners.html' }],
      c: ['Web project ideas', 'Java project ideas', 'GitHub tips']
    },
    {
      id: 'tools',
      k: ['tool', 'tools', 'ide', 'editor', 'vs code', 'vscode', 'intellij', 'install', 'setup', 'jdk install', 'compiler', 'software'],
      a: 'A simple setup:<ul><li><strong>Java:</strong> JDK 17+ and IntelliJ IDEA Community</li><li><strong>Web:</strong> VS Code + Live Server extension + Chrome DevTools</li><li><strong>Python:</strong> python.org installer + VS Code + venv</li><li><strong>SQL:</strong> MySQL + MySQL Workbench (or SQLite for practice)</li><li><strong>Git:</strong> Git for Windows + a GitHub account</li></ul>Keep the toolchain boring — the learning is the hard part.',
      l: [{ t: 'Java roadmap', u: 'roadmaps/java.html' }, { t: 'Web roadmap', u: 'roadmaps/web-development.html' }, { t: 'SQL roadmap', u: 'roadmaps/sql.html' }],
      c: ['Java setup', 'Web setup', 'SQL setup']
    },
    {
      id: 'security',
      k: ['dark web', 'security', 'privacy', 'cyber', 'cybersecurity', 'tor', 'vpn', 'safe online', 'hacking'],
      a: 'The Dark Web guide on this site is about <strong>privacy and safety</strong>, not illegal access. It covers how anonymity works, common scams, risk awareness, and safer browsing habits. For students, the useful takeaway is: strong unique passwords, 2FA, updated software, and scepticism of links.',
      l: [{ t: 'Dark Web & privacy guide', u: 'tutorials/dark-web-security-privacy.html' }, { t: 'Tutorials hub', u: 'tutorials/index.html' }],
      c: ['Privacy basics', 'All tutorials']
    },
    {
      id: 'pastpapers',
      k: ['past paper', 'past papers', 'saus', 'test paper', 'exam', 'paper'],
      a: 'SAUS past papers are available as free PDFs: <strong>SAUS.pdf</strong> and <strong>SAUS Test papes.pdf</strong>. They are linked from the notes hub under “Past papers”.',
      l: [{ t: 'Past papers page', u: 'notes/past-papers.html' }, { t: 'SAUS PDF', u: 'notes/Saus.pdf' }, { t: 'SAUS test paper PDF', u: 'notes/SAUS%20Test%20papes.pdf' }],
      c: ['All notes', 'ICT notes', 'DSA notes']
    },
    {
      id: 'gallery',
      k: ['gallery', 'screenshots', 'projects gallery', 'photos', 'pictures'],
      a: 'The project gallery has screenshots of web apps, Java GUIs, UI experiments, and the brand work. It lives on the About page.',
      l: [{ t: 'Open gallery', u: 'about.html#gallery' }, { t: 'About', u: 'about.html' }],
      c: ['About me', 'Contact', 'Web projects']
    },
    {
      id: 'legal',
      k: ['privacy policy', 'terms', 'cookies', 'cookie', 'legal', 'data', 'gdpr'],
      a: 'The legal pages explain what is collected (analytics and the optional contact form) and how the site is used. Short version: no accounts, no selling data, and you can email me to remove anything you sent.',
      l: [{ t: 'Privacy policy', u: 'privacy-policy.html' }, { t: 'Terms of use', u: 'terms.html' }, { t: 'Cookie policy', u: 'cookie-policy.html' }],
      c: ['Contact', 'About']
    }
  ],

  comparisons: [
    {
      k: ['java', 'python'],
      a: '<strong>Java vs Python:</strong><ul><li><strong>Java</strong> — strict types, great for CS fundamentals, Android, and enterprise backend. More verbose, but teaches structure.</li><li><strong>Python</strong> — shorter syntax, faster to build, best for automation, data, AI, and quick prototypes.</li></ul>If you are in a CS degree or targeting interviews, start with Java. If you want results fast or data/AI, start with Python. The concepts transfer.',
      l: [{ t: 'Full comparison', u: 'tutorials/java-vs-python.html' }, { t: 'Java roadmap', u: 'roadmaps/java.html' }, { t: 'Python roadmap', u: 'roadmaps/python.html' }],
      c: ['Java roadmap', 'Python roadmap', 'Which language first?']
    },
    {
      k: ['frontend', 'backend'],
      a: '<strong>Frontend</strong> is what users see: HTML, CSS, JavaScript, accessibility, and performance. <strong>Backend</strong> is data and logic: APIs, databases, auth, and servers (PHP, Node, Java). Full-stack means comfortable with both. Start frontend, then add one backend and SQL.',
      l: [{ t: 'Web development roadmap', u: 'roadmaps/web-development.html' }, { t: 'SQL roadmap', u: 'roadmaps/sql.html' }, { t: 'PHP roadmap', u: 'roadmaps/php.html' }],
      c: ['Web development', 'SQL roadmap', 'PHP roadmap']
    },
    {
      k: ['sql', 'nosql'],
      a: 'Use <strong>SQL</strong> when your data has clear relationships (users, orders, courses) and you need consistency — MySQL, PostgreSQL. Use <strong>NoSQL</strong> for flexible or huge document data — MongoDB, Redis. For learning and most student projects, SQL first.',
      l: [{ t: 'SQL roadmap', u: 'roadmaps/sql.html' }, { t: 'SQL basics', u: 'tutorials/sql-basics.html' }],
      c: ['SQL roadmap', 'SQL basics']
    },
    {
      k: ['git', 'github'],
      a: '<strong>Git</strong> is the version-control tool on your machine. <strong>GitHub</strong> is a website that hosts Git repositories and adds pull requests, issues, and profiles. You can use Git without GitHub; GitHub is where your work becomes visible.',
      l: [{ t: 'Git & GitHub guide', u: 'tutorials/git-github-beginners.html' }, { t: 'Git roadmap', u: 'roadmaps/git-github.html' }],
      c: ['Git commands', 'GitHub profile tips']
    },
    {
      k: ['html', 'css'],
      a: '<strong>HTML</strong> gives a page structure (headings, links, forms, images). <strong>CSS</strong> controls presentation (layout, colour, spacing, animation). They are not alternatives — you need both. Learn HTML semantics first, then the box model, Flexbox, and Grid.',
      l: [{ t: 'HTML & CSS roadmap', u: 'roadmaps/html-css.html' }, { t: 'Web notes PDF', u: 'notes/WE.pdf' }],
      c: ['HTML & CSS roadmap', 'Web notes PDF']
    }
  ],

  glossary: {
    'variable': { d: 'A named container for a value. In Java you declare the type (<code>int age = 20;</code>); in Python you just assign (<code>age = 20</code>).', u: 'roadmaps/java.html' },
    'function': { d: 'A reusable block of code that takes inputs and returns a result. Functions keep programs short and testable.', u: 'roadmaps/python.html' },
    'oop': { d: 'Object-oriented programming organises code around objects that combine data and behaviour. The four pillars are encapsulation, inheritance, polymorphism, and abstraction.', u: 'notes/oop-java.html' },
    'class': { d: 'A blueprint for objects. It defines fields (data) and methods (behaviour). An object is an instance of a class.', u: 'notes/oop-java.html' },
    'object': { d: 'A concrete instance of a class, created with <code>new</code> in Java. Each object has its own state.', u: 'notes/oop-java.html' },
    'inheritance': { d: 'A mechanism where one class reuses and extends another. In Java: <code>class Dog extends Animal</code>. It models an “is-a” relationship.', u: 'notes/oop-java.html' },
    'polymorphism': { d: 'The same method call can behave differently depending on the object. Achieved by overriding methods or overloading them.', u: 'notes/oop-java.html' },
    'encapsulation': { d: 'Hiding internal state behind methods, usually with <code>private</code> fields and public getters/setters. It protects invariants.', u: 'notes/oop-java.html' },
    'abstraction': { d: 'Exposing only what is necessary. Abstract classes and interfaces let you program against a concept rather than a specific implementation.', u: 'notes/oop-java.html' },
    'array': { d: 'A fixed-size collection of elements of the same type, accessed by index. Java arrays start at index 0.', u: 'notes/DSA.pdf' },
    'linked list': { d: 'A chain of nodes where each node stores a value and a pointer to the next node. Insertions are cheap; indexing is O(n).', u: 'notes/DSA.pdf' },
    'stack': { d: 'A last-in-first-out (LIFO) structure. Think undo history or the browser back button. Core operations are push and pop.', u: 'notes/DSA.pdf' },
    'queue': { d: 'A first-in-first-out (FIFO) structure. Used in scheduling, BFS, and message systems. Core operations are enqueue and dequeue.', u: 'notes/DSA.pdf' },
    'tree': { d: 'A hierarchical structure of nodes with one root and child branches. A binary search tree keeps left values smaller and right values larger.', u: 'notes/DSA.pdf' },
    'graph': { d: 'A set of nodes connected by edges. Used for maps, social networks, and dependency graphs. BFS and DFS are the core traversals.', u: 'notes/DSA.pdf' },
    'recursion': { d: 'A function that calls itself with a smaller input until it reaches a base case. Every recursive solution needs a clear stopping condition.', u: 'notes/DSA.pdf' },
    'time complexity': { d: 'How an algorithm’s running time grows with input size, written in Big O notation — for example O(n) for a single loop or O(log n) for binary search.', u: 'tutorials/dsa-beginner-guide.html' },
    'big o': { d: 'A notation for the upper bound of an algorithm’s growth. It describes the shape of the cost, not exact seconds.', u: 'tutorials/dsa-beginner-guide.html' },
    'api': { d: 'An application programming interface: a contract that lets one program request data or actions from another. Web APIs usually exchange JSON over HTTP.', u: 'roadmaps/javascript.html' },
    'http': { d: 'The protocol browsers and servers use to exchange requests and responses. Methods include GET, POST, PUT, PATCH, and DELETE.', u: 'roadmaps/web-development.html' },
    'database': { d: 'An organised store of data. Relational databases (MySQL, PostgreSQL) use tables and SQL; document databases (MongoDB) use flexible documents.', u: 'roadmaps/sql.html' },
    'normalization': { d: 'Organising tables to reduce duplication and update anomalies, usually through 1NF, 2NF, and 3NF. It is a design step, not a query trick.', u: 'tutorials/sql-basics.html' },
    'primary key': { d: 'A column (or set of columns) that uniquely identifies each row in a table. It cannot be null and must be unique.', u: 'tutorials/sql-basics.html' },
    'foreign key': { d: 'A column that references a primary key in another table, creating a relationship and enforcing referential integrity.', u: 'tutorials/sql-basics.html' },
    'git': { d: 'A distributed version-control system that records snapshots of your project so you can branch, compare, and undo safely.', u: 'tutorials/git-github-beginners.html' },
    'repository': { d: 'A Git project folder that contains your files plus the hidden <code>.git</code> history. A remote repository lives on GitHub.', u: 'tutorials/git-github-beginners.html' },
    'commit': { d: 'A saved snapshot of staged changes with a message. Small, focused commits make history readable.', u: 'tutorials/git-github-beginners.html' },
    'branch': { d: 'An independent line of development. You create a branch, make commits, then merge it back when the work is ready.', u: 'tutorials/git-github-beginners.html' },
    'dom': { d: 'The Document Object Model: the browser’s tree representation of an HTML page. JavaScript reads and changes it to make pages interactive.', u: 'roadmaps/javascript.html' },
    'closure': { d: 'A function that remembers variables from the scope where it was created, even after that scope has finished running.', u: 'roadmaps/javascript.html' },
    'async': { d: 'Code that starts a long task (network, file) and continues without blocking the main thread. In JavaScript, use promises and async/await.', u: 'roadmaps/javascript.html' },
    'ide': { d: 'An integrated development environment: an editor plus debugging, running, and project tools. IntelliJ for Java, VS Code for web and Python.', u: 'roadmaps/java.html' },
    'compiler': { d: 'A program that translates source code into machine code before it runs. Java compiles to bytecode, then the JVM runs it.', u: 'roadmaps/java.html' },
    'interpreter': { d: 'A program that executes source code line by line. Python is commonly described as interpreted.', u: 'roadmaps/python.html' },
    'jvm': { d: 'The Java Virtual Machine runs compiled Java bytecode. “Write once, run anywhere” depends on the JVM.', u: 'roadmaps/java.html' },
    'frontend': { d: 'The part of a website users see and interact with: HTML structure, CSS styling, and JavaScript behaviour.', u: 'roadmaps/web-development.html' },
    'backend': { d: 'The server-side part: APIs, authentication, business logic, and databases. PHP, Node.js, and Java are common choices.', u: 'roadmaps/php.html' },
    'seo': { d: 'Search engine optimisation: making pages easy to crawl and useful to search intent through structure, content, speed, and internal links.', u: 'tutorials/how-to-learn-programming-faster.html' },
    'cloud computing': { d: 'Renting computing resources (servers, storage, databases) over the internet instead of owning hardware. Models include IaaS, PaaS, and SaaS.', u: 'roadmaps/web-development.html' }
  },

  topics: {
    java: { name: 'Java', roadmap: 'roadmaps/java.html', note: 'notes/PF.pdf', noteName: 'Java fundamentals PDF', extra: [{ t: 'OOP notes', u: 'notes/OOP.pdf' }] },
    python: { name: 'Python', roadmap: 'roadmaps/python.html', note: null },
    javascript: { name: 'JavaScript', roadmap: 'roadmaps/javascript.html', note: null },
    dsa: { name: 'DSA', roadmap: 'roadmaps/dsa.html', note: 'notes/DSA.pdf', noteName: 'DSA notes PDF' },
    sql: { name: 'SQL', roadmap: 'roadmaps/sql.html', note: null },
    web: { name: 'Web development', roadmap: 'roadmaps/web-development.html', note: 'notes/WE.pdf', noteName: 'Web development PDF' },
    php: { name: 'PHP', roadmap: 'roadmaps/php.html', note: null },
    git: { name: 'Git & GitHub', roadmap: 'roadmaps/git-github.html', note: null }
  }
};
