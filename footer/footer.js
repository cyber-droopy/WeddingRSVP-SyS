document.body.insertAdjacentHTML("beforeend", `
<footer class="footer">
    <section class="foot-logo">
      <a href="../homepage/Home.HTML"><img src="/Media/Icons/iconmain.svg" alt="A&R"></a>
    </section>

    <section class="foot-text">
        <h2>DANKIE</h2>
        <p>Ons kan nie wag om saam met julle te vier nie!</p>
        <hr>
    </section>

    <section class="footer-links" id="footer-links">
      <a href="../homepage/Home.HTML" class="foot-link">TUIS</a>
      <a href="../Venue/VENUE.html" class="foot-link">LOKAAL</a>
      <a href="../Contact/Contact.HTML" class="foot-link">BESONDERHEDE</a>
      <a href="../Faq/FAQ.HTML" class="foot-link">VRAE</a>
      <a href="../RSVP/RSVP.HTML" class="foot-rsvp-link">RSVP</a>
    </section>

    <p class="foot-text">Abri & Richelle • 2027</p>
</footer>
`);

const footer = document.querySelector(".footer");

footer.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", event => {
        if (link.pathname.toLowerCase() === window.location.pathname.toLowerCase()) {
            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
        }
    });
});

footer.querySelectorAll(".footer-links a").forEach(link => {
    if (link.pathname.toLowerCase() === window.location.pathname.toLowerCase()) {
        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    }
});