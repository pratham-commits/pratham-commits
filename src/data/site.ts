// ---------------------------------------------------------------------------
// All site copy lives here. Edit this file to customize the site; see the
// "What to customize" section in THEME.md.
// ---------------------------------------------------------------------------

export interface Project {
  id: string;
  title: string;
  meta: string;
  description: string;
  href: string;
  demo?: string;
}

export interface SideRepo {
  title: string;
  description: string;
  href: string;
  demo?: string;
}

export type SocialIcon =
  | 'email'
  | 'linkedin'
  | 'github'
  | 'medium'
  | 'x'
  | 'leetcode';

export interface SocialLink {
  label: string;
  icon: SocialIcon;
  href: string;
}

export interface ExperienceEntry {
  company: string;
  role: string;
  dates: string;
  highlights: string[];
  impact: string;
}

export interface EducationEntry {
  school: string;
  degree: string;
  dates: string;
  /** e.g. CGPA */
  meta?: string;
  /** In progress vs completed */
  status?: 'completed' | 'upcoming' | 'in_progress';
  /** Notable coursework (esp. in-demand / technical) */
  subjects?: string[];
  note?: string;
  logo?: 'pdeu' | 'bits';
}

export interface OpenSourceContribution {
  title: string;
  repo: string;
  href: string;
  description: string;
}

export interface WritingEntry {
  title: string;
  venue: string;
  href: string;
  description: string;
}

export interface ResearchProject {
  id: string;
  title: string;
  meta: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

export interface Publication {
  title: string;
  venue: string;
  href: string;
  note?: string;
}

export const site = {
  // Identity
  name: 'PRATHAM SHAH',
  /** Short name/monogram for nav + footer */
  navName: 'PRATHAM SHAH',
  /** Role + location subline in the hero */
  subline: 'Dev += research · INDIA',

  /** Shown in nav beside name */
  availability: 'AVAILABLE FOR WORK',
  /** Mono kicker above hero title */
  heroKicker: 'I am',

  // <head> — keep "Pratham Shah" and prathamshah.in prominent for search / AI retrieval
  title: 'Pratham Shah | Software Engineer · ML & Web',
  description:
    'Official portfolio of Pratham Shah at prathamshah.in. Founding Engineer Intern (Blink Analytics), ML/LLM products, full-stack web, and research. Resume, projects, GitHub, and contact.',

  /** PDF resume (served from /public) */
  resume: {
    label: 'Resume',
    href: '/Resume.pdf',
  },

  /** One-liner under the hero title */
  heroTagline:
    'I build lean web products and stay one arXiv binge ahead of the curve.',

  /** About section (full paragraph) */
  about:
    "I like building things that feel fast and considered: lean web products that range from static sites to AI agents, made with real care so the code won't embarrass me later. The rest of my time goes to papers I don't strictly need to read, mostly because I can't help it.",

  experience: [
    {
      company: 'Blink Analytics',
      role: 'Founding Engineer Intern',
      dates: 'May 2025 to July 2026',
      highlights: [
        'Built a phone-call AI interview agent: which can serve as a reminder agent and screening agent.',
        'Built bulk candidate processing: recruiters can upload and process large sets of prospects instead of handling them one by one.',
        'Built payments and interview credits: companies buy plans/credits and those credits control how many AI interviews they can run.',
        'Shipped ATS and recruiter tools: resume scoring, candidate profiles, job open/close, search/filters, candidate emails, and interview reports (including PDF).',
        'Improved how quickly interview reports are ready after a session, and cleaned up backend Docker deploys.',
        'Improved the existing live interview room: better speech recognition, AI agent model routing, noise cancellation, session reliability, and network monitoring.',
        'Reviewed and helped merge teammate pull requests across  company repos.',
        'Optimized language models using Reinforcement Learning from Human Feedback (RLHF) and Supervised Fine-Tuning (SFT).',
        'Integrated optimized LLM pipelines into internal recruitment tools with cross-functional teams.',
      ],
      impact: '62 merged PRs · 470+ commits across  company repos',
    },
  ] satisfies ExperienceEntry[],

  education: [
    {
      school: 'BITS Pilani, Pilani Campus',
      degree: 'ME Computer Science',
      dates: '2026 to 2028',
      status: 'in_progress',
      logo: 'bits',
    },
    {
      school: 'Pandit Deendayal Energy University (PDEU)',
      degree: 'B.Tech Computer Engineering',
      dates: '2022 to 2026',
      meta: 'CGPA 9.562',
      status: 'completed',
      logo: 'pdeu',
      subjects: [
        'Data Structures and Algorithms',
        'Operating Systems',
        'Database Management Systems',
        'Computer Networks',
        'Machine Learning',
        'Artificial Intelligence',
        'Computer Vision',
        'Big Data',
        'Information Retrieval',
        'Software Engineering',
      ],
    },
  ] satisfies EducationEntry[],

  researchProjects: [
    {
      id: 'R001',
      title: 'CMAB+',
      meta: 'BANDITS · LIVE VIDEO',
      description:
        'With two classmates, a bitrate controller for low-latency live video over Starlink, built on the MMSys \'24 LinTS player. After each 15-second satellite handover the original player requests the top quality rung without looking at throughput, and slow links stall. Five added rules cap every request at measured throughput and hold a low rung after a stall. In 450 emulated sessions, rebuffering on a 4 Mbit/s link went from 62-82% to 0%, and on a replayed Starlink trace it dropped 71-86%. On that trace, the dash.js L2A baseline still rebuffers less.',
      href: 'https://github.com/pratham-commits/CMAB_plus',
      linkLabel: 'GitHub ↗',
    },
    {
      id: 'R002',
      title: 'Violent HAR Detection',
      meta: 'CV · YOLO-POSE · LSTM',
      description:
        'Fusion model for human activity recognition: YOLO-Pose + LSTM for temporal pose features and RGB frames + MLP for spatial features to detect violent actions.',
      href: 'https://github.com/pratham-commits/violence-har-detection',
      linkLabel: 'GitHub ↗',
    },
    {
      id: 'R003',
      title: 'Hazard Surveillance and Maintenance Car',
      meta: 'IOT · CV · ESP-CAM',
      description:
        'IoT and computer vision system on an ESP-CAM-based robotic car to detect five classes of electrical hazards for maintenance and surveillance.',
    },
  ] satisfies ResearchProject[],

  publications: [
    {
      title: 'AI Based Prediction for Panic Disorder Detection Using Social and Clinical Factors',
      venue: 'IEEE',
      href: 'https://ieeexplore.ieee.org/document/11225866',
    },
    {
      title: 'Smart Detection of Passive Smokers using Machine Learning',
      venue: 'IEEE',
      href: 'https://ieeexplore.ieee.org/document/10774944',
    },
  ] satisfies Publication[],

  openSourceContributions: [
    {
      title: 'Run LLM judge when --evaluate is passed',
      repo: 'Tracer-Cloud / opensre',
      href: 'https://github.com/Tracer-Cloud/opensre/pull/2090',
      description:
        'Merged fix for OpenSRE: wired the --evaluate delivery path to call run_opensre_llm_judge() when a rubric is present, instead of skipping evaluation silently. Added regression tests covering the happy path, skip guards when no rubric exists, and error fallback behavior. Closes #2070.',
    },
  ] satisfies OpenSourceContribution[],

  writing: [
    {
      title: 'Attending to all attentions (a try!) (Part 1)',
      venue: 'Medium',
      href: 'https://medium.com/@prathamsshah724/attending-to-all-attentions-a-try-part-1-a8df24c3f85a',
      description:
        'Part 1 of a 3-part attention series tracing the history from seq2seq bottlenecks to modern variants. Explains Bahdanau (additive) and Luong (multiplicative) attention, scaled dot-product self-attention, multi-head and cross-attention, and the O(n²) quadratic bottleneck—with intuition, math, and PyTorch snippets for each mechanism.',
    },
  ] satisfies WritingEntry[],

  // Projects: archive catalog
  projects: [
    {
      id: 'A001',
      title: 'Metered',
      meta: 'GCP · RIDE MATCHING',
      description:
        'Cloud-native ride matching on GCP, built with two teammates: eight services behind one public API, deployed by Argo CD. I owned the request service and its UI, matching that finds a nearby driver through an H3 hash ring, and dispatch that assigns that driver exactly once inside a Firestore transaction. Ride Request and Matching autoscale on CPU, and the same path exports Prometheus and Grafana metrics.',
      href: 'https://github.com/pratham-commits/metered',
    },
    {
      id: 'A002',
      title: 'LuckyStonks',
      meta: 'RAFT · GRPC · TRADING',
      description:
        'A replicated trading system in Python and gRPC, built with two teammates. Orders commit through a Raft log on a five-peer cluster, with persistence, log compaction, and snapshots. The live checks kill the leader, send 200 orders at once, and confirm the surviving peers still agree on the trade tape. 47 tests.',
      href: 'https://github.com/pratham-commits/luckystonks',
    },
    {
      id: 'A003',
      title: 'Pikd',
      meta: 'NEXT.JS · FACE RECOGNITION',
      description:
        'Event photo delivery with face recognition: guests scan once and collect every photo they appear in, in seconds.',
      href: 'https://github.com/pratham-commits/pikd',
      demo: 'https://pikd-photos.vercel.app/',
    },
    {
      id: 'A004',
      title: 'Vaani (Gujarati Small Language Model)',
      meta: 'SLM · ~110M · GUJARATI',
      description:
        'From-scratch ~110M decoder-only SLM for Gujarati medical assistance: Llama-style stack, ~6.78B-token pretrain, instruction and open-book SFT, MinHash dedup corpus pipeline, and eval harness with published Hugging Face weights.',
      href: 'https://github.com/pratham-commits/vaani',
      demo: 'https://huggingface.co/pratham-commits/vaani-gujarati-slm',
    },
    {
      id: 'A005',
      title: 'Reflect Reads',
      meta: 'MERN · BOOKSTORE',
      description:
        'Full-stack book browsing and ordering: React/Vite + Tailwind frontend, Express REST API, MongoDB, and JWT auth.',
      href: 'https://github.com/pratham-commits/reflect_reads',
    },
  ] satisfies Project[],

  /** Witty one-liner above casual repos */
  sideReposIntro: 'Built for me first. Grab anything that saves you time too.',

  sideRepos: [
    {
      title: 'Vanilla Transformer',
      description:
        'PyTorch “Attention Is All You Need” from scratch for English-French translation.',
      href: 'https://github.com/pratham-commits/Vanilla-transformer-implementation',
    },
    {
      title: 'Frame Tracker',
      description:
        'Streamlit app to upload videos, scrub frame-by-frame, jump quickly, and export frames as PNG.',
      href: 'https://github.com/pratham-commits/frame-tracker',
      demo: 'https://frame-tracker.streamlit.app/',
    },
    {
      title: 'CartPole',
      description:
        'Deep Q-Network agent in PyTorch trained to solve OpenAI Gym’s CartPole-v1.',
      href: 'https://github.com/pratham-commits/CartPole',
    },
    {
      title: 'Snap Log',
      description:
        'Browser console logger (Chrome extension) that captures serialized objects, network errors, and stack traces at full fidelity.',
      href: 'https://github.com/pratham-commits/Snap-Log',
    },
    {
      title: 'pluck',
      description:
        'Client-side extractor (Chrome extension) for images, GIFs, and video embedded in DOCX, PPTX, and PDF. No upload; runs in the browser.',
      href: 'https://github.com/pratham-commits/pluck',
    },
  ] satisfies SideRepo[],

  // Primary contact: icon-only actions.
  contact: [
    {
      label: 'Email Pratham Shah',
      icon: 'email',
      href: 'mailto:contact@prathamshah.in',
    },
    {
      label: 'LinkedIn',
      icon: 'linkedin',
      href: 'https://www.linkedin.com/in/prathamm-shahh',
    },
  ] satisfies SocialLink[],

  // Other places on the web, separate from direct contact.
  elsewhere: [
    {
      label: 'GitHub',
      icon: 'github',
      href: 'https://github.com/pratham-commits',
    },
    {
      label: 'Medium',
      icon: 'medium',
      href: 'https://medium.com/@prathamsshah724',
    },
    {
      label: 'X',
      icon: 'x',
      href: 'https://x.com/Pratham_commits',
    },
    {
      label: 'LeetCode',
      icon: 'leetcode',
      href: 'https://leetcode.com/u/cheesy7/',
    },
  ] satisfies SocialLink[],
};
