import { Language } from '../context/LanguageContext';
import type { TechLogoKey } from '../components/TechLogo';

export interface SkillItem {
  name: string;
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
      { name: "React.js", logos: ["react"] },
      { name: "Next.js", logos: ["nextjs"] },
      { name: "JavaScript", logos: ["javascript"] },
      { name: "TypeScript", logos: ["typescript"] },
      { name: "HTML5", logos: ["html5"] },
      { name: "CSS3", logos: ["css"] },
      { name: "Tailwind CSS", logos: ["tailwind"] },
      { name: "Responsive Web Design" },
      { name: "State Management" }
    ]
  },
  {
    title: "BACKEND DEVELOPMENT",
    description:
      "Developing server-side applications, REST APIs, application logic, and backend services using modern development frameworks.",
    footerLabel: "Production & API Services",
    skills: [
      { name: "Node.js", logos: ["nodejs"] },
      { name: "Express.js", logos: ["express"] },
      { name: "Python", logos: ["python"] },
      { name: "Django", logos: ["django"] },
      { name: "ASP.NET Core", logos: ["dotnet"] },
      { name: "C#" },
      { name: "REST API Development" },
      { name: "Entity Framework Core" },
      { name: "API Integration" }
    ]
  },
  {
    title: "DATABASES & DATA MANAGEMENT",
    description:
      "Working with relational and document databases, designing structured data models, and implementing reliable data persistence.",
    footerLabel: "Schema & Data Persistence",
    skills: [
      { name: "MySQL", logos: ["mysql"] },
      { name: "PostgreSQL", logos: ["postgresql"] },
      { name: "MongoDB", logos: ["mongodb"] },
      { name: "SQLite", logos: ["sqlite"] },
      { name: "Database Design" },
      { name: "Relational Data Modelling" },
      { name: "Database Normalization" },
      { name: "ORM" },
      { name: "Query Optimization" }
    ]
  },
  {
    title: "SECURITY & AUTHENTICATION",
    description:
      "Implementing application security mechanisms, authentication, authorization, and controlled access to application resources.",
    footerLabel: "Access & Perimeter Controls",
    skills: [
      { name: "JWT Authentication", logos: ["jwt"] },
      { name: "Role-Based Access Control (RBAC)" },
      { name: "Password Hashing" },
      { name: "CORS" },
      { name: "Request Validation" },
      { name: "Authentication & Authorization" },
      { name: "Secure API Practices" }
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
        logos: ["linux"]
      },
      {
        name: "Virtualization",
        detail: "Virtual Machine Environments"
      },
      {
        name: "Docker",
        detail: "Containerization",
        logos: ["docker"]
      },
      {
        name: "Terraform",
        detail: "Infrastructure as Code",
        logos: ["terraform"]
      },
      {
        name: "Ansible",
        detail: "Configuration Management and Automation",
        logos: ["ansible"]
      },
      {
        name: "Puppet",
        detail: "Configuration Management",
        logos: ["puppet"]
      },
      {
        name: "Nagios",
        detail: "Infrastructure and Service Monitoring"
      },
      {
        name: "Git & GitHub",
        detail: "Version Control and Collaboration",
        logos: ["git", "github"]
      },
      {
        name: "Deployment & Configuration Workflows"
      }
    ]
  },
  {
    title: "DEVELOPMENT TOOLS & PRACTICES",
    description:
      "Using development tools and structured engineering practices to build, test, debug, document, and maintain software applications.",
    footerLabel: "Engineering Workflow",
    skills: [
      { name: "Postman", logos: ["postman"] },
      { name: "API Documentation" },
      { name: "Debugging" },
      { name: "Software Testing" },
      { name: "Application Integration" },
      { name: "Development Workflows" }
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
      { name: "React.js", logos: ["react"] },
      { name: "Next.js", logos: ["nextjs"] },
      { name: "JavaScript", logos: ["javascript"] },
      { name: "TypeScript", logos: ["typescript"] },
      { name: "HTML5", logos: ["html5"] },
      { name: "CSS3", logos: ["css"] },
      { name: "Tailwind CSS", logos: ["tailwind"] },
      { name: "تصميم الويب المتجاوب" },
      { name: "إدارة الحالة (State Management)" }
    ]
  },
  {
    title: "تطوير الواجهات الخلفية (Backend)",
    description:
      "تطوير تطبيقات الخادم وواجهات REST APIs ومنطق الأعمال والخدمات الخلفية باستخدام أطر التطوير الحديثة.",
    footerLabel: "الإنتاج وخدمات API",
    skills: [
      { name: "Node.js", logos: ["nodejs"] },
      { name: "Express.js", logos: ["express"] },
      { name: "Python", logos: ["python"] },
      { name: "Django", logos: ["django"] },
      { name: "ASP.NET Core", logos: ["dotnet"] },
      { name: "C#" },
      { name: "تطوير واجهات REST API" },
      { name: "Entity Framework Core" },
      { name: "تكامل واجهات API" }
    ]
  },
  {
    title: "قواعد البيانات وإدارة البيانات",
    description:
      "العمل مع قواعد البيانات العلائقية والمستندية وتصميم نماذج بيانات مهيكلة وضمان موثوقية حفظ البيانات.",
    footerLabel: "تصميم وحفظ البيانات",
    skills: [
      { name: "MySQL", logos: ["mysql"] },
      { name: "PostgreSQL", logos: ["postgresql"] },
      { name: "MongoDB", logos: ["mongodb"] },
      { name: "SQLite", logos: ["sqlite"] },
      { name: "تصميم قواعد البيانات" },
      { name: "نمذجة البيانات العلائقية" },
      { name: "تطبيع قواعد البيانات" },
      { name: "ORM" },
      { name: "تحسين الاستعلامات" }
    ]
  },
  {
    title: "الأمان والمصادقة",
    description:
      "تطبيق آليات أمان التطبيقات والمصادقة وإدارة الصلاحيات والتحكم المنضبط في الوصول إلى موارد النظام.",
    footerLabel: "ضوابط الوصول والأمان",
    skills: [
      { name: "مصادقة JWT", logos: ["jwt"] },
      { name: "التحكم في الوصول المستند للأدوار (RBAC)" },
      { name: "تجزئة كلمات المرور" },
      { name: "CORS" },
      { name: "التحقق من الطلبات (Request Validation)" },
      { name: "المصادقة والتفويض" },
      { name: "ممارسات أمان واجهات API" }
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
        logos: ["linux"]
      },
      {
        name: "المحاكاة الافتراضية (Virtualization)",
        detail: "بيئات الأجهزة الافتراضية"
      },
      {
        name: "Docker",
        detail: "الحاويات (Containerization)",
        logos: ["docker"]
      },
      {
        name: "Terraform",
        detail: "البنية التحتية كبرمجيات (IaC)",
        logos: ["terraform"]
      },
      {
        name: "Ansible",
        detail: "إدارة التهيئة والأتمتة",
        logos: ["ansible"]
      },
      {
        name: "Puppet",
        detail: "إدارة التهيئة (Configuration Management)",
        logos: ["puppet"]
      },
      {
        name: "Nagios",
        detail: "مراقبة البنية التحتية والخدمات"
      },
      {
        name: "Git & GitHub",
        detail: "التحكم في الإصدارات والتعاون",
        logos: ["git", "github"]
      },
      {
        name: "مسارات النشر والتهيئة"
      }
    ]
  },
  {
    title: "أدوات وممارسات التطوير",
    description:
      "استخدام أدوات التطوير والممارسات الهندسية المنظمة لبناء التطبيقات واختبارها وتصحيحها وتوثيقها وصيانتها.",
    footerLabel: "منهجية التطوير",
    skills: [
      { name: "Postman", logos: ["postman"] },
      { name: "توثيق واجهات API" },
      { name: "تصحيح الأخطاء (Debugging)" },
      { name: "اختبار البرمجيات (Software Testing)" },
      { name: "تكامل التطبيقات" },
      { name: "مسارات عمل التطوير" }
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
