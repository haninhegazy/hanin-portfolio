
import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  Menu,
  X,
  Sparkles,
  Code2,
  BrainCircuit,
  Database,
  Laptop,
  Lightbulb,
  Languages,
  Palette,
  Sun,
  Moon,
  TrendingUp,
  Boxes,
  Award,
  GraduationCap,
} from 'lucide-react'
import './App.css'

const navigation = ['Home', 'About', 'Skills', 'Projects', 'Certifications', 'Freelance', 'Reviews', 'Contact']

const expertise = [
  {
    icon: BrainCircuit,
    title: 'Artificial Intelligence',
    description: 'Exploring intelligent systems and machine learning solutions.',
  },
  {
    icon: Database,
    title: 'Data Science',
    description: 'Turning complex data into meaningful insights and predictions.',
  },
  {
    icon: Laptop,
    title: 'Software Development',
    description: 'Building modern applications and practical digital solutions.',
  },
  {
    icon: Lightbulb,
    title: 'Problem Solving',
    description: 'Combining engineering thinking with creativity and innovation.',
  },
]

const skillCategories = [
  {
    title: 'Programming & Software Development',
    icon: Code2,
    skills: ['Python', 'JavaScript', 'TypeScript', 'React', 'HTML5', 'CSS3', 'Bootstrap'],
  },
  {
    title: 'AI & Machine Learning',
    icon: BrainCircuit,
    skills: [
      'Machine Learning',
      'Scikit-learn',
      'TensorFlow',
      'Keras',
      'XGBoost',
      'LightGBM',
    ],
  },
  {
    title: 'Data Science & Analytics',
    icon: Database,
    skills: [
      'Pandas',
      'NumPy',
      'Matplotlib',
      'Seaborn',
      'SQL',
      'Power BI',
      'Excel',
    ],
  },
  {
    title: 'Backend & Development Tools',
    icon: Laptop,
    skills: [
      'FastAPI',
      'PostgreSQL',
      'SQLite',
      'Git',
      'GitHub',
      'Jupyter Notebook',
    ],
  },
]


const translations = {
  en: {
    nav: ['Home', 'About', 'Skills', 'Projects', 'Freelance', 'Reviews', 'Contact'],
    talk: "Let's Talk", available: 'Available for opportunities', hello: "HELLO, I'M",
    role: 'Software Engineer', field: 'AI & Data Science',
    hero: 'I build intelligent solutions and transform complex ideas into meaningful digital experiences through technology, creativity, and innovation.',
    explore: 'Explore My Work', contact: 'Get In Touch', find: 'FIND ME ON',
    creative: 'CREATIVE MINDSET', engineering: 'ENGINEERING THE FUTURE',
    profileTitle: 'Think. Build. Innovate.', profileText: 'Turning ideas into intelligent solutions.',
    innovation: 'Innovation', development: 'Development', scroll: 'SCROLL TO EXPLORE',
    aboutLabel: '01 / ABOUT ME', aboutTitle: 'Get to know', aboutEnd: 'me.',
    aboutSubtitle: 'Building the future, one idea at a time.',
    about: [
      "Hi, I'm Hanin Hegazy, a Computer Engineering graduate and Software Engineer passionate about building intelligent, data-driven solutions.",
      'My interests lie at the intersection of Software Development, Artificial Intelligence, and Data Science. I enjoy transforming complex problems into practical solutions through analytical thinking, creative problem-solving, and modern technologies.',
      "Through my academic background and hands-on projects, I've gained experience in Machine Learning, Data Analysis, Predictive Modeling, and Web Development, working with technologies such as Python, SQL, React, and various AI and Machine Learning tools.",
      "I'm always eager to explore new technologies, develop my skills, and build impactful solutions that bridge the gap between technology and real-world needs."
    ],
    expertise: [
      ['Artificial Intelligence', 'Exploring intelligent systems and machine learning solutions.'],
      ['Data Science', 'Turning complex data into meaningful insights and predictions.'],
      ['Software Development', 'Building modern applications and practical digital solutions.'],
      ['Problem Solving', 'Combining engineering thinking with creativity and innovation.']
    ],
    skillsLabel: '02 / MY SKILLS', skillsTitle: 'My Technical', skillsEnd: 'Toolkit.',
    skillsSubtitle: 'Technologies and tools I use to turn ideas into practical solutions.',
    categories: ['Programming & Software Development', 'AI & Machine Learning', 'Data Science & Analytics', 'Backend & Development Tools'],
    footer: 'Designed with creativity & code.',
    projectsLabel: '03 / SELECTED WORK',
    projectsTitle: 'Featured',
    projectsEnd: 'Projects.',
    projectsSubtitle: 'A selection of projects where engineering, data, and intelligent technology come together.',
    projectCta: 'PROJECT OVERVIEW',
    projects: [
      {
        title: 'Pharma-Flow',
        category: 'AI-Powered Pharmaceutical Supply Chain',
        description: 'An AI-driven solution for pharmaceutical inventory and supply chain management, combining demand forecasting, a multi-agent architecture, and a RAG-powered assistant with a React dashboard.',
        link: 'https://github.com/ParmaFlow/Pharma_Flow_DEPI_Project.git',
        tags: ['React', 'AI Agents', 'RAG', 'Groq LLM', 'Forecasting'],
        icon: Boxes,
        number: '01',
      },
      {
        title: 'AI Business Development Office',
        category: 'Business Intelligence & Matching Platform',
        description: 'A platform concept for discovering business opportunities and connecting buyers with suppliers across industrial and commodity sectors, supported by a FastAPI backend and structured evidence records.',
        tags: ['Python', 'FastAPI', 'SQLite', 'Matching'],
        status: 'development',
        icon: BrainCircuit,
        number: '02',
      },
      {
        title: 'Surface Deformation Prediction',
        category: 'Machine Learning & Predictive Modeling',
        description: 'A large-scale predictive modeling project using more than 4.4 million observations across 15,000+ locations and 288 dates. The Random Forest baseline achieved an R² score of 0.9984.',
        tags: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas'],
        status: 'development',
        icon: TrendingUp,
        number: '03',
      },
      {
        title: 'GymFlow',
        category: 'Fitness Management Application',
        description: 'A fitness management interface designed to support communication and follow-up between a coach and female clients, with client, workout, nutrition, and scheduling areas.',
        tags: ['React', 'Vite', 'CSS', 'Framer Motion'],
        status: 'development',
        icon: Laptop,
        number: '04',
      },
      {
        title: 'Spotify Dataset Analysis & ML',
        category: 'Data Analysis & Machine Learning',
        description: 'An end-to-end exploration of Spotify data, including exploratory analysis and machine learning experiments with classification models.',
        tags: ['Python', 'EDA', 'Random Forest', 'SVM', 'KNN'],
        link: 'https://lnkd.in/p/e_XdZQgt',
        icon: Database,
        number: '05',
      },
      {
        title: 'Customer Churn Prediction',
        category: 'Predictive Analytics',
        description: 'A machine learning project focused on predicting customer churn and comparing boosting-based models to support data-driven retention insights.',
        tags: ['Python', 'LightGBM', 'XGBoost', 'Scikit-learn'],
        link: 'https://lnkd.in/p/edR8sFJn',
        icon: TrendingUp,
        number: '06',
      },
      {
        title: 'Computer Vision with Transformers',
        category: 'Computer Vision & Deep Learning',
        description: 'A practical exploration of transformer-based vision models and their applications across object detection and video understanding.',
        tags: ['DETR', 'ViT', 'OWL-ViT', 'VideoMAE'],
        link: 'https://lnkd.in/p/ey42R93e',
        icon: BrainCircuit,
        number: '07',
      },
      {
        title: 'Bee Sound',
        category: 'E-Commerce Frontend',
        description: 'A responsive e-commerce frontend project built with core web technologies and Bootstrap.',
        tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
        link: 'https://lnkd.in/p/evee-336',
        icon: Laptop,
        number: '08',
      },
      {
        title: 'QuickFood',
        category: 'Landing Page Design & Development',
        description: 'A food-service landing page translating a visual design into a responsive web experience.',
        tags: ['Figma', 'HTML', 'CSS'],
        link: 'https://lnkd.in/p/eVZDg2v9',
        icon: Code2,
        number: '09',
      },
    ],
    themeNames: ['Midnight Blue', 'Purple Glow', 'Ocean Glow']
  },
  ar: {
    nav: ['الرئيسية', 'نبذة عني', 'مهاراتي', 'مشاريعي', 'الشهادات', 'العمل الحر', 'آراء العملاء', 'تواصل معي'],
    talk: 'لنتحدث', available: 'متاحة للفرص الجديدة', hello: 'مرحباً، أنا',
    role: 'مهندسة برمجيات', field: 'الذكاء الاصطناعي وعلوم البيانات',
    hero: 'أبني حلولاً ذكية وأحوّل الأفكار المعقدة إلى تجارب رقمية عملية ومؤثرة من خلال التكنولوجيا والإبداع والابتكار.',
    explore: 'استكشف أعمالي', contact: 'تواصل معي', find: 'تجدني على',
    creative: 'عقلية إبداعية', engineering: 'نصنع مستقبل التكنولوجيا',
    profileTitle: 'فكّر. ابنِ. ابتكر.', profileText: 'نحوّل الأفكار إلى حلول ذكية.',
    innovation: 'ابتكار', development: 'تطوير', scroll: 'اكتشف المزيد',
    aboutLabel: '01 / نبذة عني', aboutTitle: 'تعرّف', aboutEnd: 'عليّ.',
    aboutSubtitle: 'نبني المستقبل، فكرةً تلو الأخرى.',
    about: [
      'مرحباً، أنا حنين حجازي، خريجة هندسة الحاسبات ومهندسة برمجيات، لدي شغف ببناء حلول ذكية تعتمد على البيانات.',
      'أهتم بمجالات تطوير البرمجيات والذكاء الاصطناعي وعلوم البيانات. أستمتع بتحويل المشكلات المعقدة إلى حلول عملية من خلال التفكير التحليلي والإبداع واستخدام التقنيات الحديثة.',
      'من خلال دراستي ومشروعاتي العملية، اكتسبت خبرة في تعلم الآلة وتحليل البيانات والنمذجة التنبؤية وتطوير الويب، وعملت باستخدام تقنيات مثل Python وSQL وReact وأدوات الذكاء الاصطناعي وتعلم الآلة.',
      'أسعى دائماً إلى استكشاف التقنيات الجديدة وتطوير مهاراتي وبناء حلول ذات قيمة تربط بين التكنولوجيا واحتياجات الواقع.'
    ],
    expertise: [
      ['الذكاء الاصطناعي', 'استكشاف الأنظمة الذكية وحلول تعلم الآلة.'],
      ['علوم البيانات', 'تحويل البيانات إلى رؤى وتوقعات مفيدة.'],
      ['تطوير البرمجيات', 'بناء تطبيقات حديثة وحلول رقمية عملية.'],
      ['حل المشكلات', 'الجمع بين التفكير الهندسي والإبداع والابتكار.']
    ],
    skillsLabel: '02 / مهاراتي', skillsTitle: 'أدواتي', skillsEnd: 'التقنية.',
    skillsSubtitle: 'التقنيات والأدوات التي أستخدمها لتحويل الأفكار إلى حلول عملية.',
    categories: ['البرمجة وتطوير البرمجيات', 'الذكاء الاصطناعي وتعلم الآلة', 'علوم البيانات والتحليل', 'تطوير الخلفية والأدوات'],
    footer: 'صُمم بإبداع وشغف بالبرمجة.',
    projectsLabel: '03 / مشروعات مختارة',
    projectsTitle: 'أبرز',
    projectsEnd: 'مشروعاتي.',
    projectsSubtitle: 'مجموعة من المشروعات التي تجمع بين التفكير الهندسي والبيانات والتكنولوجيا الذكية.',
    projectCta: 'نبذة عن المشروع',
    projects: [
      {
        title: 'Pharma-Flow',
        category: 'حل ذكي لسلاسل الإمداد الدوائي',
        description: 'حل يعتمد على الذكاء الاصطناعي لإدارة المخزون وسلاسل الإمداد الدوائي، ويجمع بين التنبؤ بالطلب وبنية متعددة الوكلاء ومساعد ذكي قائم على RAG ولوحة تحكم باستخدام React.',
        tags: ['React', 'AI Agents', 'RAG', 'Groq LLM', 'Forecasting'],
        icon: Boxes,
        number: '01',
      },
      {
        title: 'AI Business Development Office',
        category: 'منصة لذكاء الأعمال والربط التجاري',
        description: 'تصور لمنصة تساعد على اكتشاف الفرص التجارية والربط بين المشترين والموردين في القطاعات الصناعية والسلعية، مع Backend باستخدام FastAPI وسجلات منظمة للأدلة.',
        tags: ['Python', 'FastAPI', 'SQLite', 'Matching'],
        icon: BrainCircuit,
        number: '02',
      },
      {
        title: 'Surface Deformation Prediction',
        category: 'تعلم الآلة والنمذجة التنبؤية',
        description: 'مشروع تنبؤ واسع النطاق باستخدام أكثر من 4.4 مليون سجل عبر أكثر من 15 ألف موقع و288 تاريخاً. حقق نموذج Random Forest الأساسي معامل تحديد R² بقيمة 0.9984.',
        tags: ['Python', 'Scikit-learn', 'Random Forest', 'Pandas'],
        icon: TrendingUp,
        number: '03',
      },
      {
        title: 'GymFlow',
        category: 'تطبيق لإدارة خدمات اللياقة البدنية',
        description: 'واجهة لإدارة خدمات اللياقة البدنية ومتابعة التواصل بين المدربة والمشتركات، وتشمل أقسام المشتركات والتمارين والخطط الغذائية والمواعيد.',
        tags: ['React', 'Vite', 'CSS', 'Framer Motion'],
        icon: Laptop,
        number: '04',
      },
      {
        title: 'Spotify Dataset Analysis & ML',
        category: 'تحليل البيانات وتعلم الآلة',
        description: 'مشروع لاستكشاف وتحليل بيانات Spotify، يتضمن التحليل الاستكشافي للبيانات وتجربة نماذج تعلم آلة مختلفة.',
        tags: ['Python', 'EDA', 'Random Forest', 'SVM', 'KNN'],
        link: 'https://lnkd.in/p/e_XdZQgt',
        icon: Database,
        number: '05',
      },
      {
        title: 'Customer Churn Prediction',
        category: 'التحليلات التنبؤية',
        description: 'مشروع تعلم آلة للتنبؤ باحتمالية فقدان العملاء ومقارنة نماذج Boosting لدعم قرارات الاحتفاظ بالعملاء.',
        tags: ['Python', 'LightGBM', 'XGBoost', 'Scikit-learn'],
        link: 'https://lnkd.in/p/edR8sFJn',
        icon: TrendingUp,
        number: '06',
      },
      {
        title: 'Computer Vision with Transformers',
        category: 'الرؤية الحاسوبية والتعلم العميق',
        description: 'تطبيق واستكشاف نماذج الرؤية المعتمدة على Transformers في اكتشاف العناصر وفهم محتوى الفيديو.',
        tags: ['DETR', 'ViT', 'OWL-ViT', 'VideoMAE'],
        link: 'https://lnkd.in/p/ey42R93e',
        icon: BrainCircuit,
        number: '07',
      },
      {
        title: 'Bee Sound',
        category: 'تطوير واجهة متجر إلكتروني',
        description: 'مشروع واجهة متجر إلكتروني متجاوبة باستخدام تقنيات الويب الأساسية وBootstrap.',
        tags: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
        link: 'https://lnkd.in/p/evee-336',
        icon: Laptop,
        number: '08',
      },
      {
        title: 'QuickFood',
        category: 'تصميم وتطوير Landing Page',
        description: 'صفحة تعريفية لخدمة طعام، تم فيها تحويل التصميم إلى تجربة ويب متجاوبة.',
        tags: ['Figma', 'HTML', 'CSS'],
        link: 'https://lnkd.in/p/eVZDg2v9',
        icon: Code2,
        number: '09',
      },
    ],
    themeNames: ['أزرق ليلي', 'وهج بنفسجي', 'وهج المحيط']
  }
}
const themeOrder = ['midnight', 'purple', 'ocean']

// Resolve certificate images from the original folder structure inside public/certificates.
const certificateAsset = (path) => `${import.meta.env.BASE_URL}${encodeURI(path)}`

const certificateGroups = [
  { id: 'academic', title: 'Academic Education', titleAr: 'التعليم الأكاديمي', description: 'A strong engineering foundation.', descriptionAr: 'أساس هندسي قوي.', items: [
    { src: certificateAsset('certificates/شهادة التخرج من الجامعه .jpeg'), title: "شهادة التخرج من الجامعه" },
  ] },
  { id: 'ai', title: 'AI & Machine Learning', titleAr: 'الذكاء الاصطناعي وتعلم الآلة', description: 'Exploring intelligent technologies.', descriptionAr: 'استكشاف التقنيات الذكية.', items: [
    { src: certificateAsset('certificates/AI Hackthon.jpeg'), title: "AI Hackathon" },
    { src: certificateAsset('certificates/AI IBM .png'), title: "AI IBM" },
    { src: certificateAsset('certificates/Coursera AI.jpeg'), title: "Coursera AI" },
    { src: certificateAsset('certificates/Coursera IBM AI .png'), title: "Coursera IBM AI" },
    { src: certificateAsset('certificates/DEPI certificate.png'), title: "DEPI certificate" },
    { src: certificateAsset('certificates/ITI-Mahara Tech/AI mahara tech.png'), title: "AI mahara tech" },
    { src: certificateAsset('certificates/Manara Tech/generative ai manara.jpeg'), title: "generative ai manara" },
    { src: certificateAsset('certificates/Manara Tech/Manara AI Tools.png'), title: "Manara AI Tools" },
    { src: certificateAsset('certificates/Manara Tech/ML Manara .png'), title: "ML Manara" },
    { src: certificateAsset('certificates/NTImachine learning.png'), title: "NTI Machine Learning" },
    { src: certificateAsset('certificates/Nvidia Deep Learning.png'), title: "Nvidia Deep Learning" },
  ] },
  { id: 'data', title: 'Data Science & Business Analytics', titleAr: 'علوم البيانات وتحليلات الأعمال', description: 'Turning data into decisions.', descriptionAr: 'تحويل البيانات لقرارات.', items: [
    { src: certificateAsset('certificates/Eyouth-Business Analytics/Eyouth Data Analysis Awareness.png'), title: "Eyouth Data Analysis Awareness" },
    { src: certificateAsset('certificates/Eyouth-Business Analytics/Eyouth Data Analysis.png'), title: "Eyouth Data Analysis" },
    { src: certificateAsset('certificates/Eyouth-Business Analytics/Eyouth Data Driven Decision.png'), title: "Eyouth Data Driven Decision" },
    { src: certificateAsset('certificates/Eyouth-Business Analytics/Eyouth Excel.png'), title: "Eyouth Excel" },
    { src: certificateAsset('certificates/Eyouth-Business Analytics/Eyouth Power Bi.png'), title: "Eyouth Power Bi" },
    { src: certificateAsset('certificates/Manara Tech/data visualisation manara.jpeg'), title: "data visualisation manara" },
  ] },
  { id: 'development', title: 'Software & Web Development', titleAr: 'تطوير البرمجيات والويب', description: 'Building practical digital skills.', descriptionAr: 'بناء مهارات رقمية عملية.', items: [
    { src: certificateAsset('certificates/ITI-Mahara Tech/JavaScript.jpeg'), title: "JavaScript" },
    { src: certificateAsset('certificates/ITI-Mahara Tech/modern JavaScript.jpeg'), title: "modern JavaScript" },
    { src: certificateAsset('certificates/ITI-Mahara Tech/type script mahara.png'), title: "type script mahara" },
    { src: certificateAsset('certificates/Manara Tech/front end manara.jpeg'), title: "front end manara" },
    { src: certificateAsset('certificates/Manara Tech/manara Js.jpeg'), title: "manara Js" },
    { src: certificateAsset('certificates/Manara Tech/professional english manara.jpeg'), title: "professional english manara" },
    { src: certificateAsset('certificates/NTI web design.jpg'), title: "NTI Web Design" },
    { src: certificateAsset('certificates/Sprints - Microsoft/sprints Web development.png'), title: "sprints Web development" },
    { src: certificateAsset('certificates/Sprints - Microsoft/sprintsPython1.png'), title: "sprintsPython1" },
    { src: certificateAsset('certificates/Sprints - Microsoft/sprintsUIUX(1).png'), title: "sprintsUIUX(1)" },
  ] },
  { id: 'professional', title: 'Professional Programs', titleAr: 'برامج التطوير المهني', description: 'Growing beyond the classroom.', descriptionAr: 'تطور مستمر خارج الدراسة.', items: [
    { src: certificateAsset('certificates/Cloud Security NTI.png'), title: "Cloud Security NTI" },
    { src: certificateAsset('certificates/Harvard 1.png'), title: "Harvard Certificate" },
    { src: certificateAsset('certificates/Sprints - Microsoft/sprintsDigitalMarketing2.png'), title: "sprintsDigitalMarketing2" },
    { src: certificateAsset('certificates/Sprints - Microsoft/sprintsProductManagement2.png'), title: "sprintsProductManagement2" },
  ] },
  { id: 'freelance', title: 'Freelancing & Career Growth', titleAr: 'العمل الحر والتطور المهني', description: 'Turning skills into opportunities.', descriptionAr: 'تحويل المهارات لفرص.', items: [
    { src: certificateAsset('certificates/freelance/Freelancing1 Mahara.png'), title: "Freelancing1 Mahara" },
    { src: certificateAsset('certificates/freelance/Itida Gigs .png'), title: "Itida Gigs" },
    { src: certificateAsset('certificates/freelance/Khamsat.png'), title: "Khamsat" },
    { src: certificateAsset('certificates/freelance/mostaql.png'), title: "mostaql" },
    { src: certificateAsset('certificates/freelance/upwork.png'), title: "upwork" },
  ] },
  { id: 'community', title: 'Volunteering & Community', titleAr: 'التطوع والمشاركة المجتمعية', description: 'Learning through contribution.', descriptionAr: 'التعلم من خلال المشاركة.', items: [
    { src: certificateAsset('certificates/Voulenteering/BET OC member.jpg'), title: "BET OC member" },
    { src: certificateAsset('certificates/Voulenteering/BET.jpeg'), title: "BET" },
    { src: certificateAsset('certificates/Voulenteering/IEEE.jpeg'), title: "IEEE" },
  ] },
  { id: 'workshops', title: 'Workshops & Events', titleAr: 'ورش العمل والفعاليات', description: 'New ideas, new perspectives.', descriptionAr: 'أفكار وتجارب جديدة.', items: [
    { src: certificateAsset('certificates/workspaces/FTC Event2025.png'), title: "FTC Event2025" },
    { src: certificateAsset('certificates/workspaces/Maharat Google&Bank Misr.png'), title: "Maharat Google&Bank Misr" },
    { src: certificateAsset('certificates/workspaces/soft skills.jpeg'), title: "soft skills" },
  ] },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [language, setLanguage] = useState('en')
  const [theme, setTheme] = useState('midnight')
  const [lightMode, setLightMode] = useState(false)
  const [activeReview, setActiveReview] = useState(null)
  const [activeCertificate, setActiveCertificate] = useState(null)
  const t = translations[language]
  const isArabic = language === 'ar'
  const changeTheme = () => setTheme((current) => themeOrder[(themeOrder.indexOf(current) + 1) % themeOrder.length])

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.15 },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  }

  return (
    <main className={`portfolio theme-${theme} ${lightMode ? "theme-light" : ""}`} lang={language} dir={isArabic ? "rtl" : "ltr"}>
      {/* Animated Background */}
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />
      <div className="background-glow glow-three" />
      <div className="grid-overlay" />

      {/* Navbar */}
      <header className="navbar">
        <a href="#home" className="logo">
          H<span>.</span>
        </a>

        <nav className={menuOpen ? 'nav-links active' : 'nav-links'}>
          {t.nav.map((link, index) => (
            <a key={link} href={`#${['home', 'about', 'skills', 'projects', 'certifications', 'freelance', 'reviews', 'contact'][index]}`} onClick={() => setMenuOpen(false)} className={index === 0 ? 'nav-active' : ''}>
              {link}
            </a>
          ))}
        </nav>
        <div className="nav-tools">
          <button className="nav-tool-button language-toggle" onClick={() => setLanguage(isArabic ? 'en' : 'ar')} aria-label="Toggle language">
            <Languages size={16} /> {isArabic ? 'EN' : 'عربي'}
          </button>
          <button
            className="nav-tool-button theme-toggle"
            onClick={changeTheme}
            aria-label="Change accent colors"
            title={t.themeNames[(themeOrder.indexOf(theme) + 1) % themeOrder.length]}
          >
            <Palette size={16} />
          </button>
          <button
            className="nav-tool-button mode-toggle"
            onClick={() => setLightMode((current) => !current)}
            aria-label={lightMode ? 'Switch to dark mode' : 'Switch to light mode'}
            title={lightMode ? 'Dark mode' : 'Light mode'}
          >
            {lightMode ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <a href="#contact" className="nav-contact">{t.talk} <ArrowUpRight size={16} /></a>
        </div>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="show"
        >
          <motion.div className="availability" variants={item}>
            <span className="status-dot" />
            {t.available}
            <Sparkles size={14} />
          </motion.div>

          <motion.p className="hero-intro" variants={item}>
            {t.hello}
          </motion.p>

          <motion.h1 variants={item}>
            Hanin
            <br />
            <span className="gradient-text">Hegazy.</span>
          </motion.h1>

          <motion.div className="hero-role" variants={item}>
            <Code2 size={19} />
            <span>{t.role}</span>
            <span className="role-divider">|</span>
            <span className="role-highlight">{t.field}</span>
          </motion.div>

          <motion.p className="hero-description" variants={item}>
            {t.hero}
          </motion.p>

          <motion.div className="hero-actions" variants={item}>
            <a href="#projects" className="primary-button">
              {t.explore} <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              {t.contact}
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div className="social-links" variants={item}>
            <span>{t.find}</span>

            <a
              href="https://www.linkedin.com/in/hanin-hegazy/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={19} />
            </a>

            <a
              href="https://github.com/haninhegazy"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={19} />
            </a>

            <a href="mailto:hanenhegazy2003@gmail.com" aria-label="Email">
              <Mail size={19} />
            </a>
          </motion.div>
        </motion.div>

        {/* Hero Visual */}
        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8, rotate: -8 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="profile-card">
            <div className="card-top">
              <span className="card-dot" />
              <span className="card-dot" />
              <span className="card-dot" />
              <span className="card-label">{t.creative}</span>
            </div>

            <div className="profile-symbol">
              <img
                src="/hanin.jpeg"
                alt="Hanin Hegazy"
                className="profile-photo"
              />
              <div className="symbol-ring" />
            </div>

            <div className="profile-info">
              <span>{t.engineering}</span>
              <h3>{t.profileTitle}</h3>
              <p>{t.profileText}</p>
            </div>

            <div className="code-decoration">
              <span>{'<'} code / {'>'}</span>
              <span>AI + DATA + SOFTWARE</span>
            </div>
          </div>

          {/* Floating Animations */}
          <motion.div
            className="floating-chip chip-one"
            animate={{ y: [0, -12, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Sparkles size={16} />
            {t.innovation}
          </motion.div>

          <motion.div
            className="floating-chip chip-two"
            animate={{ y: [0, 12, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Code2 size={16} />
            {t.development}
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="scroll-indicator"
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 1.8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <span />
          {t.scroll}
        </motion.div>
      </section>

      {/* About Section */}
      <section className="about-section" id="about">
        <div className="about-container">
          <motion.div
            className="about-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="strip-number">{t.aboutLabel}</span>
            <h2>
              {t.aboutTitle} <span className="gradient-text">{t.aboutEnd}</span>
            </h2>
            <p className="about-subtitle">
              {t.aboutSubtitle}
            </p>
          </motion.div>

          <motion.div
            className="about-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {t.about.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </motion.div>

          <div className="expertise-grid">
            {expertise.map((item, index) => {
              const Icon = item.icon

              return (
                <motion.div
                  className="expertise-card"
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <div className="expertise-icon">
                    <Icon size={23} />
                  </div>

                  <h3>{t.expertise[index][0]}</h3>
                  <p>{t.expertise[index][1]}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>


      {/* Skills Section */}
      <section className="skills-section" id="skills">
        <div className="skills-container">
          <motion.div
            className="skills-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="strip-number">{t.skillsLabel}</span>
            <h2>
              {t.skillsTitle} <span className="gradient-text">{t.skillsEnd}</span>
            </h2>
            <p className="skills-subtitle">
              {t.skillsSubtitle}
            </p>
          </motion.div>

          <div className="skills-grid">
            {skillCategories.map((category, index) => {
              const Icon = category.icon

              return (
                <motion.div
                  className="skill-category"
                  key={category.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.12 }}
                >
                  <div className="skill-category-header">
                    <div className="skill-category-icon">
                      <Icon size={22} />
                    </div>
                    <h3>{t.categories[index]}</h3>
                  </div>

                  <div className="skill-tags">
                    {category.skills.map((skill) => (
                      <span className="skill-tag" key={skill}>
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>


      {/* Projects Section */}
      <section className="projects-section" id="projects">
        <div className="projects-container">
          <motion.div
            className="projects-heading"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <span className="strip-number">{t.projectsLabel}</span>
            <h2>
              {t.projectsTitle}{' '}
              <span className="gradient-text">{t.projectsEnd}</span>
            </h2>
            <p className="projects-subtitle">{t.projectsSubtitle}</p>
          </motion.div>

          <div className="projects-grid">
            {t.projects.map((project, index) => {
              const Icon = project.icon

              return (
                <motion.article
                  className="project-card"
                  key={project.title}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: index * 0.1 }}
                >
                  <div className="project-card-top">
                    <div className="project-icon">
                      <Icon size={24} />
                    </div>
                    <div className="project-top-meta">
                      {project.status === 'development' && (
                        <span className="project-status">
                          {isArabic ? 'قيد التطوير' : 'Under Development'}
                        </span>
                      )}
                      <span className="project-number">{project.number}</span>
                    </div>
                  </div>

                  <span className="project-category">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>

                  <div className="project-tags">
                    {project.tags.map((tag) => (
                      <span className="project-tag" key={tag}>{tag}</span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    {project.link ? (
                      <a href={project.link} target="_blank" rel="noreferrer">
                        <span>{isArabic ? 'عرض المشروع' : 'VIEW PROJECT'}</span>
                        <ArrowUpRight size={17} />
                      </a>
                    ) : (
                      <>
                        <span>{project.status === 'development'
                          ? (isArabic ? 'قيد التطوير' : 'IN DEVELOPMENT')
                          : t.projectCta}</span>
                        <ArrowUpRight size={17} />
                      </>
                    )}
                  </div>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>


      {/* Certifications */}
      <section className="certifications-section" id="certifications">
        <div className="certifications-container">
          <motion.div
            className="certifications-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="strip-number">{isArabic ? '04 / رحلتي التعليمية والمهنية' : '04 / LEARNING JOURNEY'}</span>
            <h2>
              {isArabic ? 'الشهادات و' : 'Certifications & '}
              <span className="gradient-text">{isArabic ? 'الإنجازات.' : 'Achievements.'}</span>
            </h2>
            <p className="certifications-subtitle">
              {isArabic
                ? 'كل شهادة تمثل خطوة جديدة في رحلتي نحو التعلم والتطور المهني.'
                : 'Every certificate represents another step in my journey of learning and professional growth.'}
            </p>
            <div className="certifications-stats">
              <div><strong>43</strong><span>{isArabic ? 'شهادة وإنجاز' : 'Certificates & Achievements'}</span></div>
              <div><strong>08</strong><span>{isArabic ? 'مجالات متنوعة' : 'Learning Categories'}</span></div>
              <div><Award size={23} /><span>{isArabic ? 'تعلم مستمر' : 'Always Learning'}</span></div>
            </div>
          </motion.div>

          <div className="certificate-groups">
            {certificateGroups.map((group, groupIndex) => (
              <motion.section
                className="certificate-group"
                key={group.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{ duration: 0.55, delay: groupIndex * 0.04 }}
              >
                <div className="certificate-group-heading">
                  <div className="certificate-group-icon">
                    {group.id === 'academic' ? <GraduationCap size={22} /> : <Award size={21} />}
                  </div>
                  <div>
                    <span className="certificate-group-kicker">{String(groupIndex + 1).padStart(2, '0')} / {isArabic ? 'المجموعة' : 'CATEGORY'}</span>
                    <h3>{isArabic ? group.titleAr : group.title}</h3>
                    <p>{isArabic ? group.descriptionAr : group.description}</p>
                  </div>
                  <span className="certificate-group-count">{String(group.items.length).padStart(2, '0')}</span>
                </div>

                <div className="certificate-grid">
                  {group.items.map((certificate, index) => (
                    <motion.button
                      type="button"
                      className="certificate-card"
                      key={certificate.src}
                      onClick={() => setActiveCertificate({ ...certificate, group: isArabic ? group.titleAr : group.title })}
                      whileHover={{ y: -7 }}
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: index * 0.035 }}
                      aria-label={`${isArabic ? 'عرض الشهادة' : 'View certificate'}: ${certificate.title}`}
                    >
                      <span className="certificate-image-wrap">
                        <img src={certificate.src} alt={certificate.title} loading="lazy" />
                        <span className="certificate-view"><ArrowUpRight size={18} /></span>
                      </span>
                      <span className="certificate-card-copy">
                        <strong>{certificate.title}</strong>
                        <small>{isArabic ? 'اضغطي لعرض الشهادة' : 'A step in my learning journey'}</small>
                      </span>
                    </motion.button>
                  ))}
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </section>

      {/* Freelance Platforms */}
      <section className="freelance-section" id="freelance">
        <div className="freelance-container">
          <motion.div
            className="freelance-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="strip-number">{isArabic ? '05 / تواجدي على منصات العمل الحر' : '05 / FREELANCE PRESENCE'}</span>
            <h2>
              {isArabic ? 'اعثر عليّ على' : 'Find me on'}{' '}
              <span className="gradient-text">{isArabic ? 'منصات العمل الحر.' : 'Freelance Platforms.'}</span>
            </h2>
            <p className="freelance-subtitle">
              {isArabic
                ? 'يمكنك الاطلاع على ملفاتي المهنية وخدماتي والتواصل معي من خلال المنصات التالية.'
                : 'Explore my freelance profiles, services, and professional presence across these platforms.'}
            </p>
          </motion.div>

          <div className="freelance-grid">
            {[
              { name: 'Khamsat', label: isArabic ? 'خمسات' : 'Microservices Marketplace', initials: '5', domain: 'khamsat.com', url: 'https://khamsat.com/user/hanin_hegazy_2003', tone: 'khamsat' },
              { name: 'Mostaql', label: isArabic ? 'مستقل' : 'Independent Freelance Work', initials: 'M', domain: 'mostaql.com', url: 'https://mostaql.com/u/hanin_hegazy', tone: 'mostaql' },
              { name: 'Kafiil', label: isArabic ? 'كفيل' : 'Freelance Services', initials: 'K', domain: 'kafiil.com', url: 'https://kafiil.com/u/hanen_hegazy', tone: 'kafiil' },
              { name: 'Nafezly', label: isArabic ? 'نفذلي' : 'Freelance Marketplace', initials: 'N', domain: 'nafezly.com', url: 'https://nafezly.com/u/hanin_hegazy', tone: 'nafezly' },
              { name: 'Freelancer', label: isArabic ? 'فريلانسر' : 'Global Freelance Platform', initials: 'F', domain: 'freelancer.com', url: 'https://www.freelancer.com/u/hanenhegazy', tone: 'freelancer' },
              { name: 'Freelance Yard', label: isArabic ? 'فريلانس يارد' : 'Freelancer Profile', initials: 'FY', domain: 'freelanceyard.com', url: 'https://freelanceyard.com/en/freelancers/hanin-hegazy', tone: 'yard' },
            ].map((platform, index) => (
              <motion.a
                className="freelance-card"
                key={platform.name}
                href={platform.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
              >
                <span className={`freelance-logo freelance-${platform.tone}`}>
                  <img
                    src={`https://www.google.com/s2/favicons?domain=${platform.domain}&sz=128`}
                    alt={`${platform.name} logo`}
                    onError={(event) => { event.currentTarget.style.display = 'none' }}
                  />
                  <span>{platform.initials}</span>
                </span>
                <span className="freelance-card-copy">
                  <strong>{platform.name}</strong>
                  <small>{platform.label}</small>
                </span>
                <ArrowUpRight size={19} className="freelance-arrow" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>


      {/* Reviews Section */}
      <section className="reviews-section" id="reviews">
        <div className="reviews-container">
          <motion.div
            className="reviews-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="strip-number">{isArabic ? '06 / آراء العملاء والزملاء' : '06 / CLIENT & COLLEAGUE FEEDBACK'}</span>
            <h2>
              {isArabic ? 'كلمات تعكس' : 'Words that reflect'}{' '}
              <span className="gradient-text">{isArabic ? 'تجربتي.' : 'the experience.'}</span>
            </h2>
            <p className="reviews-subtitle">
              {isArabic
                ? 'آراء العملاء وتوصيات الزملاء والمدربين حول التعاون والعمل المشترك.'
                : 'Client feedback and professional recommendations from people I have worked and collaborated with.'}
            </p>
          </motion.div>

          <div className="review-group">
            <div className="review-group-heading">
              <div>
                <span className="review-kicker">KHAMSAT</span>
                <h3>{isArabic ? 'تقييمات العملاء' : 'Client Reviews'}</h3>
              </div>
              <span className="review-count">06 {isArabic ? 'تقييمات' : 'REVIEWS'}</span>
            </div>
            <div className="review-grid review-grid-khamsat">
              {Array.from({ length: 6 }, (_, index) => ({
                src: `/reviews/khamsat/${index + 1}.jpeg`,
                alt: `Khamsat client review ${index + 1}`,
                platform: 'Khamsat',
              })).map((review, index, items) => (
                <motion.button
                  type="button"
                  className="review-image-card review-image-card-khamsat"
                  key={review.src}
                  onClick={() => setActiveReview({ items, index })}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  aria-label={`${isArabic ? 'عرض تقييم خمسات' : 'View Khamsat review'} ${index + 1}`}
                >
                  <img src={review.src} alt={review.alt} loading="lazy" />
                  <span className="review-image-overlay"><span>{isArabic ? 'اضغط للتكبير' : 'Click to enlarge'}</span><ArrowUpRight size={17} /></span>
                </motion.button>
              ))}
            </div>
          </div>

          <div className="review-group">
            <div className="review-group-heading">
              <div>
                <span className="review-kicker">LINKEDIN</span>
                <h3>{isArabic ? 'توصيات مهنية' : 'Professional Recommendations'}</h3>
              </div>
              <span className="review-count">09 {isArabic ? 'توصيات' : 'RECOMMENDATIONS'}</span>
            </div>
            <div className="review-grid review-grid-linkedin">
              {Array.from({ length: 9 }, (_, index) => ({
                src: `/reviews/linkedin/${index + 1}.jpeg`,
                alt: `LinkedIn recommendation ${index + 1}`,
                platform: 'LinkedIn',
              })).map((review, index, items) => (
                <motion.button
                  type="button"
                  className="review-image-card review-image-card-linkedin"
                  key={review.src}
                  onClick={() => setActiveReview({ items, index })}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  aria-label={`${isArabic ? 'عرض توصية لينكدإن' : 'View LinkedIn recommendation'} ${index + 1}`}
                >
                  <img src={review.src} alt={review.alt} loading="lazy" />
                  <span className="review-image-overlay"><span>{isArabic ? 'اضغط للتكبير' : 'Click to enlarge'}</span><ArrowUpRight size={17} /></span>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {activeCertificate && (
        <div className="certificate-lightbox" role="dialog" aria-modal="true" aria-label={isArabic ? 'عرض الشهادة' : 'Certificate viewer'} onClick={() => setActiveCertificate(null)}>
          <button className="certificate-lightbox-close" type="button" onClick={() => setActiveCertificate(null)} aria-label={isArabic ? 'إغلاق' : 'Close'}><X size={24} /></button>
          <div className="certificate-lightbox-meta">
            <span>{activeCertificate.group}</span>
            <strong>{activeCertificate.title}</strong>
          </div>
          <img src={activeCertificate.src} alt={activeCertificate.title} onClick={(event) => event.stopPropagation()} />
        </div>
      )}

      {activeReview && (
        <div className="review-lightbox" role="dialog" aria-modal="true" aria-label={isArabic ? 'عرض التقييم' : 'Review image viewer'} onClick={() => setActiveReview(null)}>
          <button className="review-lightbox-close" type="button" onClick={() => setActiveReview(null)} aria-label={isArabic ? 'إغلاق' : 'Close'}>
            <X size={24} />
          </button>
          <button
            className="review-lightbox-nav review-lightbox-prev"
            type="button"
            aria-label={isArabic ? 'الصورة السابقة' : 'Previous image'}
            onClick={(event) => {
              event.stopPropagation()
              setActiveReview((current) => ({ ...current, index: (current.index - 1 + current.items.length) % current.items.length }))
            }}
          >
            <ChevronLeft size={26} />
          </button>
          <img
            className="review-lightbox-image"
            src={activeReview.items[activeReview.index].src}
            alt={activeReview.items[activeReview.index].alt}
            onClick={(event) => event.stopPropagation()}
          />
          <button
            className="review-lightbox-nav review-lightbox-next"
            type="button"
            aria-label={isArabic ? 'الصورة التالية' : 'Next image'}
            onClick={(event) => {
              event.stopPropagation()
              setActiveReview((current) => ({ ...current, index: (current.index + 1) % current.items.length }))
            }}
          >
            <ChevronRight size={26} />
          </button>
          <span className="review-lightbox-counter">
            {activeReview.index + 1} / {activeReview.items.length} · {activeReview.items[activeReview.index].platform}
          </span>
        </div>
      )}

      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="contact-container">
          <motion.div
            className="contact-heading"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
          >
            <span className="strip-number">{isArabic ? '07 / تواصل معي' : '07 / GET IN TOUCH'}</span>
            <h2>
              {isArabic ? 'لنبنِ شيئاً' : "Let's build something"}{' '}
              <span className="gradient-text">{isArabic ? 'مميزاً.' : 'great.'}</span>
            </h2>
            <p className="contact-subtitle">
              {isArabic
                ? 'هل لديك فرصة أو فكرة مشروع؟ يسعدني التواصل ومناقشة كيف يمكنني المساهمة.'
                : "Have an opportunity or an idea in mind? I'd love to connect and explore how I can contribute."}
            </p>
          </motion.div>

          <motion.div
            className="contact-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.12 }}
          >
            <div className="contact-card-copy">
              <span className="contact-eyebrow">{isArabic ? 'ابدأ محادثة' : 'START A CONVERSATION'}</span>
              <h3>{isArabic ? 'خلينا نتواصل ونتعرف على فكرتك.' : "Let's connect and talk about your next idea."}</h3>
              <p>
                {isArabic
                  ? 'متاحة للتواصل بخصوص فرص العمل، التعاون، ومشروعات البرمجيات والذكاء الاصطناعي وتحليل البيانات.'
                  : "I'm open to discussing career opportunities, collaborations, and projects in software development, AI, and data science."}
              </p>
              <a className="contact-email-button" href="mailto:hanenhegazy2003@gmail.com">
                <Mail size={18} />
                {isArabic ? 'راسليني عبر البريد' : 'Send me an email'}
                <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="contact-links">
              <a href="mailto:hanenhegazy2003@gmail.com" className="contact-link">
                <span className="contact-link-icon"><Mail size={20} /></span>
                <span><small>{isArabic ? 'البريد الإلكتروني' : 'EMAIL'}</small><strong>hanenhegazy2003@gmail.com</strong></span>
                <ArrowUpRight size={17} />
              </a>
              <a href="https://wa.me/201010467323" target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-icon"><MessageCircle size={20} /></span>
                <span><small>WHATSAPP</small><strong>+20 101 046 7323</strong></span>
                <ArrowUpRight size={17} />
              </a>
              <a href="https://www.linkedin.com/in/hanin-hegazy/" target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-icon"><Linkedin size={20} /></span>
                <span><small>LINKEDIN</small><strong>{isArabic ? 'تواصل معي على لينكدإن' : 'Connect on LinkedIn'}</strong></span>
                <ArrowUpRight size={17} />
              </a>
              <a href="https://github.com/haninhegazy" target="_blank" rel="noreferrer" className="contact-link">
                <span className="contact-link-icon"><Github size={20} /></span>
                <span><small>GITHUB</small><strong>{isArabic ? 'استكشف مشروعاتي' : 'Explore my repositories'}</strong></span>
                <ArrowUpRight size={17} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="portfolio-footer">
        <span>HANIN HEGAZY © 2026</span>
        <span>{t.footer}</span>
      </footer>
    </main>
  )
}

export default App
