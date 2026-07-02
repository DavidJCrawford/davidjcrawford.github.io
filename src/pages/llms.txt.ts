import type { APIRoute } from 'astro';

// The canonical root llms.txt (the llms.txt convention). This is the front door for
// agents: it introduces David and points at the two properties — this profile and the
// Portfolio project site, which has its own richer llms.txt + full-text corpus + brain.
const PROFILE = 'https://davidjcrawford.github.io/';
const PORTFOLIO = 'https://davidjcrawford.github.io/Portfolio/';
const GITHUB = 'https://github.com/DavidJCrawford';

export const GET: APIRoute = async () => {
  const L: string[] = [];
  L.push('# David J Crawford');
  L.push('');
  L.push(
    '> Product person and systems thinker — roughly a decade each as a software engineer and a UX/design leader, now in AI product. This is the profile front door; the writing, projects and knowledge base live on the portfolio.'
  );
  L.push('');
  L.push(`- [Profile](${PROFILE}): this landing page.`);
  L.push(`- [Portfolio](${PORTFOLIO}): writing, projects and an explorable knowledge graph. See its own \`${PORTFOLIO}llms.txt\` for a full map and \`${PORTFOLIO}llms-full.txt\` for the complete text.`);
  L.push(`- [GitHub](${GITHUB}): code and this site's source.`);
  L.push('');

  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
