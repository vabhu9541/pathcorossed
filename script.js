const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "×" : "☰";
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const getValue = id => document.getElementById(id).value.trim();
const compareBtn = document.getElementById("compareBtn");

compareBtn.addEventListener("click", () => {
  const a = {
    name: getValue("nameA") || "Subject A",
    city: getValue("cityA").toLowerCase(),
    years: getValue("yearA").toLowerCase(),
    clue: getValue("clueA").toLowerCase()
  };
  const b = {
    name: getValue("nameB") || "Subject B",
    city: getValue("cityB").toLowerCase(),
    years: getValue("yearB").toLowerCase(),
    clue: getValue("clueB").toLowerCase()
  };

  const shared = [];
  if (a.city && b.city && a.city === b.city) shared.push("SAME LOCATION");
  if (a.years && b.years && a.years === b.years) shared.push("SAME YEAR RANGE");

  const wordsA = new Set(a.clue.split(/[^a-z0-9]+/).filter(w => w.length > 3));
  const wordsB = new Set(b.clue.split(/[^a-z0-9]+/).filter(w => w.length > 3));
  const commonWords = [...wordsA].filter(word => wordsB.has(word));
  if (commonWords.length) shared.push("SHARED CLUE WORDS");

  const panel = document.getElementById("resultPanel");
  const title = document.getElementById("resultTitle");
  const text = document.getElementById("resultText");
  const tags = document.getElementById("resultTags");
  const status = panel.querySelector(".result-status");

  status.textContent = "INITIAL COMPARISON";
  if (shared.length) {
    title.textContent = `${a.name} and ${b.name} may have a lead.`;
    let details = [];
    if (shared.includes("SAME LOCATION")) details.push("Both subjects list the same location.");
    if (shared.includes("SAME YEAR RANGE")) details.push("Their year ranges match.");
    if (commonWords.length) details.push(`Words appearing in both clues: ${commonWords.slice(0, 6).join(", ")}.`);
    text.textContent = details.join(" ") + " These are clues to investigate, not proof that the two people met.";
    tags.innerHTML = shared.map(item => `<span>${item}</span>`).join("");
  } else {
    title.textContent = "No obvious overlap yet.";
    text.textContent = "Try adding more specific places, dates, schools, events or shared interests. A real connection may need more detailed clues to emerge.";
    tags.innerHTML = "<span>MORE LOCATION DETAILS</span><span>MORE DATE DETAILS</span><span>MORE EVIDENCE</span>";
  }
  panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

document.getElementById("revealBtn").addEventListener("click", () => {
  const message = document.getElementById("revealMessage");
  message.classList.toggle("show");
  document.getElementById("revealBtn").innerHTML = message.classList.contains("show")
    ? 'Close the note <span>×</span>'
    : 'Reveal the connection <span>↗</span>';
});
