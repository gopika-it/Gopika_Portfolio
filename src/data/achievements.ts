export interface AchievementEntry {
  id: string;
  title: string;
  issuer: string;
  category: string;
  detail: string;
  year?: string;
  image?: string;
  imageAlt?: string;
  link?: string;
}

export const CERTIFICATIONS: AchievementEntry[] = [
  {
    id: 'nptel-climate',
    title: 'Climate Risk, Adaptation and Sustainable Development',
    issuer: 'NPTEL · IIT Kharagpur',
    category: '12-Week Certification',
    year: 'Jan–Apr 2026',
    image: '/images/certificates/nptel-climate.jpg',
    imageAlt:
      'NPTEL certificate awarded to Gopika S for Climate Risk, Adaptation and Sustainable Development (Jan–Apr 2026, 56%)',
    detail:
      'Completed the 12-week NPTEL online certification course with a consolidated score of 56% (Roll No: NPTEL26GE06S667400506).',
  },
  {
    id: 'nptel-privacy',
    title: 'Privacy and Security in Online Social Media',
    issuer: 'NPTEL · IIIT Hyderabad',
    category: 'Elite Certification · 70%',
    year: 'Jul–Oct 2026',
    image: '/images/certificates/nptel-privacy.jpg',
    imageAlt:
      'NPTEL Elite certificate awarded to Gopika S for Privacy and Security in Online Social Media (Jul–Oct 2026, 70%)',
    detail:
      'Earned Elite status in the 12-week NPTEL course with a consolidated score of 70% (Roll No: NPTEL26CS141S1074100470).',
  },
  {
    id: 'be10x',
    title: 'AI Tools and ChatGPT Workshop',
    issuer: 'Be10X',
    category: 'Workshop Certificate',
    year: 'August 2025',
    image: '/images/certificates/be10x.png',
    imageAlt:
      'Be10X certificate awarded to Gopika S for completing the AI Tools and ChatGPT Workshop on August 24, 2025',
    detail:
      'Completed the hands-on workshop on August 24, 2025 covering AI workflows for presentations, data analysis, and coding assistance.',
  },
  {
    id: 'google-cloud-genai',
    title: 'Introduction to Generative AI Studio',
    issuer: 'Google Cloud · Simplilearn SkillUP',
    category: 'Course Completion',
    year: 'February 2026',
    image: '/images/certificates/google-cloud-genai.jpg',
    imageAlt:
      'Simplilearn SkillUP certificate powered by Google Cloud for Introduction to Generative AI Studio, completed 28 February 2026',
    detail:
      'Completed the Google Cloud course on the Simplilearn SkillUP portal on 28 February 2026 (Certificate code: 9902202).',
  },
];

export const INTERNSHIP_CERTIFICATE: AchievementEntry = {
  id: 'marcello-cert',
  title: 'One-Week Internship Programme in AI-Powered Software Testing & Automation',
  issuer: 'Marcello Tech',
  category: 'Internship Certificate',
  year: 'November 2026',
  image: '/images/certificates/marcello-tech.jpg',
  imageAlt:
    'Marcello Tech Certificate of Completion awarded to Gopika Sasi Kumar for the One Week Internship Programme in AI-Powered Software Testing & Automation (11.11.2026 to 18.11.2026)',
  detail:
    'Awarded upon completing the 11 November 2026 – 18 November 2026 internship (issued 23 November 2026) covering manual Android APK testing, AI-powered testing tool exploration, and bug reporting workflows.',
};

export const HACKATHONS: AchievementEntry[] = [
  {
    id: 'zero-origin-2026',
    title: 'Zero Origin 2026',
    issuer: 'SNS College of Technology',
    category: 'Hackathon · Shortlisted Round 2',
    year: '2026',
    detail:
      'Project: FoodBridge AI — shortlisted for the second round. Proposed an AI-supported platform aimed at connecting surplus food providers with NGOs and community kitchens to help reduce food waste.',
  },
];

export const PAPER_PRESENTATIONS: AchievementEntry[] = [
  {
    id: 'paper-pa',
    title: 'Technical Paper Presentation',
    issuer: 'PA College, Pollachi',
    category: 'Paper Presentation',
    detail:
      'Participated in a technical paper presentation event, sharing structured engineering ideas with peers and faculty.',
  },
  {
    id: 'paper-sns',
    title: 'Technical Paper Presentation',
    issuer: 'SNS College of Technology, Coimbatore',
    category: 'Paper Presentation',
    detail:
      'Participated in a technical paper presentation event at SNS College of Technology, Coimbatore.',
  },
];

export const OTHER_ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'leetcode',
    title: 'Solved 195+ Problems on LeetCode',
    issuer: 'LeetCode',
    category: 'Problem Solving',
    detail:
      'Consistent practice across data structures, algorithms, and logical problem-solving.',
    link: 'https://leetcode.com/u/Gopika_IT/',
  },
  {
    id: 'gh-pull-shark',
    title: 'GitHub Pull Shark Badge',
    issuer: 'GitHub',
    category: 'Version Control',
    detail:
      'Earned through pull-request workflow activity and merged repository contributions.',
    link: 'https://github.com/gopika-it',
  },
  {
    id: 'gh-yolo',
    title: 'GitHub YOLO Badge',
    issuer: 'GitHub',
    category: 'Version Control',
    detail: 'Earned through repository and pull-request activity on GitHub.',
    link: 'https://github.com/gopika-it',
  },
  {
    id: 'tn-skills',
    title: 'TN Skills — Painting & Decorating',
    issuer: 'TN Skills',
    category: 'Design & Craft · Round 2 Shortlist',
    detail:
      'Shortlisted for the second round in Painting & Decorating — reflecting visual attention to composition, balance, and detail.',
  },
];
