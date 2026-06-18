import { 
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaPhp, FaLaravel, 
  FaBootstrap, FaGitAlt, FaGlobe, FaCode, FaMobileAlt,
} from 'react-icons/fa';
import { SiTailwindcss, SiJquery} from 'react-icons/si';
// import { TbBrandReactNative } from 'react-icons/tb';

export const skillsData = {
  frontend: [
    { name: 'HTML5', level: 85, icon: FaHtml5, color: 'text-orange-500' },
    { name: 'CSS3', level: 80, icon: FaCss3Alt, color: 'text-blue-500' },
    { name: 'JavaScript', level: 70, icon: FaJs, color: 'text-yellow-500' },
    { name: 'React', level: 65, icon: FaReact, color: 'text-cyan-500' },
    { name: 'Tailwind CSS', level: 75, icon: SiTailwindcss, color: 'text-teal-500' },
    { name: 'Bootstrap', level: 80, icon: FaBootstrap, color: 'text-purple-500' },
  ],
  backend: [
    { name: 'PHP', level: 70, icon: FaPhp, color: 'text-indigo-500' },
    { name: 'Laravel', level: 40, icon: FaLaravel, color: 'text-red-500' },
    { name: 'jQuery', level: 40, icon: SiJquery, color: 'text-blue-600' },  // ✅ Fixed: Using SiJquery instead of TbBrandJquery
    { name: 'Git/GitHub', level: 75, icon: FaGitAlt, color: 'text-orange-600' },
  ]
};

export const projectsData = [
  { 
    title: 'Template 1', 
    category: 'HTML/CSS', 
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=350&fit=crop', 
    link: 'https://minhaj0336.github.io/Task/', 
    tags: ['Modern', 'Responsive'] 
  },
  { 
    title: 'Marksheet', 
    category: 'JavaScript', 
    image: 'https://marksheet.io/images/marksheet-banner.png', 
    link: 'https://marksheet-sigma.vercel.app/', 
    tags: ['Percentage', 'Grades'] 
  },
  { 
    title: 'Ramadan Timing', 
    category: 'JavaScript', 
    image: 'https://as2.ftcdn.net/v2/jpg/18/78/14/43/1000_F_1878144383_1yGQWG7sd46m2CvEFjJrQFxuJw2PcmWG.jpg', 
    link: 'https://ramdan-timing-flax.vercel.app/', 
    tags: ['Interactive', 'Calendar'] 
  },
  { 
    title: 'Sneaker Store', 
    category: 'E-commerce', 
    image: 'https://images.pexels.com/photos/2529148/pexels-photo-2529148.jpeg?w=600&h=350&fit=crop', 
    link: 'https://minhaj0336.github.io/template3/', 
    tags: ['Shopping', 'UI/UX'] 
  },
  { 
    title: 'Analog Clock', 
    category: 'JavaScript', 
    image: 'https://images.unsplash.com/photo-1504197832061-98356e3dcdcf?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', 
    link: 'https://minhaj0336.github.io/Analog_clock/', 
    tags: ['Real-time', 'Animation'] 
  },
  { 
    title: 'Currency Charts App', 
    category: 'React_Charts_App', 
    image: 'https://www.forexgdp.com/wp-content/uploads/2024/09/From-Charts-to-Cash.jpg', 
    link: 'https://currencycharts.netlify.app/', 
    tags: ['Real-time', 'Data Visualization'] 
  },
  { 
    title: 'MK Jewellery', 
    category: 'E-commerce', 
    image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?w=600&h=350&fit=crop', 
    link: 'https://jewellery-mauve.vercel.app/', 
    tags: ['Jewelry', 'Elegant'] 
  },
  { 
    title: 'COSY AIR CONDITIONERS', 
    category: 'Full Website', 
    image: 'https://adgully.com/img/800/202102/ac-refri-main-image.jpg', 
    link: 'https://web1-smoky.vercel.app/', 
    tags: ['Samsung', 'Dawlance','LG'] 
  },
  { 
    title: 'Cambridge Hospital', 
    category: 'Full Website', 
    image: 'https://images.pexels.com/photos/4021779/pexels-photo-4021779.jpeg?w=600&h=350&fit=crop', 
    link: 'https://hospital-puce-sigma.vercel.app/', 
    tags: ['Healthcare', 'Complete'] 
  },
   { 
    title: 'Food Website', 
    category: 'Full Website', 
    image: 'https://res-console.cloudinary.com/dmdbdq0jg/thumbnails/v1/image/upload/v1781778681/Q2hhdEdQVF9JbWFnZV9NYXlfMjFfMjAyNl8xMF8xMF8zNl9QTV9ydm1ueXg=/drilldown', 
    link: 'https://minhajfoodwebsite.netlify.app/', 
    tags: ['Food', 'Ordering'] 
  },
];

export const certificatesData = [
  { title: 'English Language', icon: FaGlobe, year: '2024', color: 'from-blue-500 to-purple-600' },
  { title: 'DIT Diploma', icon: FaCode, year: '2024', color: 'from-red-500 to-orange-500' },
  { title: 'Web Development', icon: FaReact, year: '2024', color: 'from-green-500 to-teal-500' },
  { title: 'JavaScript Essentials', icon: FaJs, year: '2024', color: 'from-yellow-500 to-orange-500' },
  { title: 'CCNA Networking', icon: FaGlobe, year: '2024', color: 'from-cyan-500 to-blue-600' },
  { title: 'Frontend Internship', icon: FaMobileAlt, year: '2024', color: 'from-pink-500 to-rose-500' },
];

export const personalInfo = {
  name: 'MINHAJ AHMED KHAN',
  title: 'Web Developer & UI Enthusiast',
  bio: "I believe the web is more than just code—it's a space where creativity meets functionality. I build responsive, accessible, and elegant solutions that not only work but inspire.",
  birthday: '21 August 2001',
  age: 24,
  phone: '+92 3163971370',
  email: 'muneebahmedkhan1995@gmail.com',
  address: 'Latifabad Hyderabad, Sindh, Pakistan',
  degree: 'BS Software Engineering (2023-2027)',
  freelance: 'Available',
  github: 'https://github.com/minhaj0336',
  linkedin: '#',
};

export const educationData = [
  {
    degree: 'BS in Software Engineering',
    institution: 'University of Sindh',
    period: '2023 - 2027',
    description: 'Focus on web development, databases, and software architecture.'
  },
  {
    degree: 'Intermediate (Pre-Engineering)',
    institution: 'Kohsar College',
    period: '2020 - 2022',
    description: 'Mathematics, Physics, and Computer Science.'
  }
];

export const experienceData = [
  {
    title: 'Web Developer Intern',
    company: 'Gegistan Software House',
    period: 'Jun 2024 - Aug 2024',
    description: 'Built responsive websites using Bootstrap, PHP, and MySQL.'
  },
  {
    title: 'Freelance Developer',
    company: 'Remote',
    period: '2023 - Present',
    description: 'Developed custom websites for businesses using modern tech stacks.'
  }
];