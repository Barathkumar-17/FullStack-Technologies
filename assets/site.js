// Shared by every page. Plain JavaScript, works by double-clicking the HTML file.
{
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  // Make an element: el("a", { href: "x" }, "text", child, ...)
  const el = (tag, props = {}, ...children) => {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  };

  const niceDate = iso => {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
  };

  // ---------- Home page: list of lab days ----------
  const days = $("#days");
  if (days) {
    days.append(...EXERCISES.map(ex =>
      el("li", {},
        el("a", { href: `${ex.folder}/index.html` },
          el("span", { className: "num" }, String(ex.no)),
          el("span", { className: "when" }, el("b", {}, `Day ${ex.day}`), niceDate(ex.date)),
          el("span", { className: "title" }, el("strong", {}, ex.title), el("small", {}, ex.summary)),
          el("span", { className: "open" }, "Open")))));
    const latest = EXERCISES.at(-1);
    $("#latest").href = `${latest.folder}/index.html`;
    $("#latest").textContent = `Open exercise ${latest.no}`;
  }

  // ---------- Exercise page: heading, contents, previous and next ----------
  const number = Number(document.body.dataset.exercise);
  const at = EXERCISES.findIndex(ex => ex.no === number);
  if (at >= 0) {
    const ex = EXERCISES[at];
    document.title = `Exercise ${ex.no}: Full Stack Technologies Lab`;
    $("#title").textContent = ex.title;
    $("#meta").textContent = `Exercise ${ex.no}, Day ${ex.day}, ${niceDate(ex.date)}`;

    const link = (other, word) => other
      ? el("a", { href: `../${other.folder}/index.html` }, `${word}: Exercise ${other.no}`)
      : "";
    $("article").append(el("nav", { className: "pager", ariaLabel: "Exercises" },
      link(EXERCISES[at - 1], "Previous"),
      el("a", { href: "../index.html" }, "All exercises"),
      link(EXERCISES[at + 1], "Next")));
  }

  const contents = $("#contents");
  if (contents) {
    const sections = $$("article > section[id]");
    const links = sections.map(s => el("a", { href: `#${s.id}` }, $("h2", s).textContent));
    contents.append(...links);
    const mark = () => {
      // The current section is the last one whose top has passed the upper part of the screen
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      let now = sections.findLastIndex(s => s.getBoundingClientRect().top < innerHeight * 0.3);
      if (atEnd && scrollY > 0) now = sections.length - 1;
      links.forEach((a, i) => a.classList.toggle("on", i === Math.max(now, 0)));
    };
    addEventListener("scroll", mark, { passive: true });
    mark();
  }

  // ---------- Code blocks: file name and Copy button ----------
  const copy = async text => {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const box = el("textarea", { value: text }); // older browsers
      document.body.append(box);
      box.select();
      const ok = document.execCommand("copy");
      box.remove();
      return ok;
    }
  };
  for (const pre of $$("article pre[data-name]")) {
    const button = el("button", { type: "button" }, "Copy");
    button.onclick = async () => {
      button.textContent = await copy(pre.textContent.trim()) ? "Copied" : "Select and copy by hand";
      setTimeout(() => button.textContent = "Copy", 1800);
    };
    const box = el("div", { className: "code" });
    if (pre.dataset.for) box.dataset.for = pre.dataset.for;
    pre.replaceWith(box);
    box.append(el("div", { className: "bar" }, el("span", {}, pre.dataset.name), button), pre);
  }

  // ---------- Windows / macOS / Linux picker ----------
  const picker = $("#picker");
  if (picker) {
    const root = document.documentElement;
    const buttons = $$("button", picker);
    const pick = os => {
      root.dataset.os = os;
      buttons.forEach(b => b.setAttribute("aria-pressed", b.value === os));
    };
    let saved;
    try { saved = localStorage.getItem("os"); } catch { /* storage is blocked */ }
    const ua = navigator.userAgent;
    pick(saved || (/Mac/.test(ua) ? "mac" : /Linux|X11/.test(ua) && !/Android/.test(ua) ? "linux" : "win"));
    buttons.forEach(b => b.onclick = () => {
      pick(b.value);
      try { localStorage.setItem("os", b.value); } catch { /* storage is blocked */ }
    });
  }
}
