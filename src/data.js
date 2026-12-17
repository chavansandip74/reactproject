export const asset = (p) => `${import.meta.env.BASE_URL}${p}`.replace(/\/\//g, '/')

export const profile = {
  name: 'Sandip Chavan',
  role: 'Software Developer',
  email: 'chavansandip7499@gmail.com',
  phone: '+91 74997 43836',
  phoneRaw: '917499743836',
  location: 'Ahilyanagar, Maharashtra 413201',
  linkedin: 'https://www.linkedin.com/in/chavan-sandip-uddhav',
  github: 'https://github.com/chavansandip74',
  resume: 'sandip_chavan_resume.pdf',
  summary:
    'Software developer with 2 years of experience developing and customizing enterprise ERP applications in C#, ASP.NET Web Forms and SQL Server. I build business workflows, tune SQL, integrate APIs, write RDLC/SSRS reports and take releases all the way to client servers.',
}

export const workflow = ['Project', 'BOM', 'Indent', 'PO', 'GRN', 'MRN', 'MI']

export const experience = [
  {
    company: 'Cloud9 Technologies',
    url: 'https://pmtrackerp.in/',
    title: 'Junior Software Developer',
    period: 'Nov 2024 to present',
    note: 'Product: PMTrack ERP',
    points: [
      'Develop and customize ERP modules using C#, ASP.NET Web Forms, SQL Server, JavaScript, jQuery, AJAX and ADO.NET.',
      'Build new modules, UI screens, business workflows and client-specific customizations from requirements.',
      'Optimize SQL queries, stored procedures, views and database operations to improve application performance.',
      'Work on API integration, RDLC/SSRS reporting and mobile application changes.',
      'Handle ERP releases, client-server deployment and production support.',
    ],
  },
  {
    company: 'A2Z IT HUB, Ahilyanagar',
    url: 'https://a2zithub.org/',
    title: 'Intern',
    period: 'Jan 2024 to Jul 2024',
    note: 'Web application development',
    points: ['Contributed to real-time client projects involving web application development.'],
    cert: 'img/certificate/internship.jpg',
  },
]

export const education = [
  { degree: 'MCA', school: 'Savitribai Phule Pune University (SPPU)', period: '2024 to 2026', score: 'CGPA 7.59' },
  { degree: 'BCA', school: 'Savitribai Phule Pune University (SPPU)', period: '2021 to 2024', score: 'CGPA 8.59' },
]

export const skills = [
  { group: 'Languages', items: ['C#', 'SQL', 'JavaScript'] },
  { group: 'Frameworks', items: ['ASP.NET Web Forms', '.NET Framework', 'ADO.NET', 'AJAX', 'jQuery'] },
  { group: 'Databases', items: ['SQL Server', 'MySQL', 'PostgreSQL', 'Stored Procedures', 'Query Optimization'] },
  { group: 'Front end', items: ['HTML', 'CSS', 'JavaScript', 'React', 'Bootstrap', 'jQuery'] },
  { group: 'Reporting', items: ['RDLC', 'SSRS', 'Excel Integration'] },
  { group: 'Deployment and support', items: ['Client-server deployment', 'ERP release and publishing', 'IIS', 'Production support', 'Server handling', 'Debugging and performance tuning'] },
  { group: 'APIs and tools', items: ['REST API', 'JSON', 'Postman', 'Git', 'GitHub', 'Visual Studio', 'SSMS'] },
]

export const featured = {
  name: 'Enterprise ERP Management System',
  org: 'Cloud9 Technologies, PMTrack ERP',
  url: 'https://pmtrackerp.in/',
  points: [
    'Built the end-to-end project management workflow: Project, BOM, Indent, PO, GRN, MRN and MI.',
    'Built HR and Payroll modules covering SOP, compliance alerts, customer complaints and training management.',
    'Optimized SQL queries and stored procedures, and handled ERP releases, client-server deployment and production support.',
  ],
  stack: ['C#', 'ASP.NET Web Forms', 'SQL Server', 'ADO.NET', 'jQuery', 'AJAX', 'RDLC/SSRS', 'IIS'],
}

export const projects = [
  { name: 'Online Courses Platform', date: 'Jan 2024', img: 'img/online_courses.jpg', stack: 'MERN', text: 'Learning platform with secure payment and Gmail verification.', link: 'https://github.com/chavansandip74/coursewebsite' },
  { name: 'Hostel Management System', date: 'Jul 2023', img: 'img/hostel_management.jpeg', stack: 'Full stack', text: 'Direct communication between students and hostel authorities.', link: 'https://github.com/chavansandip74/hostelmanagement' },
  { name: 'Blogging Platform', date: 'May 2024', img: 'img/blog_platform.jpg', stack: 'Node.js, MySQL, AWS', text: 'Blog platform with secure registration, hosted on AWS.', link: 'https://github.com/chavansandip74/bloggingweb' },
  { name: 'Morya Car Care', date: 'Aug 2024', img: 'img/morya.png', stack: 'Full stack', text: 'Client website with bill creation and printing.' },
  { name: 'Bus Ticket Booking', date: 'Feb 2024', img: 'img/bus_ticket.jpg', stack: 'MERN', text: 'Online bus ticket booking with real-time seat availability.' },
  { name: 'News Portal', date: 'Apr 2024', img: 'img/news_agency.jpg', stack: 'MERN', text: 'Newspaper subscription and delivery management portal.' },
]

export const certs = [
  { title: 'Oracle Cloud Infrastructure 2024 Generative AI', by: 'Oracle', img: 'img/certificate/oracle.png' },
  { title: 'Full Stack Development', by: 'Infosys Springboard', img: 'img/certificate/mern.png' },
  { title: 'Soft Skills and Communication', by: 'TCS iON', img: 'img/certificate/softskills.png' },
  { title: 'MongoDB Training', by: 'FocusIT', img: 'img/certificate/mongodb.png' },
]
