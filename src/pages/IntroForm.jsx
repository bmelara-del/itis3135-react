import { useMemo, useState } from 'react';
import PageTitle from '../components/PageTitle';
import Layout from '../components/Layout';
import '../styles/intro-form.css';
import defaultImage from '../assets/images/toppng.com-biggie-cheese-600x700.png';

const defaultFields = {
  firstName: 'Bryan',
  middleName: '',
  nickname: '',
  lastName: 'Melara',
  divider: '|',
  mascotAdjective: 'Bombastic',
  mascotAnimal: 'Mouse',
  acknowledgement: 'I understand that what is on this page is not password protected and I will not put anything here that I don’t want publicly available.',
  acknowledgementDate: '',
  imageCaption: 'aka Biggie Cheese',
  introParagraph: 'I am a junior at UNC Charlotte studying computer science with a concentration in Software Engineering. I enjoy learning about technology and code design, and often have personal projects I make on the side to help automate a lot of my daily life.',
  personalBackground: 'I’m a musician/nerd who loves tinkering with pc hardware and teaching myself to code',
  professionalBackground: 'Currently only have over 2 years of experience working in retail',
  academicBackground: 'Earned Associate of Arts degree from Central Piedmont in 2025, transferred to UNCC this current semester',
  subjectBackground: 'Previous courses from CPCC, as well as building and managing some of my own projects/websites',
  primaryComputer: 'Custom built desktop PC in my home, dual booting linux and windows 11, as well as a Lenovo thinkpad laptop, in my home/that I bring with me to campus, running linux with hyprland as a window manager.',
  backupComputer: 'Campus computer labs and the Atkins Library if my primary setup is unavailable.',
  funnyThing: '',
  shareMore: 'I am currently hyperfixated on customizing my linux setup on both my main pc and laptop and need someone to talk about it with really badly.',
  quoteText: 'Design is not just what it looks like and feels like. Design is how it works.',
  quoteAuthor: 'Steve Jobs',
  link1Name: 'GitHub',
  link1Url: 'https://github.com/',
  link2Name: 'GitHub.io',
  link2Url: 'https://pages.github.com/',
  link3Name: 'freeCodeCamp',
  link3Url: 'https://www.freecodecamp.org/',
  link4Name: 'LinkedIn',
  link4Url: 'https://www.linkedin.com/',
  link5Name: 'CLT Web',
  link5Url: 'https://webpages.charlotte.edu/',
};

const defaultCourses = [
  { department: 'ITSC', number: '1213', name: 'Introduction to Computer Science II', reason: 'To learn more about java as a whole and become more proficient in the language.' },
  { department: 'ITIS', number: '3135', name: 'Front-End Web Application Development', reason: 'In order to learn more about practical web design and layouts' },
  { department: 'MATH', number: '1242', name: 'Calculus II', reason: 'It is necessary for my degree but would like to get it over with.' },
];

export default function IntroForm() {
  const [fields, setFields] = useState(defaultFields);
  const [courses, setCourses] = useState(defaultCourses);
  const [currentImageSrc, setCurrentImageSrc] = useState(defaultImage);
  const [mode, setMode] = useState('form');

  const links = useMemo(
    () => [
      { name: fields.link1Name.trim(), url: fields.link1Url.trim() },
      { name: fields.link2Name.trim(), url: fields.link2Url.trim() },
      { name: fields.link3Name.trim(), url: fields.link3Url.trim() },
      { name: fields.link4Name.trim(), url: fields.link4Url.trim() },
      { name: fields.link5Name.trim(), url: fields.link5Url.trim() },
    ].filter((link) => link.name && link.url),
    [fields]
  );

  const displayName = useMemo(() => {
    let fullName = fields.firstName;
    if (fields.middleName.trim()) fullName += ` ${fields.middleName.trim()}`;
    if (fields.nickname.trim()) fullName += ` "${fields.nickname.trim()}"`;
    fullName += ` ${fields.lastName}`;
    return `${fullName} ${fields.divider} ${fields.mascotAdjective} ${fields.mascotAnimal}`;
  }, [fields]);

  function updateField(event) {
    const { name, value } = event.target;
    setFields((current) => ({ ...current, [name]: value }));
  }

  function updateCourse(index, key, value) {
    setCourses((current) => current.map((course, i) => (i === index ? { ...course, [key]: value } : course)));
  }

  function addCourse() {
    setCourses((current) => [...current, { department: '', number: '', name: '', reason: '' }]);
  }

  function removeCourse(index) {
    if (courses.length === 1) {
      window.alert('You must have at least one course.');
      return;
    }
    setCourses((current) => current.filter((_, i) => i !== index));
  }

  function clearForm() {
    setFields((current) => ({
      ...current,
      firstName: '', middleName: '', nickname: '', lastName: '', divider: '', mascotAdjective: '', mascotAnimal: '',
      acknowledgement: '', acknowledgementDate: '', imageCaption: '', introParagraph: '', personalBackground: '',
      professionalBackground: '', academicBackground: '', subjectBackground: '', primaryComputer: '', backupComputer: '',
      funnyThing: '', shareMore: '', quoteText: '', quoteAuthor: '',
      link1Name: '', link1Url: '', link2Name: '', link2Url: '', link3Name: '', link3Url: '', link4Name: '', link4Url: '', link5Name: '', link5Url: '',
    }));
    setCourses([{ department: '', number: '', name: '', reason: '' }]);
    setCurrentImageSrc(defaultImage);
    setMode('form');
  }

  function resetForm() {
    setFields(defaultFields);
    setCourses(defaultCourses);
    setCurrentImageSrc(defaultImage);
    setMode('form');
  }

  function handleImageChange(event) {
    const file = event.target.files?.[0];
    if (file) {
      setCurrentImageSrc(URL.createObjectURL(file));
    } else {
      setCurrentImageSrc(defaultImage);
    }
  }

  function validate(event) {
    const form = event.currentTarget.form || event.currentTarget;
    if (!form.reportValidity()) return false;
    return true;
  }

  function startRendered(event) {
    event.preventDefault();
    if (validate(event)) setMode('rendered');
  }

  function showJson(event) {
    event.preventDefault();
    if (validate(event)) setMode('json');
  }

  function showHtml(event) {
    event.preventDefault();
    if (validate(event)) setMode('html');
  }

  const jsonOutput = JSON.stringify({
    first_name: fields.firstName,
    middle_name: fields.middleName,
    preferred_name: fields.nickname,
    last_name: fields.lastName,
    divider: fields.divider,
    mascot_adjective: fields.mascotAdjective,
    mascot_animal: fields.mascotAnimal,
    acknowledgement: fields.acknowledgement,
    acknowledgement_date: fields.acknowledgementDate,
    image: currentImageSrc,
    image_caption: fields.imageCaption,
    introduction_paragraph: fields.introParagraph,
    personal_background: fields.personalBackground,
    professional_background: fields.professionalBackground,
    academic_background: fields.academicBackground,
    subject_background: fields.subjectBackground,
    primary_computer: fields.primaryComputer,
    backup_computer: fields.backupComputer,
    funny_thing: fields.funnyThing,
    share_more: fields.shareMore,
    quote_text: fields.quoteText,
    quote_author: fields.quoteAuthor,
    courses,
    links,
  }, null, 4);

  const htmlOutput = `<h3>${displayName}</h3>
<figure class="img-card">
    <img src="${currentImageSrc}" alt="${fields.imageCaption}">
    <figcaption>${fields.imageCaption}</figcaption>
</figure>

<p>${fields.introParagraph}</p>

<ul>
    <li><strong>Acknowledgement:</strong> ${fields.acknowledgement}</li>
    <li><strong>Acknowledgement Date:</strong> ${fields.acknowledgementDate}</li>
    <li><strong>Personal Background:</strong> ${fields.personalBackground}</li>
    <li><strong>Professional Background:</strong> ${fields.professionalBackground}</li>
    <li><strong>Academic Background:</strong> ${fields.academicBackground}</li>
    <li><strong>Background in Subject:</strong> ${fields.subjectBackground}</li>
    <li><strong>Primary Work Computer and Location:</strong> ${fields.primaryComputer}</li>
    <li><strong>Backup Work Computer and Location Plan:</strong> ${fields.backupComputer}</li>
    <li>
        <strong>Current Courses:</strong>
        <ol>
${courses
  .map(
    (course) =>
      `        <li>${course.department} ${course.number} - ${course.name}: ${course.reason}</li>`
  )
  .join("")}
        </ol>
    </li>
    ${fields.funnyThing ? `<li><strong>Funny Thing:</strong> ${fields.funnyThing}</li>` : ''}
    ${fields.shareMore ? `<li><strong>I'd also like to share:</strong> ${fields.shareMore}</li>` : ''}
</ul>

<blockquote>"${fields.quoteText}" - ${fields.quoteAuthor}</blockquote>`;

  return (
    <Layout>
      <PageTitle title="Introduction Form" />
      <main>
        <h2 id="page-heading">{mode === 'json' ? 'Introduction JSON' : mode === 'html' ? 'Introduction HTML' : 'Introduction Form'}</h2>
        {mode === 'form' && <h3 id="form-instructions">Please Submit the form below: </h3>}

        {mode === 'form' ? (
          <form id="intro-form" onSubmit={startRendered}>
            <fieldset>
              <legend>Name and Branding</legend>
              <label htmlFor="first-name">First Name *</label>
              <input type="text" id="first-name" name="firstName" value={fields.firstName} placeholder="Enter your first name" onChange={updateField} required />
              <label htmlFor="middle-name">Middle Name / Initial</label>
              <input type="text" id="middle-name" name="middleName" value={fields.middleName} placeholder="Enter middle name or initial" onChange={updateField} />
              <label htmlFor="nickname">Nickname / Preferred Name</label>
              <input type="text" id="nickname" name="nickname" value={fields.nickname} placeholder="Enter nickname or preferred name" onChange={updateField} />
              <label htmlFor="last-name">Last Name *</label>
              <input type="text" id="last-name" name="lastName" value={fields.lastName} placeholder="Enter your last name" onChange={updateField} required />
              <label htmlFor="divider">Divider *</label>
              <input type="text" id="divider" name="divider" value={fields.divider} placeholder="Example: |, ~, ♥" onChange={updateField} required />
              <label htmlFor="mascot-adjective">Mascot Adjective *</label>
              <input type="text" id="mascot-adjective" name="mascotAdjective" value={fields.mascotAdjective} placeholder="Enter mascot adjective" onChange={updateField} required />
              <label htmlFor="mascot-animal">Mascot Animal *</label>
              <input type="text" id="mascot-animal" name="mascotAnimal" value={fields.mascotAnimal} placeholder="Enter mascot animal" onChange={updateField} required />
            </fieldset>

            <fieldset>
              <legend>Acknowledgement</legend>
              <label htmlFor="acknowledgement">Acknowledgement Statement *</label>
              <input type="text" id="acknowledgement" name="acknowledgement" value={fields.acknowledgement} placeholder="Acknowledgement statement" onChange={updateField} required />
              <label htmlFor="ack-date">Acknowledgement Date *</label>
              <input type="date" id="ack-date" name="acknowledgementDate" value={fields.acknowledgementDate} onChange={updateField} required />
            </fieldset>

            <fieldset>
              <legend>Image and Intro</legend>
              <label htmlFor="image-upload">Image Upload</label>
              <input type="file" id="image-upload" accept="image/*" onChange={handleImageChange} />
              <label htmlFor="image-caption">Image Caption *</label>
              <input type="text" id="image-caption" name="imageCaption" value={fields.imageCaption} placeholder="Image caption" onChange={updateField} required />
              <label htmlFor="intro-paragraph">Introduction Paragraph *</label>
              <textarea id="intro-paragraph" name="introParagraph" rows="4" value={fields.introParagraph} placeholder="Intro paragraph" onChange={updateField} required />
            </fieldset>

            <fieldset>
              <legend>Main Bullet Points</legend>
              <label htmlFor="personal-background">Personal Background *</label>
              <textarea id="personal-background" name="personalBackground" rows="3" value={fields.personalBackground} placeholder="Describe your personal background" onChange={updateField} required />
              <label htmlFor="professional-background">Professional Background *</label>
              <textarea id="professional-background" name="professionalBackground" rows="3" value={fields.professionalBackground} placeholder="Describe your professional background" onChange={updateField} required />
              <label htmlFor="academic-background">Academic Background *</label>
              <textarea id="academic-background" name="academicBackground" rows="3" value={fields.academicBackground} placeholder="Describe your academic background" onChange={updateField} required />
              <label htmlFor="subject-background">Background in this Subject *</label>
              <textarea id="subject-background" name="subjectBackground" rows="3" value={fields.subjectBackground} placeholder="Describe your background in this subject" onChange={updateField} required />
              <label htmlFor="primary-computer">Primary Work Computer and Location *</label>
              <textarea id="primary-computer" name="primaryComputer" rows="3" value={fields.primaryComputer} placeholder="Describe your main computer and location" onChange={updateField} required />
              <label htmlFor="backup-computer">Backup Work Computer and Location Plan *</label>
              <textarea id="backup-computer" name="backupComputer" rows="3" value={fields.backupComputer} placeholder="Describe your backup computer plan" onChange={updateField} required />
              <label htmlFor="funny-thing">Funny Thing</label>
              <textarea id="funny-thing" name="funnyThing" rows="2" value={fields.funnyThing} placeholder="Optional funny thing about yourself" onChange={updateField} />
              <label htmlFor="share-more">Something I'd Also Like to Share</label>
              <textarea id="share-more" name="shareMore" rows="3" value={fields.shareMore} placeholder="Optional extra thing to share" onChange={updateField} />
            </fieldset>

            <fieldset>
              <legend>Courses</legend>
              <div id="courses-container">
                {courses.map((course, index) => (
                  <div className="course-entry" key={`${index}-${course.department}-${course.number}`}>
                    <label>Department *</label>
                    <input type="text" className="course-department" value={course.department} placeholder="Department" onChange={(event) => updateCourse(index, 'department', event.target.value)} required />
                    <label>Number *</label>
                    <input type="text" className="course-number" value={course.number} placeholder="Course number" onChange={(event) => updateCourse(index, 'number', event.target.value)} required />
                    <label>Name *</label>
                    <input type="text" className="course-name" value={course.name} placeholder="Course name" onChange={(event) => updateCourse(index, 'name', event.target.value)} required />
                    <label>Reason *</label>
                    <textarea className="course-reason" rows="2" value={course.reason} placeholder="Why are you taking this course?" onChange={(event) => updateCourse(index, 'reason', event.target.value)} required />
                    <button type="button" className="remove-course" onClick={() => removeCourse(index)}>Remove Course</button>
                  </div>
                ))}
              </div>
              <button type="button" id="add-course" onClick={addCourse}>Add Course</button>
            </fieldset>

            <fieldset>
              <legend>Quote</legend>
              <label htmlFor="quote-text">Quote *</label>
              <textarea id="quote-text" name="quoteText" rows="3" value={fields.quoteText} placeholder="Enter your quote" onChange={updateField} required />
              <label htmlFor="quote-author">Quote Author *</label>
              <input type="text" id="quote-author" name="quoteAuthor" value={fields.quoteAuthor} placeholder="Enter quote author" onChange={updateField} required />
            </fieldset>

            <fieldset>
              <legend>Links</legend>
              <label htmlFor="link1-name">Link 1 Name *</label>
              <input type="text" id="link1-name" name="link1Name" value={fields.link1Name} placeholder="Link name" onChange={updateField} required />
              <label htmlFor="link1-url">Link 1 URL *</label>
              <input type="url" id="link1-url" name="link1Url" value={fields.link1Url} placeholder="https://example.com" onChange={updateField} required />
              <label htmlFor="link2-name">Link 2 Name *</label>
              <input type="text" id="link2-name" name="link2Name" value={fields.link2Name} placeholder="Link name" onChange={updateField} required />
              <label htmlFor="link2-url">Link 2 URL *</label>
              <input type="url" id="link2-url" name="link2Url" value={fields.link2Url} placeholder="https://example.com" onChange={updateField} required />
              <label htmlFor="link3-name">Link 3 Name *</label>
              <input type="text" id="link3-name" name="link3Name" value={fields.link3Name} placeholder="Link name" onChange={updateField} required />
              <label htmlFor="link3-url">Link 3 URL *</label>
              <input type="url" id="link3-url" name="link3Url" value={fields.link3Url} placeholder="https://example.com" onChange={updateField} required />
              <label htmlFor="link4-name">Link 4 Name *</label>
              <input type="text" id="link4-name" name="link4Name" value={fields.link4Name} placeholder="Link name" onChange={updateField} required />
              <label htmlFor="link4-url">Link 4 URL *</label>
              <input type="url" id="link4-url" name="link4Url" value={fields.link4Url} placeholder="https://example.com" onChange={updateField} required />
              <label htmlFor="link5-name">Link 5 Name *</label>
              <input type="text" id="link5-name" name="link5Name" value={fields.link5Name} placeholder="Link name" onChange={updateField} required />
              <label htmlFor="link5-url">Link 5 URL *</label>
              <input type="url" id="link5-url" name="link5Url" value={fields.link5Url} placeholder="https://example.com" onChange={updateField} required />
            </fieldset>

            <div className="form-buttons">
              <button type="submit">Submit</button>
              <button type="reset" onClick={resetForm}>Reset</button>
              <button type="button" id="clear-form" onClick={clearForm}>Clear</button>
              <button type="button" id="generate-json" onClick={showJson}>Generate JSON</button>
              <button type="button" id="generate-html" onClick={showHtml}>Generate HTML</button>
            </div>
          </form>
        ) : mode === 'rendered' ? (
          <section id="output-section">
            <h3>{displayName}</h3>
            <figure className="img-card">
              <img src={currentImageSrc} alt={fields.imageCaption} />
              <figcaption>{fields.imageCaption}</figcaption>
            </figure>
            <p>{fields.introParagraph}</p>
            <ul>
              <li><strong>Acknowledgement:</strong> {fields.acknowledgement}</li>
              <li><strong>Acknowledgement Date:</strong> {fields.acknowledgementDate}</li>
              <li><strong>Personal Background:</strong> {fields.personalBackground}</li>
              <li><strong>Professional Background:</strong> {fields.professionalBackground}</li>
              <li><strong>Academic Background:</strong> {fields.academicBackground}</li>
              <li><strong>Background in Subject:</strong> {fields.subjectBackground}</li>
              <li><strong>Primary Work Computer and Location:</strong> {fields.primaryComputer}</li>
              <li><strong>Backup Work Computer and Location Plan:</strong> {fields.backupComputer}</li>
              <li>
                <strong>Current Courses:</strong>
                <ol>
                  {courses.map((course) => (
                    <li key={`${course.department}-${course.number}-${course.name}`}>
                      {course.department} {course.number} - {course.name}: {course.reason}
                    </li>
                  ))}
                </ol>
              </li>
              {fields.funnyThing && <li><strong>Funny Thing:</strong> {fields.funnyThing}</li>}
              {fields.shareMore && <li><strong>I'd also like to share:</strong> {fields.shareMore}</li>}
            </ul>
            <blockquote>"{fields.quoteText}" - {fields.quoteAuthor}</blockquote>
            {!!links.length && <p>{links.map((link, index) => <span key={link.url}><a href={link.url} target="_blank" rel="noreferrer">{link.name}</a>{index < links.length - 1 ? ' | ' : ''}</span>)}</p>}
            <p><a href="#" id="start-over-link" onClick={(event) => { event.preventDefault(); setMode('form'); }}>Reset / Start Over</a></p>
          </section>
        ) : (
          <section id="output-section" className="code-output">
            <pre><code>{mode === 'json' ? jsonOutput : htmlOutput}</code></pre>
            <p><a href="#" id="start-over-link" onClick={(event) => { event.preventDefault(); setMode('form'); }}>Reset / Start Over</a></p>
          </section>
        )}
      </main>
    </Layout>
  );
}
