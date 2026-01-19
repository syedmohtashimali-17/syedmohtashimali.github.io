// Page transition
document.querySelectorAll("a[href$='.html']").forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    const target = link.getAttribute("href");
    document.body.classList.add("fade-out");
    setTimeout(() => {
      window.location.href = target;
    }, 300);
  });
});

// Theme toggle
function toggleTheme() {
  document.body.classList.toggle("light");
}
