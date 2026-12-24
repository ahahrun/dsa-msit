// Colors the SQL code blocks like a code editor.
const pattern =
  /(--.*$)|('[^']*')|\b(CREATE|TABLE|PRIMARY|KEY|NOT|NULL|INSERT|INTO|VALUES|SELECT|FROM|WHERE|UPDATE|SET|ORDER|BY)\b|\b(INT|VARCHAR)\b|\b(\d+)\b/gm;
const classes = ["com", "str", "kw", "type", "num"];

document.querySelectorAll("code.sql").forEach((block) => {
  const text = block.textContent;
  const output = document.createDocumentFragment();
  let last = 0;

  for (const match of text.matchAll(pattern)) {
    const span = document.createElement("span");
    // The matched group decides the color.
    span.className = classes[match.slice(1).findIndex((g) => g !== undefined)];
    span.textContent = match[0];
    output.append(text.slice(last, match.index), span);
    last = match.index + match[0].length;
  }

  output.append(text.slice(last));
  block.replaceChildren(output);
});

// A navigation link opens its section if it is closed.
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(link.getAttribute("href")).open = true;
  });
});
