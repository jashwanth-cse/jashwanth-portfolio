export const portfolio = {
  name: 'Jashwanth J',
  role: 'Full-Stack Cloud Engineer',
  greeting: 'hello world',
  headline: 'Crafting intelligent products with code, cloud, & a focus on seamless user experiences.',
  heroBio: "Hello, I'm Jashwanth, a Full-Stack Cloud Engineer building fast, reliable, and user-centric applications with modern technologies.",
  aboutApproach: 'My approach to the work is logic, consistency, and rationality',
  aboutBio: "I'm Jashwanth, a Full-Stack Cloud Engineer focused on building scalable web applications, mobile experiences, and cloud-powered solutions. With hands-on experience in modern development technologies and cloud platforms such as AWS and Google Cloud Platform (GCP), I enjoy turning ideas into reliable and impactful products. My interests span software engineering, cloud computing, automation, and AI-driven applications. Currently, I'm looking for opportunities in Web Development, Mobile App Development, and Cloud Engineering to create meaningful solutions while continuously growing as an engineer.",
  skillsApproach: 'I build things for the people I can Design, Develop, Deploy.',
  skillsBio: [
    'My expertise spans full-stack development, cloud technologies, and modern application architecture. I enjoy building responsive web applications, mobile apps, and scalable backend systems using contemporary frameworks and best engineering practices.',
    "Beyond development, I'm passionate about learning new technologies, experimenting with AI-powered solutions, and leveraging cloud platforms like AWS and Google Cloud Platform (GCP) to build reliable, production-ready applications.",
  ],
  techMarquee: {
    title: "Technologies I've Worked With",
    description: 'Hands-on experience building real-world products using modern development and cloud technologies.',
    items: ['Firebase', 'Google Cloud', 'AWS', 'MongoDB', 'Selenium', 'Node.js', 'React Native'],
  },
  education: [
    { title: 'B.E Computer Science & Engineering', institution: 'Sri Eshwar College of Engineering', period: '2024 — Present', description: 'CGPA - 8.2 (upto 4th Semester)' },
    { title: 'HSC', institution: 'Chinmaya Vidyalaya PACR Matric. Hr Secondary School, Rajapalayam', period: '2023 — 2024', description: 'Scored 91.16 %' },
    { title: 'SSLC', institution: 'Chinmaya Vidyalaya PACR Matric. Hr Secondary School, Rajapalayam', period: '2021 — 2022', description: 'Scored 90.8 %' },
  ],
  experience: {
    role: 'Full-Stack Developer Intern', company: 'EFIQ Solutions', period: 'May 2026 — Present',
    description: 'Architected and developed a full-stack SaaS e-commerce platform leveraging Next.js, FastAPI, and PostgreSQL. Engineered secure RESTful APIs, robust role-based access control (RBAC), and seamless payment gateway integrations to ensure a scalable and secure user experience.',
    linkText: 'EFIQ Shops', linkUrl: 'https://efiqshops.com',
  },
  achievements: [
    { title: 'Google Solution Challenge 2026 – Build with AI', subtitle: 'Hosted by Google', badge: 'Selected among the Top 106 teams globally', period: 'Apr 2026 — Jun 2026', description: 'Developed **NavixAI**, an AI-powered collaborative fleet risk intelligence platform that generates dynamic risk zones, recommends safer routes, provides live fuel intelligence, and enables convoy-based emergency response through real-time fleet collaboration.' },
    { title: 'DEVTrails Hackathon – Guidewire', badge: 'Semi-Finalist | Selected among the Top 75 Teams', period: 'Feb 2026 — May 2026', description: 'Developed **SteadyPocket**, an AI-powered earnings protection platform for gig workers that automates payouts during real-time disruptions using weather intelligence, machine learning-based fraud detection, and AI-powered complaint resolution.' },
    { title: 'Elite + Silver Certification in NPTEL', subtitle: 'Internet of Things (IoT)', period: 'Oct 2025', description: 'Achieved Elite + Silver tier certification in the Internet of Things course, demonstrating a strong understanding of IoT architecture, sensor networks, cloud integration, and real-world applications.' },
  ],
  contact: {
    heading: "It's time to talk! Contact me",
    description: 'I am actively open to internships, full-time roles, and exciting open-source collaborations. Fill out the form below or drop me a message directly!',
    email: '26jashwanth@gmail.com', phone: '+919597747827',
    autofill: 'Hello Jashwanth, I am reaching out to discuss an exciting opportunity at our place.\n\n## Position Details:\n\n## Company Details:\n',
  },
  socials: [
    { name: 'X', href: 'https://x.com/jashwanth__j' },
    { name: 'GitHub', href: 'https://github.com/jashwanth-cse' },
    { name: 'LinkedIn', href: 'https://linkedin.com/in/jjashwanth' },
    { name: 'Instagram', href: 'https://www.instagram.com/jashwanth__26' },
  ],
  footer: { craftedBy: 'Jashwanth J', craftedUsing: 'Next.js, TypeScript, FramerMotion', hostedOn: 'Firebase' },
} as const;

export const workStack = {
  Frontend: ['JavaScript', 'Next.js', 'React.js', 'HTML', 'React Native', 'CSS', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'Firebase', 'REST APIs', 'FastAPI'],
  DevOps: ['Docker', 'CI/CD'],
  Databases: ['MySQL', 'PostgreSQL', 'MongoDB', 'Firestore'],
  Cloud: ['AWS', 'GCP', 'Railway'],
  Other: ['Github', 'C++/C', 'Selenium'],
} as const;
