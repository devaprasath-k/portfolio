// Central profile data — edit this file to update content across the whole site.
import profileImage from '../assets/profile/profile.jpg'
import resumeFile from '../assets/resume/Sridhar.pdf'

const profile = {
  name: 'Sridhar R',
  firstName: 'Sridhar',
  lastName: 'R',
  titles: ['Software Developer', 'Data Analyst'],
  greeting: "Hello, I'm",
  tagline:
    'I design and build fast, elegant, full-stack web experiences — from pixel-perfect interfaces to robust APIs.',
  bio: [
    "I'm a Data Analyst and Software Developer with a passion for creating efficient and user-friendly applications. Looking to apply my problem solving skills and technical knowledge in a growth oriented organization. Eager to contribute as a collaborative team player while continuously improving my abilities in a real world environment.",
  ],
  careerObjective:
    'To contribute as a full stack developer on a product team where I can build scalable, user-centred software and keep growing as an engineer and a designer.',
  education: [
    {
      degree: 'B.Tech -- Artificial Intelligence and Data Science',
      institution: 'Muthayammal Engineering College, Rasipuram',
      duration: '2022 — 2026',
      score: 'CGPA: 7.6'
    }
  ],
  experience: [
    {
      role: 'Java Intern',
      company: 'Optimus Technologies pvt ltd',
      duration: 'June 2025--September 2025',
      description: 'Designed an Inventory Management System using Java and MySQL to manage stock levels and product records. Implemented core Java concepts including JDBC connectivity, file handling, and modular programming.'
    }
  ],
  email: 'sridharramachandran04@gmail.com',
  phone: '+91 78715 29056',
  location: 'Tamil Nadu, India',
  resumePath: resumeFile,
  profileImage: profileImage,
  stats: [
    { label: 'Years Learning', value: '3+' },
    { label: 'Projects Built', value: '5+' },
    { label: 'Technologies', value: '12+' }
  ]
}

export default profile
