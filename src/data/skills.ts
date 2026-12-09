/** Skills grouped by category. Matches the résumé — no percentages, on purpose. */
export const skillGroups: { name: string; items: string[] }[] = [
  {
    name: 'Languages',
    items: ['Python', 'Java', 'C', 'C++', 'Go', 'SQL', 'PHP', 'HTML/CSS'],
  },
  {
    name: 'Frameworks & Libraries',
    items: ['ROS 2', 'React', 'OpenCV', 'Pandas', 'NumPy', 'Polars', 'Matplotlib', 'Selenium', 'GTest'],
  },
  {
    name: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'GitLab', 'Linux (Ubuntu)', 'CMake', 'MySQL', 'QNX', 'Raspberry Pi', 'OpenAI API'],
  },
  {
    name: 'Concepts',
    items: [
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
      'Multithreading',
      'Unit Testing',
      'Version Control',
      'Machine Learning',
      'AI Agents',
      'Prompt Engineering',
      'RLHF',
    ],
  },
];

export const spokenLanguages = ['English (fluent)', 'Arabic (fluent)'];
