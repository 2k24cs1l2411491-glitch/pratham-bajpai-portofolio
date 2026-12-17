const S = window.SITE, $ = (s, r = document) => r.querySelector(s);
document.querySelectorAll("[data-site]").forEach(el => el.textContent = S[el.dataset.site]);
$("#yr").textContent = new Date().getFullYear();

// Resume
if (S.resumeUrl) { const b = $("#resumeBtn"); b.href = S.resumeUrl; b.hidden = false; b.setAttribute("download", ""); }

// Skills (edit these lists to change the cards)
const SKILLS = {
  "Programming": ["Java", "Python", "SQL"],
  "AI/ML": ["Generative AI", "LLM fundamentals", "Prompt engineering", "AI agents"],
  "Backend": ["FastAPI", "REST APIs", "Authentication"],
  "Tools and databases": ["MongoDB", "Git", "GitHub"]
};
$("#skillGrid").innerHTML = Object.entries(SKILLS).map(([k, v]) =>
  `<div class="skill"><h3>${k}</h3><ul class="badges">${v.map(t => `<li>${t}</li>`).join("")}</ul></div>`).join("");

// Project buttons: only rendered when a URL is set
const LABELS = { github: "GitHub", demo: "Live Demo", paper: "Paper / Presentation" };
document.querySelectorAll("[data-links]").forEach(box => {
  const cfg = S.projects[box.dataset.links] || {};
  const keys = box.dataset.links === "micro" ? ["github", "paper"] : ["github", "demo"];
  keys.forEach((k, i) => {
    if (cfg[k]) {
      const a = document.createElement("a");
      a.className = "btn small " + (i === 0 ? "primary" : "ghost");
      a.href = cfg[k]; a.target = "_blank"; a.rel = "noopener noreferrer"; a.textContent = LABELS[k];
      box.appendChild(a);
    } else if (k === "paper") {
      const p = document.createElement("span"); p.className = "pending";
      p.textContent = "Research paper or presentation: not published yet"; box.appendChild(p);
    }
  });
});

// Social links
[["GitHub", S.github], ["LinkedIn", S.linkedin], ["Email", S.email && "mailto:" + S.email]].forEach(([n, u]) => {
  if (!u) return;
  const li = document.createElement("li"), a = document.createElement("a");
  a.href = u; a.textContent = n; if (!u.startsWith("mailto")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  li.appendChild(a); $("#social").appendChild(li);
});

// Mobile menu
const mb = $("#menuBtn"), lk = $("#links");
mb.onclick = () => { const o = lk.classList.toggle("open"); mb.setAttribute("aria-expanded", o); };
lk.addEventListener("click", e => { if (e.target.tagName === "A") { lk.classList.remove("open"); mb.setAttribute("aria-expanded", false); } });

// Contact form
const form = $("#form"), status = $("#status"), send = $("#send");
const rules = {
  name: v => v.trim().length >= 2 || "Enter your name (at least 2 characters).",
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email address, like name@example.com.",
  message: v => v.trim().length >= 10 || "Write a message of at least 10 characters."
};
function validate() {
  let ok = true;
  Object.keys(rules).forEach(k => {
    const f = form.elements[k], r = rules[k](f.value), e = $("#e-" + k);
    e.textContent = r === true ? "" : r; f.setAttribute("aria-invalid", r !== true); if (r !== true) ok = false;
  });
  return ok;
}
form.addEventListener("submit", async e => {
  e.preventDefault(); status.className = "status"; status.textContent = "";
  if (!validate()) { const bad = form.querySelector("[aria-invalid=true]"); bad && bad.focus(); return; }
  send.disabled = true; send.textContent = "Sending...";
  try {
    const res = await fetch("/.netlify/functions/contact", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || "The message could not be sent. Try again in a few minutes.");
    form.reset(); status.className = "status ok"; status.textContent = "Message sent. Thanks for reaching out.";
  } catch (err) {
    status.className = "status bad";
    status.textContent = err instanceof TypeError ? "Network error. Check your connection and try again." : err.message;
  } finally { send.disabled = false; send.textContent = "Send message"; }
});

// Neural network background
(function () {
  const c = $("#net"), x = c.getContext("2d"); let W, H, N = [];
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  function size() {
    W = c.width = c.offsetWidth; H = c.height = c.offsetHeight;
    const n = Math.min(70, Math.floor(W * H / 20000));
    N = Array.from({ length: n }, () => ({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .25, vy: (Math.random() - .5) * .25 }));
  }
  function draw() {
    x.clearRect(0, 0, W, H);
    for (const p of N) { if (!still) { p.x += p.vx; p.y += p.vy; if (p.x < 0 || p.x > W) p.vx *= -1; if (p.y < 0 || p.y > H) p.vy *= -1; } }
    for (let i = 0; i < N.length; i++) for (let j = i + 1; j < N.length; j++) {
      const d = Math.hypot(N[i].x - N[j].x, N[i].y - N[j].y);
      if (d < 150) { x.strokeStyle = `rgba(139,92,246,${.28 * (1 - d / 150)})`; x.beginPath(); x.moveTo(N[i].x, N[i].y); x.lineTo(N[j].x, N[j].y); x.stroke(); }
    }
    N.forEach((p, i) => { x.fillStyle = i % 4 ? "rgba(139,92,246,.7)" : "rgba(34,211,238,.85)"; x.beginPath(); x.arc(p.x, p.y, 2, 0, 7); x.fill(); });
    if (!still) requestAnimationFrame(draw);
  }
  size(); draw(); addEventListener("resize", () => { size(); if (still) draw(); });
})();
