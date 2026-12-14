export interface ExperienceItem {
  id: string;
  number: string;
  period: string;
  role: string;
  company: string;
  type: string;
  location: string;
  intlBadge?: string;
  current: boolean;
  url?: string;
  logo?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  overview: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  degree: string;
  field: string;
  institution: string;
  period: string;
  location: string;
  curriculum?: string;
}

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "careerbridges",
    number: "01",
    period: "Current",
    role: "Technical & Platform Lead",
    company: "CareerBridges",
    type: "Contract",
    location: "Remote (India · GCC · International)",
    intlBadge: "INDIA • GCC • INTERNATIONAL",
    current: true,
    url: "https://www.careerbridges.in",
    logo: {
      src: "/projects/careerbridges/logo-horizontal-light.svg",
      alt: "CareerBridges official logo",
      width: 452,
      height: 128
    },
    overview:
      "Leading the technical direction and platform development of CareerBridges, a career services platform providing CV assistance and job application support to customers across India, GCC countries, and international markets.",
    responsibilities: [
      "Leading technical architecture and platform development.",
      "Designing and implementing full-stack application features.",
      "Managing production infrastructure, deployment, and release workflows.",
      "Integrating payment processing and transactional email services.",
      "Implementing secure authentication, customer workflows, and administrative operations.",
      "Managing database architecture, private document storage, and access controls.",
      "Overseeing technical SEO, website performance, and production readiness.",
      "Coordinating platform reliability, testing, and operational improvements."
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL (Neon)",
      "Railway",
      "Cloudflare R2",
      "Razorpay",
      "Brevo"
    ]
  },
  {
    id: "freelancing",
    number: "02",
    period: "Independent / Ongoing",
    role: "Full Stack Software Developer",
    company: "Freelancing",
    type: "Freelance",
    location: "Remote",
    intlBadge: "INDEPENDENT CLIENT WORK",
    current: true,
    overview:
      "Independent client engagements focused on designing, developing, integrating, and deploying bespoke web applications, backend APIs, and business systems.",
    responsibilities: [
      "Translating raw business requirements into complete technical specifications, data models, and component architectures.",
      "Engineering full-stack web applications and responsive client interfaces tailored to client operational needs.",
      "Designing robust REST APIs and database-backed systems with MySQL, MongoDB, and relational storage.",
      "Implementing secure token authentication, role-based access control (RBAC), and admin control dashboards.",
      "Handling end-to-end cloud deployment, server configuration, runtime testing, and final client delivery."
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "SQL / Databases",
      "Authentication / RBAC",
      "Deployment"
    ]
  }
];

export const EXPERIENCES_AR: ExperienceItem[] = [
  {
    id: "careerbridges",
    number: "01",
    period: "حالياً",
    role: "القائد التقني وتطوير المنصة",
    company: "CareerBridges",
    type: "عقد عمل تجاري",
    location: "عن بُعد (الهند · الخليج · دولي)",
    intlBadge: "الهند • الخليج • أسواق دولية",
    current: true,
    url: "https://www.careerbridges.in",
    logo: {
      src: "/projects/careerbridges/logo-horizontal-light.svg",
      alt: "الشعار الرسمي لمنصة CareerBridges",
      width: 452,
      height: 128
    },
    overview:
      "قيادة التوجه التقني وتطوير منصة CareerBridges، وهي منصة خدمات مهنية تقدم المساعدة في السيرة الذاتية ودعم التقديم على الوظائف للعملاء في الهند ودول الخليج والأسواق الدولية.",
    responsibilities: [
      "قيادة البنية التقنية وتطوير المنصة.",
      "تصميم وتنفيذ ميزات التطبيق المتكاملة (Full-Stack).",
      "إدارة البنية التحتية للإنتاج وسير عمل النشر والإصدارات.",
      "دمج معالجة المدفوعات وخدمات البريد الإلكتروني للمعاملات.",
      "تطبيق المصادقة الآمنة ومسارات عمل العملاء والعمليات الإدارية.",
      "إدارة بنية قاعدة البيانات والتخزين الخاص للمستندات وضوابط الوصول.",
      "الإشراف على التحسين التقني لمحركات البحث (SEO) وأداء الموقع وجاهزية الإنتاج.",
      "تنسيق موثوقية المنصة والاختبارات والتحسينات التشغيلية."
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Prisma ORM",
      "PostgreSQL (Neon)",
      "Railway",
      "Cloudflare R2",
      "Razorpay",
      "Brevo"
    ]
  },
  {
    id: "freelancing",
    number: "02",
    period: "مشاريع مستقلة / مستمر",
    role: "مطور برمجيات متكامل (Full Stack)",
    company: "العمل الحر والمشاريع المستقلة",
    type: "عمل حر ومشاريع تعاقدية",
    location: "عن بُعد",
    intlBadge: "مشاريع عملاء مستقلة",
    current: true,
    overview:
      "تنفيذ مشاريع برمجية مستقلة للعملاء تركز على تصميم وتطوير ودمج ونشر تطبيقات الويب المخصصة، الواجهات البرمجية الخلفية (APIs)، وأنظمة الأعمال.",
    responsibilities: [
      "تحويل متطلبات الأعمال المبدئية إلى مواصفات فنية متكاملة، ونماذج بيانات، وبنى مكونات واضحة.",
      "هندسة تطبيقات ويب شاملة وواجهات مستخدم متجاوبة ومصممة خصيصاً لتلبية الاحتياجات التشغيلية للعملاء.",
      "تصميم واجهات برمجية قوية (REST APIs) وأنظمة مدعومة بقواعد البيانات عبر MySQL و MongoDB ونماذج التخزين العلائقية.",
      "تطبيق المصادقة الآمنة بالرموز، والتحكم في الوصول المستند إلى الأدوار (RBAC)، ولوحات التحكم الإدارية.",
      "إدارة النشر السحابي الشامل، تهيئة الخوادم، اختبار بيئات التشغيل، والتسليم النهائي الموثوق للعميل."
    ],
    technologies: [
      "React",
      "TypeScript",
      "Node.js",
      "REST APIs",
      "SQL / Databases",
      "Authentication / RBAC",
      "Deployment"
    ]
  }
];

export const EDUCATION: EducationItem = {
  degree: "Bachelor of Technology",
  field: "Information Technology",
  institution: "Lovely Professional University",
  period: "Aug 2023 – Jul 2027",
  location: "Jalandhar, Punjab, India",
  curriculum:
    "Core computer science foundation: Data Structures & Algorithms, Database Management Systems, Computer Networks, Software Engineering Principles, and Web Application Architecture."
};

export const EDUCATION_AR: EducationItem = {
  degree: "بكالوريوس التكنولوجيا (B.Tech)",
  field: "تكنولوجيا المعلومات (IT)",
  institution: "جامعة لوفلي بروفيشينال (Lovely Professional University)",
  period: "أغسطس 2023 – يوليو 2027",
  location: "جالاندار، البنجاب، الهند",
  curriculum:
    "أسس علوم وهندسة الحاسوب المعمقة: هياكل البيانات والخوارزميات، أنظمة إدارة قواعد البيانات (DBMS)، شبكات الحاسوب، مبادئ هندسة البرمجيات، وبنى تطبيقات الويب الموزعة."
};

export const getExperiences = (lang: 'en' | 'ar'): ExperienceItem[] => {
  return lang === 'ar' ? EXPERIENCES_AR : EXPERIENCES;
};

export const getEducation = (lang: 'en' | 'ar'): EducationItem => {
  return lang === 'ar' ? EDUCATION_AR : EDUCATION;
};
