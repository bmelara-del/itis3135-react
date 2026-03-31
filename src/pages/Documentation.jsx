import PageTitle from '../components/PageTitle';
import Layout from '../components/Layout';
import '../styles/documentation.css';

const sections = [
  {
    id: 'Getting_Started',
    title: 'Getting Started',
    paragraphs: [
      'This page is a quick technical reference for a clean, repeatable workflow using your terminal and Git.',
      'The goal is to keep projects organized, commits meaningful, and fixes easy to trace.',
      'If you’re working on GitHub Pages, you’ll typically edit files locally, commit changes, and push to your repository.',
    ],
    bullets: ['Install Git and confirm it works', 'Choose a code editor you like', 'Make sure you can open a terminal'],
    codes: ['git --version'],
  },
  {
    id: 'Terminal_Basics',
    title: 'Terminal Basics',
    paragraphs: [
      'The terminal is just a text-based way to navigate folders and run commands.',
      'You’ll use it to move around your project, inspect files, and run Git commands.',
      'Example navigation flow:',
    ],
    bullets: ['pwd shows your current folder', 'ls lists files', 'cd changes directories'],
    codes: ['pwd', 'ls', 'cd projects/my-site'],
  },
  {
    id: 'Git_Fundamentals',
    title: 'Git Fundamentals',
    paragraphs: [
      'Git tracks changes in your project over time using commits (snapshots).',
      'A good habit is to commit small chunks of work with clear messages.',
      'The most common loop is: check status → add changes → commit → push.',
    ],
    bullets: ['git status shows what changed', 'git add . stages changes', 'git commit -m "message" saves a snapshot'],
    codes: ['git status', 'git add .', 'git commit -m "Add technical docs layout"'],
  },
  {
    id: 'Branching_Strategy',
    title: 'Branching Strategy',
    paragraphs: [
      'Branches let you experiment without breaking your main code. Think of them as parallel timelines.',
      'A simple approach: keep main stable and do work in a feature branch.',
      'Typical branch workflow:',
    ],
    bullets: ['Create a new branch for each feature', 'Commit as you go', 'Merge back into main when done'],
    codes: ['git checkout -b feature/navbar', 'git commit -m "Style navbar"'],
  },
  {
    id: 'Troubleshooting',
    title: 'Troubleshooting',
    paragraphs: [
      'When something goes wrong, don’t panic—use the tools Git gives you to inspect what happened.',
      'If you’re lost, start with git status and read it slowly. It usually tells you what to do next.',
      'Helpful inspection commands:',
    ],
    bullets: [
      'If you staged the wrong files, use git restore --staged',
      'If a merge is messy, pause and check git diff',
      'If you need the commit history, use git log --oneline',
    ],
    codes: ['git log --oneline', 'git diff'],
  },
];

export default function Documentation() {
  return (
    <Layout>
      <PageTitle title="Bryan Melara's | Bombastic Mouse | Technical Documentation" />
      <main id="main-doc">
        <h2>Technical Documentation Page</h2>
        {sections.map((section) => (
          <section className="main-section" id={section.id} key={section.id}>
            <h3>{section.title}</h3>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
            {section.codes.map((code) => (
              <code key={code}>{code}</code>
            ))}
          </section>
        ))}
        <p>
          Validation: <a href="https://validator.w3.org/check?uri=referer">HTML</a> |{' '}
          <a href="https://jigsaw.w3.org/css-validator/check/referer">CSS</a>
        </p>
      </main>
    </Layout>
  );
}
