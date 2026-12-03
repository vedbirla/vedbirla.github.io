/**
 * ─────────────────────────────────────────────────────────────
 *  The one file to edit for most of the text on the site.
 *  Research, projects, blog posts and sidequests live in
 *  src/content/ as markdown instead.
 *
 *  Strings marked "HTML ok" can use <span class="highlight">
 *  (marker effect) or <span class="todo"> (visible placeholder).
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Vedant Birla',
  description:
    'Physics and applied math at UC Berkeley. Lattice QCD, tensor networks, and too many hobbies.',
  url: 'https://vedbirla.github.io',
  email: 'vedbirla@gmail.com',
  cv: '/files/resume.pdf', // the 1-page resume, linked as "Resume"; lives in public/files/
  // Optional full CV: linked as "Full CV" on the Resume page ONLY IF this file exists at build time.
  // Off now (no file). To turn on: copy the PDF to public/files/resume-full.pdf and rebuild. See REMOVING-DOCUMENTS.md.
  cvFull: '/files/resume-full.pdf',
  photo: '/images/profile.jpeg', // lives in public/images/
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/vedbirla' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/vedant-birla' },
  { label: 'Instagram', href: 'https://www.instagram.com/vedant_birla3' },
];

export const nav = [
  { label: 'Research', href: '/research' },
  { label: 'Projects', href: '/projects' },
  { label: 'Sidequests', href: '/sidequests' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Resume', href: '/resume' },
];

/* ───────── Home ───────── */

export const hero = {
  eyebrow: 'physics + applied math @ uc berkeley',
  greeting: "hi, i'm vedant!",
  // HTML ok
  tagline:
    'I work on <span class="highlight">lattice QCD</span> and <span class="highlight">tensor-network simulations</span>, and I\'m helping build a quantum gyroscope meant to fly on a CubeSat. When I\'m not doing that, I\'m probably dancing, climbing, or off on a sidequest.',
  actions: [
    { label: 'Email me', href: `mailto:${site.email}`, primary: true },
    { label: 'Resume', href: '/resume' },
    { label: 'GitHub', href: 'https://github.com/vedbirla' },
  ],
};

export const now = {
  updated: 'Dec 2026',
  items: [
    'Tuning SU(3) flavor-symmetric MDWF ensembles on Perlmutter with the CoSMoN collaboration at LBL',
    'Exploring real-time scattering estimators on Ising spin chains with the Berkeley Lattice QCD group',
    "Building an NV-diamond quantum gyroscope for STAC's QubeSAT",
    "Leading STAC's ideation team on what we build next",
    'Graduating May 2027 and looking for research / R&D roles in physics, starting summer or fall 2027',
  ],
};

/* ───────── Page intros ───────── */

export const pages = {
  research: {
    title: 'Research',
    // HTML ok
    intro:
    "Research projects I've done or am doing, mostly in the field of Lattice Quantum Chromodynamics (LQCD) or Nuclear Theory.",
  },
  projects: {
    title: 'Projects',
    intro: 'Experiments, spacecraft parts, and software, often done with other people.',
  },
  sidequests: {
    title: 'Sidequests',
    intro: "What I do when I'm not doing physics.",
  },
  blog: {
    title: 'Blog',
    // HTML ok
    intro:
      'My ramblings and thoughts.',
  },
};

// Sections on the projects page, in order. Match these to `group:` in project frontmatter.
export const projectGroups = ['Physics', 'Engineering', 'Software'];

/* ───────── About ───────── */

export const about = {
  // Each string is a paragraph. HTML ok.
  bio: [
    "I'm a fourth-year at UC Berkeley studying physics and applied math. These days that mostly means lattice QCD and tensor-network methods: big simulations of very small things.",
    "I've always been the student who gets stuck on the one step a lecture skipped. That habit has sent me down a lot of rabbit holes, from reading ahead into the complex plane in high school to trying to learn QCD early on in my college career.",
    'Outside of physics I dance with AFX, climb, play guitar, and go on as many sidequests as my schedule allows.',
  ],

  education: [
    {
      name: 'UC Berkeley',
      when: '2023 – May 2027',
      detail: 'B.A. Physics and B.A. Applied Mathematics · Undergraduate scholarship recipient',
      notes: [
        'Coursework: quantum mechanics, electromagnetism, statistical mechanics, solid state physics, group theory, abstract linear algebra, probability theory, data structures, instrumental laboratory',
        'Society of Physics Students, AFX Dance',
      ],
    },
    {
      name: 'Study abroad, Bordeaux',
      when: 'Jan – May 2026',
      detail: 'A semester in France, plus independent travel around Europe',
      notes: [],
    },
    {
      name: 'California High School',
      when: '2021 – 2023',
      detail: '',
      notes: [
        'Started the Astronomy Club',
        'Pole vaulter on the track and field team',
        'Took community college classes alongside high school',
      ],
    },
    {
      name: 'American High School',
      when: '2019 – 2021',
      detail: '',
      notes: ['Debate team and Physics Club', 'Where the idea for ECDE Foundation started'],
    },
  ],

  leadership: [
    {
      name: 'STAC Ideation Team',
      role: 'Project lead',
      when: 'Aug 2026 – now',
      text: "Scoping Space Technology at Cal's next big engineering project, from idea through design, funding, and partnering with space tech companies.",
    },
    {
      name: 'ECDE Foundation',
      role: 'COO, previously CTO',
      when: '2019 – 2024',
      text: 'A 501(c)(3) funding education at underprivileged schools internationally. Led a team of 25, ran 5 fundraising campaigns, and built the web portal.',
    },
    {
      name: 'Stanford Blood Center drive',
      role: 'Organizer',
      when: '2023',
      text: 'Organized, fundraised for, and ran a blood drive during a regional blood shortage.',
    },
    {
      name: 'Private tutoring',
      role: 'Math and physics tutor',
      when: '2021 – now',
      text: 'Elementary through college-level math and physics, plus SAT/ACT prep and college advising.',
      href: '/tutoring',
    },
  ],

  // HTML ok. Set to '' to hide.
  alsoNote:
    'Also: customer service at Calphin Swim Academy, GAP, and Cold Stone Creamery, which taught me more about patience than any lab has.',

  skills: [
    { group: 'Languages', items: ['Python (NumPy, SciPy, pandas)', 'Julia', 'C++', 'Java', 'JavaScript', 'Bash', 'HTML/CSS'] },
    { group: 'Physics and math', items: ['ITensor / ITensorMPS', 'DMRG, TEBD, TDVP', 'QuantumClifford', 'Mathematica', 'MATLAB', 'LaTeX'] },
    { group: 'Engineering', items: ['SolidWorks', 'Fusion 360', 'Arduino', 'Raspberry Pi', 'Oscilloscopes', 'Multimeters', 'Soldering and machining'] },
    { group: 'Dev and infra', items: ['Linux', 'Git', 'Docker', 'Ansible', 'PostgreSQL', 'HPC (Perlmutter)', 'Astro'] },
    { group: 'Spoken', items: ['English', 'Hindi', 'French'] },
  ],

  honors: [
    { name: 'Eagle Scout', text: 'Scouts BSA, Troop 269' },
    { name: 'Gold Presidential Service Award', text: '300+ hours of volunteer service' },
  ],

  hobbies: [
    { emoji: '🕺', label: 'Dance (AFX)' },
    { emoji: '🧗', label: 'Climbing' },
    { emoji: '🎸', label: 'Guitar and Logic Pro' },
    { emoji: '🥾', label: 'Hiking' },
    { emoji: '🔭', label: 'Stargazing' },
    { emoji: '✈️', label: 'Travel' },
    { emoji: '📚', label: 'Reading' },
    { emoji: '🛹', label: 'Surfskating' },
    { emoji: '🍳', label: 'Cooking' },
    { emoji: '♟️', label: 'Chess' },
    { emoji: '🏅', label: 'Pole vault' },
  ],
};