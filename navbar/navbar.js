document.body.insertAdjacentHTML("afterbegin", `
  <nav class="nav">
    <section class="logo">
      <a href="../homepage/Home.html"><img src="../Media/Icons/iconmain.svg" alt="A&R"></a>
    </section>

    <button type="button" class="menu-toggle" aria-label="Maak kieslys oop" aria-expanded="false" aria-controls="nav-links">
      <span></span>
      <span></span>
      <span></span>
    </button>

    <section class="links" id="nav-links">
      <a href="../homepage/Home.html" class="nav-link">TUIS</a>
      <a href="../Venue/VENUE.html" class="nav-link">LOKAAL</a>
      <a href="../Contact/Contact.html" class="nav-link">BESONDERHEDE</a>
      <a href="../Faq/FAQ.html" class="nav-link">VRAE</a>
      <a href="../RSVP/RSVP.html" class="rsvp-link">RSVP</a>
    </section>
  </nav>
`);
const nav = document.querySelector(".nav");
const menuToggle = nav.querySelector(".menu-toggle");
const mobileQuery = window.matchMedia("(max-width: 768px)");

function setMenu(open) {
    nav.classList.toggle("open", open);
    document.documentElement.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Maak kieslys toe" : "Maak kieslys oop");
}

menuToggle.addEventListener("click", () => {
    setMenu(!nav.classList.contains("open"));
});

nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", event => {
        setMenu(false);
        if (link.pathname === window.location.pathname) {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && nav.classList.contains("open")) {
        setMenu(false);
        menuToggle.focus();
    }
});

document.addEventListener("click", event => {
    if (!nav.contains(event.target)) {
        setMenu(false);
    }
});

mobileQuery.addEventListener("change", () => setMenu(false));

const clean = path => path.toLowerCase().replace(/\.html$/, "");

nav.querySelectorAll(".links a").forEach(link => {
    if (clean(link.pathname) === clean(window.location.pathname)) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});