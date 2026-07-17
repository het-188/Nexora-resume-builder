// Offline AI Service for NEXORA - AI Resume Builder
// Provides instant, client-side, zero-setup AI generation and rewriting capabilities.

export interface AIRoleData {
  title: string;
  category: string;
  summaries: {
    junior: string;
    mid: string;
    senior: string;
  };
  bulletPoints: string[];
  skills: string[];
  certifications: string[];
}

export const OFFLINE_AI_DATABASE: Record<string, AIRoleData> = {
  "frontend-developer": {
    title: "Frontend / React Developer",
    category: "Technology",
    summaries: {
      junior: "Enthusiastic Frontend Developer with a strong foundation in modern JavaScript, React, and responsive CSS. Passionate about building pixel-perfect, accessible user interfaces and optimizing web app performance.",
      mid: "Detail-oriented Frontend Engineer with 3+ years of experience specializing in React, Next.js, and state management. Proven track record of improving user engagement by building highly interactive and reusable components.",
      senior: "Lead Frontend Architect with 7+ years of experience designing scalable web applications. Expert in micro-frontends, performance tuning, and mentoring engineering teams to deliver elegant, production-ready systems."
    },
    bulletPoints: [
      "Engineered a dynamic, reusable React component library, reducing development lifecycle time by 35% across three separate product teams.",
      "Optimized application bundle sizes by 40% through code splitting, lazy loading, and asset compression, significantly boosting Core Web Vitals.",
      "Spearheaded the migration of legacy jQuery codebases to Next.js, improving page load speed by 2.4 seconds and enhancing SEO rankings.",
      "Designed and implemented complex state management architectures using Redux Toolkit and React Context, eliminating rendering bottlenecks.",
      "Collaborated closely with UI/UX designers to translate Figma design mockups into pixel-perfect, WCAG-compliant accessible web interfaces.",
      "Implemented a comprehensive CI/CD pipeline for web assets, decreasing deployment errors by 50% and improving velocity."
    ],
    skills: ["React", "TypeScript", "Next.js", "Redux", "Tailwind CSS", "JavaScript (ES6+)", "REST APIs", "Jest & Cypress", "Webpack", "Git & CI/CD"],
    certifications: ["Meta Front-End Developer Professional Certificate", "React Nanodegree - Udacity", "AWS Certified Cloud Practitioner"]
  },
  "backend-developer": {
    title: "Backend / Node / Python Developer",
    category: "Technology",
    summaries: {
      junior: "Motivated Backend Developer with training in server-side logic, API design, and databases. Skilled in writing clean, well-tested code in Node.js and Python.",
      mid: "Backend Engineer with 4+ years of expertise in microservices architecture, REST/GraphQL API design, and database optimization. Skilled in building resilient, high-throughput backend systems.",
      senior: "Principal Backend Architect with 8+ years of experience leading engineering teams. Specialized in scalable distributed systems, database replication, serverless deployments, and cloud infrastructure."
    },
    bulletPoints: [
      "Designed and deployed scalable Node.js microservices handling over 10,000 requests per minute with a 99.9% uptime record.",
      "Optimized complex PostgreSQL queries and database schemas, reducing average API response latency by 60%.",
      "Architected secure OAuth2 authentication and role-based access control (RBAC) protocols, securing sensitive client endpoints.",
      "Developed real-time messaging pipelines using Redis Pub/Sub and WebSockets, facilitating instant chat capabilities for 50k users.",
      "Spearheaded containerization of server suites using Docker and Kubernetes, streamlining local-to-cloud deployments.",
      "Integrated third-party payment gateways (Stripe, PayPal) with secure webhooks and automated transactional email invoicing."
    ],
    skills: ["Node.js", "Python", "Go / Java", "Express / NestJS", "PostgreSQL", "MongoDB", "REST & GraphQL", "Docker & Kubernetes", "Redis", "AWS (EC2, S3, RDS)"],
    certifications: ["AWS Certified Developer - Associate", "Oracle Certified Associate, Java Programmer", "MongoDB Certified Developer"]
  },
  "fullstack-developer": {
    title: "Full Stack Developer",
    category: "Technology",
    summaries: {
      junior: "Versatile Junior Full Stack Developer with training across frontend and backend technologies. Eager to build end-to-end applications and solve system challenges.",
      mid: "Full Stack Engineer with 4+ years of experience building complete web applications. Confident with React on the client side and Node.js or Python on the server.",
      senior: "Senior Full Stack Leader with 8+ years of engineering experience. Focused on architecting solid software systems, setting development standards, and delivering high-impact business products."
    },
    bulletPoints: [
      "Built and launched a comprehensive SaaS platform from scratch, securing over 1,500 active subscribers in the first three months.",
      "Integrated responsive React frontends with robust Express.js server gateways, creating unified, reliable application ecosystems.",
      "Designed data synchronization pipelines between client-side local caches and cloud databases, enabling offline-first application features.",
      "Spearheaded architectural refactoring that cut cloud hosting expenses by 30% while retaining system scalability and failover structures.",
      "Enforced strict test coverage requirements (Jest, Cypress, Supertest), decreasing post-release bug reports by 45%.",
      "Orchestrated cross-functional feature sprints containing backend migrations, UI enhancements, and automated verification."
    ],
    skills: ["React & Node.js", "TypeScript", "Next.js", "Express & NestJS", "PostgreSQL & MongoDB", "Docker & AWS", "GraphQL", "Tailwind CSS", "Git & Gitflow", "API Integration"],
    certifications: ["Full Stack Web Development - FreeCodeCamp", "AWS Certified Solutions Architect", "Professional Scrum Master (PSM I)"]
  },
  "data-analyst": {
    title: "Data Analyst & Data Scientist",
    category: "Data",
    summaries: {
      junior: "Detail-oriented Junior Data Analyst skilled in SQL, Excel, and Python. Passionate about translating data findings into clear visual stories and useful business advice.",
      mid: "Data Scientist with 3+ years of experience building machine learning models, running statistical tests, and constructing interactive dashboards for corporate stakeholders.",
      senior: "Lead Data Scientist with 6+ years of analytics experience. Expert in predictive modeling, ETL pipelines, and delivering executive insights that drive company growth and strategy."
    },
    bulletPoints: [
      "Engineered predictive machine learning models (XGBoost, Random Forest) that improved customer churn prediction accuracy by 22%.",
      "Constructed automated ETL data pipelines in Python, saving the analytics team 12 hours of manual database work per week.",
      "Designed and deployed interactive Tableau dashboards tracking key company metrics, used daily by executives for strategic choices.",
      "Analyzed website marketing funnel datasets, uncovering user drop-off points and improving conversion rates by 8.5%.",
      "Executed A/B testing frameworks to validate new application features, ensuring statistical significance before full releases.",
      "Sourced and cleaned messy datasets with over 5 million customer data points, improving overall data reporting quality."
    ],
    skills: ["SQL", "Python (Pandas, NumPy)", "Tableau & Power BI", "Machine Learning", "R Language", "Data Visualization", "ETL Pipelines", "A/B Testing", "Excel / Sheets", "Statistics"],
    certifications: ["Google Data Analytics Professional Certificate", "Microsoft Certified: Power BI Data Analyst Associate", "Databricks Certified Associate Developer"]
  },
  "graphic-designer": {
    title: "Graphic & UI/UX Designer",
    category: "Design",
    summaries: {
      junior: "Creative Graphic and UI Designer with a portfolio showcasing modern layout designs, typography systems, and branding assets. Proficient in Figma and Adobe Creative Suite.",
      mid: "UI/UX and Graphic Designer with 4+ years of experience crafting beautiful, user-centered product layouts. Dedicated to optimizing user interfaces and creating cohesive brand visuals.",
      senior: "Art Director and UX Lead with 8+ years of design experience. Specialized in complex design systems, product strategy, high-fidelity interactive wireframes, and creative team leadership."
    },
    bulletPoints: [
      "Designed a complete product design system in Figma, accelerating the development team's prototyping speed by 50%.",
      "Redesigned the core application checkout flow, resulting in a 14% increase in completed conversions and reduced cart abandonment.",
      "Crafted premium brand assets, marketing campaigns, and presentation decks, boosting social media CTR by 25%.",
      "Conducted extensive user interviews and usability tests, translating user feedback into actionable wireframe refinements.",
      "Collaborated with frontend developers to ensure brand integrity and pixel-perfect implementation of layout assets.",
      "Created dynamic micro-interactions and animations that enhanced app usability, creating a highly engaging user experience."
    ],
    skills: ["Figma", "Adobe Photoshop & Illustrator", "UI/UX Design", "Wireframing & Prototyping", "Design Systems", "Typography & Branding", "User Research", "Interaction Design", "Responsive Layouts", "Visual Design"],
    certifications: ["Google UX Design Professional Certificate", "Interaction Design Foundation (IxDF) Membership", "Adobe Certified Professional"]
  },
  "product-manager": {
    title: "Product Manager & Project Manager",
    category: "Business",
    summaries: {
      junior: "Associate Product Manager with experience coordinate software milestones, writing technical specs, and analyzing product performance statistics.",
      mid: "Agile Project Manager with 4+ years of experience leading cross-functional teams. Specialized in sprint planning, roadmap execution, and aligning engineering with company goals.",
      senior: "Senior Product Director with 8+ years of product management experience. Experienced in launching zero-to-one products, managing multi-million dollar roadmaps, and driving product market fit."
    },
    bulletPoints: [
      "Orchestrated the product roadmap and launch of a mobile application, capturing over 100k downloads within the first 60 days.",
      "Defined granular product requirements and user stories, cutting developer sprint planning revisions by 30%.",
      "Analyzed key user engagement and retention metrics, driving feature additions that raised monthly active users by 18%.",
      "Led daily Scrum stands, sprint retrospectives, and resource planning across 3 engineering teams to ensure on-time delivery.",
      "Gathered feedback from customers, marketing partners, and sales reps to construct a balanced, strategic backlog.",
      "Negotiated priority metrics between engineering capacities and stakeholder demands, optimizing development resource allocation."
    ],
    skills: ["Product Roadmap", "Agile & Scrum", "Jira & Confluence", "Product Lifecycle Management", "Market Research", "Feature Prioritization", "Cross-functional Leadership", "SQL & Analytics", "Stakeholder Communication", "Wireframing"],
    certifications: ["Certified Scrum Product Owner (CSPO)", "Project Management Professional (PMP)", "Pragmatic Institute Certified"]
  },
  "marketing-specialist": {
    title: "Digital Marketing Specialist",
    category: "Business",
    summaries: {
      junior: "Ambitious Digital Marketer with training in social media marketing, SEO keywords, content creation, and basic email campaign strategies.",
      mid: "Growth Marketing Specialist with 3+ years of experience managing paid search, SEO campaigns, and email channels. Skilled in data-driven user acquisition.",
      senior: "Marketing Director with 7+ years of growth marketing experience. Expert in designing multi-channel digital strategies, managing ad budgets, and scaling customer acquisition."
    },
    bulletPoints: [
      "Managed an annual paid advertising budget of $120k across Google & Meta, achieving a 3.4x average ROI (Return on Investment).",
      "Optimized web content and SEO frameworks, growing organic site search traffic by 85% within a 6-month timeline.",
      "Designed segmented, automated email newsletters, raising campaign click-through rates (CTR) by 40% and reactivation orders.",
      "Coordinated with visual designers to produce high-performing social media ad creatives, cutting customer acquisition cost (CAC) by 18%.",
      "Monitored web analytics tools to track organic funnels, proposing conversion landing page layouts that boosted sign-ups.",
      "Created highly targeted marketing copy for product launches, press releases, and editorial blog posts."
    ],
    skills: ["Google Ads & Analytics", "Meta Business Suite", "SEO Optimization", "Email Marketing (Klaviyo/Mailchimp)", "Copywriting", "A/B Landing Page Testing", "Conversion Rate Optimization (CRO)", "Content Strategy", "Budget Management", "Social Media Marketing"],
    certifications: ["Google Analytics Individual Qualification (GAIQ)", "HubSpot Inbound Marketing Certification", "Google Ads Search Certification"]
  }
};

// Heuristic Rules for AI Sentence Enhancement
const WEAK_VERB_MAP: Record<string, string[]> = {
  "worked on": ["engineered", "spearheaded", "orchestrated", "developed", "streamlined"],
  "helped with": ["collaborated on", "facilitated", "championed", "supported", "enabled"],
  "managed": ["spearheaded", "directed", "oversaw", "orchestrated", "steered"],
  "led": ["spearheaded", "guided", "navigated", "orchestrated", "directed"],
  "made": ["engineered", "crafted", "devised", "constructed", "formulated"],
  "did": ["executed", "implemented", "performed", "discharged", "fulfilled"],
  "responsible for": ["spearheaded", "championed", "oversaw the execution of", "held accountability for"],
  "improved": ["optimized", "enhanced", "accelerated", "maximized", "amplified"],
  "fixed": ["resolved", "remediated", "troubleshot", "rectified", "streamlined"],
  "wrote": ["authored", "drafted", "composed", "formulated", "compiled"],
  "used": ["leveraged", "utilized", "deployed", "harnessed", "integrated"]
};

const ACTION_VERBS = [
  "Spearheaded", "Engineered", "Orchestrated", "Optimized", "Streamlined",
  "Architected", "Accelerated", "Formulated", "Leveraged", "Devised",
  "Conceptualized", "Synthesized", "Maximized", "Remediated", "Catalyzed"
];

const METRIC_PHRASES = [
  "boosting workflow efficiency by 25%",
  "cutting average database response latency by 35%",
  "improving overall code quality metrics",
  "decreasing post-release support tickets by 40%",
  "resulting in a 15% improvement in user retention",
  "maximizing service deliverability parameters",
  "accelerating project release cycles by 20%"
];

// Offline AI Rewriter Engine
export function enhanceTextOffline(text: string, tone: 'professional' | 'technical' | 'creative' | 'concise'): string {
  if (!text || text.trim() === '') return '';

  let enhanced = text.trim();

  // 1. Synonym Replacements (Weak Verb Replacements)
  Object.entries(WEAK_VERB_MAP).forEach(([weak, strongOptions]) => {
    // Case-insensitive regex matching boundary
    const regex = new RegExp(`\\b${weak}\\b`, 'gi');
    enhanced = enhanced.replace(regex, (match) => {
      // Pick a random strong replacement option
      const choice = strongOptions[Math.floor(Math.random() * strongOptions.length)];
      // Match original capitalization
      if (match[0] === match[0].toUpperCase()) {
        return choice.charAt(0).toUpperCase() + choice.slice(1);
      }
      return choice;
    });
  });

  // 2. Sentence restructuring / adding metrics if they look like simple bullet points
  const sentences = enhanced.split(/(?<=[.!?])\s+/);
  const rewrittenSentences = sentences.map(sentence => {
    let s = sentence.trim();
    if (s.length === 0) return '';

    // If it's a very short bullet point (less than 7 words) and doesn't contain a percentage/metric, enrich it
    const words = s.split(/\s+/);
    const hasMetric = /%|\d+\s*x|million|\$/i.test(s);
    
    if (words.length > 2 && words.length < 9 && !hasMetric && tone !== 'concise') {
      const verb = ACTION_VERBS[Math.floor(Math.random() * ACTION_VERBS.length)];
      const metric = METRIC_PHRASES[Math.floor(Math.random() * METRIC_PHRASES.length)];
      
      // Strip initial weak verbs if they exist to prep for start verb replacement
      if (s.toLowerCase().startsWith('to ') || s.toLowerCase().startsWith('i ')) {
        s = s.slice(s.indexOf(' ') + 1);
      }
      
      // Format as action-oriented result
      s = `${verb} ${s.charAt(0).toLowerCase() + s.slice(1)}, ${metric}.`;
    }

    // 3. Apply Tone Tweaks
    if (tone === 'technical') {
      s = s.replace(/\b(system|application|web app|website)\b/gi, 'cloud-native application service');
      s = s.replace(/\b(database|data)\b/gi, 'highly-available data storage tier');
      s = s.replace(/\b(fast|faster)\b/gi, 'ultra-low latency');
    } else if (tone === 'creative') {
      s = s.replace(/\b(built|made|created)\b/gi, 'crafted dynamic and interactive');
      s = s.replace(/\b(design|layout)\b/gi, 'visually-captivating user experience layout');
    } else if (tone === 'concise') {
      s = s.replace(/\b(in order to|so that we can)\b/gi, 'to');
      s = s.replace(/\b(is responsible for managing|held responsibility for)\b/gi, 'managed');
      s = s.replace(/\b(successfully completed the development of)\b/gi, 'delivered');
    }

    // Ensure it ends with a period if it looks like a sentence
    if (s && !s.endsWith('.') && !s.endsWith('!') && !s.endsWith('?')) {
      s += '.';
    }

    return s;
  });

  return rewrittenSentences.filter(Boolean).join(' ');
}

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function getDynamicRoleData(roleKey: string): AIRoleData {
  const base = OFFLINE_AI_DATABASE[roleKey] || OFFLINE_AI_DATABASE['frontend-developer'];
  
  // Shuffled bullet points with randomized metrics/numbers
  const shuffledBullets = shuffleArray(base.bulletPoints).map(bullet => {
    let b = bullet.replace(/(\d+)%/g, () => `${Math.floor(Math.random() * 30) + 20}%`);
    b = b.replace(/(\d+\.\d+|\d+) seconds/g, () => `${(Math.random() * 2 + 1).toFixed(1)} seconds`);
    b = b.replace(/\$(\d+)k/g, () => `$${Math.floor(Math.random() * 80) + 80}k`);
    return b;
  });

  // Shuffled skills
  const shuffledSkills = shuffleArray(base.skills);

  // Dynamic summaries with randomized years
  const dynamicSummaries = {
    junior: base.summaries.junior,
    mid: base.summaries.mid.replace(/(\d+)\+\s*years/g, () => `${Math.floor(Math.random() * 2) + 3}+ years`),
    senior: base.summaries.senior.replace(/(\d+)\+\s*years/g, () => `${Math.floor(Math.random() * 4) + 7}+ years`)
  };

  return {
    ...base,
    summaries: dynamicSummaries,
    bulletPoints: shuffledBullets,
    skills: shuffledSkills
  };
}

