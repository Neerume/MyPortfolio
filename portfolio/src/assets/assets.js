import {
  FaLightbulb,
  FaPaintBrush,
  FaReact,
  FaMobileAlt,
  FaToolbox,
} from "react-icons/fa";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaCuttlefish,
  FaJava,
  FaNodeJs,
  FaDatabase,
  FaGitAlt,
  FaGithub,
  FaFigma,
  FaServer,
  FaCode,
} from "react-icons/fa";
import { SiDotnet, SiFlutter } from "react-icons/si";
import profileImg from "./profile.jpg";
import projectImg1 from "./project1.jpg";
import projectImg2 from "./project2.jpg";
import projectImg3 from "./project3.jpeg";
import aboutImg from "./about.png";
import { FaMobileScreen } from "react-icons/fa6";

export const assets = {
  profileImg,
};

export const aboutInfo = [
  {
    icon: FaLightbulb,
    title: "Learner",
    description: "I love creating things and solving probelms in a simple way",
    color: "text-purple",
    image: aboutImg,
  },
  {
    icon: FaPaintBrush,
    title: "Nature Lover",
    description: "Finding peace in trees, hills, mountains, and rivers",
    color: "text-green",
  },
  {
    icon: FaCode,
    title: "Clam Builder",
    description: "Creating with focus, patience, and attention to detail",
  },
];

export const projects = [
  {
    title: "Recipe Nest (Full-Stack Web Application)",
    description: `Designed and developed a full-stack web application from scratch. 
    Built the frontend using React and implemented backend APIs using ASP.NET with SQL database integration.`,
    whatILearned: `End-to-end development workflow, API integration, database management`,
    image: projectImg1,
    tech: ["React", "Node.js", "SQL Server"],
    demo: "#",
    code: "#",
  },
  {
    title: "RemindMe (Medicine Reminder Mobile App (Team Project))",
    description: `Worked as part of a team to plan features using a Kanban workflow. Contributed to feature development, discussions, and basic testing.`,
    whatILearned: `Team collaboration, mobile development, agile workflow`,
    image: projectImg2,
    tech: ["Flutter", "Node.js", "Dart", "GitHub"],
    demo: "#",
    code: "#",
  },

  {
    title: "Library Management System(Web Application)",
    description: `Participated in feature planning, development, and basic testing as part of coursework.`,
    whatILearned: `System design, feature implementation, academic project workflow`,
    image: projectImg3,
    tech: ["React", "MySql"],
    demo: "#",
    code: "#",
  },
];
export const skills = [
  {
    category: "Frontend",
    icon: FaReact,
    items: [
      { name: "HTML", icon: FaHtml5 },
      { name: "CSS", icon: FaCss3Alt },
      { name: "JavaScript", icon: FaJs },
      { name: "React", icon: FaReact },
    ],
  },
  {
    category: "Backend & Programming",
    icon: FaServer,
    items: [
      { name: "C#" }, // generic for C#
      { name: "ASP.NET" },
      { name: "Java" },
      { name: "Node.js" },
    ],
  },
  {
    category: "Mobile",
    icon: FaMobileScreen,
    items: [{ name: "Flutter" }],
  },
  {
    category: "Database",
    icon: FaDatabase,
    items: [{ name: "SQL" }, { name: "MongoDB" }],
  },
  {
    category: "Tools & Design",
    icon: FaToolbox,
    items: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Figma" },
      { name: "Postman" },
    ],
  },
];
