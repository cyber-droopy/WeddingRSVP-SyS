import logo from 'Media/Photos/';
    <nav classname="nav">
        <section classname="nav-main">
          <button
          className="menu-toggle"
          onClick={() => setIsOpen((s) => !s)}
          aria-label="Toggle Menu"
         >
          <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`}></i>
         </button>

         <a
          to="Home.HTML"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            setIsOpen(false);
            setDropdownOpen(false);
          }}
          className="logo-link"
         >
            A&R
         </a>
        </section>
    </nav>
