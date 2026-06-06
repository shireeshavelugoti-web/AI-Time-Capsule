const form = document.getElementById('profileForm');
const letterOutput = document.getElementById('letterOutput');
const roadmapOutput = document.getElementById('roadmapOutput');
const timelineOutput = document.getElementById('timelineOutput');
const motivationOutput = document.getElementById('motivationOutput');
const chatForm = document.getElementById('chatForm');
const chatOutput = document.getElementById('chatOutput');
const goalProgress = document.getElementById('goalProgress');
const goalProgressLabel = document.getElementById('goalProgressLabel');
const milestoneList = document.getElementById('milestoneList');
const momentumText = document.getElementById('momentumText');

const STORAGE_KEY = 'aiTimeCapsuleProfile';
const MILESTONE_KEY = 'aiTimeCapsuleMilestones';

function getSavedProfile() {
  const raw = localStorage.getItem(STORAGE_KEY);
  return raw ? JSON.parse(raw) : null;
}

function saveProfile(profile) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
}

function titleCase(value) {
  return value
    .split(',')
    .map((item) =>
      item
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
    )
    .join(', ');
}

function buildFutureLetter({ name, careerGoal, skills, interests, aspirations }) {
  const intro = `Hello ${name},`;
  const body = [
    `You planted the seeds of your future by focusing on ${careerGoal} and strengthening skills like ${skills}.`,
    `Your curiosity for ${interests} became the engine that pushed you forward.`,
    `In five years, your discipline, growth mindset, and vision turned this capsule into a meaningful reality.`,
  ];
  const close = `Keep building, stay resilient, and never stop believing in the future you are creating.`;

  return [intro, ...body, aspirations, close].map((line) => `<p>${line}</p>`).join('');
}

function buildRoadmap({ careerGoal, skills, interests }) {
  return `
    <h3>Short-term</h3>
    <ul>
      <li>Master the fundamentals of ${skills} and practice real projects.</li>
      <li>Study modern tools and techniques tied to ${careerGoal}.</li>
    </ul>
    <h3>Mid-term</h3>
    <ul>
      <li>Build a strong portfolio with projects that connect ${interests} and career ambition.</li>
      <li>Seek mentorship, internships, or collaborative experiences.</li>
    </ul>
    <h3>Long-term</h3>
    <ul>
      <li>Develop leadership, consistency, and industry expertise.</li>
      <li>Use your progress to shape a lasting career in ${careerGoal}.</li>
    </ul>
  `;
}

function buildTimeline() {
  return `
    <div>
      <strong>Year 1</strong>
      <p>Learn core skills, launch a personal project, and define your first milestones.</p>
    </div>
    <div>
      <strong>Year 3</strong>
      <p>Grow your portfolio, deepen your network, and begin sharing your work publicly.</p>
    </div>
    <div>
      <strong>Year 5</strong>
      <p>Lead meaningful initiatives, mentor others, and own your success story.</p>
    </div>
  `;
}

function buildMotivation({ name, careerGoal, interests }) {
  const messages = [
    `Keep moving forward, ${name}. Every small step toward ${careerGoal} matters.`,
    `Your passion for ${interests} is the spark that makes your journey unforgettable.`,
    `Stay curious, stay brave, and trust the progress you are creating every day.`,
  ];
  return `<p>${messages[Math.floor(Math.random() * messages.length)]}</p>`;
}

function answerFutureSelf(question, profile) {
  const q = question.toLowerCase();
  const base = `As your future self, I would say:`;

  if (q.includes('engineer') || q.includes('tech') || q.includes('developer')) {
    return `${base} Focus on building strong fundamentals, shipping real work, and learning from each experiment. The best engineers combine curiosity with consistency.`;
  }

  if (q.includes('confidence') || q.includes('nervous') || q.includes('fear')) {
    return `${base} Confidence grows through action. Start with the smallest next step and let your progress fuel your belief.`;
  }

  if (q.includes('goal') || q.includes('plan') || q.includes('roadmap')) {
    return `${base} Break your journey into simple milestones. Celebrate progress, adjust often, and keep your long-term vision in sight.`;
  }

  return `${base} Stay patient, keep learning, and use each day as a chance to move closer to the future you imagine.`;
}

function buildDashboard(profile) {
  const skillsCount = profile.skills.split(',').filter(Boolean).length;
  const interestsCount = profile.interests.split(',').filter(Boolean).length;
  const percent = Math.min(100, 40 + skillsCount * 12 + interestsCount * 8);

  const milestones = [
    `Define a first milestone for ${profile.careerGoal}.`,
    `Build one project using ${profile.skills}.`,
    `Share your progress with people interested in ${profile.interests}.`,
    `Review your aspirations weekly and refine your plan.`,
  ];

  goalProgress.style.width = `${percent}%`;
  goalProgressLabel.textContent = `Estimated roadmap strength: ${percent}%`;

  milestoneList.innerHTML = milestones
    .map((item) => `<li>${item}</li>`)
    .join('');

  momentumText.textContent = `Your future self is built from consistent action. Keep refining your skills, pursuing your passions, and making progress every day.`;
}

function renderProfile(profile) {
  letterOutput.innerHTML = buildFutureLetter(profile);
  roadmapOutput.innerHTML = buildRoadmap(profile);
  timelineOutput.innerHTML = buildTimeline();
  motivationOutput.innerHTML = buildMotivation(profile);
  buildDashboard(profile);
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

  if (!question) return;
  if (!profile) {
    chatOutput.innerHTML = '<p>Please generate your profile first.</p>';
    return;
  }

  chatOutput.innerHTML = `<p>${answerFutureSelf(question, profile)}</p>`;
  chatForm.reset();
});

const saved = getSavedProfile();
if (saved) {
  renderProfile(saved);
}

function getSavedMilestones() {
  const raw = localStorage.getItem(MILESTONE_KEY);
  return raw ? JSON.parse(raw) : [];
}

function saveMilestones(milestones) {
  localStorage.setItem(MILESTONE_KEY, JSON.stringify(milestones));
}

function createMilestones(profile) {
  return [
    { text: `Define a first milestone for ${profile.careerGoal}.`, completed: false },
    { text: `Build one project using ${profile.skills}.`, completed: false },
    { text: `Share your progress with people interested in ${profile.interests}.`, completed: false },
    { text: `Review your aspirations weekly and refine your plan.`, completed: false },
  ];
}

function updateMilestone(index) {
  const milestones = getSavedMilestones();
  if (!milestones[index]) return;
  milestones[index].completed = !milestones[index].completed;
  saveMilestones(milestones);
  renderDashboard(getSavedProfile());
}

function renderMilestones(milestones) {
  if (!milestones.length) {
    milestoneList.innerHTML = '<li>Generate your profile to load milestone suggestions.</li>';
    return;
  }

  milestoneList.innerHTML = milestones
    .map((item, index) => `
      <li class="${item.completed ? 'completed' : ''}">
        <label>
          <input type="checkbox" data-index="${index}" ${item.completed ? 'checked' : ''} />
          ${item.text}
        </label>
      </li>
    `)
    .join('');

  milestoneList.querySelectorAll('input[type="checkbox"]').forEach((input) => {
    input.addEventListener('change', () => updateMilestone(Number(input.dataset.index)));
  });
}