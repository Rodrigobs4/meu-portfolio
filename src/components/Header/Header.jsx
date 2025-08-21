import { Link } from "react-router-dom";
import "./Header.scss";
import { Link as ScrollLink } from "react-scroll";
import { useEffect, useState } from "react";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileToggle, setMobileToggle] = useState(false);

  const handleToggleMenu = () => {
    setMobileToggle(!mobileToggle);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`st-site-header st-sticky-header st-style1 ${
        isScrolled ? "st-sticky-active" : ""
      }`}
    >
      <div className="st-main-header">
        <div className="container">
          <div className="st-main-header-in">
            <div className="st-main-header-left">
              <Link className="st-site-branding" to="/" id="hero">
                <img src="/images/logo.png" alt="Davis" />
              </Link>
            </div>
            <div className="st-main-header-right">
              <div className="st-nav">
                <ul
                  className="st-nav-list st-onepage-nav"
                  style={{ display: mobileToggle ? "block" : "none" }}
                >
                  <li>
                    <ScrollLink
                      to="home"
                      spy
                      smooth
                      offset={-80}
                      duration={500}
                      activeClass="is-active"
                      onClick={() => setMobileToggle(false)}
                    >
                      Início
                    </ScrollLink>
                  </li>
                  <li>
                    <ScrollLink
                      to="about"
                      spy
                      smooth
                      offset={-80}
                      duration={500}
                      activeClass="is-active"
                      onClick={() => setMobileToggle(false)}
                    >
                      Sobre
                    </ScrollLink>
                  </li>

                  <li>
                    <ScrollLink
                      to="portfolio"
                      spy
                      smooth
                      offset={-80}
                      duration={500}
                      activeClass="is-active"
                      onClick={() => setMobileToggle(false)}
                    >
                      Projetos
                    </ScrollLink>
                  </li>

                  <li>
                    <ScrollLink
                      to="contact"
                      spy
                      smooth
                      offset={-80}
                      duration={500}
                      activeClass="is-active"
                      onClick={() => setMobileToggle(false)}
                    >
                      Contato
                    </ScrollLink>
                  </li>
                </ul>

                <div
                  className={`st-munu-toggle ${
                    mobileToggle ? "st-toggle-active" : ""
                  } `}
                  onClick={handleToggleMenu}
                >
                  <span></span>
                </div>
                <a
                  className="sp-phone-no"
                  href={`https://wa.me/5582996107441?text=${encodeURIComponent(
                    "Oi Rodrigo, vim do seu site e quero um orçamento."
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Chamar no WhatsApp"
                >
                  (82) 99610-7441
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
