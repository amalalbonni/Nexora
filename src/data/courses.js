
import aiImage from "../assets/images/courses/ai-chatgpt.jpg";
import developmentImage from "../assets/images/courses/full-stack-development.jpg";
import designImage from "../assets/images/courses/ui-ux-fundamentals.jpg";
import marketingImage from "../assets/images/courses/digital-marketing.jpg";
import analyticsImage from "../assets/images/courses/data-analytics.jpg";
import securityImage from "../assets/images/courses/cybersecurity.jpg";
import aiInstructor from "../assets/images/instructors/ai-instructor.jpg";
import developmentInstructor from "../assets/images/instructors/development-instructor.jpg";
import designInstructor from "../assets/images/instructors/design-instructor.jpg";
import marketingInstructor from "../assets/images/instructors/marketing-instructor.jpg";
import analyticsInstructor from "../assets/images/instructors/analytics-instructor.jpg";
import securityInstructor from "../assets/images/instructors/security-instructor.jpg";
import reactAdvancedImage from "../assets/images/courses/react-advanced.jpg";
import promptEngineeringImage from "../assets/images/courses/prompt-engineering.jpg";
import figmaProfessionalImage from "../assets/images/courses/figma-professional.jpg";
import excelAnalyticsImage from "../assets/images/courses/excel-data-analysis.jpg";
import socialMediaImage from "../assets/images/courses/social-media-strategy.jpg";
import networkSecurityImage from "../assets/images/courses/network-security.jpg";
const courses = [
  {
    id: "ai-chatgpt",
    number: "01",
    categoryId: "ai-technology",
    category: "ARTIFICIAL INTELLIGENCE",
    level: "Beginner",
    title: "Artificial Intelligence & ChatGPT",
    description:
      "Discover the power of AI and learn how to use intelligent tools to work smarter and create more.",
   objectives: [
  "Understand the fundamentals of artificial intelligence.",
  "Use ChatGPT effectively through well-written prompts.",
  "Apply AI tools to improve productivity and create content.",
], 
    image: aiImage,
    price: 49,
    rating: 4.9,
    featured: true,
    duration: "6h 30m",
    lessonsCount: 6,
   instructor: {
  name: "Daniel Carter",
  title: "AI & Technology Specialist",
  image: aiInstructor,
  bio: "Daniel specializes in artificial intelligence and modern AI tools. He guides learners through practical applications of ChatGPT, effective prompting, and AI-powered productivity.",
},
    curriculum: [
      {
        title: "Introduction to Artificial Intelligence",
        lessons: [
          "Understanding Artificial Intelligence",
          "How AI Is Changing the World",
        ],
      },
      {
        title: "Getting Started with ChatGPT",
        lessons: [
          "Exploring ChatGPT and Its Features",
          "Writing Effective Prompts",
        ],
      },
      {
        title: "Practical AI Applications",
        lessons: [
          "Creating Content with AI Tools",
          "Improving Productivity with AI",
        ],
      },
    ],
  },
  {
    id: "full-stack-development",
    number: "02",
    categoryId: "web-development",
    category: "WEB DEVELOPMENT",
    level: "Intermediate",
    title: "Full-Stack Web Development",
    description:
      "Build modern websites and interactive applications with essential web technologies.",
    objectives: [
  "Build responsive websites using HTML and CSS.",
  "Create interactive interfaces with JavaScript and React.",
  "Understand backend fundamentals and frontend integration.",
],
    image: developmentImage,
    price: 59,
    rating: 4.8,
    featured: true,
    duration: "12h 45m",
    lessonsCount: 6,
    instructor: {
  name: "Ethan Brooks",
  title: "Full-Stack Developer",
  image: developmentInstructor,
  bio: "Ethan focuses on full-stack web development and modern web technologies. He helps learners understand frontend development, React, and the fundamentals of building complete web applications.",
},
    curriculum: [
      {
        title: "Frontend Foundations",
        lessons: [
          "HTML, CSS and Responsive Layouts",
          "JavaScript Fundamentals",
        ],
      },
      {
        title: "Modern Frontend Development",
        lessons: [
          "React Components and Props",
          "State and Interactive Interfaces",
        ],
      },
      {
        title: "Backend and Integration",
        lessons: [
          "Introduction to Server-Side Development",
          "Connecting Frontend and Backend",
        ],
      },
    ],
  },
  {
    id: "ui-ux-fundamentals",
    number: "03",
    categoryId: "ui-ux-design",
    category: "UI / UX DESIGN",
    level: "Beginner",
    title: "UI/UX Design Fundamentals",
    description:
      "Learn to create beautiful digital interfaces and meaningful user experiences.",
      objectives: [
  "Understand user-centered design principles.",
  "Apply color, typography, and layout fundamentals.",
  "Create wireframes and prototypes using Figma.",
],
    image: designImage,
    price: 45,
    rating: 4.7,
    featured: true,
    duration: "8h 15m",
    lessonsCount: 6,
    instructor: {
  name: "Olivia Bennett",
  title: "UI/UX Design Specialist",
  image: designInstructor,
  bio: "Olivia specializes in user-centered design and digital experiences. She guides learners through UI/UX principles, visual design, wireframing, and prototyping with Figma.",
},
    curriculum: [
      {
        title: "Understanding UI and UX",
        lessons: [
          "UI vs. UX Design",
          "Understanding User Needs",
        ],
      },
      {
        title: "Design Principles",
        lessons: [
          "Color, Typography and Visual Hierarchy",
          "Layout and Spacing Fundamentals",
        ],
      },
      {
        title: "Designing Digital Interfaces",
        lessons: [
          "Wireframes and Prototypes",
          "Introduction to Figma",
        ],
      },
    ],
  },
  {
    id: "digital-marketing-masterclass",
    number: "04",
    categoryId: "digital-marketing",
    category: "DIGITAL MARKETING",
    level: "Beginner",
    title: "Digital Marketing Masterclass",
    description:
      "Explore digital marketing strategies, social media, and the foundations of SEO.",
      objectives: [
  "Understand digital marketing strategies and audiences.",
  "Create engaging social media content.",
  "Apply SEO fundamentals and measure campaign performance.",
],
    image: marketingImage,
    price: 39,
    rating: 4.8,
    featured: true,
    duration: "7h 20m",
    lessonsCount: 6,
    instructor: {
  name: "Sophia Martinez",
  title: "Digital Marketing Strategist",
  image: marketingInstructor,
  bio: "Sophia focuses on digital marketing strategies and online audience engagement. She helps learners explore social media marketing, content creation, SEO, and campaign performance.",
},
    curriculum: [
      {
        title: "Digital Marketing Essentials",
        lessons: [
          "Introduction to Digital Marketing",
          "Understanding Your Target Audience",
        ],
      },
      {
        title: "Social Media Marketing",
        lessons: [
          "Choosing the Right Social Platforms",
          "Creating Engaging Content",
        ],
      },
      {
        title: "Search and Performance",
        lessons: [
          "SEO Fundamentals",
          "Measuring Marketing Performance",
        ],
      },
    ],
  },
  {
    id: "data-analytics-python",
    number: "05",
    categoryId: "data-analytics",
    category: "DATA ANALYTICS",
    level: "Intermediate",
    title: "Data Analytics with Python",
    description:
      "Turn raw data into meaningful insights and learn the fundamentals of data analysis.",
      objectives: [
  "Understand data analytics fundamentals.",
  "Use Python and Pandas for data analysis.",
  "Clean, explore, and visualize datasets.",
],
    image: analyticsImage,
    price: 55,
    rating: 4.9,
    featured: true,
    duration: "10h 40m",
    lessonsCount: 6,
   instructor: {
  name: "Marcus Reed",
  title: "Data Analytics Specialist",
  image: analyticsInstructor,
  bio: "Marcus specializes in data analytics and Python-based analysis. He guides learners through data preparation, analytical methods, and transforming datasets into meaningful insights.",
},
    curriculum: [
      {
        title: "Data Analytics Foundations",
        lessons: [
          "Introduction to Data Analytics",
          "Working with Data Types",
        ],
      },
      {
        title: "Python for Data Analysis",
        lessons: [
          "Python Basics for Data Analysis",
          "Introduction to Pandas",
        ],
      },
      {
        title: "Exploring and Visualizing Data",
        lessons: [
          "Cleaning and Organizing Data",
          "Creating Data Visualizations",
        ],
      },
    ],
  },
  {
    id: "cybersecurity-essentials",
    number: "06",
    categoryId: "cybersecurity",
    category: "CYBERSECURITY",
    level: "Beginner",
    title: "Cybersecurity Essentials",
   description:
  "Understand digital security and discover the principles of protecting data and systems.",
objectives: [
  "Understand common cybersecurity threats.",
  "Learn essential methods for protecting data and systems.",
  "Recognize phishing attempts and practice safer digital habits.",
],
image: securityImage,
    price: 49,
    rating: 4.6,
    featured: true,
    duration: "6h 50m",
    lessonsCount: 6,
   instructor: {
  name: "Ava Collins",
  title: "Cybersecurity Specialist",
  image: securityInstructor,
  bio: "Ava focuses on cybersecurity fundamentals and digital protection. She helps learners understand common security threats, data protection methods, network security, and safe online practices.",
},
    curriculum: [
      {
        title: "Cybersecurity Fundamentals",
        lessons: [
          "Introduction to Cybersecurity",
          "Common Digital Threats",
        ],
      },
      {
        title: "Protecting Data and Systems",
        lessons: [
          "Passwords and Authentication",
          "Understanding Network Security",
        ],
      },
      {
        title: "Safe Digital Practices",
        lessons: [
          "Recognizing Phishing and Scams",
          "Building Better Security Habits",
        ],
      },
    ],
  },
    {
    id: "react-advanced",
    number: "07",
    categoryId: "web-development",
    category: "WEB DEVELOPMENT",
    level: "Advanced",
    title: "Advanced React Development",
    description:
      "Master advanced React concepts and build scalable, high-performance web applications.",
    objectives: [
      "Master advanced React hooks and component patterns.",
      "Manage complex application state effectively.",
      "Improve performance and organize scalable React projects.",
    ],
    image: reactAdvancedImage,
    price: 65,
    rating: 4.9,
    featured: false,
    duration: "9h 30m",
    lessonsCount: 6,
    instructor: {
      name: "Ethan Brooks",
      title: "Full-Stack Developer",
      image: developmentInstructor,
      bio: "Ethan focuses on modern web technologies and advanced frontend development. He helps learners build scalable applications using React and professional development practices.",
    },
    curriculum: [
      {
        title: "Advanced React Concepts",
        lessons: [
          "Advanced Hooks and Custom Hooks",
          "Reusable Components and Composition",
        ],
      },
      {
        title: "State and Application Architecture",
        lessons: [
          "Advanced State Management",
          "Organizing Large React Applications",
        ],
      },
      {
        title: "Performance and Best Practices",
        lessons: [
          "React Performance Optimization",
          "Building Scalable React Projects",
        ],
      },
    ],
  },
  {
    id: "prompt-engineering",
    number: "08",
    categoryId: "ai-technology",
    category: "ARTIFICIAL INTELLIGENCE",
    level: "Beginner",
    title: "Prompt Engineering",
    description:
      "Learn how to communicate effectively with AI tools and create accurate, useful results through better prompts.",
    objectives: [
      "Understand the principles of prompt engineering.",
      "Write structured prompts for different AI tasks.",
      "Improve AI-generated results through testing and refinement.",
    ],
    image: promptEngineeringImage,
    price: 45,
    rating: 4.8,
    featured: false,
    duration: "5h 45m",
    lessonsCount: 6,
    instructor: {
      name: "Daniel Carter",
      title: "AI & Technology Specialist",
      image: aiInstructor,
      bio: "Daniel specializes in artificial intelligence and practical AI applications. He guides learners through effective prompting techniques and workflows for getting better results from AI tools.",
    },
    curriculum: [
      {
        title: "Prompt Engineering Foundations",
        lessons: [
          "Understanding How AI Prompts Work",
          "The Structure of an Effective Prompt",
        ],
      },
      {
        title: "Writing Better Prompts",
        lessons: [
          "Context, Instructions and Examples",
          "Prompting for Different Tasks",
        ],
      },
      {
        title: "Practical Prompt Engineering",
        lessons: [
          "Testing and Improving Prompts",
          "Building Reusable Prompt Templates",
        ],
      },
    ],
  },
  {
    id: "figma-professional",
    number: "09",
    categoryId: "ui-ux-design",
    category: "UI / UX DESIGN",
    level: "Intermediate",
    title: "Figma for Professional Designers",
    description:
      "Develop professional design workflows and create polished interfaces using Figma's powerful tools.",
    objectives: [
      "Master Figma components and design systems.",
      "Create interactive prototypes and user flows.",
      "Build consistent and reusable interface designs.",
    ],
    image: figmaProfessionalImage,
    price: 59,
    rating: 4.9,
    featured: false,
    duration: "9h 15m",
    lessonsCount: 6,
    instructor: {
      name: "Olivia Bennett",
      title: "UI/UX Design Specialist",
      image: designInstructor,
      bio: "Olivia specializes in professional UI/UX workflows and digital product design. She helps learners create consistent design systems, interactive prototypes, and polished interfaces using Figma.",
    },
    curriculum: [
      {
        title: "Professional Figma Workflow",
        lessons: [
          "Workspace and Advanced Design Tools",
          "Working with Components and Variants",
        ],
      },
      {
        title: "Design Systems",
        lessons: [
          "Creating Reusable Design Systems",
          "Typography, Color and Layout Styles",
        ],
      },
      {
        title: "Prototyping and Collaboration",
        lessons: [
          "Building Interactive Prototypes",
          "Preparing Designs for Handoff",
        ],
      },
    ],
  },
  {
    id: "excel-data-analysis",
    number: "10",
    categoryId: "data-analytics",
    category: "DATA ANALYTICS",
    level: "Beginner",
    title: "Excel for Data Analysis",
    description:
      "Learn to organize, analyze, and visualize data using essential Microsoft Excel tools and techniques.",
    objectives: [
      "Organize and clean datasets in Excel.",
      "Use formulas and functions to analyze information.",
      "Create charts and interactive data summaries.",
    ],
    image: excelAnalyticsImage,
    price: 42,
    rating: 4.7,
    featured: false,
    duration: "7h 40m",
    lessonsCount: 6,
    instructor: {
      name: "Marcus Reed",
      title: "Data Analytics Specialist",
      image: analyticsInstructor,
      bio: "Marcus specializes in data analysis and business reporting. He helps learners turn raw information into clear insights using spreadsheets, analytical techniques, and data visualization.",
    },
    curriculum: [
      {
        title: "Excel Fundamentals",
        lessons: [
          "Working with Worksheets and Data",
          "Formatting and Organizing Datasets",
        ],
      },
      {
        title: "Formulas and Data Analysis",
        lessons: [
          "Essential Excel Formulas and Functions",
          "Sorting, Filtering and Data Cleaning",
        ],
      },
      {
        title: "Data Visualization",
        lessons: [
          "Creating Charts and Graphs",
          "Building Interactive Dashboards",
        ],
      },
    ],
  },
  {
    id: "social-media-strategy",
    number: "11",
    categoryId: "digital-marketing",
    category: "DIGITAL MARKETING",
    level: "Intermediate",
    title: "Social Media Strategy",
    description:
      "Learn to build effective social media strategies, grow online audiences, and create engaging content.",
    objectives: [
      "Develop a clear social media content strategy.",
      "Understand audience targeting and platform selection.",
      "Measure engagement and improve campaign performance.",
    ],
    image: socialMediaImage,
    price: 47,
    rating: 4.8,
    featured: false,
    duration: "6h 50m",
    lessonsCount: 6,
    instructor: {
      name: "Sophia Martinez",
      title: "Digital Marketing Strategist",
      image: marketingInstructor,
      bio: "Sophia specializes in digital marketing and social media strategy. She guides learners through audience research, content planning, platform selection, and campaign performance analysis.",
    },
    curriculum: [
      {
        title: "Social Media Foundations",
        lessons: [
          "Understanding Social Media Platforms",
          "Identifying Your Target Audience",
        ],
      },
      {
        title: "Content Strategy",
        lessons: [
          "Planning Engaging Content",
          "Building a Social Media Content Calendar",
        ],
      },
      {
        title: "Growth and Performance",
        lessons: [
          "Growing and Engaging an Audience",
          "Measuring Social Media Performance",
        ],
      },
    ],
  },
  {
    id: "network-security",
    number: "12",
    categoryId: "cybersecurity",
    category: "CYBERSECURITY",
    level: "Intermediate",
    title: "Network Security Fundamentals",
    description:
      "Explore network security principles and learn how to protect systems, devices, and digital communications.",
    objectives: [
      "Understand network security fundamentals.",
      "Identify common network vulnerabilities and threats.",
      "Explore essential methods for securing network communications.",
    ],
    image: networkSecurityImage,
    price: 54,
    rating: 4.8,
    featured: false,
    duration: "8h 20m",
    lessonsCount: 6,
    instructor: {
      name: "Ava Collins",
      title: "Cybersecurity Specialist",
      image: securityInstructor,
      bio: "Ava focuses on cybersecurity and digital protection. She helps learners understand network vulnerabilities, security principles, and practical methods for protecting connected systems.",
    },
    curriculum: [
      {
        title: "Network Security Foundations",
        lessons: [
          "Understanding Computer Networks",
          "Common Network Security Threats",
        ],
      },
      {
        title: "Network Protection",
        lessons: [
          "Firewalls and Network Access Control",
          "Secure Network Communication",
        ],
      },
      {
        title: "Security Monitoring",
        lessons: [
          "Understanding Network Vulnerabilities",
          "Basic Security Monitoring Practices",
        ],
      },
    ],
  },
];

export default courses;
