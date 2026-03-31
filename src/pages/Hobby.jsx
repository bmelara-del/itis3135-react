import { useState } from 'react';
import PageTitle from '../components/PageTitle';
import '../styles/hobby.css';
import guitarImg from '../assets/images/hobby/istockphoto-1397013109-612x612.jpg';
import mayerImg from '../assets/images/hobby/john-mayer-where-the-light-is-live-in-los-angeles.jpg';
import setupImg from '../assets/images/hobby/acoustic-guitar-on-stand-next-600nw-2608408161.webp';
import openMicImg from '../assets/images/hobby/depositphotos_256503616-stock-photo-girl-in-long-gown-performing.webp';
import lessonImg from '../assets/images/hobby/istockphoto-596345112-612x612.jpg';
import happyImg from '../assets/images/hobby/istockphoto-1173742410-612x612.jpg';

const tabs = ['what', 'who', 'when', 'where', 'how', 'why', 'ai-prompts'];

function HobbyFooter() {
  return (
    <footer className="hobby-footer">
      <nav>
        <a href="/" target="_blank" rel="noreferrer">ITIS3135</a>
        <a href="https://github.com/bmelara-del" target="_blank" rel="noreferrer">GitHub</a>
        <a href="https://webpages.charlotte.edu/bmelara/" target="_blank" rel="noreferrer">CLT Web</a>
        <a href="https://bmelara-del.github.io/" target="_blank" rel="noreferrer">Github.io</a>
        <a href="https://www.freecodecamp.org/bmelara0101" target="_blank" rel="noreferrer">freeCodeCamp</a>
        <a href="https://www.linkedin.com/in/bryan-melara-a4a605381/" target="_blank" rel="noreferrer">LinkedIn</a>
      </nav>
      <p>
        Designed by <a href="https://bmelara-del.github.io/itis3135/bryanmelara.dev/index.html" target="_blank" rel="noreferrer">Bryan Melara Web Studio</a> &copy; 2026
      </p>
      <p>
        <a href="https://www.freecodecamp.org/certification/bmelara0101/responsive-web-design-v9" target="_blank" rel="noreferrer">Certified in Responsive Web Design</a>
      </p>
    </footer>
  );
}

export default function Hobby() {
  const [activeTab, setActiveTab] = useState('what');

  return (
    <>
      <PageTitle title="Bryan Melara's Bombastic Mouse | ITIS 3135 | Hobby Page" />
      <div className="hobby-page-wrap">
        <header>
          <h1>Guitar</h1>
          <nav className="hobby-nav">
            {tabs.map((tab) => (
              <button key={tab} type="button" onClick={() => setActiveTab(tab)}>
                {tab === 'ai-prompts' ? 'AI Prompts' : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </nav>
        </header>

        <main className="hobby-main">
          <section id="what" className={`hobby-section ${activeTab === 'what' ? 'active' : ''}`}>
            <h2>What is a Guitar?</h2>
            <p>Guitar is both a creative outlet and a technical skill. It combines rhythm, melody, coordination, and personal expression in a way that makes every practice session feel rewarding.</p>
            <p>A quiet room at home is great for concentration and practice.</p>
            <p>Other great places include studios, jam spaces, and outdoor settings for performances.</p>
            <figure><img src={guitarImg} alt="a guitar" /><figcaption>A typical acoustic guitar</figcaption></figure>
          </section>

          <section id="who" className={`hobby-section ${activeTab === 'who' ? 'active' : ''}`}>
            <h2>Who</h2>
            <p>This page is about me as a guitar player and the kinds of musicians who inspire me.</p>
            <p>I am especially interested in expressive players who balance technique with emotion and feel.</p>
            <p>Some players that inspire this interest include blues, rock, and singer-songwriter guitarists such as Stevie Ray Vaughan, B.B. King, Jimi Hendrix, Eric Clapton, and John Mayer.</p>
            <figure><img src={mayerImg} alt="a guitar" /><figcaption>John Mayer performing</figcaption></figure>
            <ul>
              <li>I enjoy both electric and acoustic guitar.</li>
              <li>I like expressive phrasing, tone, and more melodic approaches.</li>
              <li>I use guitar as both a hobby and a long-term skill to improve.</li>
            </ul>
          </section>

          <section id="when" className={`hobby-section ${activeTab === 'when' ? 'active' : ''}`}>
            <h2>When</h2>
            <p>I started playing guitar in my early teens, around the age of 13. I picked it up because I was drawn to the sound and the idea of being able to create music on my own.</p>
            <p>Over the years, I've played in various settings, from solo practice to small jam sessions with friends. I find that playing guitar is a great way to unwind and express myself after a long day.</p>
            <p>The best times to practice guitar are when I can focus without distractions.</p>
            <p>Short daily practice sessions often work better than rare long sessions.</p>
            <figure><img src={setupImg} alt="A typical guitar setup" /><figcaption>A typical guitar setup</figcaption></figure>
            <table>
              <thead><tr><th>Time</th><th>Practice Focus</th><th>Why It Works</th></tr></thead>
              <tbody>
                <tr><td>Morning</td><td>Warm-ups and scales</td><td>Fresh mind and good focus</td></tr>
                <tr><td>Afternoon</td><td>Learning songs</td><td>Good balance of energy and time</td></tr>
                <tr><td>Night</td><td>Improvisation and relaxed playing</td><td>Better creative mood</td></tr>
              </tbody>
            </table>
          </section>

          <section id="where" className={`hobby-section ${activeTab === 'where' ? 'active' : ''}`}>
            <h2>Where</h2>
            <p>Guitar can be practiced in many places, but the environment changes the experience.</p>
            <p>A quiet room at home is ideal for concentration and steady improvement.</p>
            <p>Other great places include studios, jam spaces, and outdoor settings for inspiration.</p>
            <figure><img src={openMicImg} alt="An open mic night" /><figcaption>An open mic night</figcaption></figure>
          </section>

          <section id="how" className={`hobby-section ${activeTab === 'how' ? 'active' : ''}`}>
            <h2>How</h2>
            <p>Learning guitar takes repetition, patience, and structure.</p>
            <p>The best approach is to split practice into technique, songs, ear training, and creativity.</p>
            <p>Progress is easier to see when goals are small and consistent.</p>
            <figure><img src={lessonImg} alt="An open mic night" /><figcaption>Guitar Lesson</figcaption></figure>
            <ol>
              <li>Start with tuning and warm-ups.</li>
              <li>Practice chords, scales, or finger exercises.</li>
              <li>Work on songs and finish with creative playing.</li>
            </ol>
          </section>

          <section id="why" className={`hobby-section ${activeTab === 'why' ? 'active' : ''}`}>
            <h2>Why</h2>
            <p>I enjoy guitar because it makes me feel creative, calm, and challenged at the same time.</p>
            <p>It gives me a skill I can build for years while also being something fun in the moment.</p>
            <p>Music also connects memory, emotion, and discipline in a way that few hobbies do.</p>
            <figure><img src={happyImg} alt="a guitar" /><figcaption>Happy guitar player</figcaption></figure>
            <ul>
              <li>It improves patience and discipline.</li>
              <li>It helps with self-expression.</li>
              <li>It creates a lifelong connection to music.</li>
            </ul>
          </section>

          <section id="ai-prompts" className={`hobby-section ${activeTab === 'ai-prompts' ? 'active' : ''}`}>
            <h2>AI Prompts</h2>
            <p>Here are some AI prompts used for this hobby page:</p>
            <ul>
              <li>Create a JavaScript function that lets a single HTML page behave like a multi-page website. The script should switch between different section elements when navigation buttons are clicked by hiding all sections and showing only the selected one.</li>
            </ul>
          </section>
        </main>
        <HobbyFooter />
      </div>
    </>
  );
}
