import { findCases } from "./search.mjs";

const root = new URL("../", import.meta.url);
const legacy = location.hash.slice(1);
if (
  location.pathname === root.pathname ||
  location.pathname === root.pathname + "index.html"
) {
  if (/^(work|ai|personal|agents|about)$/.test(legacy))
    location.replace(new URL(legacy + "/", root));
  if (/^case\/[a-z0-9-]+$/.test(legacy))
    location.replace(new URL("cases/" + legacy.slice(5) + "/", root));
}
for (const button of document.querySelectorAll("[data-filter]")) {
  button.onclick = () => {
    const type = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach((item) => {
      item.classList.toggle("active", item === button);
      item.setAttribute("aria-pressed", String(item === button));
    });
    document.querySelectorAll("[data-category]").forEach((item) => {
      item.hidden = type !== "All" && item.dataset.category !== type;
    });
  };
}
const calc = document.querySelector(".calc");
if (calc) {
  const score = (label) => {
    const impact = calc.querySelector(
      "[name=impact" + label + "]",
    ).valueAsNumber;
    const effort = calc.querySelector(
      "[name=effort" + label + "]",
    ).valueAsNumber;
    return impact >= 0 && effort > 0 ? impact / effort : NaN;
  };
  calc.oninput = () => {
    const a = score("A"),
      b = score("B");
    const format = new Intl.NumberFormat("en", { maximumSignificantDigits: 5 });
    document.querySelector("#ranking").textContent =
      Number.isFinite(a) && Number.isFinite(b)
        ? "A scores " +
          format.format(a) +
          ". B scores " +
          format.format(b) +
          ". " +
          (a === b
            ? "The scores are tied."
            : (a > b ? "A" : "B") + " ranks first.")
        : "Enter a non-negative impact and a positive effort for both initiatives.";
  };
}
const copy = document.querySelector("#copy");
if (copy)
  copy.onclick = async () => {
    const text = document.querySelector("#json");
    try {
      await navigator.clipboard.writeText(text.textContent);
      copy.textContent = "Copied";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(text);
      const selection = getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = "Selected for copying";
    }
  };
const form = document.querySelector("#askform");
if (form) {
  const input = document.querySelector("#askquery"),
    output = document.querySelector("#askanswer");
  const projects = JSON.parse(
    document.querySelector("#search-data").textContent,
  );
  const search = () => {
    const matches = findCases(input.value, projects);
    const panel = document.createElement("div");
    panel.className = "answer";
    const title = document.createElement("h3");
    title.textContent = matches.length
      ? "From the portfolio"
      : "No supported answer";
    panel.append(title);
    for (const item of matches) {
      const link = document.createElement("a");
      link.href = new URL("cases/" + item.id + "/#evidence", root);
      link.textContent = item.name + " ↗";
      const answer = document.createElement("p");
      answer.textContent = item.outcome;
      panel.append(answer, link);
    }
    if (!matches.length)
      panel.append("Try a company, a capability or a project name.");
    output.replaceChildren(panel);
  };
  form.onsubmit = (event) => {
    event.preventDefault();
    search();
  };
  document.querySelectorAll("[data-question]").forEach(
    (button) =>
      (button.onclick = () => {
        input.value = button.textContent.replace(/ ↗$/, "");
        search();
      }),
  );
}
