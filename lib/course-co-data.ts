// VTU-style Course Outcome (CO) definitions and CO-PO mapping matrices

export interface CODefinition {
  code: string;
  description: string;
  bloomLevel: string;
}

export interface COPOMapping {
  co: string;
  po1: number; po2: number; po3: number; po4: number; po5: number;
  po6: number; po7: number; po8: number; po9: number; po10: number;
  po11: number; po12: number;
  pso1: number; pso2: number;
}

export interface CourseCODetail {
  courseCode: string;
  cos: CODefinition[];
  mapping: COPOMapping[];
}

export const programOutcomes: { code: string; description: string }[] = [
  { code: 'PO1', description: 'Engineering Knowledge: Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.' },
  { code: 'PO2', description: 'Problem Analysis: Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using first principles of mathematics, natural sciences, and engineering sciences.' },
  { code: 'PO3', description: 'Design/Development of Solutions: Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for the public health and safety, and the cultural, societal, and environmental considerations.' },
  { code: 'PO4', description: 'Conduct Investigations of Complex Problems: Use research-based knowledge and research methods including design of experiments, analysis and interpretation of data, and synthesis of the information to provide valid conclusions.' },
  { code: 'PO5', description: 'Modern Tool Usage: Create, select, and apply appropriate techniques, resources, and modern engineering and IT tools including prediction and modeling to complex engineering activities with an understanding of the limitations.' },
  { code: 'PO6', description: 'The Engineer and Society: Apply reasoning informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice.' },
  { code: 'PO7', description: 'Environment and Sustainability: Understand the impact of the professional engineering solutions in societal and environmental contexts, and demonstrate the knowledge of, and need for sustainable development.' },
  { code: 'PO8', description: 'Ethics: Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.' },
  { code: 'PO9', description: 'Individual and Team Work: Function effectively as an individual, and as a member or leader in diverse teams, and in multidisciplinary settings.' },
  { code: 'PO10', description: 'Communication: Communicate effectively on complex engineering activities with the engineering community and with society at large, such as, being able to comprehend and write effective reports and design documentation, make effective presentations, and give and receive clear instructions.' },
  { code: 'PO11', description: 'Project Management and Finance: Demonstrate knowledge and understanding of the engineering and management principles and apply these to one\'s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.' },
  { code: 'PO12', description: 'Life-long Learning: Recognize the need for, and have the preparation and ability to engage in independent and life-long learning in the broadest context of technological change.' },
];

export const programSpecificOutcomes: { code: string; description: string }[] = [
  { code: 'PSO1', description: 'Professional Skills: The ability to understand, analyze and develop computer programs in the areas related to algorithms, system software, multimedia, web design, big data analytics, and networking for efficient design of computer-based systems of varying complexity.' },
  { code: 'PSO2', description: 'Software Systems Development: The ability to comprehend the evolutionary changes in computing, apply standard practices and strategies in software project development using open-ended programming environments to deliver a quality product.' },
];

const S = 3;
const M = 2;
const L = 1;
const N = 0;

const courseCOData: Record<string, CourseCODetail> = {
  '18MAT11': {
    courseCode: '18MAT11',
    cos: [
      { code: 'CO1', description: 'Apply the concepts of vectors, matrices, and linear algebra to solve systems of linear equations.', bloomLevel: 'Apply' },
      { code: 'CO2', description: 'Determine the eigenvalues and eigenvectors of a matrix and apply them to engineering problems.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Apply differential and integral calculus to solve engineering problems involving rates of change.', bloomLevel: 'Apply' },
      { code: 'CO4', description: 'Evaluate improper integrals and apply convergence tests to infinite series.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: N, po6: N, po7: N, po8: N, po9: N, po10: L, po11: N, po12: L, pso1: N, pso2: N },
      { co: 'CO2', po1: S, po2: S, po3: M, po4: M, po5: L, po6: N, po7: N, po8: N, po9: N, po10: L, po11: N, po12: L, pso1: N, pso2: N },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: M, po5: L, po6: N, po7: N, po8: N, po9: N, po10: L, po11: N, po12: M, pso1: N, pso2: N },
      { co: 'CO4', po1: S, po2: M, po3: M, po4: S, po5: L, po6: N, po7: N, po8: N, po9: N, po10: L, po11: N, po12: M, pso1: N, pso2: N },
    ],
  },
  '18CPC26': {
    courseCode: '18CPC26',
    cos: [
      { code: 'CO1', description: 'Understand the concepts of linear and non-linear data structures and their applications.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply stack, queue, and linked list operations to solve computational problems.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Implement tree and graph data structures for searching, sorting, and traversal algorithms.', bloomLevel: 'Apply' },
      { code: 'CO4', description: 'Analyze the time and space complexity of algorithms using asymptotic notation.', bloomLevel: 'Analyze' },
      { code: 'CO5', description: 'Design efficient algorithms for real-world problems using appropriate data structures.', bloomLevel: 'Design' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: M, po4: S, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: S, pso1: S, pso2: M },
      { co: 'CO5', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS32': {
    courseCode: '18CS32',
    cos: [
      { code: 'CO1', description: 'Understand the concepts of digital logic design, number systems, and Boolean algebra.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Design combinational logic circuits using gates, decoders, and multiplexers.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze sequential logic circuits including flip-flops, counters, and registers.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Design and implement finite state machines for digital system design.', bloomLevel: 'Design' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: N, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: M, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: M, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS33': {
    courseCode: '18CS33',
    cos: [
      { code: 'CO1', description: 'Understand the basic structure and operation of a digital computer system.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Analyze the datapath and control unit design of a processor.', bloomLevel: 'Analyze' },
      { code: 'CO3', description: 'Understand memory organization, addressing modes, and I/O mechanisms.', bloomLevel: 'Understand' },
      { code: 'CO4', description: 'Evaluate pipelining, instruction-level parallelism, and performance enhancement techniques.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: N, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: M, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: M, po3: M, po4: M, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS34': {
    courseCode: '18CS34',
    cos: [
      { code: 'CO1', description: 'Understand the software development life cycle and software engineering principles.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply requirement gathering and analysis techniques for software projects.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Design software systems using UML diagrams and design patterns.', bloomLevel: 'Design' },
      { code: 'CO4', description: 'Evaluate software testing strategies and quality assurance methods.', bloomLevel: 'Evaluate' },
      { code: 'CO5', description: 'Apply project management principles for software development projects.', bloomLevel: 'Apply' },
    ],
    mapping: [
      { co: 'CO1', po1: M, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: L, po9: N, po10: M, po11: M, po12: M, pso1: M, pso2: S },
      { co: 'CO2', po1: M, po2: S, po3: S, po4: M, po5: S, po6: L, po7: N, po8: L, po9: L, po10: S, po11: M, po12: M, pso1: M, pso2: S },
      { co: 'CO3', po1: M, po2: M, po3: S, po4: M, po5: S, po6: L, po7: N, po8: L, po9: M, po10: S, po11: M, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: M, po2: S, po3: M, po4: S, po5: S, po6: L, po7: N, po8: M, po9: M, po10: S, po11: M, po12: M, pso1: S, pso2: S },
      { co: 'CO5', po1: L, po2: M, po3: M, po4: L, po5: M, po6: L, po7: N, po8: L, po9: S, po10: S, po11: S, po12: M, pso1: M, pso2: S },
    ],
  },
  '18CS35': {
    courseCode: '18CS35',
    cos: [
      { code: 'CO1', description: 'Understand the principles of object-oriented programming using Java.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply Java language constructs, classes, and inheritance to develop programs.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Implement exception handling, multithreading, and GUI applications in Java.', bloomLevel: 'Apply' },
      { code: 'CO4', description: 'Develop Java applications using collections, generics, and I/O streams.', bloomLevel: 'Design' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS42': {
    courseCode: '18CS42',
    cos: [
      { code: 'CO1', description: 'Understand the fundamental algorithm design techniques: greedy, divide-and-conquer, and dynamic programming.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Analyze the correctness and complexity of algorithms using asymptotic analysis.', bloomLevel: 'Analyze' },
      { code: 'CO3', description: 'Apply graph algorithms, network flow, and string matching techniques to solve problems.', bloomLevel: 'Apply' },
      { code: 'CO4', description: 'Design efficient algorithms for NP-hard problems using approximation and heuristic methods.', bloomLevel: 'Design' },
      { code: 'CO5', description: 'Evaluate and compare algorithmic solutions for complex computational problems.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: S, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
      { co: 'CO5', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS43': {
    courseCode: '18CS43',
    cos: [
      { code: 'CO1', description: 'Understand the fundamental concepts of operating systems, processes, and scheduling.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Analyze process management, threads, and CPU scheduling algorithms.', bloomLevel: 'Analyze' },
      { code: 'CO3', description: 'Apply memory management, virtual memory, and page replacement techniques.', bloomLevel: 'Apply' },
      { code: 'CO4', description: 'Evaluate file system implementation, I/O management, and deadlock handling strategies.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: M, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS44': {
    courseCode: '18CS44',
    cos: [
      { code: 'CO1', description: 'Understand the concepts of database systems, data models, and database architecture.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply SQL for data definition, manipulation, and querying in relational databases.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Design normalized databases using ER modeling and functional dependency analysis.', bloomLevel: 'Design' },
      { code: 'CO4', description: 'Evaluate transaction management, concurrency control, and recovery techniques.', bloomLevel: 'Evaluate' },
      { code: 'CO5', description: 'Apply database security, indexing, and query optimization techniques.', bloomLevel: 'Apply' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: M, pso1: S, pso2: S },
      { co: 'CO5', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS51': {
    courseCode: '18CS51',
    cos: [
      { code: 'CO1', description: 'Understand the fundamentals of computer networks, OSI, and TCP/IP models.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Analyze data link layer protocols, error detection, and MAC protocols.', bloomLevel: 'Analyze' },
      { code: 'CO3', description: 'Apply network layer routing algorithms and IP addressing schemes.', bloomLevel: 'Apply' },
      { code: 'CO4', description: 'Evaluate transport layer protocols, congestion control, and quality of service.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: M, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS52': {
    courseCode: '18CS52',
    cos: [
      { code: 'CO1', description: 'Understand the fundamentals of formal languages, automata theory, and grammars.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply finite automata, regular expressions, and context-free grammars for pattern matching.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze pushdown automata and Turing machines for language recognition.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Evaluate decidability, computability, and complexity classes (P, NP, NP-complete).', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: N, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: M, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: M, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: S, pso1: S, pso2: M },
      { co: 'CO4', po1: S, po2: S, po3: M, po4: S, po5: L, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: S, pso1: S, pso2: M },
    ],
  },
  '18CS53': {
    courseCode: '18CS53',
    cos: [
      { code: 'CO1', description: 'Understand the phases of a compiler and the role of each phase in translation.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply lexical analysis and parsing techniques (top-down and bottom-up parsers).', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze syntax-directed translation, semantic analysis, and intermediate code generation.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Evaluate code optimization techniques and code generation strategies.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS61': {
    courseCode: '18CS61',
    cos: [
      { code: 'CO1', description: 'Understand the principles of software testing and testing process models.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply white-box and black-box testing techniques for software verification.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze test case design, test coverage, and test adequacy criteria.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Evaluate automated testing tools, regression testing, and test management strategies.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: M, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: L, po9: N, po10: M, po11: M, po12: M, pso1: M, pso2: S },
      { co: 'CO2', po1: M, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: L, po10: S, po11: M, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: M, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: S, po11: M, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: M, po2: M, po3: S, po4: S, po5: S, po6: L, po7: N, po8: M, po9: M, po10: S, po11: S, po12: M, pso1: S, pso2: S },
    ],
  },
  '18CS64': {
    courseCode: '18CS64',
    cos: [
      { code: 'CO1', description: 'Understand the fundamentals of cloud computing, service models, and deployment models.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply virtualization techniques and containerization for cloud infrastructure.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze cloud storage, data management, and resource allocation strategies.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Evaluate cloud security, privacy, and service-level agreements for cloud applications.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: S, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: S, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS651': {
    courseCode: '18CS651',
    cos: [
      { code: 'CO1', description: 'Understand the concepts of machine learning, learning types, and model evaluation.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply supervised learning algorithms: linear regression, logistic regression, and decision trees.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze unsupervised learning: clustering, dimensionality reduction, and association rules.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Evaluate neural networks, support vector machines, and ensemble methods for classification.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: S, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS71': {
    courseCode: '18CS71',
    cos: [
      { code: 'CO1', description: 'Understand the fundamentals of computer graphics, display devices, and output primitives.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply 2D and 3D geometric transformations, clipping, and viewing transformations.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze visible surface detection methods and illumination models.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Implement graphics algorithms for rendering, shading, and visualization applications.', bloomLevel: 'Design' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS72': {
    courseCode: '18CS72',
    cos: [
      { code: 'CO1', description: 'Understand the concepts of artificial intelligence, intelligent agents, and search strategies.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply heuristic search, A* algorithm, and game playing techniques (minimax, alpha-beta).', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze knowledge representation, reasoning, and inference methods in AI.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Evaluate planning, natural language processing, and machine learning approaches in AI.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: S, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CS81': {
    courseCode: '18CS81',
    cos: [
      { code: 'CO1', description: 'Understand the fundamentals of IoT architecture, protocols, and communication models.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Apply IoT sensors, actuators, and communication technologies (WiFi, Bluetooth, Zigbee).', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Analyze IoT data management, cloud integration, and edge computing.', bloomLevel: 'Analyze' },
      { code: 'CO4', description: 'Design and evaluate IoT applications for smart cities, healthcare, and industrial automation.', bloomLevel: 'Design' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: S, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: L, po8: N, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
  },
  '18CSP84': {
    courseCode: '18CSP84',
    cos: [
      { code: 'CO1', description: 'Identify a real-world engineering problem and formulate a project scope with objectives.', bloomLevel: 'Understand' },
      { code: 'CO2', description: 'Conduct literature survey and apply appropriate technologies to design a solution.', bloomLevel: 'Apply' },
      { code: 'CO3', description: 'Implement and test the project prototype/system with validation.', bloomLevel: 'Design' },
      { code: 'CO4', description: 'Analyze results, evaluate performance, and compare with existing solutions.', bloomLevel: 'Analyze' },
      { code: 'CO5', description: 'Demonstrate project management, teamwork, and effective communication of results.', bloomLevel: 'Evaluate' },
    ],
    mapping: [
      { co: 'CO1', po1: S, po2: S, po3: S, po4: M, po5: M, po6: L, po7: L, po8: L, po9: S, po10: S, po11: S, po12: M, pso1: S, pso2: S },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: L, po8: L, po9: S, po10: S, po11: S, po12: M, pso1: S, pso2: S },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: L, po8: M, po9: S, po10: S, po11: S, po12: M, pso1: S, pso2: S },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: L, po8: M, po9: S, po10: S, po11: S, po12: M, pso1: S, pso2: S },
      { co: 'CO5', po1: M, po2: M, po3: S, po4: M, po5: S, po6: M, po7: L, po8: S, po9: S, po10: S, po11: S, po12: S, pso1: S, pso2: S },
    ],
  },
};

function generateCODefinitions(courseCode: string, courseName: string, coCount: number): CODefinition[] {
  const templates = [
    { desc: `Understand the fundamental concepts and principles of ${courseName}.`, bloom: 'Understand' },
    { desc: `Apply the concepts of ${courseName} to solve engineering problems.`, bloom: 'Apply' },
    { desc: `Analyze and evaluate systems and techniques related to ${courseName}.`, bloom: 'Analyze' },
    { desc: `Design and implement solutions using ${courseName} methodologies.`, bloom: 'Design' },
    { desc: `Evaluate and compare different approaches in ${courseName} for real-world applications.`, bloom: 'Evaluate' },
    { desc: `Create innovative solutions applying ${courseName} concepts to complex scenarios.`, bloom: 'Create' },
  ];
  void courseCode;
  const cos: CODefinition[] = [];
  for (let i = 0; i < coCount && i < templates.length; i++) {
    cos.push({ code: `CO${i + 1}`, description: templates[i].desc, bloomLevel: templates[i].bloom });
  }
  return cos;
}

function generateMapping(coCount: number): COPOMapping[] {
  const patterns: Record<number, COPOMapping[]> = {
    2: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: S },
    ],
    3: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
    4: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
    5: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO5', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
    ],
    6: [
      { co: 'CO1', po1: S, po2: S, po3: M, po4: L, po5: M, po6: N, po7: N, po8: N, po9: N, po10: M, po11: N, po12: M, pso1: S, pso2: L },
      { co: 'CO2', po1: S, po2: S, po3: S, po4: M, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO3', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO4', po1: S, po2: S, po3: S, po4: S, po5: S, po6: N, po7: N, po8: N, po9: L, po10: M, po11: N, po12: M, pso1: S, pso2: M },
      { co: 'CO5', po1: S, po2: S, po3: S, po4: S, po5: S, po6: L, po7: N, po8: L, po9: M, po10: M, po11: L, po12: S, pso1: S, pso2: S },
      { co: 'CO6', po1: S, po2: M, po3: S, po4: S, po5: S, po6: L, po7: L, po8: M, po9: M, po10: S, po11: M, po12: S, pso1: S, pso2: S },
    ],
  };
  return patterns[coCount] ?? patterns[4];
}

export function getCourseCODetails(
  courseCode: string,
  courseName: string,
  coCount: number,
  branch: string = 'cse'
): CourseCODetail {
  void branch;
  if (courseCOData[courseCode]) {
    return courseCOData[courseCode];
  }
  const safeCount = Math.max(2, Math.min(coCount, 6));
  return {
    courseCode,
    cos: generateCODefinitions(courseCode, courseName, safeCount),
    mapping: generateMapping(safeCount),
  };
}

export const mappingStrengthLabels: Record<number, { label: string; className: string }> = {
  0: { label: '-', className: 'text-muted-foreground/40' },
  1: { label: '1', className: 'text-blue-600 font-semibold' },
  2: { label: '2', className: 'text-amber-600 font-semibold' },
  3: { label: '3', className: 'text-green-600 font-semibold' },
};
