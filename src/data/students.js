// Official student profile data for REACT STUDIO — Ulsan College (2026)
// Students can edit this single JavaScript file to add real photos or confirm hobbies
// before final academic submission.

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
    accentColor: "#22d3ee",
    secondaryColor: "#0284c7",
    college: "Ulsan College",
    major: "Information Technology",
    course: "React Programming (2026)",
    photo: null, // Optional: replace null with "./images/utsab.jpg" after adding photo
    photoStatus: "Initials avatar active — add personal photo before submission if desired.",
    hobbies: [
      "[To be confirmed by student before final submission]",
    ],
    hobbiesConfirmed: false,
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
    accentColor: "#818cf8",
    secondaryColor: "#6366f1",
    college: "Ulsan College",
    major: "Information Technology",
    course: "React Programming (2026)",
    photo: null, // Optional: replace null with "./images/krishna.jpg" after adding photo
    photoStatus: "Initials avatar active — add personal photo before submission if desired.",
    hobbies: [
      "[To be confirmed by student before final submission]",
    ],
    hobbiesConfirmed: false,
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
// No fabricated skill percentages are shown.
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
