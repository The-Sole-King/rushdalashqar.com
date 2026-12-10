/** Experience timeline, newest first. */
export interface ExperienceItem {
  role: string;
  org: string;
  location?: string;
  start: string;
  end: string;
  kind: 'Work' | 'Research' | 'Team' | 'Leadership';
  points: string[];
  tech?: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Developer — Teaching Tools',
    org: 'Western University · Prof. Daniel Servos',
    start: 'Sep 2026',
    end: 'Present',
    kind: 'Research',
    points: [
      'Setting up a Linux VM to host the CS1 Django course website from its GitLab repository.',
      'Building interactive teaching tools with a 5-person team for use in Western classrooms.',
    ],
    tech: ['Django', 'GitLab', 'Linux'],
  },
  {
    role: 'Developer',
    org: 'Western CyberSociety',
    start: '2026',
    end: 'Present',
    kind: 'Team',
    points: ['Team member on Spoolify, an IBM-related project.'],
  },
  {
    role: 'Sponsorship Director',
    org: 'Jordanian Cultural Club (JCC), Western University',
    start: '2026',
    end: 'Present',
    kind: 'Leadership',
    points: [
      'Reach out to companies and maintain relationships with sponsors.',
      'Secure discounts and deals for the club.',
      'Support the rest of the team wherever needed.',
    ],
  },
  {
    role: 'Planning & Control Team Member',
    org: 'Western Engineering Autopilot Project (WEAP)',
    start: 'Sep 2025',
    end: 'Apr 2026',
    kind: 'Team',
    points: [
      'Programmed curvature-based speed calculations and PID steering/speed controllers in C++ and Python.',
      'Integrated with the vehicle stack through ROS 2, ported to QNX, and validated in simulation.',
    ],
    tech: ['C++', 'Python', 'ROS 2', 'QNX'],
  },
  {
    role: 'AI Model Trainer',
    org: 'Outlier',
    location: 'Remote',
    start: 'Nov 2024',
    end: 'Dec 2025',
    kind: 'Work',
    points: [
      'Reviewed and tested AI-generated code for correctness, fixed defects, and rebuilt programs from scratch in Python.',
      'Designed and evaluated prompts to improve generative AI model responses through RLHF.',
      'Analyzed datasets to find recurring model errors and documented failure patterns, contributing to a 15% gain in training efficiency.',
    ],
    tech: ['Python', 'RLHF', 'Prompt Engineering'],
  },
];
