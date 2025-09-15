import {
  BiLogoMongodb,
  BiLogoPostgresql,
  BiLogoTypescript,
  BiSolidBuildingHouse,
} from "react-icons/bi";
import {
  BsFiletypeXml,
  BsGithub,
  BsHouseLockFill,
  BsPersonFillCheck,
} from "react-icons/bs";
import {
  FaCss3Alt,
  FaHandshake,
  FaHtml5,
  FaJava,
  FaLightbulb,
  FaNodeJs,
  FaPencilRuler,
  FaReact,
} from "react-icons/fa";
import { IoChatbubbles, IoLogoFirebase, IoSparkles } from "react-icons/io5";
import { PiFigmaLogo, PiFileMagnifyingGlassFill } from "react-icons/pi";
import { RiJavascriptFill } from "react-icons/ri";
import {
  SiAndroidstudio,
  SiExpress,
  SiRedux,
  SiSocketdotio,
  SiTailwindcss,
} from "react-icons/si";
import { TbBrandNextjs, TbBrandPrisma, TbMapPinSearch } from "react-icons/tb";
import { GiPathDistance } from "react-icons/gi";
import { TbTimelineEventExclamation } from "react-icons/tb";

export const featuredProject = [
  {
    id: 1,
    title: "Skill Weave",
    type: "Full-stack Learning Path Generator",
    description:
      "Skill Weave is an AI-powered platform that turns your goals into personalized learning paths. Get tailored recommendations, track your progress, and reach your objectives faster.",
    projectImg: "/images/featured/nest-quest/nest-quest.jpg",
    ProjectIcon: GiPathDistance,
    Stack: [
      FaHtml5,
      SiTailwindcss,
      BiLogoTypescript,
      TbBrandNextjs,
      BiLogoPostgresql,
      TbBrandPrisma,
    ],
    github: "https://github.com/deep-git/learning-generator",
    view_link: "https://skill-weave.vercel.app/",
    status: "Live",
    tag: "Fullstack",
  },
  {
    id: 2,
    title: "Notify Now",
    type: "Full-stack Real-Time Event Notification System",
    description:
      "Notify Now is a real-time event notification system that keeps you updated with alerts, reminders, and upcoming events. With a customizable API, you control which events to track and how to receive notifications, ensuring you never miss what matters most.",
    projectImg: "/images/featured/nest-quest/nest-quest.jpg",
    ProjectIcon: TbTimelineEventExclamation,
    Stack: [
      FaHtml5,
      SiTailwindcss,
      BiLogoTypescript,
      TbBrandNextjs,
      BiLogoPostgresql,
      TbBrandPrisma,
    ],
    github: "https://github.com/deep-git/event-notifications",
    view_link: "https://notifynow-events.vercel.app/",
    status: "Live",
    tag: "Fullstack",
  },
  {
    id: 3,
    title: "Nest Quest",
    type: "Full-stack Real Estate Application",
    description:
      "Nest Quest is a full-stack real estate app that makes buying, selling, and renting properties simple and seamless. Users can browse detailed listings, manage their own properties, save favorites, leave reviews, and message owners directly. With intuitive navigation and strong security, Nest Quest delivers a transparent, interactive, and hassle-free real estate experience.",
    projectImg: "/images/featured/nest-quest/nest-quest.jpg",
    ProjectIcon: BiSolidBuildingHouse,
    Stack: [
      FaHtml5,
      SiTailwindcss,
      FaReact,
      SiSocketdotio,
      BiLogoMongodb,
      TbBrandPrisma,
      FaNodeJs,
      SiExpress,
    ],
    github: "https://github.com/deep-git/nest-quest",
    view_link: "https://nestquest-estate.netlify.app/",
    status: "Live",
    tag: "Fullstack",
  },
  {
    id: 4,
    title: "Resume Builder",
    type: "Full-stack Resume Builder",
    description:
      "Resume Builder is a full-stack resume builder that allows users to create professional resumes with customizable templates. Users can add their work experience, education, skills, and other relevant information to create a polished and professional-looking resume. With a user-friendly interface, Resume Builder aims to simplify the process of creating a resume and make it easy for users to showcase their skills and achievements.",
    projectImg: "",
    ProjectIcon: TbBrandPrisma,
    Stack: [
      FaHtml5,
      SiTailwindcss,
      TbBrandNextjs,
      TbBrandPrisma,
      BiLogoPostgresql,
      BiLogoTypescript,
    ],
    github: "",
    view_link: "",
    status: "In Development",
    tag: "Fullstack",
  },
];

export const otherProjectsList = [
  {
    title: "Job Listings",
    projectImg: "/images/otherprojects/job_listings.png",
    description:
      "This is a challenge project that utilizes HTML, Tailwind CSS, and React to create a job listings page. The page contains a number of job listings that is retrieved through JSON data and displayed. Each job listing contains the company name, position, and other job specific details.",
    Stack: [FaHtml5, SiTailwindcss, FaReact],
    github: "https://github.com/deep-git/job-listings",
    view_link: "https://deep-git.github.io/job-listings/",
    tag: "Frontend",
  },
  {
    title: "Interactive Rating",
    projectImg: "/images/otherprojects/interactive_rating.png",
    description:
      "Project that allows the user to select a rating and submit the rating, to which the user will then be redirected to a thank you page that shows the rating out of 5 that the user chose, as well as a thank you message.",
    Stack: [FaHtml5, FaCss3Alt, FaReact],
    github: "https://github.com/deep-git/interactive-rating",
    view_link: "https://deep-git.github.io/interactive-rating/",
    tag: "Frontend",
  },
  {
    title: "Todo-list App",
    projectImg: "/images/otherprojects/todo_list.png",
    description:
      "A todo list application that allows users to add, remove, edit, and manage todos. Options for switching between light mode and dark mode are available, and all of the changes, whether it be the mode or the todos, will be saved to local storage.",
    Stack: [FaHtml5, SiTailwindcss, FaReact, SiRedux],
    github: "https://github.com/deep-git/todo-list",
    view_link: "https://deepgit-todo-list.netlify.app/",
    tag: "Frontend",
  },
  {
    title: "Word-Vault Dictionary App",
    projectImg: "/images/otherprojects/dictionary_preview.png",
    description:
      "The application allows users to input words to find their definition and information through an external API. Options for switching between light mode and dark mode, as well as switching between different fonts are available, and all of the changes, whether it be the mode or font, will be saved to local storage.",
    Stack: [FaHtml5, SiTailwindcss, TbBrandNextjs],
    github: "https://github.com/deep-git/word-vault",
    view_link: "https://deepgit-word-vault.netlify.app/",
    tag: "Frontend",
  },
  {
    title: "Country Search API",
    projectImg: "/images/otherprojects/country_preview.png",
    description:
      "The application allows users to search and filter through countries based on input and regions. The country cards show some simple information, and upon clicking the country card, the app will redirect the user to the specific country page where more detailed information can be viewed.",
    Stack: [FaHtml5, FaCss3Alt, FaReact],
    github: "https://github.com/deep-git/country-search",
    view_link: "https://deep-git.github.io/country-search/",
    tag: "Frontend",
  },
  {
    title: "Charge-Up",
    projectImg: "/images/otherprojects/charge_up.png",
    description:
      "Welcome to project Charge-Up! An invoice full-stack application that allows users to register/login, add invoices based on billing information, view and sort through invoices, and edit, delete, and mark invoices as paid or pending.",
    Stack: [
      FaHtml5,
      SiTailwindcss,
      BiLogoTypescript,
      TbBrandNextjs,
      BiLogoPostgresql,
    ],
    github: "https://github.com/deep-git/invoices-app",
    view_link: "https://deepgit-charge-up.vercel.app/",
    tag: "Fullstack",
  },
  {
    title: "Converso",
    projectImg: "/images/featured/converso/converso.png",
    description:
      "Converso is an AI chatbot application designed to facilitate engaging and informative conversations between users and an intelligent chatbot. Users can easily register and log in to initiate chat rooms, where they can ask questions and receive real-time responses.",
    Stack: [
      FaHtml5,
      SiTailwindcss,
      BiLogoMongodb,
      FaNodeJs,
      SiExpress,
      IoSparkles,
    ],
    github: "https://github.com/deep-git/converso",
    view_link: "https://converso-ai.netlify.app/",
    tag: "Fullstack",
  },
  {
    title: "Focusboard",
    projectImg: "/images/featured/focusboard/focusboard.png",
    description:
      "Focusboard is a robust Kanban task management application designed to enhance productivity and organization. Users can easily register and log in to create customizable task boards, add columns, and manage tasks with detailed descriptions and subtasks. Users can efficiently track progress and collaborate by viewing all their boards from a user-friendly sidebar, making task management straightforward and effective.",
    Stack: [
      FaHtml5,
      SiTailwindcss,
      TbBrandNextjs,
      BiLogoMongodb,
      TbBrandPrisma,
    ],
    github: "https://github.com/deep-git/focus-board",
    view_link: "https://focusboard-task.vercel.app/",
    tag: "Fullstack",
  },
  {
    title: "Calculator",
    projectImg: "/images/otherprojects/calculator_app.png",
    description:
      "Calculator app that allows users to perform basic arithmetic calculations such as addition, substraction, division, and multiplication.",
    Stack: [FaHtml5, FaCss3Alt, RiJavascriptFill],
    github: "https://github.com/deep-git/Calculator",
    view_link: "https://deep-git.github.io/Calculator/",
    tag: "Frontend",
  },
  {
    title: "Pixel Sort / Capstone Project",
    projectImg: "/images/otherprojects/pixelsort.png",
    description:
      "Consisting of a team of 4, created an Android photo organization application with photo storage and organization capabilities, as well as machine learning techniques to search through and remove any redundant and low-quality images.",
    Stack: [FaJava, SiAndroidstudio, BsFiletypeXml, IoLogoFirebase],
    github: "https://github.com/rnlclngpilar/photoOrganizer-CapstoneProject",
    view_link: "https://github.com/rnlclngpilar/photoOrganizer-CapstoneProject",
    tag: "Fullstack",
  },
  {
    title: "Calorie Tracker / Mobile",
    projectImg: "/images/otherprojects/calorie_tracker.png",
    description:
      "Project consisting of 3 members to create an android calorie tracker application that enables users to track calorie amounts consumed each day. Users are able to add meals for breakfast, lunch, dinner, and snacks through the use of a food API. The total amount of daily calories consumed are displayed, and users are able to go back and forth to view the history of each day.",
    Stack: [FaJava, SiAndroidstudio, BsFiletypeXml, IoLogoFirebase],
    github: "https://github.com/deep-git/SOFE4640-CalorieTracker",
    view_link: "https://github.com/deep-git/SOFE4640-CalorieTracker",
    tag: "Fullstack",
  },
];

export const designProjects = [
  {
    title: "Social Links Profile",
    projectImg: "/images/design/social_links.png",
    description:
      "This ia a challenge project that utilizes HTML and CSS to create a social links profile card, consisting of a profile image, general information, and buttons that link to the users various social media and contact sites.",
    Stack: [FaHtml5, SiTailwindcss],
    github: "https://github.com/deep-git/social-links-profile",
    view_link: "https://deep-git.github.io/social-links-profile/",
    tag: "UI",
  },
  {
    title: "NFT Preview Card",
    projectImg: "/images/design/nft_preview.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create an nft preview card component, consisting of related information such as currency, days left, and the user that created the nft. The component also contains hover states for various elements such as the title, user, and the main image.",
    Stack: [FaHtml5, SiTailwindcss],
    github: "https://github.com/deep-git/nft-preview-card",
    view_link: "https://deep-git.github.io/nft-preview-card/",
    tag: "UI",
  },
  {
    title: "Blog Preview Card",
    projectImg: "/images/design/blog_preview.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create a blog preview card, consisting of related information such as the title of the blog, tags, date published, a description, and the author.",
    Stack: [FaHtml5, SiTailwindcss],
    github: "https://github.com/deep-git/blog-preview-card",
    view_link: "https://deep-git.github.io/blog-preview-card/",
    tag: "UI",
  },
  {
    title: "Order Summary",
    projectImg: "/images/design/order_summary.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create an order summary component, consisting of related information such as the order description, payment plan, and options to either proceed to payment or cancel the payment.",
    Stack: [FaHtml5, SiTailwindcss],
    github: "https://github.com/deep-git/order-summary",
    view_link: "https://deep-git.github.io/order-summary/",
    tag: "UI",
  },
  {
    title: "Profile Card",
    projectImg: "/images/design/profile_card.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create a profile card component, consisting of related information such as the user information, social media statistics, and amount of photos uploaded.",
    Stack: [FaHtml5, SiTailwindcss],
    github: "https://github.com/deep-git/profile-card",
    view_link: "https://deep-git.github.io/profile-card/",
    tag: "UI",
  },
  {
    title: "Article Preview",
    projectImg: "/images/design/article_preview.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create an article preview component consisting of related information. The component also contains an active click state for the share button, which upon click, shows more options for social media sharing.",
    Stack: [FaHtml5, SiTailwindcss],
    github: "https://github.com/deep-git/article-preview",
    view_link: "https://deep-git.github.io/article-preview/",
    tag: "UI",
  },
  {
    title: "FAQ Accordion",
    projectImg: "/images/design/faq_accordion.png",
    description:
      "This is a challenge project that utilizes HTML, CSS, and React to create a FAQ accordion, which consists of a subheading title question as well as the content within the accordion associated with the subtitle.",
    Stack: [FaHtml5, SiTailwindcss, FaReact],
    github: "https://github.com/deep-git/faq-accordion",
    view_link: "https://deep-git.github.io/faq-accordion/",
    tag: "UI",
  },
  {
    title: "Results Summary",
    projectImg: "/images/design/results_summary.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create a results summary component, which consists of an overall score out of 100, a description of the score, and an overall summary of each of the various sections.",
    Stack: [FaHtml5, FaCss3Alt],
    github: "https://github.com/deep-git/results-summary",
    view_link: "https://deep-git.github.io/results-summary/",
    tag: "UI",
  },
  {
    title: "Product Preview Card",
    projectImg: "/images/design/product_preview.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create a product review card, which consists of a product title, description, price, and add to cart button.",
    Stack: [FaHtml5, FaCss3Alt],
    github: "https://github.com/deep-git/product-preview-card",
    view_link: "https://deep-git.github.io/product-preview-card/",
    tag: "UI",
  },
  {
    title: "QR Code",
    projectImg: "/images/design/qr_code.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create a QR code component, which consists of a QR code of the Frontend Mentor website, as well as a heading and description.",
    Stack: [FaHtml5, FaCss3Alt],
    github: "https://github.com/deep-git/qr-code",
    view_link: "https://deep-git.github.io/qr-code/",
    tag: "UI",
  },
  {
    title: "3-Column Preview Card",
    projectImg: "/images/design/column_preview.png",
    description:
      "This is a challenge project that utilizes HTML and CSS to create a 3 column preview card component, which consists of three different types of cars: Sedans, SUVs, and Luxury. Each column contains an image, title, description, and a learn more button.",
    Stack: [FaHtml5, FaCss3Alt],
    github: "https://github.com/deep-git/column-preview-card",
    view_link: "https://deep-git.github.io/column-preview-card/",
    tag: "UI",
  },
];

export const techSkills = [
  {
    name: "HTML",
    Icon: FaHtml5,
  },
  {
    name: "CSS",
    Icon: FaCss3Alt,
  },
  {
    name: "JavaScript",
    Icon: RiJavascriptFill,
  },
  {
    name: "React.js",
    Icon: FaReact,
  },
  {
    name: "TypeScript",
    Icon: BiLogoTypescript,
  },
  {
    name: "Tailwind CSS",
    Icon: SiTailwindcss,
  },
  {
    name: "Next.js",
    Icon: TbBrandNextjs,
  },
  {
    name: "NodeJS",
    Icon: FaNodeJs,
  },
  {
    name: "ExpressJS",
    Icon: SiExpress,
  },
  {
    name: "Prisma ORM",
    Icon: TbBrandPrisma,
  },
  {
    name: "MongoDB",
    Icon: BiLogoMongodb,
  },
  {
    name: "PostgreSQL",
    Icon: BiLogoPostgresql,
  },
  {
    name: "Figma",
    Icon: PiFigmaLogo,
  },
  {
    name: "Github",
    Icon: BsGithub,
  },
];

export const projectWorkedOnSkills = [
  {
    name: "HTML",
    Icon: FaHtml5,
  },
  {
    name: "CSS",
    Icon: FaCss3Alt,
  },
  {
    name: "JavaScript",
    Icon: RiJavascriptFill,
  },
  {
    name: "React.js",
    Icon: FaReact,
  },
  {
    name: "TypeScript",
    Icon: BiLogoTypescript,
  },
  {
    name: "Tailwind CSS",
    Icon: SiTailwindcss,
  },
  {
    name: "Next.js",
    Icon: TbBrandNextjs,
  },
  {
    name: "NodeJS",
    Icon: FaNodeJs,
  },
  {
    name: "ExpressJS",
    Icon: SiExpress,
  },
  {
    name: "Prisma ORM",
    Icon: TbBrandPrisma,
  },
  {
    name: "MongoDB",
    Icon: BiLogoMongodb,
  },
  {
    name: "PostgreSQL",
    Icon: BiLogoPostgresql,
  },
  {
    name: "Figma",
    Icon: PiFigmaLogo,
  },
  {
    name: "Java",
    Icon: FaJava,
  },
  {
    name: "Android Studio",
    Icon: SiAndroidstudio,
  },
  {
    name: "XML",
    Icon: BsFiletypeXml,
  },
  {
    name: "Firebase",
    Icon: IoLogoFirebase,
  },
  {
    name: "Socket.io",
    Icon: SiSocketdotio,
  },
  {
    name: "Gemini AI",
    Icon: IoSparkles,
  },
  {
    name: "Redux",
    Icon: SiRedux,
  },
  {
    name: "Github",
    Icon: BsGithub,
  },
];
