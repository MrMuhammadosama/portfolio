export const profile = {
  name: "Osama Khan",
  role: "Software Engineer & E-commerce Specialist",
  email: "mrosamakhan.1999@gmail.com",
  emailHref: "mailto:mrosamakhan.1999@gmail.com",
  phone: "+92 332 2357173",
  phoneHref: "+923322357173",
  linkedin: "https://www.linkedin.com/in/mrosamakhan",
  github: "",
  cv: "/documents/Osama_Khan_CV.docx",
  profileImage: "/images/profile.webp",
};

export const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Education", "education"],
  ["Contact", "contact"],
] as const;

export const primaryNavigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;

export const skillGroups = [
  { title: "Backend development", skills: ["PHP", "Laravel", "REST APIs", "SQL / PL-SQL", "MySQL"] },
  { title: "Frontend development", skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "React", "Next.js", "Tailwind CSS", "W3.CSS"] },
  { title: "CMS & e-commerce", skills: ["WordPress", "Elementor", "Shopify", "WooCommerce", "E-commerce management", "SEO"] },
  { title: "Programming & other", skills: ["Python", "Agentic AI", "LLM & API integration", "AI product development", "Photoshop", "Photopea", "MS Office", "Git", "GitHub"] },
];

export const experience = [
  {
    title: "Mid-level Laravel Developer / WordPress Developer",
    company: "Alisons Technology",
    dates: "2025 – Present",
    details: [
      "Develops Laravel backend features, REST APIs, authentication, and database functionality.",
      "Implements CRUD operations and middleware, and optimizes database queries.",
      "Builds and customizes WordPress sites, themes, plugins, and payment integrations.",
    ],
  },
  {
    title: "E-commerce & Daraz Seller / Account Manager",
    company: "Self-employed",
    dates: "2016 – Present",
    details: [
      "Manages Daraz store operations, product listings, orders, and inventory.",
      "Works on product visibility, digital marketing, and listing optimization.",
    ],
  },
  {
    title: "Mid-level WordPress Developer",
    company: "Brainwave Technologies",
    dates: "2024 – 2025",
    details: [
      "Developed responsive WordPress and Shopify websites from custom Figma designs.",
      "Worked with payment gateways, third-party APIs, performance, and SEO.",
    ],
  },
  {
    title: "Junior WordPress Developer",
    company: "Divsnpixel",
    dates: "2023 – 2024",
    details: [
      "Built responsive websites and customized WordPress themes and plugins.",
      "Supported payment integrations, site maintenance, and performance improvements.",
    ],
  },
];

export const education = [
  { degree: "MS Computer Science", focus: "Software Engineering", institution: "Hamdard University", dates: "2026 – Present", current: true },
  { degree: "Bachelor of Computer Science", focus: "BSCS", institution: "Nazeer Hussain University", dates: "2019 – 2023", current: false },
  { degree: "Diploma in Agentic AI", focus: "One-year diploma", institution: "Saylani", dates: "In progress", current: true },
  { degree: "Software Engineering", focus: "Professional education", institution: "APTECH Computer Education", dates: "2014 – 2017", current: false },
];

export const certifications = [
  "Web Development — APTECH Computer Education",
  "Web Designer — APTECH Computer Education",
  "Winner, Web Design Competition — APTECH Computer Education",
  "Speed Programming Competition participant — APTECH Computer Education",
  "Student Ambassador — APTECH Computer Education",
];

export const projects = [
  { name: "Saad Baby Toys", category: "E-commerce", description: "An online destination for children's toys, focused on product discovery, shopping, and digital brand growth.", technologies: ["Laravel", "Next.js", "React", "Tailwind CSS", "MySQL", "WooCommerce"], url: "https://saadbabytoys.com/", mark: "SBT", logo: "/images/projects/saad-baby-toys.webp", tone: "peach" },
  { name: "Trackly", category: "Asset management", description: "A fixed asset management solution designed to support asset tracking, field operations, and management workflows.", technologies: ["Laravel", "PHP", "MySQL"], url: "https://trackly.alisonstech.com/", mark: "T", logo: "/images/projects/trackly.svg", tone: "violet" },
  { name: "Quarter Master ERP", category: "Enterprise software", description: "An ERP solution supporting business operations, inventory management, and enterprise workflows.", technologies: ["Laravel", "PHP", "MySQL"], url: "https://theqtrmaster.com/", mark: "QM", logo: "/images/projects/quarter-master.svg", tone: "blue" },
  { name: "AI Products", category: "AI & automation", description: "AI product and agentic AI work, including AI voice agents and LLM-based automation workflows at Alisons Technology.", technologies: ["Agentic AI", "Python", "LLMs", "API integration"], url: "", mark: "AI", logo: "", tone: "violet" },
  { name: "ESG Vision", category: "Corporate website", description: "A responsive corporate WordPress website with custom functionality.", technologies: ["WordPress", "Responsive web design"], url: "https://esgvision.co/", mark: "ESG", logo: "", tone: "green" },
  { name: "SustainESG", category: "Sustainability platform", description: "A responsive WordPress website with a clean, user-friendly design.", technologies: ["WordPress", "Responsive web design"], url: "https://sustainesg.ca/", mark: "SE", logo: "/images/projects/sustain-esg.svg", tone: "green" },
];

export const otherProjects = ["CATEnD IGNITE Final Year Project", "Alison’s Technology", "HS Couture", "Jamil Foundation"];

export const ecommerceHighlights = [
  "Daraz marketplace experience",
  "WooCommerce store management",
  "Product listings & catalog management",
  "E-commerce SEO",
  "Digital marketing",
  "AI-powered e-commerce ideas",
];
