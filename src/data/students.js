// Official student profile data for REACT STUDIO — Ulsan College (2026)

export const COURSE_INFO = {
  projectName: "REACT STUDIO",
  tagline: "From Classroom Concepts to Interactive Experiences.",
  college: "Ulsan College",
  major: "Information Technology",
  course: "React Programming",
  year: 2026,
};

export const STUDENTS = [
  {
    id: "2530108",
    name: "Mainali Utsab",
    initials: "MU",
    role: "Lead Frontend & CineScope Architecture",
    accentColor: "#22d3ee",
    secondaryColor: "#0284c7",
    college: "Ulsan College",
    major: "Information Technology",
    course: "React Programming (2026)",
    photo: "./images/team/utsab.jpg",
    photoPosition: "center 18%",
    bio: "Information Technology student at Ulsan College focused on modern React interfaces, cinema-grade visual design, responsive CSS systems, and asynchronous API workflows.",
    hobbies: [
      "Web UI & UX Design",
      "Cinema & Sci-Fi Films",
      "JavaScript & React",
      "Photography & Travel",
      "Tech Exploration",
    ],
    hobbiesConfirmed: true,
    learnedSkills: [
      "Functional Components & JSX",
      "Props & Destructuring",
      "useState & Controlled Inputs",
      "useEffect & Fetch API",
      "localStorage Persistence",
      "React Router Navigation",
    ],
  },
  {
    id: "2530112",
    name: "Budha Magar Krishna",
    initials: "BK",
    role: "State Systems, TechCart & FocusFlow Developer",
    accentColor: "#818cf8",
    secondaryColor: "#6366f1",
    college: "Ulsan College",
    major: "Information Technology",
    course: "React Programming (2026)",
    photo: "./images/team/krishna.jpg",
    photoPosition: "center 22%",
    bio: "Information Technology student at Ulsan College specializing in React state architecture, interactive e-commerce calculations, Kanban productivity workflows, and clean component composition.",
    hobbies: [
      "Frontend Engineering",
      "Productivity & Systems",
      "Tech Hardware",
      "Problem Solving",
      "Outdoor Walks & Music",
    ],
    hobbiesConfirmed: true,
    learnedSkills: [
      "Functional Components & JSX",
      "Props & Callback Functions",
      "Array Methods (map, filter, find, reduce)",
      "useEffect & Async/Await",
      "localStorage Theme & Data Saving",
      "React Router & NavLink",
    ],
  },
];

// Verified React concepts taught across the 18 inspected classroom projects.
export const VERIFIED_REACT_SKILLS = [
  {
    title: "Components & JSX",
    source: "hello-react, week4-jsx",
    description:
      "Building modular functional components using React Fragments, JavaScript expressions, and semantic HTML.",
  },
  {
    title: "Styling in React",
    source: "week5-styling, week5-CP",
    description:
      "Combining external CSS stylesheets, reusable layout classes, and dynamic style objects.",
  },
  {
    title: "Props & Callback Functions",
    source: "react-props, week5-CP, week6-props-fn",
    description:
      "Passing structured data and parent callback functions cleanly to reusable child components.",
  },
  {
    title: "List Rendering & Array Methods",
    source: "week6-productList, week10-productList",
    description:
      "Rendering collections with stable keys and computing totals immutably using map, filter, find, and reduce.",
  },
  {
    title: "State & Controlled Inputs",
    source: "week9-stateInput, week9-toDoApp",
    description:
      "Managing text, object, array, and boolean states with immutable spread updates and conditional rendering.",
  },
  {
    title: "useEffect & LocalStorage",
    source: "week11-useEffect, week11-localStorage, week12-todoList",
    description:
      "Synchronizing component state automatically with browser localStorage and lifecycle dependencies.",
  },
  {
    title: "Fetch API & Async/Await",
    source: "week11-useEffect, week12-movie",
    description:
      "Requesting external JSON data asynchronously with loading indicators, error handling, and pagination.",
  },
  {
    title: "Client-Side Routing",
    source: "week13-routerSimple, week13-classProject, finalProject-Practice",
    description:
      "Multi-page navigation using React Router Routes, Route, NavLink active states, Link, and 404 fallbacks.",
  },
];
