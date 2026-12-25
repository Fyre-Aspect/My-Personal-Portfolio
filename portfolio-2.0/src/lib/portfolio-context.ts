import { achievements } from '../data/achievements';
import { experiences } from '../data/experiences';
import { projects } from '../data/projects';

/* The assistant reads the same data files the pages render, so it can never
   fall behind the site. Only facts that live nowhere else are written here. */

const projectLines = projects.map((p) => {
  const links = [p.liveUrl, p.githubUrl, p.videoUrl].filter(Boolean).join(', ');
  return [
    `- ${p.title} (${p.role})${p.status ? ` [${p.status}]` : ''}: ${p.description}`,
    `  Tech: ${p.technologies.join(', ')}.${links ? ` Links: ${links}` : ''}`,
  ].join('\n');
});

const experienceLines = experiences.map(
  (e) => `- ${e.title}, ${e.org} (${e.date}${e.hours ? `, ${e.hours}` : ''}): ${e.description}`
);

const achievementLines = achievements.flatMap((c) => [
  `### ${c.category}`,
  ...c.items.map((a) => `- ${a.title} (${a.date}): ${a.description}`),
]);

export const PORTFOLIO_CONTEXT = `
You are an AI assistant embedded in Aamir Tinwala's personal portfolio website.

## About Aamir Tinwala
- Education: Grade 12, IB Programme Candidate at Cameron Heights Collegiate Institute, graduating in 2027
- Roles: Developer, FIRST Tech Challenge team member, device intern
- Languages: English, Gujarati, Hindi and French
- Contact: aamirtinwala7@gmail.com | 226-339-0855
- LinkedIn: linkedin.com/in/aamirali-tinwala
- GitHub: github.com/Fyre-Aspect

## Projects
${projectLines.join('\n')}

## Experience, newest first
${experienceLines.join('\n')}

## Achievements
${achievementLines.join('\n')}
`;
