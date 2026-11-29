// Content for the pop-up that opens when a tech card is clicked.
// The KEY must match the name in TECH_STACK (case-insensitive).
// `inMyWork` is optional - delete it or edit it freely. Only keep it where it's true for you.

export interface TechDetail {
  category: string;
  tagline: string;
  what: string;
  why: string;
  impact: string;
  inMyWork?: string;
}

export const TECH_DETAILS: Record<string, TechDetail> = {
  Python: {
    category: 'Language',
    tagline: 'The all-purpose language of AI, data and backends.',
    what: 'Python is a high-level, readable programming language with a huge ecosystem of libraries for web, data science, automation and machine learning.',
    why: 'Its clean syntax lets ideas become working software fast, and almost every major AI and data library is written for it first.',
    impact: 'Python powers machine learning at companies like Google and Netflix, scientific research, automation scripts, and countless web backends. It is one of the most widely used languages in the world.',
    inMyWork: 'My main language: the Drive Monitor detection system, data-science internship work, and ML experiments.',
  },
  JavaScript: {
    category: 'Language',
    tagline: 'The language that makes the web interactive.',
    what: 'JavaScript is the programming language browsers run natively. It also runs on servers through Node.js.',
    why: 'It is the only language that runs directly in every browser, so one language can cover the interface and the server.',
    impact: 'Every interactive website, from maps to online shopping to dashboards, relies on it, and it underpins frameworks like React.',
    inMyWork: 'Used for the interactive dashboards and web apps I build, including the finance tracker front end.',
  },
  Java: {
    category: 'Language',
    tagline: 'Strongly typed, battle-tested and built to scale.',
    what: 'Java is an object-oriented, statically typed language that compiles to run on the Java Virtual Machine across platforms.',
    why: 'Its strict structure and mature tooling make large, long-lived systems reliable and maintainable.',
    impact: 'Banks, enterprise software, Android apps and large backend systems run on Java, and it is a core language for learning data structures and OOP.',
    inMyWork: 'Core programming fundamentals, backed by my SoloLearn Introduction to Java certificate.',
  },
  HTML5: {
    category: 'Web Foundation',
    tagline: 'The structure underneath every web page.',
    what: 'HTML5 is the markup language that defines the structure and meaning of web content: headings, forms, media, links and more.',
    why: 'Semantic HTML makes pages accessible, search-friendly and easy to style and maintain.',
    impact: 'Every website on the internet is built on HTML. Good markup directly affects accessibility for screen-reader users and how search engines read a page.',
    inMyWork: 'Used for responsive web interfaces during my Web Development internship at SkillCraft Technology.',
  },
  CSS3: {
    category: 'Web Foundation',
    tagline: 'Where structure turns into design.',
    what: 'CSS3 is the style language that controls layout, colour, typography, spacing, animation and responsiveness.',
    why: 'It separates look from content, so one stylesheet can restyle a whole site and adapt it to phones, tablets and desktops.',
    impact: 'Responsive design lets one website work on any screen, and modern CSS handles animations that used to need JavaScript.',
    inMyWork: 'Used to build responsive layouts and reusable UI components in my web development internship.',
  },
  React: {
    category: 'Frontend',
    tagline: 'Build interfaces from small, reusable components.',
    what: 'React is a JavaScript library for building user interfaces out of components that update efficiently when data changes.',
    why: 'Components reduce duplicated code and keep large interfaces organised, and the ecosystem around React is enormous.',
    impact: 'React powers the front ends of many of the web\'s biggest products and is one of the most in-demand frontend skills.',
    inMyWork: 'Built the interactive dashboard of my MERN Smart Personal Finance Tracker, and this portfolio is built with it.',
  },
  'Chart.js': {
    category: 'Frontend',
    tagline: 'Turn raw numbers into charts people understand.',
    what: 'Chart.js is a lightweight JavaScript library that draws interactive charts (line, bar, doughnut and more) in the browser.',
    why: 'It is simple to set up and good-looking by default, so data can be shown clearly without building charts from scratch.',
    impact: 'Dashboards and reports use charts to reveal trends and make decisions faster than tables of numbers can.',
    inMyWork: 'Used for the financial summaries and expense breakdown charts in my Finance Tracker.',
  },
  'Three.js': {
    category: 'Frontend / 3D',
    tagline: 'Real-time 3D graphics inside the browser.',
    what: 'Three.js is a JavaScript library that makes WebGL approachable, so you can render 3D scenes, shaders and effects on a web page.',
    why: 'It brings depth and motion to a site without plugins or downloads, and it runs on the visitor\'s GPU.',
    impact: 'It is used for product viewers, data visualisation, games and immersive brand websites.',
    inMyWork: 'Drives the 3D starfield and the floating project and certificate cards on this portfolio.',
  },
  GSAP: {
    category: 'Frontend / Animation',
    tagline: 'Professional-grade motion for the web.',
    what: 'GSAP (GreenSock Animation Platform) is a JavaScript animation library for smooth, precisely timed animations, including scroll-based effects.',
    why: 'It handles timing, easing and sequencing reliably across browsers, which is hard to get right by hand.',
    impact: 'Many award-winning sites use it to guide attention and make interfaces feel polished and alive.',
    inMyWork: 'Used for scroll-driven and entrance animations on this portfolio.',
  },
  'Node.js': {
    category: 'Backend',
    tagline: 'JavaScript on the server.',
    what: 'Node.js is a runtime that lets JavaScript run outside the browser, typically to build servers and APIs.',
    why: 'Using one language on both client and server speeds development, and its event-driven design handles many simultaneous connections well.',
    impact: 'It powers real-time apps, APIs and tooling used by companies of every size, and it is the foundation of the modern JavaScript toolchain.',
    inMyWork: 'The back end of my MERN Finance Tracker, including its REST APIs.',
  },
  'Express.js': {
    category: 'Backend',
    tagline: 'A minimal web framework for Node.js.',
    what: 'Express is a small, flexible framework for Node.js that simplifies routing, middleware and building REST APIs.',
    why: 'It stays out of your way: a few lines define an endpoint, and middleware adds things like authentication.',
    impact: 'It is the de facto standard for Node back ends and sits behind a very large number of web APIs.',
    inMyWork: 'Built the REST API and JWT authentication layer for my Finance Tracker.',
  },
  Flask: {
    category: 'Backend',
    tagline: 'A lightweight Python web framework.',
    what: 'Flask is a small Python framework for building web apps and APIs, with the freedom to choose your own tools.',
    why: 'It is quick to start and easy to connect to Python AI and data code, which makes it ideal for serving models and dashboards.',
    impact: 'Teams use it for prototypes, internal tools and ML model APIs that need to go from notebook to usable app quickly.',
    inMyWork: 'Powers the live dashboard of my NextGen Drive Monitor.',
  },
  FastAPI: {
    category: 'Backend',
    tagline: 'Fast, modern Python APIs with automatic docs.',
    what: 'FastAPI is a Python framework for building APIs using type hints, with automatic validation and interactive documentation.',
    why: 'It is high-performance, supports async code, and catches data errors early, which means fewer bugs and faster development.',
    impact: 'It is widely used to serve machine learning models and microservices in production.',
  },
  MongoDB: {
    category: 'Database',
    tagline: 'Flexible, document-based NoSQL storage.',
    what: 'MongoDB stores data as JSON-like documents instead of rigid tables, so the structure can evolve with the app.',
    why: 'It suits data that changes shape, scales horizontally, and pairs naturally with JavaScript back ends.',
    impact: 'It is used for content platforms, user profiles, catalogues and real-time apps across many industries.',
    inMyWork: 'Stores users and transactions in my Finance Tracker, and I hold a MongoDB certificate in authentication and authorization.',
  },
  MySQL: {
    category: 'Database',
    tagline: 'The classic relational database.',
    what: 'MySQL is an open-source relational database that stores data in tables and is queried with SQL.',
    why: 'Relational structure guarantees consistency, and joins make it easy to answer questions across related data.',
    impact: 'It backs a huge share of websites and business applications, including many e-commerce and content platforms.',
    inMyWork: 'Part of my database toolkit for structured, relational data.',
  },
  SQLite: {
    category: 'Database',
    tagline: 'A full database in a single file.',
    what: 'SQLite is a lightweight SQL database that lives in one file and needs no separate server.',
    why: 'Zero setup makes it ideal for small apps, prototypes, local storage and embedded software.',
    impact: 'It ships inside phones, browsers and countless apps, which makes it one of the most widely deployed databases anywhere.',
    inMyWork: 'Stores session history in my NextGen Drive Monitor.',
  },
  PostgreSQL: {
    category: 'Database',
    tagline: 'The powerful open-source relational database.',
    what: 'PostgreSQL is an advanced open-source relational database known for reliability, standards compliance and rich features such as JSON support.',
    why: 'It handles complex queries and large datasets with strong data integrity, and it is highly extensible.',
    impact: 'It is trusted for production systems in finance, analytics and SaaS products.',
  },
  Supabase: {
    category: 'Backend Platform',
    tagline: 'An open-source backend built on PostgreSQL.',
    what: 'Supabase gives you a hosted Postgres database with authentication, storage and auto-generated APIs out of the box.',
    why: 'It removes a lot of boilerplate, so a working back end can be set up in minutes rather than days.',
    impact: 'Startups and solo developers use it to launch products quickly without managing servers.',
  },
  OpenCV: {
    category: 'Computer Vision',
    tagline: 'Give software the power to see.',
    what: 'OpenCV is an open-source library for image and video processing: reading cameras, detecting objects and faces, and transforming frames.',
    why: 'It is fast, mature and works well with Python, so camera-based systems can run in real time.',
    impact: 'Computer vision powers driver-assistance systems, medical imaging, quality inspection in factories and security.',
    inMyWork: 'Handles the live camera feed in my NextGen Drive Monitor.',
  },
  TensorFlow: {
    category: 'Machine Learning',
    tagline: 'Google\'s framework for training and deploying neural networks.',
    what: 'TensorFlow is an open-source machine learning platform for building, training and deploying models from servers to phones.',
    why: 'It offers production-ready tooling for taking a model from experiment to real application.',
    impact: 'It underpins image recognition, speech, recommendations and many large-scale AI systems.',
    inMyWork: 'Part of my deep learning toolkit alongside Keras and PyTorch.',
  },
  Keras: {
    category: 'Machine Learning',
    tagline: 'Deep learning, made simple.',
    what: 'Keras is a high-level neural network API that lets you define and train deep learning models in a few readable lines.',
    why: 'Its simplicity makes experimenting and prototyping fast without losing power.',
    impact: 'It helps students and engineers alike turn ideas into working models quickly, from image classifiers to text models.',
    inMyWork: 'Used for building and training neural networks in my ML learning.',
  },
  PyTorch: {
    category: 'Machine Learning',
    tagline: 'The research favourite for deep learning.',
    what: 'PyTorch is a flexible deep learning framework built around dynamic computation, which feels like writing normal Python.',
    why: 'It is easy to debug and experiment with, and it is the framework most modern AI research and LLM tooling builds on.',
    impact: 'Most cutting-edge models, including many large language models, are developed in PyTorch.',
    inMyWork: 'Part of my ML toolkit, and the base for the fine-tuning (LoRA / QLoRA) I am currently learning.',
  },
  'Scikit-learn': {
    category: 'Machine Learning',
    tagline: 'Classic machine learning, ready to use.',
    what: 'Scikit-learn is a Python library with ready-made algorithms for classification, regression, clustering and model evaluation.',
    why: 'It has a consistent, simple interface, so you can try several models and compare results in a few lines.',
    impact: 'It is the standard tool for tabular-data ML such as fraud detection, churn prediction and recommendations.',
    inMyWork: 'Used for machine learning fundamentals and model evaluation.',
  },
  Pandas: {
    category: 'Data',
    tagline: 'Spreadsheets with superpowers, in Python.',
    what: 'Pandas is a Python library for loading, cleaning, reshaping and analysing tabular data using DataFrames.',
    why: 'Real data is messy; Pandas makes cleaning, filtering and summarising it quick and repeatable.',
    impact: 'Analysts and data scientists everywhere rely on it as the first step of nearly every data project.',
    inMyWork: 'Used for data cleaning and analysis during my Python for Data Science internship at BIG-SI-BUCKS.',
  },
  NumPy: {
    category: 'Data',
    tagline: 'The foundation of numerical computing in Python.',
    what: 'NumPy provides fast multi-dimensional arrays and mathematical functions that run in optimised native code.',
    why: 'It is dramatically faster than plain Python loops for numeric work, and nearly every scientific library is built on it.',
    impact: 'It underlies Pandas, scikit-learn, TensorFlow and PyTorch, so almost all data science and AI work rests on it.',
    inMyWork: 'Used for numerical operations in my Python for Data Science internship.',
  },
  Git: {
    category: 'Developer Tool',
    tagline: 'A time machine for your code.',
    what: 'Git is a version control system that records every change to a project so you can review, undo and branch safely.',
    why: 'It lets you experiment without fear, track what changed and why, and work with others without overwriting each other.',
    impact: 'It is the universal standard for software teams, and it makes collaboration and rollbacks routine.',
    inMyWork: 'Used for version control across all my projects.',
  },
  GitHub: {
    category: 'Developer Tool',
    tagline: 'Where code lives, is reviewed and is shared.',
    what: 'GitHub hosts Git repositories online and adds collaboration features such as pull requests, issues and automation.',
    why: 'It makes code easy to share, review and back up, and acts as a public portfolio of real work.',
    impact: 'It is the home of most open-source software and a primary place employers look at a developer\'s work.',
    inMyWork: 'All my personal projects are published on my GitHub profile.',
  },
};

export function getTechDetail(label: string): TechDetail | undefined {
  const key = Object.keys(TECH_DETAILS).find((k) => k.toLowerCase() === label.toLowerCase());
  return key ? TECH_DETAILS[key] : undefined;
}