// Single source of truth for all portfolio content.
export const profile = {
  name: "Kiran Krishnan",
  email: "kiran.krishnan1391@gmail.com",
  phone: "+91 78218 48168",
  location: "Panaji, Goa, India 403108",
  linkedin: "https://www.linkedin.com/in/kiran-krishnan-282ab6241/",
  github: "https://github.com/Kiran1314",
};
export const nav = ["About", "Skills", "Experience", "Projects", "Education", "Contact"];
export const metrics = [
  { big: "8+ Years", label: "Full-Stack Development Experience" },
  { big: "Efficient and Effective Project Execution", label: "Reliable delivery from planning through launch" },
  { big: "End-to-End", label: "Architecture: Frontend, Backend, Cloud & SEO" },
];
export const skills = {
  "MERN & Frontend": ["React.js","Next.js","Node.js","Express.js","MongoDB","JavaScript (ES6+)","HTML5","CSS3","Bootstrap 5","Material UI","Vue.js","Ajax","jQuery"],
  "Backend, CMS & Mobile": ["PHP","CodeIgniter","Laravel","Django","WordPress","Flutter","C","C++","C#","Java"],
  "Databases & Cloud/DevOps": ["MySQL","MSSQL","Firebase","AWS (EC2/S3)","Linux Server Admin","REST APIs","Payment Gateway Integration"],
  "SEO & Digital Marketing": ["Keyword Research","Competitor Analysis","SE Ranking","SEO Performance Tracking","Client SEO Management","Technical SEO & Core Web Vitals","Digital Marketing"],
  "Tools & Design": ["Git","GitLab","Adobe Graphic Designing (DTP)"],
};
export const jobs = [
  { role:"Full Stack Web Developer", org:"IBC Studio, Dubai (Remote from India)", date:"06/2018 – Present", points:[
    "Lead strategic web planning, reusable component architecture, and cross-functional delivery.",
    "Engineered e-commerce payment gateway integrations, security hardening, and automated disaster recovery backups.",
    "Manage SEO and digital marketing for IBC Studio and client accounts, including keyword research, competitor analysis, rank tracking, and reporting with SE Ranking.",
    "Execute technical SEO strategies and server/database optimizations to improve search visibility and organic performance."] },
  { role:"Full Stack Software Developer", org:"SuperRFJapan Auto Spare Parts LLC, Sharjah, UAE (Remote)", date:"08/2023 – 11/2023", points:[
    "Built data-driven inventory and operational software systems, authored central technical documentation, and resolved production bottlenecks to minimize downtime."] },
  { role:"React Developer", org:"Artificial Intelligent Software Developer S.L., Spain (Remote)", date:"05/2023 – 06/2023", points:[
    "Optimized REST APIs, delivering a 20% increase in page load speed.",
    "Developed backend services using Node.js, Express.js, and MongoDB, collaborating closely with UI/UX teams."] },
  { role:"Software Developer cum Team Lead", org:"Vibrant Skill Sets Solutions, Verna, Goa", date:"01/2016 – 02/2018", points:[
    "Led system testing, validation, bug resolution, automated server reporting, and software maintenance workflows."] },
];
export const projects = [
  { title:"SuperRF Japan — Auto Spare Parts Website (2026)", group:"mern", url:"https://www.superrfjapan.com", tags:["2026","MERN","Next.js","MongoDB","CMS","SEO"],
    summary:"Enquiry-led auto spare parts website for a Sharjah, UAE client, built with a fully CMS-managed experience and an admin panel for managing website content.",
    features:["Enquiry-focused spare parts discovery and lead generation","Admin panel and CMS-managed website content","MERN stack with Next.js and MongoDB"] },
  { title:"IBC Studio — Corporate & Blog CMS Website (2026)", group:"mern", url:"https://www.ibcstudio.com", tags:["2026","MERN","Next.js","MongoDB","Corporate CMS","Blog"],
    summary:"Corporate website and blog CMS for my current company, enabling the team to manage company content and publish articles through an admin panel.",
    features:["Corporate pages managed through a CMS","Blog publishing and content management","MERN stack with Next.js and MongoDB"] },
  { title:"Responsible Gaming Web Application", group:"mern", tags:["React.js","Node.js","AWS"],
    summary:"Interactive gaming platform with real-time frontend/backend architecture and scalable AWS data management.",
    features:["Real-time client/server communication","Scalable AWS-backed data layer","Responsive React interface"] },
  { title:"IDEAL Driving School LMS (v2) – Dubai", group:"mern", tags:["React","Material UI","CodeIgniter","MySQL","CMS"],
    summary:"Advanced learning management system for a Dubai driving school.",
    features:["Multimedia lesson uploads","Interactive MCQ quizzes","Custom admin dashboard"] },
  { title:"SuperRFJapan Inventory & ERP System", group:"php", tags:["PHP","CodeIgniter","MySQL","API Fetch","CMS Admin Panel"],
    summary:"PHP and CodeIgniter auto spare-parts inventory and ERP platform with API data fetching and a CMS admin panel for managing stock and accounting workflows.",
    features:["Real-time stock tracking","API fetch integrations for operational data","CMS admin panel for inventory management","Automated invoice generation and day-book accounting"] },
  { title:"UAE Driving Institutes LMS Suite", group:"php", tags:["PHP","CodeIgniter","LMS","MySQL","API Fetch","CMS Admin Panel"],
    summary:"PHP and CodeIgniter learning management systems for Ideal Driving School, Galadari Driving School, and Emirates Driving Company, with API data fetching and a CMS admin panel.",
    links:[
      { label:"Ideal Driving School", url:"https://idealelearning.com/ideal/index.php?login" },
      { label:"Galadari Driving School", url:"https://elearning.gmdc.ae/" },
      { label:"Emirates Driving School", url:"https://www.edcad.ae/" },
    ],
    features:["Student management portals and online examinations","API fetch integrations for institute platform data","CMS admin panel for learning content and course administration"] },
];
export const education = [
  { title:"Master of Computer Applications (MCA)", org:"The Don Bosco College of Post-Graduation Research & Studies, Goa", year:"2016" },
  { title:"Bachelor of Computer Applications (BCA)", org:"The Don Bosco College, Goa", year:"2013" },
];
export const certs = ["Graphic Designing (DTP)", "Office Management", "Attention to Detail"];
export const wins = [
  "Conducted IoT workshops for colleges and schools across multiple states in India.",
  "Coordinated national and international public/private events and led remote cross-functional dev teams.",
  "Languages (C1 Advanced): English, Hindi, Marathi, Konkani, Malayalam.",
];
