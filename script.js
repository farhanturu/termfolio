const commands = [
  { cmd: 'whoami', output: '<span class="highlight">paong</span> — full-stack developer' },
  { cmd: 'cat mission.txt', output: '<span class="cyan">Build tools that matter.</span>\n<span class="dim">AI agents, browser automation, developer tools.</span>' },
  { cmd: 'echo $CURRENT_PROJECT', output: '<span class="purple">PinchTab</span> — token-efficient browser control for AI agents' },
  { cmd: 'uptime', output: '<span class="amber">building since 2024</span>' },
  { cmd: 'cat /etc/motd', output: '┌─────────────────────────────────────┐\n│  <span class="highlight">Welcome to paong\'s terminal</span>         │\n│  <span class="dim">Type: help to see commands</span>           │\n└─────────────────────────────────────┘' },
];

let cmdIndex = 0;
let charIndex = 0;
let isDeleting = false;
let isPaused = false;

const commandEl = document.getElementById('hero-command');
const outputEl = document.getElementById('hero-output');

function typeCommand() {
  const current = commands[cmdIndex];

  if (isPaused) {
    setTimeout(typeCommand, 2000);
    return;
  }

  if (!isDeleting) {
    commandEl.textContent = current.cmd.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === current.cmd.length) {
      isPaused = true;
      outputEl.innerHTML = current.output;
      setTimeout(() => {
        isPaused = false;
        isDeleting = true;
        typeCommand();
      }, 2500);
      return;
    }

    setTimeout(typeCommand, 60 + Math.random() * 40);
  } else {
    commandEl.textContent = current.cmd.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      outputEl.innerHTML = '';
      cmdIndex = (cmdIndex + 1) % commands.length;
      setTimeout(typeCommand, 500);
      return;
    }

    setTimeout(typeCommand, 30);
  }
}

const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('.section');

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const target = link.dataset.section;

    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');

    sections.forEach(s => s.classList.remove('active'));
    document.getElementById(target).classList.add('active');

    if (target === 'skills') {
      animateSkillBars();
    }
  });
});

function animateSkillBars() {
  document.querySelectorAll('.skill-bar').forEach(bar => {
    const level = bar.dataset.level;
    const fill = bar.querySelector('.skill-fill');
    setTimeout(() => {
      fill.style.width = level + '%';
    }, 100);
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === '1') navigateTo('home');
  if (e.key === '2') navigateTo('about');
  if (e.key === '3') navigateTo('projects');
  if (e.key === '4') navigateTo('skills');
  if (e.key === '5') navigateTo('contact');
});

function navigateTo(section) {
  navLinks.forEach(l => l.classList.remove('active'));
  document.querySelector(`[data-section="${section}"]`).classList.add('active');
  sections.forEach(s => s.classList.remove('active'));
  document.getElementById(section).classList.add('active');
  if (section === 'skills') animateSkillBars();
}

setTimeout(typeCommand, 800);
