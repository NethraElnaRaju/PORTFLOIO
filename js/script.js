/* =====================================================
   PORTFOLIO SCRIPT  (vanilla JavaScript, no libraries)
   PART 1 holds the content you edit.
   PART 2 holds the code that shows it on the page.
   ===================================================== */

/* ================= PART 1: YOUR CONTENT ================= */

// Skills: change "level" (0-100) or delete any line you have not learned.
const skillGroups = [
  { title: "Programming Languages", skills: [["C", 40], ["Python", 35], ["Java", 20], ["JavaScript", 30]] },
  { title: "Web Development", skills: [["HTML", 50], ["CSS", 40], ["JavaScript (Web)", 30]] },
  { title: "CS Fundamentals", skills: [["Data Structures and Algorithms", 15], ["Object-Oriented Programming", 20], ["Database Management Systems", 20], ["Computer Networks", 10], ["Operating Systems", 10]] },
  { title: "Tools and Platforms", skills: [["Git and GitHub", 25], ["VS Code", 50], ["MySQL", 15], ["Linux basics", 10]] }
];

// Achievements: every entry below is a SAMPLE. Replace with real ones.
// category must match one of the names in achievementCategories.
const achievementCategories = ["Academic", "Programming", "Projects", "Technical Events", "Learning", "Leadership"];
const achievements = [
  { category: "Academic", title: "Sample: Good semester result", desc: "Replace with your real result, rank or award.", date: "Academic Year 2026-27", link: "" },
  { category: "Programming", title: "Sample: HackerRank problems solved", desc: "Add the real number of problems and your profile link.", date: "2026", link: "https://www.hackerrank.com/" },
  { category: "Projects", title: "Sample: Built my portfolio website", desc: "Designed and coded this site with HTML, CSS and JavaScript.", date: "2026", link: "https://github.com/NethraElnaRaju" },
  { category: "Technical Events", title: "Sample: Attended a technical workshop", desc: "Write the workshop name, organiser and what you learned.", date: "Month Year", link: "" },
  { category: "Learning", title: "Sample: Completed an online course", desc: "Add the course name and platform (NPTEL, Coursera, etc.).", date: "Month Year", link: "" },
  { category: "Leadership", title: "Sample: Volunteered at a college event", desc: "Describe your role and what you helped organise.", date: "Month Year", link: "" }
];

// Projects: replace the "github" and "demo" links with your real ones.
const projects = [
  { title: "Personal Portfolio Website", desc: "A responsive site that showcases my journey.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/NethraElnaRaju", demo: "#home", more: "My first complete web project." },
  { title: "Simple Calculator", desc: "Basic arithmetic with a clean interface.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/NethraElnaRaju", demo: "", more: "Practises DOM events and functions." },
  { title: "Student Record Management System", desc: "Add, view, update and delete student records.", tech: ["Python"], github: "https://github.com/NethraElnaRaju", demo: "", more: "Practises lists, files and functions." },
  { title: "To-Do List Application", desc: "Add, complete and remove daily tasks.", tech: ["JavaScript"], github: "https://github.com/NethraElnaRaju", demo: "", more: "Practises arrays and local storage." },
  { title: "Library Management System", desc: "Track books and members in a database.", tech: ["Python", "MySQL"], github: "https://github.com/NethraElnaRaju", demo: "", more: "Practises SQL queries and CRUD." },
  { title: "Number Guessing Game", desc: "Guess the secret number in few tries.", tech: ["Python"], github: "https://github.com/NethraElnaRaju", demo: "", more: "Practises loops and conditions." },
  { title: "Tic-Tac-Toe Game", desc: "Two-player game in the browser.", tech: ["HTML", "CSS", "JavaScript"], github: "https://github.com/NethraElnaRaju", demo: "", more: "Practises game logic and arrays." }
];

// Certificates: placeholders. Replace with real ones.
const certificates = [
  { icon: "💻", title: "Sample: Programming Certificate", org: "Issuing organisation", date: "Month Year" },
  { icon: "🐍", title: "Sample: Python Certificate", org: "Issuing organisation", date: "Month Year" },
  { icon: "🌐", title: "Sample: Web Development Certificate", org: "Issuing organisation", date: "Month Year" },
  { icon: "🗄️", title: "Sample: Database Certificate", org: "Issuing organisation", date: "Month Year" },
  { icon: "🛠️", title: "Sample: Workshop Certificate", org: "Issuing organisation", date: "Month Year" },
  { icon: "🎓", title: "Sample: Online Course Completion", org: "Issuing organisation", date: "Month Year" }
];

// Activities timeline: placeholders. Replace with real ones.
const activities = [
  { title: "Sample: College workshop", text: "Add the topic and what you learned.", date: "Month Year" },
  { title: "Sample: Technical seminar", text: "Add the speaker or topic.", date: "Month Year" },
  { title: "Sample: Hackathon or coding event", text: "Add your team and what you built.", date: "Month Year" },
  { title: "Sample: Tech fest or volunteering", text: "Add your role.", date: "Month Year" },
  { title: "Sample: Peer-learning session", text: "Add what you taught or learned.", date: "Month Year" }
];

// Words for the typing animation in the hero
const typedWords = ["BCA student", "future developer", "curious learner", "problem solver"];


/* ================= PART 2: THE CODE ================= */

// Small helper so we can write $("id") instead of document.getElementById
const $ = (id) => document.getElementById(id);

// Safely escape text before putting it into HTML
function esc(text) {
  const d = document.createElement("div");
  d.textContent = text;
  return d.innerHTML;
}

/* ---------- Scroll reveal ---------- */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

// Call this after adding new cards so they also animate in
function watchReveals() {
  document.querySelectorAll(".reveal:not(.show)").forEach((el) => revealObserver.observe(el));
}

/* ---------- Skills (editable, saved in the browser) ---------- */
let skillData = skillGroups;
try {
  const saved = localStorage.getItem("mySkills");
  if (saved) skillData = JSON.parse(saved);
} catch (e) { /* storage unavailable: use defaults */ }

function saveSkills() {
  try { localStorage.setItem("mySkills", JSON.stringify(skillData)); } catch (e) { /* ignore */ }
}

function renderSkills() {
  $("skillsGrid").innerHTML = skillData.map((group, g) => `
    <article class="card reveal show">
      <h3>${esc(group.title)}</h3>
      ${group.skills.map((s, i) => `
        <div class="skill-item">
          <div class="skill-top"><span>${esc(s[0])}</span>
            <button class="remove-btn" data-g="${g}" data-i="${i}" aria-label="Remove ${esc(s[0])}">&times;</button></div>
          <div class="bar"><div style="width:${s[1]}%"></div></div>
          <input class="skill-range" type="range" min="0" max="100" value="${s[1]}" data-g="${g}" data-i="${i}" aria-label="Level of ${esc(s[0])}">
        </div>`).join("")}
    </article>`).join("");
}

$("skillsGrid").addEventListener("click", (e) => {
  const btn = e.target.closest(".remove-btn");
  if (!btn) return;
  skillData[btn.dataset.g].skills.splice(btn.dataset.i, 1);   // remove one skill
  saveSkills();
  renderSkills();
});
$("skillsGrid").addEventListener("input", (e) => {
  if (!e.target.classList.contains("skill-range")) return;
  const { g, i } = e.target.dataset;
  skillData[g].skills[i][1] = Number(e.target.value);          // change its level
  e.target.previousElementSibling.querySelector("div").style.width = e.target.value + "%";
  saveSkills();
});
$("editSkillsBtn").addEventListener("click", () => {
  const editing = $("skillsGrid").classList.toggle("editing");
  $("editSkillsBtn").textContent = editing ? "Done editing" : "Edit skills";
});

/* ---------- Achievements with category filter ---------- */
function renderAchievements(filter) {
  const list = filter === "All" ? achievements : achievements.filter((a) => a.category === filter);
  $("achGrid").innerHTML = list.map((a) => `
    <article class="ach-card reveal show">
      <button class="proof" data-title="${esc(a.title)}" data-text="${esc(a.desc)}">Proof / certificate image placeholder</button>
      <div class="ach-body">
        <span class="tag">${esc(a.category)}</span>
        <h3>${esc(a.title)}</h3>
        <p>${esc(a.desc)}</p>
        <div class="meta"><span>${esc(a.date)}</span>
          ${a.link ? `<a href="${esc(a.link)}" target="_blank" rel="noopener">View link</a>` : `<span class="sample">No link yet</span>`}</div>
      </div>
    </article>`).join("");
}
function renderFilters() {
  $("achFilters").innerHTML = ["All", ...achievementCategories]
    .map((c, i) => `<button class="filter-btn ${i === 0 ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
}
$("achFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter-btn");
  if (!btn) return;
  document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderAchievements(btn.dataset.cat);
});

/* ---------- Projects ---------- */
function renderProjects() {
  $("projectGrid").innerHTML = projects.map((p) => `
    <article class="project-card reveal" tabindex="0">
      <div class="preview">&lt; ${esc(p.tech[0])} /&gt;</div>
      <div class="project-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.desc)}</p>
        <div class="chips">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
        <div class="project-links">
          <a class="btn btn-outline small" href="${esc(p.github)}" target="_blank" rel="noopener">GitHub</a>
          ${p.demo ? `<a class="btn btn-primary small" href="${esc(p.demo)}">Live Demo</a>`
                   : `<button class="btn btn-primary small demo-soon">Live Demo</button>`}
        </div>
        <div class="project-extra"><p>${esc(p.more)}</p></div>
      </div>
    </article>`).join("");
}
// Click a card to open or close its extra text
$("projectGrid").addEventListener("click", (e) => {
  if (e.target.closest("a")) return;
  if (e.target.closest(".demo-soon")) { alert("This demo is not published yet. Add your live link in script.js."); return; }
  const card = e.target.closest(".project-card");
  if (card) card.classList.toggle("open");
});

/* ---------- Certificates and preview popup ---------- */
function renderCerts() {
  $("certGrid").innerHTML = certificates.map((c) => `
    <article class="card cert-card reveal">
      <div class="cert-icon" aria-hidden="true">${c.icon}</div>
      <h3>${esc(c.title)}</h3>
      <p>${esc(c.org)}</p>
      <small>${esc(c.date)}</small>
      <button class="btn btn-outline small" data-title="${esc(c.title)}" data-text="${esc(c.org)} &middot; ${esc(c.date)}">View Certificate</button>
    </article>`).join("");
}
function openModal(title, text) {
  $("modalTitle").textContent = title;
  $("modalText").textContent = text;
  $("modal").hidden = false;
  $("modalClose").focus();
}
function closeModal() { $("modal").hidden = true; }
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-title]");
  if (btn) openModal(btn.dataset.title, btn.dataset.text);
});
$("modalClose").addEventListener("click", closeModal);
$("modal").addEventListener("click", (e) => { if (e.target === $("modal")) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

/* ---------- Activities timeline ---------- */
function renderActivities() {
  $("activityTimeline").innerHTML = activities.map((a) => `
    <div class="tl-item reveal"><h3>${esc(a.title)}</h3><p>${esc(a.text)}</p><small>${esc(a.date)}</small></div>`).join("");
}

/* ---------- Typing animation ---------- */
let wordIndex = 0, charIndex = 0, deleting = false;
function typeLoop() {
  const word = typedWords[wordIndex];
  charIndex += deleting ? -1 : 1;
  $("typedText").textContent = word.slice(0, charIndex);
  let delay = deleting ? 50 : 100;
  if (!deleting && charIndex === word.length) { deleting = true; delay = 1400; }   // pause at full word
  else if (deleting && charIndex === 0) { deleting = false; wordIndex = (wordIndex + 1) % typedWords.length; delay = 300; }
  setTimeout(typeLoop, delay);
}

/* ---------- Navigation: hamburger, active link ---------- */
$("menuBtn").addEventListener("click", () => {
  const open = $("navLinks").classList.toggle("open");
  $("menuBtn").setAttribute("aria-expanded", open);
});
$("navLinks").addEventListener("click", (e) => {
  if (e.target.tagName === "A") $("navLinks").classList.remove("open");   // close menu after tapping a link
});

const sections = document.querySelectorAll("main section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
window.addEventListener("scroll", () => {
  // Active link: the last section whose top has passed the navbar
  let current = "home";
  sections.forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
  navAnchors.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + current));
  // Back-to-top button
  $("toTop").classList.toggle("show", window.scrollY > 500);
});
$("toTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

/* ---------- Dark / light mode ---------- */
function setTheme(light) {
  document.body.classList.toggle("light", light);
  $("themeBtn").innerHTML = light ? "&#9790;" : "&#9788;";
  try { localStorage.setItem("lightMode", light); } catch (e) { /* ignore */ }
}
$("themeBtn").addEventListener("click", () => setTheme(!document.body.classList.contains("light")));
try { setTheme(localStorage.getItem("lightMode") === "true"); } catch (e) { /* keep dark */ }

/* ---------- Contact form validation (no server: nothing is sent) ---------- */
$("contactForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const fields = ["name", "email", "subject", "message"];
  let ok = true;
  fields.forEach((f) => {
    const value = $(f).value.trim();
    let msg = "";
    if (!value) msg = "Please fill in this field.";
    else if (f === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) msg = "Enter a valid email, like name@example.com.";
    else if (f === "message" && value.length < 10) msg = "Write at least 10 characters.";
    $(f + "Err").textContent = msg;
    if (msg) ok = false;
  });
  // There is no backend, so we only confirm the form is valid and open the email app.
  $("formStatus").textContent = ok
    ? "Looks good! This site has no server, so your email app will open to send it."
    : "";
  if (ok) {
    const body = encodeURIComponent($("message").value + "\n\nFrom: " + $("name").value + " (" + $("email").value + ")");
    window.location.href = "mailto:your.email@example.com?subject=" + encodeURIComponent($("subject").value) + "&body=" + body;
  }
});

/* ---------- Start everything ---------- */
$("year").textContent = new Date().getFullYear();
renderSkills();
renderFilters();
renderAchievements("All");
renderProjects();
renderCerts();
renderActivities();
watchReveals();
typeLoop();
