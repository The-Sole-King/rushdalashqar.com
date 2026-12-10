/** Skills grouped by category. Matches the résumé — no percentages, on purpose. */
export const skillGroups: { name: string; items: string[] }[] = [
  {
    name: 'Languages',
    items: ['Python', 'Java', 'C', 'C++', 'JavaScript', 'Go', 'SQL', 'JCL', 'PHP', 'HTML/CSS'],
  },
  {
    name: 'Frameworks & Libraries',
    items: ['ROS 2', 'React', 'Node.js', 'Express', 'OpenCV', 'Pandas', 'NumPy', 'Polars', 'Matplotlib', 'Selenium', 'GTest', 'Vitest'],
  },
  {
    name: 'Tools & Platforms',
    items: ['Git', 'GitHub', 'GitHub Actions', 'GitLab', 'Linux (Ubuntu)', 'CMake', 'MySQL', 'SQLite', 'QNX', 'Raspberry Pi', 'z/OS', 'Zowe SDK', 'OpenAI API', 'Claude API'],
  },
  {
    name: 'Concepts',
    items: [
      'Object-Oriented Programming',
      'Data Structures & Algorithms',
      'Multithreading',
      'Unit Testing',
      'REST APIs',
      'Authentication',
      'CI/CD',
      'Version Control',
      'Machine Learning',
      'AI Agents',
      'Prompt Engineering',
      'RLHF',
    ],
  },
];

export const spokenLanguages = ['English (fluent)', 'Arabic (fluent)'];
