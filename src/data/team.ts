/**
 * Verified leadership profiles, personal certificates, government registrations,
 * and factual company milestones for Elevate Digital Hub (EDH).
 *
 * Strictly grounded in original uploaded documents and owner-provided details.
 * Never assign one person's certificate to another, and never invent missing dates,
 * credential IDs, client counts, awards, or revenue numbers.
 */

export interface CertificateItem {
  id: string;
  title: string;
  issuingOrganisation: string;
  collaborationNote?: string;
  recipientLabel: string;
  specialisation: string;
  description: string;
  signatory?: string;
  issueDate?: string;
  expiryDate?: string;
  credentialId?: string;
  fileUrl: string;
  fileType: 'image' | 'pdf';
  altText: string;
}

export interface TeamMemberProfile {
  id: string;
  slug: string;
  name: string;
  designation: string;
  roleOrder: number;
  photoUrl: string;
  photoAlt: string;
  /** CSS object-position tuning so original framing preserves full face/head cleanly */
  photoPosition: string;
  /** Container background matching the original studio photograph cleanly */
  photoBg: string;
  expertise: string[];
  introduction: string;
  /** True only for profiles that should show a personal certificate showcase */
  showCertificateSection: boolean;
  certificates: CertificateItem[];
  pendingCertificatesNote?: string;
}

export interface NicActivity {
  sno: number;
  nic2: string;
  nic4: string;
  nic5: string;
  description: string;
  activity: string;
}

export interface GovernmentCredential {
  id: string;
  title: string;
  shortTitle: string;
  issuingAuthority: string;
  registrationNumber: string;
  enterpriseName: string;
  enterpriseType: string;
  classificationYear: string;
  classificationDate: string;
  majorActivity: string;
  socialCategory: string;
  unitName: string;
  officialAddress: string;
  incorporationDate: string;
  commencementDate: string;
  registrationDate: string;
  districtOffice: string;
  mobile: string;
  email: string;
  fileUrl: string;
  fileType: 'pdf';
  pageImages: Array<{
    url: string;
    label: string;
    alt: string;
  }>;
  disclaimer: string;
  nicActivities: NicActivity[];
}

export interface CompanyMilestone {
  id: string;
  dateOrLabel: string;
  category: 'Registration' | 'Qualification' | 'Operations' | 'Leadership';
  title: string;
  description: string;
  reference?: string;
}

export const TEAM_INTRO = {
  sectionTitle: 'Meet the Minds Behind Elevate Digital Hub',
  subtitle:
    'Driven by strategy, powered by expertise and united by one vision: elevating businesses through digital solutions.',
  storyTitle: 'Three Perspectives. One Vision. One Growing Team.',
  storyParagraphs: [
    'Elevate Digital Hub brings together three distinct areas of operational focus—combining digital marketing and performance advertising, business data analysis and sales relationships, and social media and account management under one coordinated team.',
    'Rather than working in disconnected silos, the Founder, Co-Founder and Managing Director collaborate directly on understanding each client’s business requirements, defining practical digital strategies and coordinating customised execution across every active channel.',
  ],
  capabilities: [
    'Digital marketing and advertising',
    'Sales and client relationships',
    'Data analysis and AI automation',
    'Social media and account management',
    'Business strategy and digital growth',
  ],
} as const;

export const TEAM_MEMBERS: TeamMemberProfile[] = [
  {
    id: 'patel-vedant',
    slug: 'patel-vedant',
    name: 'Patel Vedant',
    designation: 'Founder',
    roleOrder: 1,
    photoUrl: '/assets/aistudio/FOUNDER__PATEL_VEDANT__59360bc8.jpeg',
    photoAlt: 'Portrait of Patel Vedant, Founder of Elevate Digital Hub',
    photoPosition: 'center 14%',
    photoBg: 'bg-[#F3F4F6]',
    expertise: [
      'Digital Marketing Expert',
      'Meta Ads Expert',
      'Google Ads Expert',
      'AI Automation Expert',
      'Sales Expert',
    ],
    introduction:
      'Patel Vedant is the Founder of Elevate Digital Hub, focusing on digital marketing strategy, performance advertising, AI-powered automation and business growth. His vision is to help businesses overcome digital challenges through customised and result-oriented digital solutions.',
    showCertificateSection: true,
    certificates: [
      {
        id: 'vedant-google-ads-search',
        title: 'Google Ads Search Certification',
        issuingOrganisation: 'Google',
        recipientLabel: 'Patel Vedant',
        specialisation: 'Google Ads Search Advertising',
        description:
          'Has successfully completed and is certified in Google Ads Search Certification.',
        issueDate: 'November 26, 2026',
        expiryDate: 'November 26, 2027',
        credentialId: '201727089',
        fileUrl: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.51.45_PM_69abe566.jpeg',
        fileType: 'image',
        altText:
          'Original Google Ads Search Certification awarded to Patel Vedant (Certificate ID: 201727089)',
      },
      {
        id: 'vedant-meta-ads-manager',
        title: 'Meta Small Business Academy Skilling Certificate — Meta Ads Manager',
        issuingOrganisation: 'Meta',
        recipientLabel: 'Patel Vedant',
        specialisation: 'Meta Ads Manager Learning',
        description:
          'Completed the Meta Small Business Academy skilling certificate in Meta Ads Manager learning.',
        issueDate: 'November 30, 2026',
        fileUrl: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.51.44_PM_9047e5a4.jpeg',
        fileType: 'image',
        altText:
          'Original Meta Small Business Academy skilling certificate for Meta Ads Manager learning awarded to Patel Vedant',
      },
      {
        id: 'vedant-miles-ai-agent',
        title: 'AI in Accounting 101: Build your own 1st AI-Agent in 2 hours',
        issuingOrganisation: 'Miles Masterclass Inc.',
        collaborationNote: 'National Registry of CPE Sponsors ID: 149174 · 2 CPE Credits',
        recipientLabel: 'Patel Vedant',
        specialisation: 'Information Technology · AI Agents (Group Internet Based)',
        description:
          'Successfully completed AI in Accounting 101: Build your own 1st AI-Agent in 2 hours (2 CPE credits, Information Technology).',
        signatory: 'Varun Jain, CPA, CMA — Founder & CEO, Miles Masterclass',
        issueDate: 'December 5, 2026',
        credentialId: 'CPE Sponsor ID 149174',
        fileUrl: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.51.45_PM__1__8c0b29b2.jpeg',
        fileType: 'image',
        altText:
          'Original Miles Masterclass Certificate of Completion for AI in Accounting 101 awarded to Patel Vedant',
      },
      {
        id: 'vedant-simplilearn-automation',
        title: 'Marketing Automation Foundations',
        issuingOrganisation: 'Simplilearn | SkillUP',
        recipientLabel: 'Patel Vedant',
        specialisation: 'Marketing Automation',
        description:
          'Successfully completed the online course: Marketing Automation Foundations.',
        signatory: 'Krishna Kumar, CEO, Simplilearn',
        issueDate: 'December 8, 2026',
        credentialId: '11136342',
        fileUrl: '/assets/aistudio/WhatsApp_Image_2026-12-18_at_11.51.46_PM_b6bc9657.jpeg',
        fileType: 'image',
        altText:
          'Original Simplilearn SkillUP Certificate of Completion for Marketing Automation Foundations awarded to Patel Vedant (Code: 11136342)',
      },
    ],
  },
  {
    id: 'patel-jaimin',
    slug: 'patel-jaimin',
    name: 'Patel Jaimin',
    designation: 'Co-Founder',
    roleOrder: 2,
    photoUrl: '/assets/aistudio/CO-FOUNDER_SIR_aec0241c.png',
    photoAlt: 'Portrait of Patel Jaimin, Co-Founder of Elevate Digital Hub',
    photoPosition: 'center 12%',
    photoBg: 'bg-white',
    expertise: [
      'Sales Expert',
      'Data Analyst',
      'Client Management Expert',
      'AI Automation Expert',
    ],
    introduction:
      'Patel Jaimin is the Co-Founder of Elevate Digital Hub, contributing expertise in sales, business data analysis, client relationships and AI-powered automation. He focuses on understanding business requirements, improving operational processes and supporting effective client solutions.',
    showCertificateSection: true,
    certificates: [
      {
        id: 'jaimin-deloitte-data-analytics-forage',
        title: 'Data Analytics Job Simulation',
        issuingOrganisation: 'Deloitte',
        collaborationNote: 'Issued by Forage',
        recipientLabel: 'Jaimin Bhadaniya',
        specialisation: 'Data Analysis & Forensic Technology (Practical Tasks)',
        description:
          'Completed practical tasks in Data analysis and Forensic technology over the period of July 2025.',
        signatory: 'Tina McCreery — Chief Human Resources Officer, Deloitte',
        issueDate: 'July 10, 2025',
        credentialId: 'Enrolment: 3hgaBChHQzjTtKwLG · User: oGxSDC3t2oYHT2J72',
        fileUrl: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_12.29.34_AM_ac01cd6c.jpeg',
        fileType: 'image',
        altText:
          'Original Deloitte Data Analytics Job Simulation Certificate of Completion issued by Forage to Jaimin Bhadaniya on July 10th, 2025',
      },
      {
        id: 'jaimin-build-with-codex-gfg',
        title: 'Certificate of Completion — Build with Codex',
        issuingOrganisation: 'GeeksforGeeks',
        collaborationNote: 'OpenAI & GeeksforGeeks branded completion certificate',
        recipientLabel: 'Jaimin (Patel Jaimin)',
        specialisation: 'AI-Assisted Project Building (Codex)',
        description:
          'Took part in Build with Codex, organised by GeeksforGeeks and built a project using Codex.',
        signatory: 'Mr. Sandeep Jain, Founder and CEO, GeeksforGeeks',
        fileUrl: '/assets/aistudio/Codex_GFG_Certificate_0436299c.png',
        fileType: 'image',
        altText:
          'Original GeeksforGeeks and OpenAI Certificate of Completion for Build with Codex awarded to Jaimin',
      },
    ],
  },
  {
    id: 'gondaliya-kathan',
    slug: 'gondaliya-kathan',
    name: 'Gondaliya Kathan',
    designation: 'Managing Director',
    roleOrder: 3,
    photoUrl: '/assets/aistudio/WhatsApp_Image_2026-12-19_at_10.29.28_PM_9559c9ac.jpeg',
    photoAlt: 'Portrait of Gondaliya Kathan, Managing Director of Elevate Digital Hub',
    photoPosition: '62% 32%',
    photoBg: 'bg-[#E9ECEA]',
    expertise: [
      'Social Media Manager',
      'Account Management Expert',
      'Marketing Expert',
    ],
    introduction:
      'Gondaliya Kathan is the Managing Director of Elevate Digital Hub, responsible for supporting social media management, account management and marketing operations. He contributes to maintaining strong client relationships and coordinated business execution.',
    showCertificateSection: true,
    certificates: [
      {
        id: 'kathan-convexly-social-media',
        title: 'Fundamental of Social Media Management',
        issuingOrganisation: 'Convexly',
        collaborationNote: 'Certificate seal reads: Best Award',
        recipientLabel: 'Gondaliya Kathan',
        specialisation: 'Social Media Management',
        description:
          'Has successfully completed the course entitled Fundamental of Social Media Management.',
        signatory: 'Brave Smith (President Director) · Josh Manoj (General Manager)',
        issueDate: '16/11/2025',
        fileUrl: '/assets/aistudio/Navy_and_Gold_2025_Achievement_Certificate_42b27774.png',
        fileType: 'image',
        altText:
          'Original Convexly certificate for Fundamental of Social Media Management awarded to Gondaliya Kathan (16/11/2025)',
      },
    ],
  },
];

export const GOVERNMENT_CREDENTIALS: GovernmentCredential[] = [
  {
    id: 'udyam-registration-gj-01-0718955',
    title: 'Udyam Registration Certificate (MSME)',
    shortTitle: 'Udyam Registration',
    issuingAuthority:
      'Government of India — Ministry of Micro, Small and Medium Enterprises (MSME)',
    registrationNumber: 'UDYAM-GJ-01-0718955',
    enterpriseName: 'ELEVATE DIGITAL HUB',
    enterpriseType: 'Micro',
    classificationYear: '2026-27',
    classificationDate: '18/12/2026',
    majorActivity: 'SERVICES',
    socialCategory: 'GENERAL',
    unitName: 'Elevate Digital Hub',
    officialAddress:
      'G-109, Shreedhar Upvan, Opp. Amarnath Villa, Vastral, Ahmedabad, District: AHMADABAD, Gujarat, Pin 382415',
    incorporationDate: '17/12/2026',
    commencementDate: '17/12/2026',
    registrationDate: '18/12/2026',
    districtOffice: 'District Industries Centre & MSME-DFO, Ahmedabad (Gujarat)',
    mobile: '9909833312',
    email: 'elevatedigitalhub.india@gmail.com',
    fileUrl: '/assets/aistudio/Print___Udyam_Registration_Certificate_4d53df3c.pdf',
    fileType: 'pdf',
    pageImages: [
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_12.13.57_AM_2fdcbf0d.jpeg',
        label: 'Page 1 of 2',
        alt: 'Udyam Registration Certificate for Elevate Digital Hub (UDYAM-GJ-01-0718955) — Page 1 of 2',
      },
      {
        url: '/assets/aistudio/WhatsApp_Image_2026-12-20_at_12.13.57_AM__1__ef203993.jpeg',
        label: 'Page 2 of 2',
        alt: 'Udyam Registration Certificate for Elevate Digital Hub (UDYAM-GJ-01-0718955) — Page 2 of 2',
      },
    ],
    disclaimer:
      'This is a computer-generated MSME Udyam Registration Certificate issued by the Ministry of Micro, Small and Medium Enterprises (no physical signature required). It confirms business registration under the Udyam framework—it is not an ISO certification, quality accreditation, or government endorsement.',
    nicActivities: [
      {
        sno: 1,
        nic2: '59',
        nic4: '5911',
        nic5: '59112',
        description: 'Video production',
        activity: 'Services',
      },
      {
        sno: 2,
        nic2: '73',
        nic4: '7310',
        nic5: '73100',
        description: 'Advertising',
        activity: 'Services',
      },
      {
        sno: 3,
        nic2: '59',
        nic4: '5912',
        nic5: '59123',
        description: 'Post production activities of video production',
        activity: 'Services',
      },
      {
        sno: 4,
        nic2: '74',
        nic4: '7420',
        nic5: '74201',
        description: 'Commercial and consumer photograph production',
        activity: 'Services',
      },
      {
        sno: 5,
        nic2: '74',
        nic4: '7410',
        nic5: '74103',
        description: 'Services of graphic designers',
        activity: 'Services',
      },
      {
        sno: 6,
        nic2: '62',
        nic4: '6201',
        nic5: '62012',
        description: 'Web-page designing',
        activity: 'Services',
      },
      {
        sno: 7,
        nic2: '70',
        nic4: '7020',
        nic5: '70200',
        description: 'Management consultancy activities',
        activity: 'Services',
      },
    ],
  },
];

export const COMPANY_MILESTONES: CompanyMilestone[] = [
  {
    id: 'ms-incorporation',
    dateOrLabel: '17/12/2026',
    category: 'Operations',
    title: 'Incorporation & Commencement of Business',
    description:
      'Elevate Digital Hub officially incorporated and commenced services operations from Ahmedabad, Gujarat, focused on practical, customised digital solutions.',
    reference: 'Confirmed on Udyam Registration Certificate',
  },
  {
    id: 'ms-udyam',
    dateOrLabel: '18/12/2026',
    category: 'Registration',
    title: 'MSME Udyam Registration Completed',
    description:
      'Officially registered as a Micro enterprise (Services) under the Ministry of Micro, Small and Medium Enterprises, Government of India.',
    reference: 'UDYAM-GJ-01-0718955',
  },
  {
    id: 'ms-nic-scope',
    dateOrLabel: '7 NIC Activities',
    category: 'Operations',
    title: 'Registered Digital, Creative & Advisory Scope',
    description:
      'Service activities registered under Udyam include advertising (73100), web-page designing (62012), graphic design (74103), video production (59112), post-production (59123), commercial photography (74201) and management consultancy (70200).',
    reference: 'National Industry Classification (Services)',
  },
  {
    id: 'ms-kathan-social-media',
    dateOrLabel: '16/11/2025',
    category: 'Qualification',
    title: 'Fundamental of Social Media Management — Gondaliya Kathan',
    description:
      'Managing Director Gondaliya Kathan holds a Convexly certificate (dated 16/11/2025) for completing the course Fundamental of Social Media Management.',
    reference: 'Original certificate viewable in Certifications section',
  },
  {
    id: 'ms-vedant-certs',
    dateOrLabel: 'Nov – Dec 2026',
    category: 'Qualification',
    title: 'Four Professional Certifications — Patel Vedant',
    description:
      'Founder Patel Vedant holds verified certificates in Google Ads Search (ID: 201727089), Meta Ads Manager Learning (Meta Small Business Academy), AI in Accounting 101: Build your own 1st AI-Agent (Miles Masterclass, 2 CPE), and Marketing Automation Foundations (Simplilearn SkillUP, Code: 11136342).',
    reference: 'Original certificates viewable in Certifications section',
  },
  {
    id: 'ms-jaimin-deloitte',
    dateOrLabel: 'July 2025',
    category: 'Qualification',
    title: 'Data Analytics Job Simulation (Deloitte / Forage) — Patel Jaimin',
    description:
      'Completed practical tasks in Data analysis and Forensic technology as part of the Deloitte Data Analytics Job Simulation issued by Forage (certificate dated July 10, 2025; named Jaimin Bhadaniya).',
    reference: 'Enrolment Code: 3hgaBChHQzjTtKwLG · User Code: oGxSDC3t2oYHT2J72',
  },
  {
    id: 'ms-jaimin-codex',
    dateOrLabel: 'Verified Credential',
    category: 'Qualification',
    title: 'Build with Codex Completion — Patel Jaimin',
    description:
      'Co-Founder Patel Jaimin completed a project using Codex as part of the Build with Codex programme organised by GeeksforGeeks (certificate displays OpenAI and GeeksforGeeks branding).',
    reference: 'Original certificate viewable in Certifications section',
  },
  {
    id: 'ms-leadership',
    dateOrLabel: 'Core Team',
    category: 'Leadership',
    title: 'Three-Member Leadership Structure Established',
    description:
      'Founder Patel Vedant, Co-Founder Patel Jaimin, and Managing Director Gondaliya Kathan align performance marketing, sales, data analysis, AI automation, social media and account management under one team.',
    reference: 'Elevate Digital Hub Leadership',
  },
];
