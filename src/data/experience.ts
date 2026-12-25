export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  programme: string;
  period: string;
  duration: string;
  mode: string;
  summary: string;
  responsibilities: string[];
  focusAreas: string[];
  takeaways: string[];
}

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    id: 'marcello-tech',
    company: 'Marcello Tech',
    role: 'Software Testing & Automation Intern',
    programme: 'AI-Powered Software Testing & Automation',
    period: '11 November 2026 – 18 November 2026',
    duration: 'One-Week Internship Programme',
    mode: 'Practical QA & Testing Exposure',
    summary:
      'Completed a focused one-week internship programme centered on AI-powered software testing workflows, hands-on manual testing of Android APK applications, and clear bug documentation for follow-up review.',
    responsibilities: [
      'Performed manual testing of Android APK applications to verify core functionality and user-facing behaviour.',
      'Explored AI-powered testing tools and examined how they can support modern software testing workflows.',
      'Identified and documented application bugs observed during structured test passes.',
      'Prepared clear bug reports describing observed issues to support review and follow-up.',
      'Gained practical exposure to QA workflows and day-to-day software testing practices.',
    ],
    focusAreas: [
      'Manual Android APK Testing',
      'AI-Powered Testing Tools',
      'Bug Identification & Reporting',
      'QA Workflow Practices',
    ],
    takeaways: [
      'Approaching software from a tester’s perspective directly sharpens how I design form states, validation, and error handling when writing code.',
      'Reproducible bug reports with clear steps and observed behaviour save significant back-and-forth during debugging.',
    ],
  },
];
