export const navItems = [
  ['Home','/'],['About','/about'],['Training','/training'],['Services','/services'],
  ['AI Solutions','/ai-solutions'],['Internships','/internships'],['Projects','/projects'],['Contact','/contact']
] as const;

export const divisions = [
  {number:'01',name:'Intellia Academy',tag:'Learn with purpose',desc:'Industry-oriented learning experiences that turn curiosity into career-ready capability.',icon:'graduation',href:'/training',tone:'blue'},
  {number:'02',name:'Intellia Technologies',tag:'Build what matters',desc:'Thoughtful software engineering for ambitious businesses and bold ideas.',icon:'code',href:'/services',tone:'violet'},
  {number:'03',name:'Intellia AI Labs',tag:'Imagine what’s next',desc:'Intelligent products, automation and AI experiences designed for real impact.',icon:'brain',href:'/ai-solutions',tone:'cyan'}
];

export const courses = ['Java Full Stack Development','Python Programming','Data Analytics','Software Testing','React JS','Angular','Generative AI','Advanced Programming'];
export const services = ['Website Development','Custom Software Development','Web Application Development','Mobile Application Development','Enterprise Applications','Database Solutions','API Development','Cloud Solutions'];
export const aiServices = ['Generative AI Solutions','AI Chatbots','AI Agent Development','Business Process Automation','AI Integration','Custom AI Applications','SaaS Product Development'];
export const internships = ['Web Development Internship','Java Development Internship','Python Development Internship','Data Analytics Internship','Software Testing Internship'];
export const projects = [
 {name:'Intellia EduAI',type:'Education platform',desc:'A concept for connected institute operations, learning support and intelligent student experiences.',stack:['React','Spring Boot','AI'],category:'AI-powered Applications'},
 {name:'InsightFlow Analytics',type:'Analytics dashboard',desc:'A concept dashboard that turns operational signals into clear, actionable business insights.',stack:['React','Python','PostgreSQL'],category:'Data Analytics Dashboards'},
 {name:'Nexa Business Suite',type:'Automation platform',desc:'A concept workflow platform for simplifying repetitive processes across growing teams.',stack:['TypeScript','REST API','Cloud'],category:'Business Automation Platforms'},
 {name:'CampusConnect',type:'Web application',desc:'A concept portal connecting learners, mentors and program resources in one place.',stack:['React','Java','PostgreSQL'],category:'Web Applications'}
];
