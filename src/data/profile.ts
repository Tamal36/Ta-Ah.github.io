export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export const profile = {
  name: 'Tamal Ahmed',
  monogram: 'TA',
  role: 'AI Engineer & Backend Systems Architect',
  shortRole: 'Backend-First AI Engineer',
  location: 'Dhaka, Bangladesh',
  addressShort: 'South Banasree, Dhaka',
  timezone: 'Asia/Dhaka',
  utcLabel: 'UTC+6',
  email: 'tamalahmed.ta84@gmail.com',
  phone: '+8801953338200',
  availability: 'Open to Senior Backend & Production AI Roles (Global / Remote)',
  headline: 'Building production AI systems grounded in backend rigor.',
  subheadline:
    'I architect distributed Python services, retrieval pipelines, and governed LLM workflows that survive real-world traffic, strict compliance rules, and cost ceilings—not fragile notebook demos.',
  resumeUrl: '/resume.pdf', // Drop your PDF into public/resume.pdf to enable direct download
  showResumeButton: true, // Drop your PDF into public/resume.pdf

  heroMetrics: [
    {
      value: '50%',
      label: 'LLM Cost Reduction',
      detail: '3-stage Anthropic Message Batches workflow (~5k docs/yr)',
    },
    {
      value: '>95%',
      label: 'Rule Compliance',
      detail: '2-pass legal validation engine cutting violations by ~85%',
    },
    {
      value: '~40%',
      label: 'Latency Reduction',
      detail: 'In-memory dual-path grounding for instant uploads',
    },
    {
      value: '500+',
      label: 'LeetCode Solved',
      detail: 'Strong foundations in algorithms & data structures',
    },
  ] satisfies HeroMetric[],

  socials: [
    {
      label: 'GitLab',
      href: 'https://gitlab.com/FrostSight',
      handle: 'gitlab.com',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/tamal-ahmed-tah/',
      handle: 'linkedin.com',
    },
    {
      label: 'LeetCode',
      href: 'https://leetcode.com/u/DetroitAhmed/',
      handle: '500+ solved',
    },
    {
      label: 'HackerRank',
      href: 'https://www.hackerrank.com/profile/Det_Roit',
      handle: 'hackerrank.com',
    },
    {
      label: 'WhatsApp',
      href: 'https://wa.me/8801953338200',
      handle: '+880 1953-338200',
    },
  ] satisfies SocialLink[],
};
