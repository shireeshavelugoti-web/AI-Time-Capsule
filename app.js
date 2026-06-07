const form = document.getElementById('profileForm');
const letterOutput = document.getElementById('letterOutput');
const roadmapOutput = document.getElementById('roadmapOutput');
const chatForm = document.getElementById('chatForm');
const chatOutput = document.getElementById('chatOutput');
const goalProgress = document.getElementById('goalProgress');
const goalProgressLabel = document.getElementById('goalProgressLabel');
const milestoneList = document.getElementById('milestoneList');
const momentumText = document.getElementById('momentumText');
const themeToggle = document.getElementById('themeToggle');

const STORAGE_KEY = 'aiTimeCapsuleProfile';
const THEME_KEY = 'aiTimeCapsuleTheme';

function getSavedProfile() {
  const stored = localStorage.getItem(STORAGE_KEY);
  return stored ? JSON.parse(stored) : null;
}

function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

function titleCase(value) {
  return value
    .split(',')
    .map((item) =>
      item
        .trim()
        .split(' ')
        .map((word) => (word ? word[0].toUpperCase() + word.slice(1) : ''))
        .join(' ')
    )
    .filter(Boolean)
    .join(', ');
}

function buildFutureLetter({ name, careerGoal, skills, interests, aspirations }) {
  return `
    <p>Hello ${name},</p>
    <p>Today youre taking a real step toward the ${careerGoal} you want to become.</p>
    <p>By focusing on ${skills} and exploring ${interests}, you are building momentum for the future you imagine.</p>
    <p>${aspirations}</p>
    <p>Keep learning, stay disciplined, and trust the progress you are making every day.</p>
    <hr />
    <p><strong>Work IQ guidance:</strong></p>
    <p>Start with focused, measurable steps — ship a project, schedule short weekly reviews, and measure progress against clear key results.</p>
  `;
}

function buildCareerRoadmap({ careerGoal, skills, interests }) {
  const insights = generateWorkIQInsights({ careerGoal, skills, interests });

  return `
    ${insights}
    <div class="roadmap-block">
      <h3>Short-term (0-3 months)</h3>
      <ul>
        <li>Ship a focused project that highlights ${skills} and ${interests}.</li>
        <li>Run weekly reflections and measure small wins.</li>
      </ul>
    </div>
    <div class="roadmap-block">
      <h3>Mid-term (3-12 months)</h3>
      <ul>
        <li>Expand your portfolio and collect feedback from peers and mentors.</li>
        <li>Target roles or collaborations that align with ${careerGoal}.</li>
      </ul>
    </div>
    <div class="roadmap-block">
      <h3>Long-term (1-5 years)</h3>
      <ul>
        <li>Lead complex projects, mentor others, and define your unique impact in ${careerGoal}.</li>
        <li>Translate experience into measurable outcomes and career momentum.</li>
      </ul>
    </div>
  `;
}

function buildMotivation({ name, careerGoal, interests }) {
  const messages = [
    `Keep going, ${name}. Every step toward ${careerGoal} builds your confidence and your future.`,
    `Your curiosity for ${interests} is your greatest advantage. Use it to explore, create, and grow.`,
    `Small wins stack into momentum. Stay consistent and keep your long-term vision in mind.`,
  ];
  return messages[Math.floor(Math.random() * messages.length)];
}

function generateWorkIQInsights(profile) {
  const { name, careerGoal, skills, interests } = profile;
  const skillList = (skills || '').split(',').map(s => s.trim()).filter(Boolean);
  const interestList = (interests || '').split(',').map(s => s.trim()).filter(Boolean);
  const topSkills = skillList.slice(0, 3).join(', ') || 'core skills';
  const focusAreas = interestList.slice(0, 3).join(', ') || careerGoal;

  const okrs = [
    { objective: `Ship a showcase project that demonstrates ${topSkills}`, keyResult: 'Project published with demo and write-up', timeframe: '3 months' },
    { objective: `Grow relevant network for ${careerGoal}`, keyResult: '5 meaningful professional conversations', timeframe: '3 months' },
    { objective: `Sharpen core capabilities`, keyResult: '5–8 hours/week of focused practice', timeframe: 'ongoing' },
  ];

  const timeAllocation = {
    deepWork: '50%',
    learning: '25%',
    networking: '15%',
    recovery: '10%'
  };

  // HTML block with focused, measurable recommendations inspired by Work IQ concepts
  return `
    <div class="workiq-insights">
      <h4>Work IQ — Focus Summary</h4>
      <p><strong>Priority skills:</strong> ${topSkills}</p>
      <p><strong>Focus areas:</strong> ${focusAreas}</p>
      <h5>Suggested OKRs</h5>
      <ul>
        ${okrs.map(o => `<li><strong>${o.objective}</strong> — ${o.keyResult} <em>(${o.timeframe})</em></li>`).join('')}
      </ul>
      <h5>Weekly time allocation</h5>
      <ul>
        <li>Deep, focused work: ${timeAllocation.deepWork}</li>
        <li>Learning & experimentation: ${timeAllocation.learning}</li>
        <li>Networking & feedback: ${timeAllocation.networking}</li>
        <li>Recovery & reflection: ${timeAllocation.recovery}</li>
      </ul>
      <p><em>Review cadence:</em> set a weekly reflection and a monthly review to adjust OKRs.</p>
    </div>
  `;
}

function generateWorkIQSummary(profile) {
  const skillList = (profile.skills || '').split(',').map(s => s.trim()).filter(Boolean);
  const top = skillList.slice(0, 2).join(', ') || 'your core skills';
  return `Focus: ${top}. Weekly plan: deep work 50%, learning 25%, networking 15%`;
}

function answerFutureSelf(question, profile) {
  const text = question.toLowerCase();
  const prefix = 'As your future self, I would say:';

  if (text.includes('engineer') || text.includes('tech') || text.includes('developer')) {
    return `${prefix} Focus on building practical skills, shipping real work, and learning from each project. The best technical journeys are built one strong step at a time.`;
  }

  if (text.includes('confidence') || text.includes('nervous') || text.includes('fear')) {
    return `${prefix} Confidence comes from consistent effort. Start with a small action today, then build on it tomorrow.`;
  }

  if (text.includes('goal') || text.includes('plan') || text.includes('roadmap')) {
    return `${prefix} Break your ambitions into clear milestones, track progress often, and adjust as you learn.`;
  }

  if (text.includes('time') || text.includes('future') || text.includes('years')) {
    return `${prefix} Stay patient and keep moving. Your future self will be grateful you started with such intentional direction.`;
  }

  return `${prefix} Keep learning, stay adaptable, and trust that your daily actions are building the future you want.`;
}

function buildDashboard(profile) {
  const skillsCount = profile.skills.split(',').filter(Boolean).length;
  const interestsCount = profile.interests.split(',').filter(Boolean).length;
  const percent = Math.min(100, 35 + skillsCount * 10 + interestsCount * 7);

  const milestones = [
    `Define a first milestone for ${profile.careerGoal}.`,
    `Build a project that highlights ${profile.skills}.`,
    `Share your progress with people who care about ${profile.interests}.`,
    `Review your aspirations weekly and adjust your plan.`,
  ];

  goalProgress.style.width = `${percent}%`;
  goalProgressLabel.textContent = `Estimated roadmap strength: ${percent}%`;
  milestoneList.innerHTML = milestones.map((item) => `<li>${item}</li>`).join('');
  momentumText.textContent = buildMotivation(profile) + ' — ' + generateWorkIQSummary(profile);

  // Populate the dedicated Work IQ dashboard card
  const workCard = document.getElementById('workiqCard');
  if (workCard) {
    const content = generateWorkIQInsights(profile);
    // place content inside the card body if exists, else replace innerHTML
    const body = workCard.querySelector('.card-body');
    if (body) body.innerHTML = content;
    else workCard.innerHTML = `<div class="card-body">${content}</div>`;
  }

  // Populate interactive timeline from milestones
  populateTimeline(milestones);
}

function populateTimeline(milestones) {
  const container = document.getElementById('timeline');
  if (!container) return;
  container.innerHTML = ''; // clear existing

  milestones.forEach((m, idx) => {
    const step = idx + 1;
    const item = document.createElement('div');
    item.className = 'timeline-item reveal';
    item.setAttribute('data-step', String(step));

    item.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <h4>Step ${step}</h4>
        <p class="timeline-desc">${m}</p>
        <button class="timeline-expand" type="button">Expand</button>
      </div>
    `;

    container.appendChild(item);
  });

  // re-run reveal observer if present
  document.querySelectorAll('.timeline-item.reveal').forEach(el => {
    // If IntersectionObserver already added, it'll handle visible toggles; otherwise ensure visible class
    // No-op here; observer from setupScrollReveal will pick these up if initialized.
  });
}

function renderProfile(profile) {
  letterOutput.innerHTML = buildFutureLetter(profile);
  roadmapOutput.innerHTML = buildCareerRoadmap(profile);
  buildDashboard(profile);
}

function getSavedTheme() {
  return localStorage.getItem(THEME_KEY) || 'dark';
}

function saveTheme(theme) {
  localStorage.setItem(THEME_KEY, theme);
}

function applyTheme(theme) {
  document.body.classList.toggle('light-theme', theme === 'light');
  if (themeToggle) {
    themeToggle.textContent = theme === 'light' ? 'Dark mode' : 'Light mode';
  }
}

function toggleTheme() {
  const nextTheme = getSavedTheme() === 'dark' ? 'light' : 'dark';
  saveTheme(nextTheme);
  applyTheme(nextTheme);
}

if (themeToggle) {
  themeToggle.addEventListener('click', toggleTheme);
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const profile = {
    name: document.getElementById('name').value.trim(),
    careerGoal: document.getElementById('careerGoal').value.trim(),
    skills: titleCase(document.getElementById('skills').value.trim()),
    interests: titleCase(document.getElementById('interests').value.trim()),
    aspirations: document.getElementById('aspirations').value.trim(),
  };

  if (!profile.name || !profile.careerGoal || !profile.skills || !profile.interests || !profile.aspirations) {
    return;
  }

  saveProfile(profile);
  renderProfile(profile);
  form.reset();
});

chatForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const profile = getSavedProfile();
  const question = document.getElementById('chatQuestion').value.trim();

  if (!question) {
    return;
  }

  if (!profile) {
    chatOutput.innerHTML = '<p>Please create your profile first to chat with your future self.</p>';
    return;
  }

  chatOutput.innerHTML = `<p>${answerFutureSelf(question, profile)}</p>`;
  chatForm.reset();
});

const savedProfile = getSavedProfile();
const savedTheme = getSavedTheme();
applyTheme(savedTheme);

if (savedProfile) {
  renderProfile(savedProfile);
}

// UI: add animated classes and scroll/timeline interactions
function setupAnimatedCards() {
  document.querySelectorAll('.card, .dashboard-card').forEach(el => el.classList.add('animated'));
}

function setupScrollReveal() {
  const toReveal = document.querySelectorAll('.card, .dashboard-card, .hero-panel, .timeline-item, .card-body, .section-heading');
  if (!toReveal.length) return;

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  toReveal.forEach(el => {
    el.classList.add('reveal');
    observer.observe(el);
  });
}

function setupTimelineInteractions() {
  const timeline = document.getElementById('timeline');
  if (!timeline) return;

  timeline.addEventListener('click', (event) => {
    const btn = event.target.closest('.timeline-expand');
    if (!btn) return;
    const item = btn.closest('.timeline-item');
    if (!item) return;
    const expanded = item.classList.toggle('expanded');
    btn.textContent = expanded ? 'Collapse' : 'Expand';
  });
}

// Initialize UI extras
setupAnimatedCards();
setupScrollReveal();
setupTimelineInteractions();
