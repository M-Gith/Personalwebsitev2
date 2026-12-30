/**
 * Portfolio Projects Data
 * -----------------------
 * Edit the objects below to update project details, or add a new object to the
 * array to render another project card automatically.
 *
 * Fields:
 *  - id:            Unique slug used for accessibility
 *  - organization:  Top line shown on the card (e.g. "SWDA", "S4D Internship")
 *  - title:         Project title shown on the card and inside the modal
 *  - cardTitleLines:(Optional) Array of lines to preserve exact card line breaks
 *  - role:          Your role on the project
 *  - period:        Timeframe (e.g. "Nov. 2024 – Feb. 2025")
 *  - context:       Short label (e.g. "Nonprofit Collaboration (AUAS)", "Internship @ S4D")
 *  - summary:       1–2 sentence preview revealed when hovering over the card
 *  - overview:      Full project description displayed in the modal
 *  - highlights:    Key engineering contributions or outcomes (bullet list)
 *  - techStack:     Technologies and tools used
 *  - links:         Optional { github, live } URLs (set to null to omit a button)
 *  - note:          Optional footnote shown in the modal footer
 */

window.PORTFOLIO_PROJECTS = [
  {
    id: 'swda-bar',
    organization: 'SWDA',
    title: 'BAR',
    cardTitleLines: ['BAR'],
    role: 'App Developer',
    period: 'Nov. 2024 – Feb. 2025',
    context: 'Nonprofit Collaboration (AUAS)',
    summary:
      'An accessible Android app built in Kotlin and Jetpack Compose helping hearing customers communicate with deaf bar employees.',
    overview:
      'Collaborated with Stichting Welzijn Doven Amsterdam (SWDA), a nonprofit focused on deaf accessibility, to build a mobile application that bridges communication between hearing customers and deaf bar staff using clear ordering flows and basic sign language cues.',
    highlights: [
      'Designed and developed a native Android application using Kotlin and Jetpack Compose.',
      'Incorporated basic sign language cues and visual ordering prompts tailored for busy bar environments.',
      'Delivered major code contributions across core UI screens and application logic within the project team.'
    ],
    techStack: ['Kotlin', 'Jetpack Compose', 'Android', 'Figma', 'Git'],
    links: {
      github: 'https://github.com/M-Gith',
      live: null
    },
    note: 'Built in collaboration with Stichting Welzijn Doven Amsterdam (AUAS). Edit details anytime in js/projects.js.'
  },
  {
    id: 's4d-jira-knowledgebase',
    organization: 'S4D Internship',
    title: 'Jira Knowledgebase',
    cardTitleLines: ['Jira Knowledgebase'],
    role: 'Business Operations Intern',
    period: 'Mar. 2026 – Jul. 2026',
    context: 'Solutions 4 Delivery (S4D)',
    summary:
      'A structured knowledge base leveraging Jira and support workflows to capture and surface reusable solutions for S4D and its clients.',
    overview:
      'Designed during my Business Operations internship at Solutions 4 Delivery (S4D) to streamline client software maintenance and recurring support questions. The knowledge base connects existing operational workflows so teams can capture, organize, and reuse proven resolutions.',
    highlights: [
      'Designed a reusable knowledge base structure aligned with existing Jira, Zendesk, Confluence, and Asana workflows.',
      'Organized recurring POS, online ordering, and integration troubleshooting steps for internal teams and clients.',
      'Improved internal business processes and reduced time spent researching repeated support issues.'
    ],
    techStack: ['Jira', 'Confluence', 'Zendesk', 'Asana', 'Process Design'],
    links: {
      github: null,
      live: null
    },
    note: 'Internal internship project at Solutions 4 Delivery (S4D). Edit details anytime in js/projects.js.'
  },
  {
    id: 's4d-database-auto-emailer',
    organization: 'S4D Internship',
    title: 'Database auto emailer',
    cardTitleLines: ['Database auto', 'emailer'],
    role: 'Business Operations Intern',
    period: 'Mar. 2026 – Jul. 2026',
    context: 'Solutions 4 Delivery (S4D)',
    summary:
      'An automated reporting workflow that queries operational data on a schedule and sends formatted email updates to stakeholders.',
    overview:
      'Built during my internship at Solutions 4 Delivery (S4D) to cut down manual data checks and recurring status emails. The tool queries database records automatically, formats clean digests, and dispatches reliable notifications to internal stakeholders.',
    highlights: [
      'Automated recurring database queries and formatted outbound email digests to eliminate manual reporting steps.',
      'Structured rule-based filtering so alerts fire only on actionable records and status changes.',
      'Added delivery checks and clean logging to support reliable day-to-day client software operations.'
    ],
    techStack: ['JavaScript', 'SQL', 'SMTP', 'Automation', 'Git'],
    links: {
      github: null,
      live: null
    },
    note: 'Internal internship project at Solutions 4 Delivery (S4D). Edit details anytime in js/projects.js.'
  }
];
