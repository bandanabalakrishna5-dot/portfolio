export const profile = {
  name: 'Balakrishna Bandana', role: 'Node.js Backend Developer', experience: '1.1 years',
  company: 'SARTech Easy Solutions Pvt. Ltd.', email: 'bandanabalakrishna5@gmail.com',
  github: 'https://github.com/bandanabalakrishna5-dot', linkedin: 'https://www.linkedin.com/in/your-linkedin-username',
  // Vite provides the correct path for both localhost and GitHub Pages project sites.
  resumeUrl: `${import.meta.env.BASE_URL}Balakrishna-Bandana-Resume.pdf`
}

export const skills = ['Node.js', 'Express.js', 'JavaScript', 'MySQL', 'MongoDB', 'Redis', 'REST APIs', 'JWT', 'Git', 'GitHub', 'Postman', 'PM2', 'SendGrid']

export const projects = [
  {
    name: 'BookNTravel',
    description: 'Agency booking platform supporting flight and hotel reservations, ticketing, supplier coordination and online payments.',
    details: ['Built REST APIs for flight and hotel booking workflows.', 'Integrated supplier APIs for availability, booking, ticketing and booking-status synchronization.', 'Supported Paytm payment flows, fare markup, configurable pricing and financial reporting.'],
    stack: ['Node.js', 'Express.js', 'REST APIs', 'Paytm']
  },
  {
    name: 'Blue Sky Port',
    description: 'Agency platform focused on booking optimization, credit handling, ticket processing and supplier coordination.',
    details: ['Developed backend APIs for flight, hotel booking and ticket-processing workflows.', 'Implemented supplier integration and credit-management functionality.', 'Built reporting and payment-related workflows; performed API testing and database query optimization.'],
    stack: ['Node.js', 'Supplier APIs', 'Reports', 'MySQL']
  },
  {
    name: 'MagicFares',
    description: 'Backend services for accounts, booking reports, secure access control and third-party integrations.',
    details: ['Developed RESTful APIs using Node.js and Express.js.', 'Implemented JWT authentication and role-based access control.', 'Worked with MySQL, MongoDB, Redis caching and database query optimization.'],
    stack: ['JWT', 'Redis', 'MongoDB', 'MySQL'],
    url: 'https://magicfares.in/'
  },
  {
    name: 'Institute Portal & B2C',
    description: 'Education-management backend spanning student, staff, attendance, fee, transport and notification workflows.',
    details: ['Built REST APIs for student, staff, attendance, fee-payment and transport modules.', 'Delivered student/user application flows, homework submission, notifications, leave and reporting features.', 'Implemented JWT access control and managed MySQL/MongoDB integration, API testing and deployment.'],
    stack: ['Node.js', 'JWT', 'MySQL', 'MongoDB']
  }
]

export const education = [
  { degree: 'Master of Computer Applications', school: 'Sri YN College, Adikavi Nannaya University, Rajamahendravaram', score: '80%', period: '2023–2025' },
  { degree: 'Bachelor of Science (Computers)', school: 'Sri Surya Degree College, Adikavi Nannaya University, Rajamahendravaram', score: '75%', period: '2019–2023' },
  { degree: 'Intermediate — MPC', school: 'Sri Surya Junior College, Narsapur', score: '80%', period: '2017–2019' },
  { degree: 'SSC', school: 'SBM ZPP High School, Mutyalapalli', score: '60.7%', period: '2017' }
]
