/**
 * Projects. Add a new one by copying an object and editing it.
 * Order here = order on the site (newest first). `featured` projects get a larger card.
 */
export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  date: string;
  summary: string;
  /** What you personally did. */
  contributions: string[];
  /** Technologies — also used for the filter buttons. */
  tech: string[];
  /** Short label for the category chip. */
  category: 'AI' | 'Autonomous Systems' | 'Embedded' | 'Web' | 'Teaching';
  team?: string;
  repo?: string;
  demo?: string;
  /** Optional screenshot in /public/images/projects/ */
  image?: string;
  note?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    slug: 'spoolify',
    title: 'Spoolify',
    subtitle: 'Mainframe job dashboard with AI assist',
    date: '2026 – Present',
    category: 'AI',
    featured: true,
    team: 'Western CyberSociety · 6-person team',
    summary:
      'A web dashboard for IBM z/OS batch jobs: submit JCL, watch jobs run live, read their output, chain jobs together, and get AI help when one fails.',
    contributions: [
      'Job submission and output: built the JCL editor with templates, the submit form, and a viewer for a job’s return code and spool files.',
      'Login: session-based auth backed by SQLite, with bcrypt-hashed passwords, 24-hour sessions and protected write routes.',
      'Job chains: a backend engine that runs JCL steps in order, continuing only when each step ends with CC 0004 or lower. It runs in the background, supports cancel, and records every step in job history.',
      'Chain diagram: a live left-to-right flow of each chain’s steps, coloured by outcome, with skipped steps shown separately from waiting ones.',
      'AI assist: “Explain this job” and “Suggest a fix”, with prompts restricted to the job’s own output and job text treated as data, not instructions. Suggested fixes open in the editor and only run when a person clicks Submit.',
      'Guardrail tests: fed the AI deliberately hostile answers (fake “submit now” orders, destructive JCL, script injection) and proved nothing was ever written.',
      'Testing and CI: contract tests keeping the mock and real servers’ responses identical, plus a GitHub Actions workflow on every pull request.',
    ],
    tech: ['React', 'Node.js', 'Express', 'SQLite', 'Claude API', 'Zowe SDK', 'Vitest'],
    note: 'AI assist and guardrail tests are in review (open pull requests).',
  },
  {
    slug: 'teaching-tools',
    title: 'CS1 Teaching Tools',
    subtitle: 'With Prof. Daniel Servos',
    date: 'Sep 2026 – Present',
    category: 'Teaching',
    team: '5-person team',
    summary:
      'Infrastructure and interactive tools for Western’s first-year Computer Science course.',
    contributions: [
      'Requested a virtual machine (4 cores, 8 GB RAM) through Western Science Technology Services.',
      'Setting up the VM on Linux to host the CS1 Django course website from its GitLab repository.',
      'Building interactive PowerPoint teaching tools for use in Western classrooms.',
    ],
    tech: ['Django', 'GitLab', 'Linux'],
  },
  {
    slug: 'security-monitor',
    title: 'Security Monitoring System',
    subtitle: 'Multithreaded Raspberry Pi security device',
    date: 'Jan 2026 – Apr 2026',
    category: 'Embedded',
    featured: true,
    team: 'University team project',
    summary:
      'A Raspberry Pi security device in a bear-shaped enclosure with a camera and speaker. It detects motion, captures snapshots and raises real-time alerts.',
    contributions: [
      'Programmed the sensors, alarms and notifications in multithreaded C++.',
      'Used OpenCV motion detection to capture snapshots and trigger real-time alerts.',
      'Built the project with CMake on Linux and validated components with GTest unit tests.',
    ],
    tech: ['C++', 'OpenCV', 'Raspberry Pi', 'Linux', 'CMake', 'GTest'],
  },
  {
    slug: 'atlas',
    title: 'ATLAS',
    subtitle: 'AI job search & matching agent',
    date: 'Jan 2026',
    category: 'AI',
    featured: true,
    summary:
      'An AI agent that collects Canadian internship postings, stores them cleanly, and uses a language model to rank how well each posting fits a candidate profile.',
    contributions: [
      'Built the agent in Python, using Selenium to collect internship postings from job sites.',
      'Stored postings in a database with validation checks that skip duplicate records.',
      'Used the OpenAI API to match postings to a candidate profile.',
      'Limited the agent’s actions so it cannot repeat operations.',
    ],
    tech: ['Python', 'Selenium', 'OpenAI API'],
  },
  {
    slug: 'weap',
    title: 'WEAP',
    subtitle: 'Western Engineering Autopilot Project',
    date: 'Sep 2025 – Apr 2026',
    category: 'Autonomous Systems',
    featured: true,
    team: 'Planning & Control team',
    summary:
      'Student autonomous-vehicle team. On Planning & Control I worked on how the car decides its speed and steering — slowing down for curves and tracking its planned path.',
    contributions: [
      'Programmed curvature-based speed calculations that decide how much the vehicle slows when turning.',
      'Built PID steering and speed controllers in C++ and Python, connected to the rest of the stack through ROS 2.',
      'Adapted the code to QNX mid-project.',
      'Validated the controllers in simulation while the physical vehicle was not yet ready.',
    ],
    tech: ['C++', 'Python', 'ROS 2', 'QNX', 'Linux'],
    note: 'Tested in simulation.',
  },
  {
    slug: 'restaurant-ordering',
    title: 'Restaurant Ordering System',
    subtitle: 'Database-driven web application',
    date: 'University project',
    category: 'Web',
    summary:
      'A database-backed web app for browsing a menu and placing restaurant orders, built around a relational schema.',
    contributions: [
      'Designed the MySQL database for the ordering workflow.',
      'Built the ordering pages with PHP, HTML and CSS.',
    ],
    tech: ['MySQL', 'PHP', 'HTML/CSS'],
  },
];
