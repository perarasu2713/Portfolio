// Your internships. Newest first. Edit text freely; add or remove entries as you like.
export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  type: string; // small badge, e.g. "Internship"
  location?: string; // optional
  points: string[];
  skills: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'skillcraft-web',
    role: 'Web Development Intern',
    company: 'SkillCraft Technology',
    period: 'Dec 2025',
    type: 'Internship',
    location: 'Online',
    points: [
      'Built responsive web interfaces with HTML, CSS and JavaScript, focusing on usability, visual consistency and cross-device compatibility.',
      'Designed webpage layouts and reusable UI components that improved maintainability and reduced code duplication.',
      'Worked on frontend performance improvements for a smoother user experience.',
    ],
    skills: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design', 'UI Components'],
  },
  {
    id: 'bigsibucks-data',
    role: 'Python for Data Science Intern',
    company: 'BIG-SI-BUCKS Innovation Pvt. Ltd.',
    period: 'Jun 2025',
    type: 'Internship',
    location: 'Chennai',
    points: [
      'Used Pandas, NumPy and Matplotlib to preprocess, analyse and visualise real-world datasets.',
      'Cleaned data, handled missing values and manipulated structured data.',
      'Applied numerical operations and visualisations to uncover patterns, trends and analytical insights.',
    ],
    skills: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Data Cleaning', 'Visualisation'],
  },
];