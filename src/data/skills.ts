import { Language } from '../context/LanguageContext';
import type { TechLogoKey } from '../components/TechLogo';

export interface SkillItem {
  name: string;
  level?: string;
  isProductionLevel?: boolean;
  detail?: string;
  logos?: TechLogoKey[];
}

export interface SkillCategory {
  title: string;
  description: string;
  footerLabel: string;
  skills: SkillItem[];
}

export const SKILL_CATEGORIES_EN: SkillCategory[] = [
  {
    title: "FRONTEND DEVELOPMENT",
    description:
      "Building responsive, accessible, and maintainable user interfaces using modern JavaScript frameworks and component-based development.",
    footerLabel: "Production & UI Architecture",
    skills: [
      { name: "React.js", level: "Production", isProductionLevel: true, logos: ["react"] },
      { name: "Next.js", level: "Production", isProductionLevel: true, logos: ["nextjs"] },
      { name: "JavaScript", level: "Working Knowledge", logos: ["javascript"] },
      { name: "TypeScript", level: "Production", isProductionLevel: true, logos: ["typescript"] },
      { name: "HTML5", level: "Production", isProductionLevel: true, logos: ["html5"] },
      { name: "CSS3", level: "Working Knowledge", logos: ["css"] },
      { name: "Tailwind CSS", level: "Production", isProductionLevel: true, logos: ["tailwind"] },
      { name: "Responsive Web Design", level: "Production", isProductionLevel: true },
      { name: "State Management", level: "Working Knowledge" }
    ]
  },
  {
    title: "BACKEND DEVELOPMENT",
    description:
      "Developing server-side applications, REST APIs, application logic, and backend services using modern development frameworks.",
    footerLabel: "Production & API Services",
    skills: [
      { name: "Node.js", level: "Production", isProductionLevel: true, logos: ["nodejs"] },
      { name: "Express.js", level: "Hands-On", logos: ["express"] },
      { name: "Python", level: "Working Knowledge", logos: ["python"] },
      { name: "Django", level: "Working Knowledge", logos: ["django"] },
      { name: "ASP.NET Core", level: "Production", isProductionLevel: true, logos: ["dotnet"] },
      { name: "C#", level: "Production", isProductionLevel: true },
      { name: "REST API Development", level: "Production", isProductionLevel: true },
      { name: "Entity Framework Core", level: "Production", isProductionLevel: true },
      { name: "API Integration", level: "Production", isProductionLevel: true }
    ]
  },
  {
    title: "DATABASES & DATA MANAGEMENT",
    description:
      "Working with relational and document databases, designing structured data models, and implementing reliable data persistence.",
    footerLabel: "Schema & Data Persistence",
    skills: [
      { name: "MySQL", level: "Production", isProductionLevel: true, logos: ["mysql"] },
      { name: "PostgreSQL", level: "Production", isProductionLevel: true, logos: ["postgresql"] },
      { name: "MongoDB", level: "Hands-On", logos: ["mongodb"] },
      { name: "SQLite", level: "Working Knowledge", logos: ["sqlite"] },
      { name: "Database Design", level: "Production", isProductionLevel: true },
      { name: "Relational Data Modelling", level: "Production", isProductionLevel: true },
      { name: "Database Normalization", level: "Working Knowledge" },
      { name: "ORM", level: "Production", isProductionLevel: true },
      { name: "Query Optimization", level: "Working Knowledge" }
    ]
  },
  {
    title: "SECURITY & AUTHENTICATION",
    description:
      "Implementing application security mechanisms, authentication, authorization, and controlled access to application resources.",
    footerLabel: "Access & Perimeter Controls",
    skills: [
      { name: "JWT Authentication", level: "Production", isProductionLevel: true, logos: ["jwt"] },
      { name: "Role-Based Access Control (RBAC)", level: "Production", isProductionLevel: true },
      { name: "Password Hashing", level: "Production", isProductionLevel: true },
      { name: "CORS", level: "Production", isProductionLevel: true },
      { name: "Request Validation", level: "Production", isProductionLevel: true },
      { name: "Authentication & Authorization", level: "Production", isProductionLevel: true },
      { name: "Secure API Practices", level: "Production", isProductionLevel: true }
    ]
  },
  {
    title: "DEVOPS & INFRASTRUCTURE",
    description:
      "Understanding application deployment, infrastructure configuration, containerization, automation, and monitoring through practical DevOps workflows.",
    footerLabel: "Hands-On & Infrastructure",
    skills: [
      {
        name: "Linux",
        detail: "Operating System Administration",
        level: "Hands-On",
        logos: ["linux"]
      },
      {
        name: "Virtualization",
        detail: "Virtual Machine Environments",
        level: "Hands-On"
      },
      {
        name: "Docker",
        detail: "Containerization",
        level: "Working Knowledge",
        logos: ["docker"]
      },
      {
        name: "Terraform",
        detail: "Infrastructure as Code",
        level: "Practised",
        logos: ["terraform"]
      },
      {
        name: "Ansible",
        detail: "Configuration Management and Automation",
        level: "Practised",
        logos: ["ansible"]
      },
      {
        name: "Puppet",
        detail: "Configuration Management",
        level: "Practised",
        logos: ["puppet"]
      },
      {
        name: "Nagios",
        detail: "Infrastructure and Service Monitoring",
        level: "Practised"
      },
      {
        name: "Git & GitHub",
        detail: "Version Control and Collaboration",
        level: "Working Knowledge",
        logos: ["git", "github"]
      },
      {
        name: "Deployment & Configuration Workflows",
        level: "Hands-On"
      }
    ]
  },
  {
    title: "DEVELOPMENT TOOLS & PRACTICES",
    description:
      "Using development tools and structured engineering practices to build, test, debug, document, and maintain software applications.",
    footerLabel: "Engineering Workflow",
    skills: [
      { name: "Postman", level: "Working Knowledge", logos: ["postman"] },
      { name: "API Documentation", level: "Working Knowledge" },
      { name: "Debugging", level: "Working Knowledge" },
      { name: "Software Testing", level: "Working Knowledge" },
      { name: "Application Integration", level: "Working Knowledge" },
      { name: "Development Workflows", level: "Working Knowledge" }
    ]
  }
];

export const SKILL_CATEGORIES_AR: SkillCategory[] = [
  {
    title: "تطوير الواجهات الأمامية (Frontend)",
    description:
      "بناء واجهات مستخدم متجاوبة وقابلة للوصول والصيانة باستخدام أطر عمل JavaScript الحديثة والتطوير القائم على المكونات.",
    footerLabel: "الإنتاج ومعمارية الواجهات",
    skills: [
      { name: "React.js", level: "إنتاجي", isProductionLevel: true, logos: ["react"] },
      { name: "Next.js", level: "إنتاجي", isProductionLevel: true, logos: ["nextjs"] },
      { name: "JavaScript", level: "معرفة عملية", logos: ["javascript"] },
      { name: "TypeScript", level: "إنتاجي", isProductionLevel: true, logos: ["typescript"] },
      { name: "HTML5", level: "إنتاجي", isProductionLevel: true, logos: ["html5"] },
      { name: "CSS3", level: "معرفة عملية", logos: ["css"] },
      { name: "Tailwind CSS", level: "إنتاجي", isProductionLevel: true, logos: ["tailwind"] },
      { name: "تصميم الويب المتجاوب", level: "إنتاجي", isProductionLevel: true },
      { name: "إدارة الحالة (State Management)", level: "معرفة عملية" }
    ]
  },
  {
    title: "تطوير الواجهات الخلفية (Backend)",
    description:
      "تطوير تطبيقات الخادم وواجهات REST APIs ومنطق الأعمال والخدمات الخلفية باستخدام أطر التطوير الحديثة.",
    footerLabel: "الإنتاج وخدمات API",
    skills: [
      { name: "Node.js", level: "إنتاجي", isProductionLevel: true, logos: ["nodejs"] },
      { name: "Express.js", level: "تطبيق عملي", logos: ["express"] },
      { name: "Python", level: "معرفة عملية", logos: ["python"] },
      { name: "Django", level: "معرفة عملية", logos: ["django"] },
      { name: "ASP.NET Core", level: "إنتاجي", isProductionLevel: true, logos: ["dotnet"] },
      { name: "C#", level: "إنتاجي", isProductionLevel: true },
      { name: "تطوير واجهات REST API", level: "إنتاجي", isProductionLevel: true },
      { name: "Entity Framework Core", level: "إنتاجي", isProductionLevel: true },
      { name: "تكامل واجهات API", level: "إنتاجي", isProductionLevel: true }
    ]
  },
  {
    title: "قواعد البيانات وإدارة البيانات",
    description:
      "العمل مع قواعد البيانات العلائقية والمستندية وتصميم نماذج بيانات مهيكلة وضمان موثوقية حفظ البيانات.",
    footerLabel: "تصميم وحفظ البيانات",
    skills: [
      { name: "MySQL", level: "إنتاجي", isProductionLevel: true, logos: ["mysql"] },
      { name: "PostgreSQL", level: "إنتاجي", isProductionLevel: true, logos: ["postgresql"] },
      { name: "MongoDB", level: "تطبيق عملي", logos: ["mongodb"] },
      { name: "SQLite", level: "معرفة عملية", logos: ["sqlite"] },
      { name: "تصميم قواعد البيانات", level: "إنتاجي", isProductionLevel: true },
      { name: "نمذجة البيانات العلائقية", level: "إنتاجي", isProductionLevel: true },
      { name: "تطبيع قواعد البيانات", level: "معرفة عملية" },
      { name: "ORM", level: "إنتاجي", isProductionLevel: true },
      { name: "تحسين الاستعلامات", level: "معرفة عملية" }
    ]
  },
  {
    title: "الأمان والمصادقة",
    description:
      "تطبيق آليات أمان التطبيقات والمصادقة وإدارة الصلاحيات والتحكم المنضبط في الوصول إلى موارد النظام.",
    footerLabel: "ضوابط الوصول والأمان",
    skills: [
      { name: "مصادقة JWT", level: "إنتاجي", isProductionLevel: true, logos: ["jwt"] },
      { name: "التحكم في الوصول المستند للأدوار (RBAC)", level: "إنتاجي", isProductionLevel: true },
      { name: "تجزئة كلمات المرور", level: "إنتاجي", isProductionLevel: true },
      { name: "CORS", level: "إنتاجي", isProductionLevel: true },
      { name: "التحقق من الطلبات (Request Validation)", level: "إنتاجي", isProductionLevel: true },
      { name: "المصادقة والتفويض", level: "إنتاجي", isProductionLevel: true },
      { name: "ممارسات أمان واجهات API", level: "إنتاجي", isProductionLevel: true }
    ]
  },
  {
    title: "DevOps والبنية التحتية",
    description:
      "فهم نشر التطبيقات وتهيئة البنية التحتية والحاويات والأتمتة والمراقبة عبر مسارات عمل DevOps العملية.",
    footerLabel: "تطبيق عملي وبنية تحتية",
    skills: [
      {
        name: "Linux",
        detail: "إدارة أنظمة التشغيل",
        level: "تطبيق عملي",
        logos: ["linux"]
      },
      {
        name: "المحاكاة الافتراضية (Virtualization)",
        detail: "بيئات الأجهزة الافتراضية",
        level: "تطبيق عملي"
      },
      {
        name: "Docker",
        detail: "الحاويات (Containerization)",
        level: "معرفة عملية",
        logos: ["docker"]
      },
      {
        name: "Terraform",
        detail: "البنية التحتية كبرمجيات (IaC)",
        level: "تمارين عملية",
        logos: ["terraform"]
      },
      {
        name: "Ansible",
        detail: "إدارة التهيئة والأتمتة",
        level: "تمارين عملية",
        logos: ["ansible"]
      },
      {
        name: "Puppet",
        detail: "إدارة التهيئة (Configuration Management)",
        level: "تمارين عملية",
        logos: ["puppet"]
      },
      {
        name: "Nagios",
        detail: "مراقبة البنية التحتية والخدمات",
        level: "تمارين عملية"
      },
      {
        name: "Git & GitHub",
        detail: "التحكم في الإصدارات والتعاون",
        level: "معرفة عملية",
        logos: ["git", "github"]
      },
      {
        name: "مسارات النشر والتهيئة",
        level: "تطبيق عملي"
      }
    ]
  },
  {
    title: "أدوات وممارسات التطوير",
    description:
      "استخدام أدوات التطوير والممارسات الهندسية المنظمة لبناء التطبيقات واختبارها وتصحيحها وتوثيقها وصيانتها.",
    footerLabel: "منهجية التطوير",
    skills: [
      { name: "Postman", level: "معرفة عملية", logos: ["postman"] },
      { name: "توثيق واجهات API", level: "معرفة عملية" },
      { name: "تصحيح الأخطاء (Debugging)", level: "معرفة عملية" },
      { name: "اختبار البرمجيات (Software Testing)", level: "معرفة عملية" },
      { name: "تكامل التطبيقات", level: "معرفة عملية" },
      { name: "مسارات عمل التطوير", level: "معرفة عملية" }
    ]
  }
];

export const getSkillCategories = (lang: Language): SkillCategory[] => {
  return lang === 'ar' ? SKILL_CATEGORIES_AR : SKILL_CATEGORIES_EN;
};

export const TECH_MARQUEE_ITEMS_EN: string[] = [
  "REACT",
  "TYPESCRIPT",
  "NODE.JS",
  "EXPRESS.JS",
  "ASP.NET CORE",
  "C#",
  "PYTHON",
  "DJANGO",
  "REST APIs",
  "API INTEGRATIONS",
  "DATABASE SYSTEMS",
  "ERP SYSTEMS",
  "CRM SYSTEMS",
  "BUSINESS AUTOMATION",
  "WORKFLOW SYSTEMS",
  "MYSQL",
  "MONGODB",
  "ENTITY FRAMEWORK CORE",
  "JWT AUTH & RBAC",
  "DOCKER",
  "BILINGUAL EN/AR",
  "RTL / LTR"
];

export const TECH_MARQUEE_ITEMS_AR: string[] = [
  "REACT",
  "TYPESCRIPT",
  "NODE.JS",
  "EXPRESS.JS",
  "ASP.NET CORE",
  "C#",
  "PYTHON",
  "DJANGO",
  "واجهات برمجة التطبيقات (REST APIs)",
  "تكاملات واجهات برمجة التطبيقات",
  "أنظمة قواعد البيانات",
  "أنظمة تخطيط موارد المؤسسات (ERP)",
  "أنظمة إدارة علاقات العملاء (CRM)",
  "أتمتة العمليات التجارية",
  "أنظمة سير العمل",
  "MYSQL",
  "MONGODB",
  "ENTITY FRAMEWORK CORE",
  "المصادقة وإدارة الصلاحيات (JWT / RBAC)",
  "DOCKER",
  "دعم اللغتين العربية والإنجليزية",
  "دعم الاتجاهين RTL / LTR"
];

export const TECH_MARQUEE_ITEMS = TECH_MARQUEE_ITEMS_EN;
