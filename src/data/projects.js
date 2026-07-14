import project1 from '../assets/projects/project1.png'
import project2 from '../assets/projects/project2.png'
import project3 from '../assets/projects/project3.png'

const projects = [
  {
    id: 1,
    title: 'FitKit-Personal Fitness Application',
    description: `Built a fitness tracking application with secure user authentication, authorization, and session management.
  Implemented AI-powered features including posture estimation, personalized fitness recommendations, health metric analysis,
  and interactive dashboards.`,
    image: project1,
    tech: ['Python', 'Machine Learning', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/your-username/project-one',
    demo: 'https://project-one.example.com',
    overview:
      'A full-stack application built to solve a real, specific problem. Replace this with a concise summary of the product and the core value it delivers.',
    architecture:
      'Python back end communicating with a REST API built on Express, backed by MySQL. Describe the key architectural decisions here.',
    features: [
      'Authentication and protected routes',
      'Responsive, accessible interface',
      'Real-time data updates'
    ],
    challenges:
      'Describe a genuine technical challenge you solved and how you approached it — this is what recruiters read closely.',
    future: 'Notes on planned improvements, e.g. test coverage, performance tuning, or new features.'
  },
  {
    id: 2,
    title: 'College Library System',
    description: `Build a Python based College Library System to automate book management, issue/return tracking, and fine
calculation.
Integrated an AI powered chatbot to provide real time information on book availability, borrower details, due dates, and fines.`,
    image: project2,
    tech: ['Python', 'MySQL','Machine Learning'],
    github: 'https://github.com/your-username/project-two',
    demo: 'https://project-two.example.com',
    overview: 'Implemented Machine Learning models to deliver personalized book recommendations based on user borrowing patterns.',
    architecture: 'Describe the key architectural decisions here.',
    features: ['Feature one', 'Feature two', 'Feature three'],
    challenges: 'Describe a genuine technical challenge you solved and how.',
    future: 'Planned improvements.'
  },
  {
    id: 3,
    title: 'Hospital Management System',
    description: `Developed a menu driven application to manage patient records, doctor details, and
appointments. Implemented JDBC connectivity for database operations (CRUD).`,
    image: project3,
    tech: ['Java', 'JDBC', 'MySQL'],
    github: 'https://github.com/your-username/project-three',
    demo: 'https://project-three.example.com',
    overview: 'Replace with a concise, specific summary of the product and its core value.',
    architecture: 'Describe the key architectural decisions here.',
    features: ['Feature one', 'Feature two', 'Feature three'],
    challenges: 'Describe a genuine technical challenge you solved and how.',
    future: 'Planned improvements.'
  }
]

export default projects
