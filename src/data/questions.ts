import { InterviewConfig, Question } from '../types';

export const QUESTION_BANK: Question[] = [
  // ================= PYTHON & PROGRAMMING =================
  {
    id: 'py-01',
    title: 'Python Decorators & Closures',
    prompt:
      'Explain how Python decorators work under the hood. How do closures enable a decorator to wrap behavior around a function, and why is functools.wraps recommended?',
    roles: ['Python Developer', 'Backend Developer', 'Full Stack Developer', 'Machine Learning Engineer'],
    category: 'Programming',
    topic: 'Python',
    difficulty: 'Intermediate',
    keywords: ['first-class', 'closure', 'wrapper', 'functools', 'wraps', 'args', 'kwargs', 'metadata'],
    expectedConcepts: [
      'first-class functions',
      'closure scope',
      'wrapper function',
      'functools.wraps',
      'metadata preservation',
    ],
    sampleAnswer:
      'In Python, functions are first-class objects that can be passed as arguments and returned from other functions. A decorator accepts a target function, defines an inner wrapper using *args and **kwargs, adds logic before or after invoking the target, and returns the wrapper. Closures allow the wrapper to retain access to the original function reference. Applying @functools.wraps(func) copies __name__ and __doc__ metadata onto the wrapper so debugging and introspection remain accurate.',
    learningTip: 'Practice writing a parameterized timing or retry decorator from scratch.',
  },
  {
    id: 'py-02',
    title: 'Generators vs List Comprehensions',
    prompt:
      'Compare Python list comprehensions with generator expressions and yield functions. When is lazy evaluation the better engineering choice?',
    roles: ['Python Developer', 'Data Scientist', 'Data Analyst', 'Backend Developer'],
    category: 'Programming',
    topic: 'Python',
    difficulty: 'Beginner',
    keywords: ['lazy', 'yield', 'memory', 'iterator', 'eager', 'stream', 'single-pass'],
    expectedConcepts: [
      'lazy evaluation',
      'memory efficiency',
      'yield keyword',
      'iterator protocol',
      'single pass consumption',
    ],
    sampleAnswer:
      'A list comprehension evaluates all elements eagerly and stores the full collection in memory, whereas a generator produces items lazily one at a time using the iterator protocol and yield. Generators are ideal for streaming large files, database batches, or pipelines where holding every item in RAM is expensive, keeping in mind that a generator can only be exhausted once.',
    learningTip: 'Compare memory footprints using sys.getsizeof on large ranges.',
  },
  {
    id: 'py-03',
    title: 'Global Interpreter Lock (GIL) & Concurrency',
    prompt:
      'What is the CPython Global Interpreter Lock (GIL)? How does it influence your choice between threading, multiprocessing, and asyncio?',
    roles: ['Python Developer', 'Backend Developer', 'AI Engineer'],
    category: 'Technical',
    topic: 'Python',
    difficulty: 'Advanced',
    keywords: ['gil', 'mutex', 'bytecode', 'cpu-bound', 'io-bound', 'multiprocessing', 'asyncio', 'event loop'],
    expectedConcepts: [
      'mutex on bytecode',
      'CPU-bound tasks',
      'multiprocessing processes',
      'I/O-bound concurrency',
      'asyncio event loop',
    ],
    sampleAnswer:
      'The GIL in CPython is a mutex ensuring only one thread executes Python bytecode at a time per process to protect reference counting. For CPU-bound workloads, threads cannot achieve multi-core parallelism, so multiprocessing with separate memory spaces is preferred. For I/O-bound workloads like HTTP calls or database queries, threads or asyncio cooperative multitasking handle high concurrency efficiently.',
    learningTip: 'Review when C extensions like NumPy release the GIL during vectorized math.',
  },
  {
    id: 'py-04',
    title: 'Mutable Default Arguments Pitfall',
    prompt:
      'Why should you avoid using a mutable object like a list or dictionary as a default parameter value in a Python function, and what is the idiomatic fix?',
    roles: ['Python Developer', 'Data Scientist', 'Machine Learning Engineer'],
    category: 'Programming',
    topic: 'Python',
    difficulty: 'Beginner',
    keywords: ['mutable', 'default', 'definition', 'shared', 'none', 'sentinel', 'list', 'dict'],
    expectedConcepts: [
      'evaluated at definition time',
      'shared state across calls',
      'None sentinel pattern',
      'create inside function body',
    ],
    sampleAnswer:
      'Default argument values in Python are evaluated once when the def statement executes, not on every function call. A mutable default like [] is therefore shared across all invocations that omit the argument, causing unexpected state mutation. The idiomatic fix is setting the default to None and initializing a fresh list or dict inside the function body.',
    learningTip: 'Watch for the same shared-state bug with mutable class attributes.',
  },
  {
    id: 'py-05',
    title: 'Context Managers and the with Statement',
    prompt:
      'How do context managers work in Python? Explain __enter__, __exit__, and how contextlib.contextmanager simplifies resource cleanup.',
    roles: ['Python Developer', 'Backend Developer', 'Data Analyst'],
    category: 'Programming',
    topic: 'Python',
    difficulty: 'Intermediate',
    keywords: ['with', '__enter__', '__exit__', 'exception', 'cleanup', 'resource', 'contextlib'],
    expectedConcepts: [
      'resource acquisition and release',
      '__enter__ and __exit__',
      'exception safety',
      'contextlib.contextmanager',
    ],
    sampleAnswer:
      'A context manager guarantees setup and deterministic teardown around a block via the with statement. Class-based managers implement __enter__ (returning the bound resource) and __exit__ (which always runs even if an exception occurs, receiving exception details). Alternatively, @contextlib.contextmanager lets you write a generator yielding once inside a try/finally block.',
    learningTip: 'Use context managers for files, locks, database connections, and temporary state.',
  },

  // ================= JAVA =================
  {
    id: 'java-01',
    title: 'JVM, JRE, JDK & Garbage Collection Basics',
    prompt:
      'Distinguish between JDK, JRE, and JVM, and explain how generational garbage collection manages heap memory in Java.',
    roles: ['Java Developer', 'Backend Developer', 'Full Stack Developer'],
    category: 'Technical',
    topic: 'Java',
    difficulty: 'Beginner',
    keywords: ['jvm', 'jre', 'jdk', 'bytecode', 'heap', 'young generation', 'old generation', 'gc'],
    expectedConcepts: [
      'JVM executes bytecode',
      'JRE runtime libraries',
      'JDK compiler and tools',
      'heap memory regions',
      'garbage collection',
    ],
    sampleAnswer:
      'The JVM executes compiled Java bytecode on a host platform; the JRE bundles the JVM plus standard runtime libraries; and the JDK adds development tools like javac and debuggers. In the heap, generational garbage collection separates short-lived objects (Young Generation / Eden and Survivor spaces) from long-lived objects (Old Generation), allowing frequent fast minor GCs and fewer costly major collections.',
    learningTip: 'Understand G1GC and how object reachability roots trigger collection.',
  },
  {
    id: 'java-02',
    title: 'equals() and hashCode() Contract',
    prompt:
      'Explain the contract between equals() and hashCode() in Java. What breaks in HashMap or HashSet if you override equals() without overriding hashCode()?',
    roles: ['Java Developer', 'Backend Developer'],
    category: 'Programming',
    topic: 'Java',
    difficulty: 'Intermediate',
    keywords: ['equals', 'hashcode', 'hashmap', 'hashset', 'bucket', 'contract', 'collision'],
    expectedConcepts: [
      'equal objects same hashCode',
      'bucket lookup in HashMap',
      'lookup failure if mismatched',
      'consistency across fields',
    ],
    sampleAnswer:
      'Java requires that if a.equals(b) is true, then a.hashCode() must equal b.hashCode(). HashMap and HashSet first locate a bucket using hashCode() and then compare keys inside that bucket using equals(). If equals() is overridden without hashCode(), two logically equal objects can land in different buckets, causing get() or contains() to return false.',
    learningTip: 'Always use the same immutable fields in both equals() and hashCode().',
  },
  {
    id: 'java-03',
    title: 'Java Streams & Optional for Null Safety',
    prompt:
      'How do Java Streams and Optional improve readability and null safety compared to traditional imperative loops and null checks?',
    roles: ['Java Developer', 'Full Stack Developer'],
    category: 'Programming',
    topic: 'Java',
    difficulty: 'Beginner',
    keywords: ['stream', 'optional', 'lazy', 'intermediate', 'terminal', 'nullpointerexception', 'pipeline'],
    expectedConcepts: [
      'declarative pipeline',
      'lazy intermediate operations',
      'terminal operation',
      'explicit absence with Optional',
      'avoid NullPointerException',
    ],
    sampleAnswer:
      'Java Streams express filter, map, and collect transformations declaratively with lazy intermediate operations evaluated only when a terminal operation executes. Optional explicitly signals that a return value may be absent, encouraging safe chaining with map, orElse, or orElseThrow rather than ad-hoc null checks that risk NullPointerException.',
    learningTip: 'Avoid using Optional as a method parameter or entity field.',
  },
  {
    id: 'java-04',
    title: 'Spring Boot Dependency Injection & Bean Scopes',
    prompt:
      'How does Spring Boot Inversion of Control (IoC) work? Why is constructor injection preferred over field injection, and how do singleton vs prototype bean scopes differ?',
    roles: ['Java Developer', 'Backend Developer', 'Full Stack Developer'],
    category: 'Technical',
    topic: 'Java',
    difficulty: 'Advanced',
    keywords: ['spring', 'ioc', 'dependency injection', 'constructor', 'singleton', 'prototype', 'testability'],
    expectedConcepts: [
      'Inversion of Control container',
      'constructor injection immutability',
      'unit testability without container',
      'singleton vs prototype scope',
    ],
    sampleAnswer:
      'Spring manages object creation and wiring inside its ApplicationContext IoC container. Constructor injection is preferred over @Autowired field injection because dependencies can be final, required dependencies are enforced at compile/startup time, and classes are easy to instantiate with mocks in plain unit tests. Singleton beans share one instance per container, whereas prototype creates a new instance per request.',
    learningTip: 'Beware of injecting a prototype bean directly into a singleton without a provider.',
  },

  // ================= FRONTEND =================
  {
    id: 'fe-01',
    title: 'React Reconciliation, Keys & Re-renders',
    prompt:
      'Explain how React reconciliation works and why stable unique keys matter in lists. What causes unnecessary re-renders and how do you mitigate them?',
    roles: ['Frontend Developer', 'Full Stack Developer'],
    category: 'Technical',
    topic: 'Frontend',
    difficulty: 'Intermediate',
    keywords: ['reconciliation', 'virtual dom', 'key', 'index', 'memo', 'usecallback', 'usememo', 'referential'],
    expectedConcepts: [
      'Virtual DOM diffing',
      'stable unique keys',
      'index key bugs on reorder',
      'referential equality of props',
      'React.memo and memoization',
    ],
    sampleAnswer:
      'React reconciles state changes by comparing the new element tree with the previous Virtual DOM. In lists, stable unique keys let React match existing component instances across inserts or reorders; using array indices can preserve stale component state on the wrong item. Unnecessary re-renders often stem from parent updates passing new object/function references, which can be mitigated by co-locating state, React.memo, useCallback, and useMemo.',
    learningTip: 'Profile renders with React DevTools before prematurely adding memoization everywhere.',
  },
  {
    id: 'fe-02',
    title: 'JavaScript Event Loop, Microtasks & Macrotasks',
    prompt:
      'Trace how the JavaScript event loop schedules synchronous code, Promise microtasks, and setTimeout macrotasks.',
    roles: ['Frontend Developer', 'Full Stack Developer'],
    category: 'Programming',
    topic: 'Frontend',
    difficulty: 'Intermediate',
    keywords: ['event loop', 'call stack', 'microtask', 'macrotask', 'promise', 'settimeout', 'queue'],
    expectedConcepts: [
      'single-threaded call stack',
      'microtask queue priority',
      'Promise callbacks as microtasks',
      'setTimeout as macrotask',
    ],
    sampleAnswer:
      'JavaScript runs synchronous frames on a single call stack. When the stack empties, the event loop drains the entire microtask queue (such as Promise .then callbacks and queueMicrotask) before picking the next task from the macrotask queue (such as setTimeout or DOM events). Therefore resolved Promise callbacks execute before setTimeout(..., 0).',
    learningTip: 'Draw execution order diagrams for mixed async/await and setTimeout snippets.',
  },
  {
    id: 'fe-03',
    title: 'TypeScript Type Narrowing & Generics',
    prompt:
      'How do discriminated unions and type narrowing make React and TypeScript APIs safer? Give a practical example of when to use generics.',
    roles: ['Frontend Developer', 'Full Stack Developer'],
    category: 'Programming',
    topic: 'Frontend',
    difficulty: 'Intermediate',
    keywords: ['typescript', 'union', 'narrowing', 'discriminated', 'generics', 'type guard', 'type safety'],
    expectedConcepts: [
      'discriminated union tag',
      'control-flow narrowing',
      'reusable generics',
      'compile-time type safety',
    ],
    sampleAnswer:
      'Discriminated unions combine variants sharing a literal tag property (e.g., status: "loading" | "success" | "error") so TypeScript narrows available fields automatically inside switch or if checks. Generics let functions and components like ApiResponse<T> or Table<T> stay reusable while preserving exact item types at compile time without falling back to any.',
    learningTip: 'Use exhaustive never checks in switch statements over discriminated unions.',
  },
  {
    id: 'fe-04',
    title: 'Web Performance & Core Web Vitals',
    prompt:
      'What do LCP, INP, and CLS measure in Core Web Vitals, and what practical techniques improve them in a React Single Page Application?',
    roles: ['Frontend Developer', 'Full Stack Developer'],
    category: 'Technical',
    topic: 'Frontend',
    difficulty: 'Advanced',
    keywords: ['lcp', 'cls', 'inp', 'code splitting', 'lazy', 'bundle', 'image', 'layout shift'],
    expectedConcepts: [
      'LCP loading performance',
      'INP interaction responsiveness',
      'CLS visual stability',
      'code splitting and lazy loading',
      'reserved image dimensions',
    ],
    sampleAnswer:
      'Largest Contentful Paint (LCP) tracks loading speed of the main visible content; Interaction to Next Paint (INP) measures responsiveness to user input; Cumulative Layout Shift (CLS) measures unexpected visual movement. In React SPAs, route-level React.lazy code splitting, optimized/preloaded hero images, explicit width/height placeholders to prevent layout shifts, and avoiding long main-thread tasks directly improve these metrics.',
    learningTip: 'Inspect bundle chunks with rollup/vite visualizer to spot heavy dependencies.',
  },
  {
    id: 'fe-05',
    title: 'useEffect Cleanup & Race Conditions',
    prompt:
      'Why is returning a cleanup function from React useEffect important, especially when fetching data or subscribing to browser events?',
    roles: ['Frontend Developer', 'Full Stack Developer'],
    category: 'Programming',
    topic: 'Frontend',
    difficulty: 'Beginner',
    keywords: ['useeffect', 'cleanup', 'unmount', 'abortcontroller', 'memory leak', 'race condition', 'dependencies'],
    expectedConcepts: [
      'runs on unmount and re-run',
      'prevents memory leaks',
      'AbortController or ignore flag',
      'avoids stale race conditions',
    ],
    sampleAnswer:
      'The cleanup function returned from useEffect runs before the effect re-executes and when the component unmounts. It prevents memory leaks by clearing timers and event listeners, and prevents race conditions when async requests resolve out of order by canceling in-flight fetches with AbortController or ignoring stale responses.',
    learningTip: 'Remember React StrictMode runs setup + cleanup twice in development to catch missing cleanups.',
  },

  // ================= BACKEND & FULL STACK =================
  {
    id: 'be-01',
    title: 'REST API Idempotency & HTTP Methods',
    prompt:
      'What does idempotency mean in REST API design? Contrast GET, POST, PUT, PATCH, and DELETE, and explain when to use 200 vs 201 vs 204 vs 409.',
    roles: ['Backend Developer', 'Full Stack Developer', 'Python Developer', 'Java Developer'],
    category: 'Technical',
    topic: 'Backend',
    difficulty: 'Beginner',
    keywords: ['idempotent', 'get', 'post', 'put', 'patch', 'delete', 'status code', 'retry'],
    expectedConcepts: [
      'repeated calls same state',
      'POST creates non-idempotently',
      'PUT full replace vs PATCH partial',
      'accurate HTTP status codes',
    ],
    sampleAnswer:
      'An HTTP method is idempotent if executing the same request multiple times leaves the server in the same state as executing it once. GET, PUT, and DELETE are idempotent, whereas POST creates new resources on each call. PUT replaces a full resource while PATCH updates specific fields. Use 200 OK for standard responses, 201 Created for new resources, 204 No Content for empty deletes, and 409 Conflict for state/uniqueness collisions.',
    learningTip: 'Use Idempotency-Key headers for safe retries on payment or order POST endpoints.',
  },
  {
    id: 'be-02',
    title: 'Authentication: JWT vs Server Sessions',
    prompt:
      'Compare stateless JWT authentication with stateful cookie-based server sessions. How do you handle token revocation and XSS/CSRF risks?',
    roles: ['Backend Developer', 'Full Stack Developer', 'Java Developer', 'Python Developer'],
    category: 'Technical',
    topic: 'Backend',
    difficulty: 'Intermediate',
    keywords: ['jwt', 'session', 'stateless', 'httponly', 'xss', 'csrf', 'revocation', 'refresh token'],
    expectedConcepts: [
      'stateless signed claims vs server lookup',
      'harder immediate JWT revocation',
      'HttpOnly cookie against XSS',
      'SameSite or CSRF token protection',
    ],
    sampleAnswer:
      'Stateful sessions store an opaque ID in an HttpOnly cookie and look up session state in Redis/DB, making immediate logout or revocation trivial. Stateless JWTs carry signed claims verified without a DB lookup, which scales easily across services, but cannot be instantly revoked before expiry unless paired with short lifetimes, refresh token rotation, or a denylist. Storing tokens in HttpOnly SameSite cookies protects against XSS theft.',
    learningTip: 'Never store sensitive secrets unencrypted inside JWT payloads—they are Base64-encoded, not encrypted.',
  },
  {
    id: 'be-03',
    title: 'Caching Strategies & Cache Invalidation',
    prompt:
      'Explain the Cache-Aside pattern and compare TTL expiration with write-through invalidation. What is a cache stampede and how do you prevent it?',
    roles: ['Backend Developer', 'Full Stack Developer'],
    category: 'Technical',
    topic: 'Backend',
    difficulty: 'Advanced',
    keywords: ['cache-aside', 'ttl', 'invalidation', 'write-through', 'stampede', 'redis', 'stale'],
    expectedConcepts: [
      'read cache first then DB fallback',
      'TTL bounds staleness',
      'explicit invalidation on write',
      'cache stampede mitigation',
    ],
    sampleAnswer:
      'In Cache-Aside, the application checks Redis/cache first; on a miss it queries the database, populates the cache with a TTL, and returns the data. Writes update the DB and delete/update the cache key to limit stale reads. A cache stampede occurs when a popular key expires and hundreds of concurrent requests hit the DB simultaneously; request coalescing (singleflight), jittered TTLs, or background refresh prevent it.',
    learningTip: 'Always pair cache hit ratios with origin DB latency metrics.',
  },
  {
    id: 'be-04',
    title: 'Rate Limiting Algorithms',
    prompt:
      'Compare Fixed Window, Sliding Window Log, and Token Bucket rate-limiting algorithms for protecting public APIs.',
    roles: ['Backend Developer', 'Full Stack Developer'],
    category: 'Technical',
    topic: 'Backend',
    difficulty: 'Intermediate',
    keywords: ['rate limit', 'token bucket', 'sliding window', 'fixed window', 'burst', '429'],
    expectedConcepts: [
      'fixed window boundary spike',
      'sliding window accuracy',
      'token bucket controlled bursts',
      'HTTP 429 Too Many Requests',
    ],
    sampleAnswer:
      'Fixed Window counters are simple but allow double the limit across minute boundaries. Sliding Window smooths out boundary bursts at slightly higher memory or computation cost. Token Bucket refills tokens at a steady rate up to a bucket capacity, allowing short legitimate bursts while enforcing average throughput and returning 429 Too Many Requests with Retry-After headers when exhausted.',
    learningTip: 'Discuss where rate limits live: API gateway vs application middleware.',
  },

  // ================= SQL & DATABASE =================
  {
    id: 'sql-01',
    title: 'SQL Window Functions vs GROUP BY',
    prompt:
      'How do SQL window functions (OVER, PARTITION BY) differ from GROUP BY? Explain the differences between ROW_NUMBER(), RANK(), and DENSE_RANK().',
    roles: ['Data Analyst', 'Data Scientist', 'Backend Developer', 'Full Stack Developer', 'Python Developer'],
    category: 'SQL and Database',
    topic: 'SQL',
    difficulty: 'Intermediate',
    keywords: ['window', 'over', 'partition by', 'group by', 'row_number', 'rank', 'dense_rank', 'ties'],
    expectedConcepts: [
      'preserves individual rows',
      'PARTITION BY grouping',
      'ROW_NUMBER unique sequence',
      'RANK skips ties',
      'DENSE_RANK no gaps',
    ],
    sampleAnswer:
      'GROUP BY collapses rows into one summary row per group, whereas window functions compute aggregates or rankings over a PARTITION BY window while keeping every original row intact. For tied values, ROW_NUMBER() assigns unique sequential numbers (1,2,3), RANK() assigns the same rank and skips the next number (1,1,3), and DENSE_RANK() assigns the same rank with no gaps (1,1,2).',
    learningTip: 'Practice top-N per group queries using a CTE with DENSE_RANK().',
  },
  {
    id: 'sql-02',
    title: 'SQL JOIN Types & WHERE Filtering Trap',
    prompt:
      'Compare INNER JOIN, LEFT JOIN, and FULL OUTER JOIN. Why can filtering a LEFT JOINed table column inside the WHERE clause silently turn it into an INNER JOIN?',
    roles: ['Data Analyst', 'Data Scientist', 'Backend Developer', 'Java Developer'],
    category: 'SQL and Database',
    topic: 'SQL',
    difficulty: 'Beginner',
    keywords: ['inner join', 'left join', 'full outer', 'null', 'where', 'on clause'],
    expectedConcepts: [
      'INNER matches both tables',
      'LEFT preserves unmatched left rows',
      'NULL in unmatched right columns',
      'WHERE filters out NULL rows',
      'move filter into ON clause',
    ],
    sampleAnswer:
      'INNER JOIN returns only matching rows; LEFT JOIN keeps all left-table rows and sets unmatched right columns to NULL; FULL OUTER JOIN retains unmatched rows from both sides. Filtering a right-table column in WHERE (e.g., WHERE r.status = "active") discards rows where r.status is NULL, turning the LEFT JOIN into an INNER JOIN. Move right-table conditions into the ON clause to preserve unmatched left rows.',
    learningTip: 'Check SQL logical query execution order: FROM/JOIN -> ON -> WHERE -> GROUP BY.',
  },
  {
    id: 'sql-03',
    title: 'B-Tree Indexing & Query Optimization',
    prompt:
      'How do B-Tree indexes speed up SELECT queries, what write trade-offs do they introduce, and what common query patterns prevent an index from being used?',
    roles: ['Backend Developer', 'Full Stack Developer', 'Data Analyst', 'Java Developer'],
    category: 'SQL and Database',
    topic: 'SQL',
    difficulty: 'Advanced',
    keywords: ['b-tree', 'index', 'full table scan', 'leftmost prefix', 'like', 'function', 'write overhead', 'explain'],
    expectedConcepts: [
      'logarithmic lookup vs full scan',
      'insert update write overhead',
      'functions on indexed columns',
      'leading wildcard LIKE',
      'composite index column order',
    ],
    sampleAnswer:
      'B-Tree indexes maintain sorted key pointers so queries locate rows in O(log n) instead of scanning the entire table, though each INSERT/UPDATE/DELETE must maintain the index tree. Optimizers often bypass an index if a predicate wraps the column in a function (LOWER(email)), starts with a wildcard (LIKE "%abc"), breaks the leftmost prefix order of a composite index, or returns a large fraction of rows.',
    learningTip: 'Use EXPLAIN ANALYZE to verify index scans vs sequential scans.',
  },
  {
    id: 'sql-04',
    title: 'Normalization vs Denormalization & ACID',
    prompt:
      'Explain ACID properties in relational databases and when you might intentionally denormalize a schema.',
    roles: ['Backend Developer', 'Data Analyst', 'Full Stack Developer', 'Java Developer'],
    category: 'SQL and Database',
    topic: 'SQL',
    difficulty: 'Intermediate',
    keywords: ['acid', 'atomicity', 'consistency', 'isolation', 'durability', 'normalization', 'denormalization'],
    expectedConcepts: [
      'Atomicity all-or-nothing',
      'Consistency valid invariants',
      'Isolation concurrent transactions',
      'Durability persisted commits',
      'read performance vs redundancy trade-off',
    ],
    sampleAnswer:
      'ACID guarantees reliable transactions: Atomicity ensures all-or-nothing execution, Consistency preserves constraints, Isolation prevents concurrent interference, and Durability keeps committed data across crashes. Normalization reduces redundancy and update anomalies in OLTP systems, while controlled denormalization (such as pre-joined reporting tables or cached totals) trades extra storage/write complexity for faster analytical reads.',
    learningTip: 'Know the differences between Read Committed, Repeatable Read, and Serializable.',
  },
  {
    id: 'sql-05',
    title: 'CTEs vs Subqueries & Query Readability',
    prompt:
      'When would you choose a Common Table Expression (CTE) over a nested subquery, and how do recursive CTEs work?',
    roles: ['Data Analyst', 'Data Scientist', 'Backend Developer'],
    category: 'SQL and Database',
    topic: 'SQL',
    difficulty: 'Beginner',
    keywords: ['cte', 'with', 'subquery', 'readability', 'recursive', 'hierarchy'],
    expectedConcepts: [
      'WITH named step modularity',
      'reusable within query',
      'recursive anchor and step',
      'cleaner debugging than nesting',
    ],
    sampleAnswer:
      'CTEs (defined with WITH) break complex transformations into sequential, named steps that are far easier to read and debug than deeply nested subqueries, and can be referenced multiple times in the main query. Recursive CTEs combine an anchor base query with a UNION ALL recursive member to traverse trees or organizational hierarchies.',
    learningTip: 'Test each CTE block independently when debugging multi-step analytical SQL.',
  },

  // ================= DATA STRUCTURES & ALGORITHMS =================
  {
    id: 'dsa-01',
    title: 'Hash Tables, Collisions & Time Complexity',
    prompt:
      'How does a hash table achieve O(1) average lookup time? Explain hash collisions, load factor resizing, and worst-case complexity.',
    roles: ['Python Developer', 'Java Developer', 'Backend Developer', 'Full Stack Developer'],
    category: 'Data Structures and Algorithms',
    topic: 'DSA',
    difficulty: 'Beginner',
    keywords: ['hash function', 'collision', 'chaining', 'open addressing', 'load factor', 'resize', 'o(1)', 'o(n)'],
    expectedConcepts: [
      'hash maps key to bucket',
      'collision chaining or probing',
      'load factor triggers rehash',
      'O(1) average and O(n) worst case',
    ],
    sampleAnswer:
      'A hash table passes each key through a hash function modulo array capacity to compute a bucket index in O(1) expected time. Collisions—when distinct keys share a bucket—are handled via separate chaining (buckets/linked lists) or open addressing (probing). When the load factor exceeds a threshold (e.g., 0.75), the table doubles and rehashes entries. If all keys collide, operations degrade to O(n).',
    learningTip: 'Practice Two Sum, Group Anagrams, and Subarray Sum Equals K using hash maps.',
  },
  {
    id: 'dsa-02',
    title: 'BFS vs DFS Graph Traversal',
    prompt:
      'Compare Breadth-First Search (BFS) and Depth-First Search (DFS) across data structures, space complexity, and practical problem patterns.',
    roles: ['Java Developer', 'Python Developer', 'Backend Developer', 'Full Stack Developer'],
    category: 'Data Structures and Algorithms',
    topic: 'DSA',
    difficulty: 'Intermediate',
    keywords: ['bfs', 'dfs', 'queue', 'stack', 'recursion', 'shortest path', 'cycle', 'topological', 'visited'],
    expectedConcepts: [
      'BFS uses FIFO queue',
      'DFS uses stack or recursion',
      'shortest unweighted path with BFS',
      'topological sort and cycles with DFS',
      'visited tracking',
    ],
    sampleAnswer:
      'BFS traverses level by level using a FIFO queue and a visited set, guaranteeing the shortest path in unweighted graphs while potentially using O(V) queue space on wide graphs. DFS plunges down each branch using recursion or an explicit stack, making it natural for cycle detection, connected components, backtracking, and topological sorting.',
    learningTip: 'Always mark nodes visited when enqueuing in BFS to avoid duplicate queue entries.',
  },
  {
    id: 'dsa-03',
    title: 'Sliding Window & Two Pointers Pattern',
    prompt:
      'When can you replace an O(n²) brute-force loop with a Sliding Window or Two Pointers algorithm? Give an example of fixed vs variable window.',
    roles: ['Python Developer', 'Java Developer', 'Frontend Developer', 'Full Stack Developer'],
    category: 'Data Structures and Algorithms',
    topic: 'DSA',
    difficulty: 'Intermediate',
    keywords: ['sliding window', 'two pointers', 'contiguous', 'subarray', 'o(n)', 'expand', 'shrink'],
    expectedConcepts: [
      'contiguous subarray or substring',
      'left and right pointers',
      'monotonic expand and shrink',
      'linear O(n) time complexity',
    ],
    sampleAnswer:
      'Sliding Window applies to contiguous subarrays or substrings where expanding the right boundary and shrinking the left boundary maintains a valid invariant in O(n) time instead of checking all O(n²) pairs. A fixed window tracks metrics over k elements (e.g., max sum of size k), while a variable window expands until a constraint breaks and shrinks from the left (e.g., longest substring without repeating characters).',
    learningTip: 'Explain why each pointer moves at most n times, proving O(n) total work.',
  },
  {
    id: 'dsa-04',
    title: 'Dynamic Programming: Memoization vs Tabulation',
    prompt:
      'What properties make a problem suitable for Dynamic Programming? Compare top-down memoization with bottom-up tabulation.',
    roles: ['Java Developer', 'Python Developer', 'Backend Developer', 'Machine Learning Engineer'],
    category: 'Data Structures and Algorithms',
    topic: 'DSA',
    difficulty: 'Advanced',
    keywords: ['overlapping subproblems', 'optimal substructure', 'memoization', 'tabulation', 'dp', 'state transition'],
    expectedConcepts: [
      'overlapping subproblems',
      'optimal substructure',
      'top-down recursion + cache',
      'bottom-up iterative table',
      'space optimization',
    ],
    sampleAnswer:
      'Dynamic Programming solves problems exhibiting overlapping subproblems and optimal substructure. Top-down memoization writes recursive transitions and caches computed states, avoiding unused subproblems. Bottom-up tabulation fills a DP table iteratively from base cases, avoiding recursion stack overhead and often enabling 1D rolling-array space optimization.',
    learningTip: 'Always define the state meaning, recurrence relation, and base cases before coding.',
  },
  {
    id: 'dsa-05',
    title: 'Binary Search Beyond Sorted Arrays',
    prompt:
      'Explain Binary Search complexity and how "Binary Search on Answer" works on monotonic optimization problems.',
    roles: ['Python Developer', 'Java Developer', 'Full Stack Developer'],
    category: 'Data Structures and Algorithms',
    topic: 'DSA',
    difficulty: 'Intermediate',
    keywords: ['binary search', 'o(log n)', 'monotonic', 'mid', 'feasibility', 'search space'],
    expectedConcepts: [
      'halving search space O(log n)',
      'monotonic predicate condition',
      'mid boundary handling',
      'binary search on answer space',
    ],
    sampleAnswer:
      'Binary search halves a sorted or monotonic search interval on each comparison for O(log n) runtime. In "Binary Search on Answer" (such as minimum capacity to ship packages within D days), you binary search over the numeric answer range [min, max] and test feasibility with a greedy O(n) helper; monotonicity ensures every value above a feasible threshold is also feasible.',
    learningTip: 'Write mid = left + Math.floor((right - left) / 2) to avoid integer overflow.',
  },

  // ================= MACHINE LEARNING & DATA SCIENCE & AI =================
  {
    id: 'ml-01',
    title: 'Bias-Variance Tradeoff & Generalization',
    prompt:
      'Explain the bias-variance tradeoff in supervised machine learning. How do you diagnose underfitting vs overfitting from learning curves?',
    roles: ['Data Scientist', 'Machine Learning Engineer', 'AI Engineer', 'Data Analyst'],
    category: 'Machine Learning',
    topic: 'Machine Learning',
    difficulty: 'Beginner',
    keywords: ['bias', 'variance', 'underfitting', 'overfitting', 'complexity', 'validation', 'generalization'],
    expectedConcepts: [
      'high bias causes underfitting',
      'high variance causes overfitting',
      'train vs validation error gap',
      'regularization or more data',
    ],
    sampleAnswer:
      'Bias is error from overly rigid model assumptions, causing underfitting where both training and validation errors stay high. Variance is sensitivity to training set noise, causing overfitting where training error is very low but validation error is high. Learning curves reveal the gap: add features or model capacity for high bias, and apply regularization, pruning, or more training data for high variance.',
    learningTip: 'Be ready to discuss how ensemble bagging reduces variance while boosting reduces bias.',
  },
  {
    id: 'ml-02',
    title: 'Preventing Data Leakage in ML Pipelines',
    prompt:
      'What is data leakage, and how can preprocessing steps like scaling or imputation accidentally leak validation information into training?',
    roles: ['Data Scientist', 'Machine Learning Engineer', 'AI Engineer'],
    category: 'Machine Learning',
    topic: 'Machine Learning',
    difficulty: 'Intermediate',
    keywords: ['leakage', 'scaler', 'imputation', 'cross-validation', 'fit', 'transform', 'pipeline', 'target'],
    expectedConcepts: [
      'future or test info in training',
      'fit preprocessing on train fold only',
      'transform validation fold separately',
      'avoid post-outcome target features',
    ],
    sampleAnswer:
      'Data leakage happens when validation/test statistics or post-outcome target attributes influence model training, inflating offline accuracy that fails in production. Fitting a scaler or imputer on the full dataset before splitting leaks test distribution statistics. Always split first and fit preprocessing strictly inside each training fold (such as with a Scikit-learn Pipeline) before transforming validation folds.',
    learningTip: 'Also watch for temporal leakage in time-series datasets.',
  },
  {
    id: 'ml-03',
    title: 'Precision, Recall, F1 & Imbalanced Datasets',
    prompt:
      'Why can accuracy be deceptive on imbalanced datasets (e.g., fraud detection)? Compare precision, recall, F1-score, and PR-AUC.',
    roles: ['Data Scientist', 'Machine Learning Engineer', 'Data Analyst', 'AI Engineer'],
    category: 'Machine Learning',
    topic: 'Machine Learning',
    difficulty: 'Intermediate',
    keywords: ['imbalanced', 'precision', 'recall', 'f1', 'false positive', 'false negative', 'pr-auc', 'roc'],
    expectedConcepts: [
      'majority class accuracy trap',
      'precision controls false positives',
      'recall controls false negatives',
      'F1 harmonic mean',
      'PR-AUC for rare positive class',
    ],
    sampleAnswer:
      'If 99% of transactions are legitimate, predicting "not fraud" every time gives 99% accuracy with zero fraud caught. Precision measures true positives among predicted positives (minimizing false alarms), while recall measures true positives captured out of all actual positives (minimizing missed cases). F1 is their harmonic mean, and Precision-Recall AUC is more informative than ROC-AUC under extreme skew.',
    learningTip: 'Tie metric choice to business cost: missed cancer vs spam false positive.',
  },
  {
    id: 'ml-04',
    title: 'Random Forest vs Gradient Boosting',
    prompt:
      'Compare Random Forest and Gradient Boosted Decision Trees (XGBoost/LightGBM) in training mechanics, variance/bias, and hyperparameter tuning.',
    roles: ['Machine Learning Engineer', 'Data Scientist', 'AI Engineer'],
    category: 'Machine Learning',
    topic: 'Machine Learning',
    difficulty: 'Advanced',
    keywords: ['random forest', 'bagging', 'gradient boosting', 'residuals', 'sequential', 'parallel', 'learning rate'],
    expectedConcepts: [
      'bagging independent parallel trees',
      'boosting sequential residual fitting',
      'Random Forest reduces variance',
      'Boosting reduces bias',
      'learning rate and depth tuning',
    ],
    sampleAnswer:
      'Random Forest uses bagging: it builds deep trees independently in parallel on bootstrap samples with random feature subsets and averages predictions to cut variance. Gradient Boosting builds shallow trees sequentially, where each tree fits residual gradients of the prior ensemble to reduce bias. Boosting often wins on tabular accuracy but requires careful tuning of learning rate, max depth, and early stopping to prevent overfitting.',
    learningTip: 'Mention feature subsampling and why trees are invariant to monotonic scaling.',
  },
  {
    id: 'ml-05',
    title: 'Exploratory Data Analysis & Outliers',
    prompt:
      'Walk through your Exploratory Data Analysis (EDA) checklist for an unfamiliar tabular dataset, including missing values and outliers.',
    roles: ['Data Analyst', 'Data Scientist', 'Machine Learning Engineer'],
    category: 'Technical',
    topic: 'Data Science',
    difficulty: 'Beginner',
    keywords: ['eda', 'missing', 'imputation', 'outlier', 'iqr', 'distribution', 'correlation', 'duplicates'],
    expectedConcepts: [
      'schema types and duplicates check',
      'missingness pattern analysis',
      'distribution and skewness',
      'IQR or domain outlier review',
    ],
    sampleAnswer:
      'Start by checking row/column counts, data types, duplicate IDs, and summary quantiles. Inspect missing value ratios and whether missingness is random or informative before choosing deletion, median/mode imputation, or missing-indicator flags. Plot univariate distributions and feature-target correlations, and review extreme values via IQR or domain rules rather than blindly deleting valid extreme observations.',
    learningTip: 'Never drop outliers without checking whether they represent the key phenomenon (e.g., fraud).',
  },
  {
    id: 'ml-06',
    title: 'A/B Testing, p-values & Statistical Power',
    prompt:
      'How do you design a reliable product A/B test, and how do you explain p-value vs statistical power vs practical significance?',
    roles: ['Data Analyst', 'Data Scientist'],
    category: 'Technical',
    topic: 'Data Science',
    difficulty: 'Intermediate',
    keywords: ['a/b test', 'p-value', 'null hypothesis', 'power', 'sample size', 'randomization', 'mde'],
    expectedConcepts: [
      'null hypothesis and primary metric',
      'sample size calculation upfront',
      'random assignment avoids bias',
      'p-value probability under null',
      'practical business impact',
    ],
    sampleAnswer:
      'Before running an A/B test, define a single primary metric, minimum detectable effect (MDE), significance threshold (alpha = 0.05), and statistical power (typically 80%) to compute required sample size and prevent peeking. Randomly assign users into control and variant. The p-value is the probability of observing a difference at least as extreme if the null hypothesis were true; always pair statistical significance with practical ROI.',
    learningTip: 'Mention novelty effects and Sample Ratio Mismatch (SRM) sanity checks.',
  },
  {
    id: 'ai-01',
    title: 'RAG Architecture & Chunking Trade-offs',
    prompt:
      'Explain Retrieval-Augmented Generation (RAG). How do chunk size, overlap, embeddings, and reranking affect answer quality?',
    roles: ['AI Engineer', 'Machine Learning Engineer', 'Python Developer'],
    category: 'Machine Learning',
    topic: 'AI Engineering',
    difficulty: 'Intermediate',
    keywords: ['rag', 'embeddings', 'vector', 'chunk', 'overlap', 'retrieval', 'hallucination', 'rerank'],
    expectedConcepts: [
      'grounds LLM in external context',
      'chunk size vs context precision',
      'overlap preserves boundary meaning',
      'semantic vector similarity + reranking',
    ],
    sampleAnswer:
      'RAG retrieves relevant external documents at query time and injects them into the LLM prompt to reduce hallucinations and surface fresh private knowledge. Small chunks improve retrieval precision but may lose surrounding context, while overly large chunks dilute embedding focus; adding 10–20% overlap preserves boundary sentences. Pairing vector + keyword hybrid search with a cross-encoder reranker significantly boosts top-k relevance.',
    learningTip: 'Evaluate retrieval recall@k separately from final generation faithfulness.',
  },
  {
    id: 'ai-02',
    title: 'Evaluating LLM & Prompt Systems',
    prompt:
      'How do you systematically evaluate an AI/LLM feature before shipping changes, and how do you mitigate prompt injection or latency issues?',
    roles: ['AI Engineer', 'Machine Learning Engineer', 'Full Stack Developer'],
    category: 'Technical',
    topic: 'AI Engineering',
    difficulty: 'Advanced',
    keywords: ['evaluation', 'golden dataset', 'latency', 'streaming', 'prompt injection', 'guardrails', 'structured output'],
    expectedConcepts: [
      'curated golden test dataset',
      'automated rubric or LLM-as-judge',
      'strict schema validation',
      'prompt injection separation',
      'streaming and caching for latency',
    ],
    sampleAnswer:
      'Build a versioned golden evaluation dataset covering typical, edge, and adversarial cases, and score outputs using deterministic checks (JSON schema validity, regex/unit tests) alongside rubric-based judges. Mitigate prompt injection by separating untrusted user text from system instructions and restricting tool permissions. Improve perceived latency via token streaming, prompt caching, and routing simpler tasks to smaller models.',
    learningTip: 'Track cost per request, p95 latency, and regression pass rate across prompt versions.',
  },

  // ================= HR & BEHAVIORAL =================
  {
    id: 'hr-01',
    title: 'STAR Method: Challenging Technical Bug',
    prompt:
      'Tell me about a difficult technical bug or project blocker you faced. How did you diagnose the root cause and resolve it?',
    roles: [
      'Python Developer',
      'Java Developer',
      'Frontend Developer',
      'Backend Developer',
      'Full Stack Developer',
      'Data Analyst',
      'Data Scientist',
      'Machine Learning Engineer',
      'AI Engineer',
    ],
    category: 'HR Interview',
    topic: 'HR',
    difficulty: 'Beginner',
    keywords: ['situation', 'task', 'action', 'result', 'root cause', 'reproduce', 'impact', 'learned'],
    expectedConcepts: [
      'Situation and context',
      'Action taken to diagnose',
      'root cause fix',
      'measurable Result',
      'lesson or prevention',
    ],
    sampleAnswer:
      'Use the STAR framework: briefly set the Situation and Task, describe the specific Actions you took (reproducing reliably, inspecting logs/metrics, narrowing hypotheses, implementing a clean fix and tests), and finish with a concrete Result (such as cutting error rate or restoring SLA) plus what you changed to prevent future regressions.',
    learningTip: 'Keep Situation/Task under 25% of your answer and spend most time on Actions and Results.',
  },
  {
    id: 'hr-02',
    title: 'Communicating Technical Trade-offs',
    prompt:
      'Describe a time you had to explain a complex technical limitation or trade-off to a non-technical stakeholder. How did you align on a decision?',
    roles: [
      'Data Analyst',
      'Data Scientist',
      'Full Stack Developer',
      'Frontend Developer',
      'Backend Developer',
      'AI Engineer',
    ],
    category: 'HR Interview',
    topic: 'HR',
    difficulty: 'Intermediate',
    keywords: ['stakeholder', 'trade-off', 'business impact', 'options', 'timeline', 'clarity', 'alignment'],
    expectedConcepts: [
      'translate jargon to business impact',
      'present clear options and risks',
      'listen to constraints',
      'aligned recommendation',
    ],
    sampleAnswer:
      'Focus on translating technical constraints into business outcomes—timeline, user experience, cost, or accuracy risk—without jargon. Lay out two or three clear options with pros and cons, state your recommended path, and confirm alignment on next steps and milestones.',
    learningTip: 'Prepare one concrete example from a project where scope, quality, and deadline collided.',
  },
  {
    id: 'hr-03',
    title: 'Handling Code Review or Constructive Feedback',
    prompt:
      'How do you respond when a teammate strongly disagrees with your architecture or leaves critical feedback on your pull request?',
    roles: [
      'Python Developer',
      'Java Developer',
      'Frontend Developer',
      'Backend Developer',
      'Full Stack Developer',
      'Machine Learning Engineer',
    ],
    category: 'HR Interview',
    topic: 'HR',
    difficulty: 'Beginner',
    keywords: ['feedback', 'code review', 'objective', 'curiosity', 'trade-offs', 'team', 'collaborate'],
    expectedConcepts: [
      'separate ego from code',
      'seek to understand rationale',
      'evaluate objective trade-offs',
      'collaborative resolution',
    ],
    sampleAnswer:
      'Treat code reviews as shared ownership rather than personal criticism. Ask clarifying questions to understand the reviewer’s concern (readability, edge cases, scalability), share your reasoning calmly with concrete examples or benchmarks, and agree on the approach that best serves maintainability and team standards.',
    learningTip: 'Show openness to learning while demonstrating sound engineering judgment.',
  },
  {
    id: 'hr-04',
    title: 'Prioritizing Under Tight Deadlines',
    prompt:
      'When you are assigned multiple urgent tasks or bugs before a release, how do you prioritize and communicate progress?',
    roles: [
      'Python Developer',
      'Java Developer',
      'Frontend Developer',
      'Backend Developer',
      'Full Stack Developer',
      'Data Analyst',
      'Data Scientist',
      'Machine Learning Engineer',
      'AI Engineer',
    ],
    category: 'HR Interview',
    topic: 'HR',
    difficulty: 'Intermediate',
    keywords: ['prioritize', 'impact', 'urgency', 'dependencies', 'communicate', 'mvp', 'scope'],
    expectedConcepts: [
      'assess user/business impact',
      'identify blockers and dependencies',
      'proactive stakeholder updates',
      'focused incremental delivery',
    ],
    sampleAnswer:
      'Triage tasks by user severity, release blockers, and dependencies rather than tackling whichever arrived last. Break critical items into shippable slices, communicate realistic ETAs early if scope trade-offs are needed, and keep stakeholders updated as milestones complete.',
    learningTip: 'Mention specific habits like breaking work down and flagging blockers early.',
  },
];

export function selectInterviewQuestions(config: InterviewConfig): Question[] {
  const { jobRole, difficulty, category, numQuestions } = config;

  const matchesCategory = (q: Question) => {
    if (category === 'Technical') return true;
    return q.category === category;
  };

  // Tiered deterministic priority + slight deterministic spread so role/category/difficulty match best
  const tier1 = QUESTION_BANK.filter(
    (q) => q.roles.includes(jobRole) && matchesCategory(q) && q.difficulty === difficulty
  );
  const tier2 = QUESTION_BANK.filter(
    (q) => !tier1.includes(q) && q.roles.includes(jobRole) && matchesCategory(q)
  );
  const tier3 = QUESTION_BANK.filter(
    (q) => !tier1.includes(q) && !tier2.includes(q) && (matchesCategory(q) || q.roles.includes(jobRole))
  );
  const tier4 = QUESTION_BANK.filter(
    (q) => !tier1.includes(q) && !tier2.includes(q) && !tier3.includes(q)
  );

  return [...tier1, ...tier2, ...tier3, ...tier4].slice(0, numQuestions);
}
