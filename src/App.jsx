import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link, Outlet, Route, Routes, useLocation } from "react-router-dom";
import AdminLayout from "./admin/AdminLayout.jsx";
import AdminDashboard from "./admin/AdminDashboard.jsx";
import AdminUsers from "./admin/pages/AdminUsers.jsx";
import AdminArticles from "./admin/pages/AdminArticles.jsx";
import AdminCategories from "./admin/pages/AdminCategories.jsx";
import AdminTheme from "./admin/pages/AdminTheme.jsx";
import AdminWidgets from "./admin/pages/AdminWidgets.jsx";
import AdminSettings from "./admin/pages/AdminSettings.jsx";
import AdminMenus from "./admin/pages/AdminMenus.jsx";
import BuilderPage from "./admin/BuilderPage.jsx";

const slides = [
  {
    id: 1,
    kicker: "Entreprise multiservices en RDC",
    title: (
      <>
        Des solutions intégrées
        <br />
        pour vos <span>travaux</span>, <span>fournitures</span> et{" "}
        <span>services</span>.
      </>
    ),
    text: "Possibility accompagne entreprises, institutions et particuliers avec des prestations complètes, de la conception à la réalisation, sur tout le territoire.",
    primaryHref: "/services",
    primaryLabel: "Découvrir nos services",
    secondaryHref: "#contact",
    secondaryLabel: "Demander une étude",
  },
  {
    id: 2,
    kicker: "Possibility & Sécurité industrielle",
    title: (
      <>
        Un partenaire fiable
        <br />
        pour vos <span>équipements de protection</span> et votre <span>logistique</span>.
      </>
    ),
    text: "EPI, tenues de travail, fournitures de chantier et services de transport pour vos opérations.",
    primaryHref: "/services",
    primaryLabel: "Nos solutions sécurité",
    secondaryHref: "#references",
    secondaryLabel: "Voir nos références",
  },
  {
    id: 3,
    kicker: "Vision & Engagement",
    title: (
      <>
        Innover, <span>sécuriser</span>
        <br />
        et <span>développer</span> l'économie locale.
      </>
    ),
    text: "En réponse aux défis d'importation en RDC, Possibility propose des solutions locales, durables et créatrices d'opportunités.",
    primaryHref: "/histoire",
    primaryLabel: "Notre histoire",
    secondaryHref: "#contact",
    secondaryLabel: "Nous contacter",
  },
];

const testimonials = [
  {
    id: 1,
    quote:
      "Possibility a su déployer rapidement une solution complète de fournitures de bureau et d'équipements de sécurité pour nos différents sites. La coordination et le suivi ont été irréprochables.",
    author: "Responsable logistique",
    role: "Société privée, Kinshasa",
  },
  {
    id: 2,
    quote:
      "Dans un contexte exigeant, Possibility a accompagné notre institution dans la fourniture d'équipements de protection et logistiques conformes à nos exigences opérationnelles.",
    author: "Officier approvisionnement",
    role: "Institution publique",
  },
  {
    id: 3,
    quote:
      "Nous avons particulièrement apprécié la capacité de Possibility à proposer des solutions locales, adaptées à nos contraintes de délais et de budget.",
    author: "Direction générale",
    role: "Entreprise de services",
  },
];

const introSliderImages = [
  { src: "/images/intro-ppe.jpg", alt: "Équipements de protection individuelle" },
  { src: "/images/slide-ppe-1.jpg", alt: "Sécurité industrielle et EPI" },
  { src: "/images/slide-ppe-2.jpg", alt: "Casque et équipements de chantier" },
  { src: "/images/slide-ppe-3.jpg", alt: "Protection et tenues de travail" },
];

const servicesSliderImages = [
  { src: "/images/category-travaux.jpg", alt: "Travaux de construction" },
  { src: "/images/category-fournitures.jpg", alt: "Fournitures et équipements" },
  { src: "/images/category-services.jpg", alt: "Services et logistique" },
  { src: "/images/category-ppe.jpg", alt: "Équipements de protection individuelle" },
];

const homeSafetyServicesImages = [
  { src: "/images/services-ppe-travaux.jpg", alt: "Travaux et chantiers sécurisés" },
  { src: "/images/services-ppe-equipements.jpg", alt: "Équipements de protection et EPI" },
];

function IntroImageSlider({ images = introSliderImages }) {
  const [current, setCurrent] = useState(0);
  const goTo = (index) => {
    setCurrent((index + images.length) % images.length);
  };
  return (
    <div className="intro-image-slider">
      <button
        type="button"
        className="intro-slider-nav intro-slider-prev"
        onClick={() => goTo(current - 1)}
        aria-label="Image précédente"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>
      </button>
      <div className="intro-slider-track">
        {images.map((img, index) => (
          <div
            key={index}
            className={`intro-slider-slide ${index === current ? "active" : ""}`}
          >
            <img src={img.src} alt={img.alt} />
          </div>
        ))}
      </div>
      <button
        type="button"
        className="intro-slider-nav intro-slider-next"
        onClick={() => goTo(current + 1)}
        aria-label="Image suivante"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>
      </button>
      <div className="intro-slider-dots">
        {images.map((_, index) => (
          <button
            key={index}
            type="button"
            className={index === current ? "active" : ""}
            onClick={() => goTo(index)}
            aria-label={`Image ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

function useRevealOnScroll() {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          element.classList.add("reveal-in-view");
          observer.unobserve(element);
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return ref;
}

function useParallaxOnScroll({ strength = 26 } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let raf = 0;

    const update = () => {
      raf = 0;
      const rect = element.getBoundingClientRect();
      const vh = window.innerHeight || 800;

      // progress 0..1 when section crosses viewport
      const start = vh;
      const end = -rect.height;
      const t = (rect.top - end) / (start - end);
      const clamped = Math.max(0, Math.min(1, t));

      const offset = (0.5 - clamped) * strength; // [-strength/2 .. +strength/2]
      element.style.setProperty("--parallax-y", `${offset}px`);
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [strength]);

  return ref;
}

function RevealSection({ children }) {
  const ref = useRevealOnScroll();
  return (
    <div ref={ref} className="reveal-section">
      {children}
    </div>
  );
}

function TestimonialsSlider() {
  const [current, setCurrent] = useState(0);
  const total = testimonials.length;

  const goTo = (index) => {
    if (index < 0) {
      setCurrent(total - 1);
    } else if (index >= total) {
      setCurrent(0);
    } else {
      setCurrent(index);
    }
  };

  return (
    <section className="home-testimonials">
      <div className="container">
        <header className="section-header">
          <h2>Témoignages &amp; retours de nos partenaires</h2>
          <p>
            Quelques retours représentatifs de clients qui nous font confiance pour leurs
            projets de travaux, fournitures et équipements spécialisés.
          </p>
        </header>

        <div className="testimonial-slider">
          <button
            type="button"
            className="testimonial-nav testimonial-nav-prev"
            onClick={() => goTo((current - 1 + testimonials.length) % testimonials.length)}
            aria-label="Témoignage précédent"
          >
            ‹
          </button>

          <div className="testimonial-track">
            {testimonials.map((t, index) => {
              const initials = t.author
                .split(" ")
                .map((p) => p[0])
                .join("")
                .toUpperCase()
                .slice(0, 2);
              return (
                <article
                  key={t.id}
                  className={`testimonial-card ${
                    index === current ? "testimonial-card-active" : "testimonial-card-hidden"
                  }`}
                >
                  <div className="testimonial-avatar-wrapper">
                    <div className="testimonial-avatar">{initials}</div>
                  </div>
                  <p className="testimonial-author">{t.author}</p>
                  <p className="testimonial-role">{t.role}</p>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="testimonial-nav testimonial-nav-next"
            onClick={() => goTo((current + 1) % testimonials.length)}
            aria-label="Témoignage suivant"
          >
            ›
          </button>
        </div>

        <p className="testimonial-quote">« {testimonials[current].quote} »</p>

        <div className="testimonial-dots">
          {testimonials.map((t, index) => (
            <button
              key={t.id}
              type="button"
              className={index === current ? "active" : ""}
              onClick={() => goTo(index)}
              aria-label={`Aller au témoignage ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function Layout() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [navOpen, setNavOpen] = useState(false);
  const year = useMemo(() => new Date().getFullYear(), []);
  const location = useLocation();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(interval);
  }, []);

  const handleDotClick = (index) => {
    setCurrentSlide(index);
  };

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const handleNavLinkClick = () => {
    setNavOpen(false);
  };

  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <div className="logo">
            <span className="logo-mark">P</span>
            <div className="logo-text">
              <span className="logo-name">Possibility</span>
              <span className="logo-tagline">Entreprise Multiservices</span>
            </div>
          </div>
          <nav className={`main-nav ${navOpen ? "open" : ""}`}>
            <Link to="/" onClick={handleNavLinkClick}>
              Accueil
            </Link>
            <Link to="/services" onClick={handleNavLinkClick}>
              Services
            </Link>
            <Link to="/histoire" onClick={handleNavLinkClick}>
              Histoire &amp; Valeurs
            </Link>
            <Link to="/references" onClick={handleNavLinkClick}>
              Références
            </Link>
            <Link to="/organigramme" onClick={handleNavLinkClick}>
              Organigramme
            </Link>
            <Link to="/contact" className="btn-nav" onClick={handleNavLinkClick}>
              Contact
            </Link>
          </nav>
          <button
            className="nav-toggle"
            aria-label="Ouvrir le menu"
            onClick={() => setNavOpen((open) => !open)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </header>

      <main>
        {location.pathname === "/" && (
          <section className="hero">
          <div className="hero-overlay"></div>
          <div className="hero-slider">
            {slides.map((slide, index) => (
              <div
                key={slide.id}
                className={`hero-slide ${index === currentSlide ? "active" : ""}`}
              >
                <div className={`hero-bg hero-bg-${index + 1}`}></div>
                <div className="hero-content container">
                  <p className="hero-kicker">{slide.kicker}</p>
                  <h1>{slide.title}</h1>
                  <p className="hero-text">{slide.text}</p>
                  <div className="hero-actions">
                    <Link to={slide.primaryHref} className="btn btn-primary">
                      {slide.primaryLabel}
                    </Link>
                    <Link to={slide.secondaryHref} className="btn btn-outline">
                      {slide.secondaryLabel}
                    </Link>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              className="hero-nav hero-nav-prev"
              onClick={handlePrevSlide}
              aria-label="Slide précédent"
            >
              ‹
            </button>
            <button
              type="button"
              className="hero-nav hero-nav-next"
              onClick={handleNextSlide}
              aria-label="Slide suivant"
            >
              ›
            </button>

            <div className="hero-dots">
              {slides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={index === currentSlide ? "active" : ""}
                  aria-label={`Aller au slide ${index + 1}`}
                  onClick={() => handleDotClick(index)}
                ></button>
              ))}
            </div>
          </div>
        </section>
        )}

        <Outlet />
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <p>
            © <span>{year}</span> Possibility. Tous droits réservés.
          </p>
          <p className="footer-small">
            Conception du site sur mesure à partir des contenus fournis par Possibility.
          </p>
        </div>
      </footer>
    </>
  );
}

function ServicesPage() {
  const parallaxVideoRef = useParallaxOnScroll({ strength: 34 });

  return (
    <>
      <RevealSection>
        <section className="page-hero page-hero-services">
          <div className="container page-hero-grid">
            <div className="page-hero-inner">
              <h1>Services &amp; domaines d&apos;intervention</h1>
              <p>
                Travaux, fournitures, services et prestations intellectuelles pour les
                entreprises, institutions et particuliers.
              </p>
            </div>
            <div className="page-hero-image">
              <img src="/images/category-travaux.jpg" alt="Domaines d'intervention" />
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        {/* Services civils */}
        <section className="section section-alt">
          <div className="container">
            <header className="section-header">
              <h2>Nos domaines d&apos;intervention</h2>
              <p>
                Possibility intervient auprès des entreprises, particuliers, institutions et
                des forces armées, avec une offre structurée autour de quatre piliers.
              </p>
            </header>

            <div className="grid grid-2 service-grid">
              <article className="card service-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M3 21v-8.5L12 4l9 8.5V21"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M9 21v-5h6v5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div className="card-tag">A. Secteur civil</div>
                <h3>Travaux</h3>
                <ul className="icon-list">
                  <li>Construction et rénovation</li>
                  <li>Électricité et plomberie</li>
                  <li>Menuiserie et charpente</li>
                  <li>Peinture et décoration</li>
                </ul>
              </article>

              <article className="card service-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <rect
                      x="3.5"
                      y="6"
                      width="17"
                      height="13"
                      rx="2"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M3.5 10h17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="card-tag">A. Secteur civil</div>
                <h3>Fournitures</h3>
                <ul className="icon-list">
                  <li>Matériel de bureau</li>
                  <li>Équipements industriels</li>
                  <li>Matériaux de construction</li>
                  <li>Fournitures de sécurité</li>
                </ul>
              </article>

              <article className="card service-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <circle
                      cx="12"
                      cy="7"
                      r="3"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                    />
                    <path
                      d="M5 19a7 7 0 0 1 14 0"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="card-tag">A. Secteur civil</div>
                <h3>Services</h3>
                <ul className="icon-list">
                  <li>Nettoyage et entretien</li>
                  <li>Sécurité et gardiennage</li>
                  <li>Gestion de projets</li>
                  <li>Logistique et transport</li>
                </ul>
              </article>

              <article className="card service-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path
                      d="M5 20v-7a7 7 0 1 1 14 0v7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                    <path
                      d="M9.5 21h5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
                <div className="card-tag">A. Secteur civil</div>
                <h3>Prestations intellectuelles</h3>
                <ul className="icon-list">
                  <li>Conseil en gestion</li>
                  <li>Études et ingénierie</li>
                  <li>Formation et coaching</li>
                  <li>Services juridiques et comptables</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section ref={parallaxVideoRef} className="section section-parallax-video">
          <div
            className="parallax-video-bg parallax-video-bg-image"
            style={{ backgroundImage: "url('/images/intro-ppe.jpg')" }}
          />
          <div className="parallax-video-overlay" />
          <div className="container parallax-video-content">
            <h2>Relier les services généraux et la sécurité au travail</h2>
            <p>
              Possibility met au service de vos chantiers et sites la même rigueur opérationnelle,
              en alliant maîtrise des travaux, logistique et gestion des risques.
            </p>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section className="home-intro home-safety-hero">
          <div className="container home-intro-grid">
            <div>
              <div className="home-intro-badge">Sécurité & EPI</div>
              <h2 className="home-intro-title">
                Solutions intégrées en <strong>équipements de protection</strong>
              </h2>
              <p className="home-intro-text">
                Une offre complète couvrant les EPI, la préparation des chantiers,
                l&apos;équipement des équipes et le soutien logistique sur le terrain.
              </p>

              <div className="home-intro-domains">
                <div className="home-intro-domain" title="Infrastructures">
                  <span className="home-intro-domain-icon" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 21V10.5L12 3l9 7.5V21"/><path d="M9 21v-6h6v6"/></svg>
                  </span>
                  <span className="home-intro-domain-label">Infrastructures</span>
                </div>
                <div className="home-intro-domain" title="Logistique">
                  <span className="home-intro-domain-icon" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
                  </span>
                  <span className="home-intro-domain-label">Logistique</span>
                </div>
              </div>

              <div className="grid grid-2 home-safety-highlights">
                <article className="card">
                  <div className="card-tag">Infrastructures</div>
                  <h3>Préparation des chantiers &amp; infrastructures</h3>
                  <ul className="icon-list">
                    <li>Études de terrain et préparation des sites.</li>
                    <li>Construction et réhabilitation de bâtiments et bases de vie.</li>
                    <li>Réparation d&apos;infrastructures et aménagement des accès.</li>
                  </ul>
                </article>
                <article className="card">
                  <div className="card-tag">Logistique</div>
                  <h3>Équipement, dotations &amp; soutien</h3>
                  <ul className="icon-list">
                    <li>EPI, tenues de travail, casques et matériels de chantier.</li>
                    <li>Fournitures, consommables, carburants et lubrifiants.</li>
                    <li>Transport, soutien et logistique sur site.</li>
                  </ul>
                </article>
              </div>

              <div className="hero-actions" style={{ marginTop: "1.3rem" }}>
                <Link to="/contact" className="btn btn-primary">
                  Demander une étude
                </Link>
                <Link to="/references" className="btn btn-outline">
                  Voir nos références
                </Link>
              </div>
            </div>

            <div className="home-intro-image home-intro-image-slider">
              <IntroImageSlider images={homeSafetyServicesImages} />
            </div>
          </div>
        </section>
      </RevealSection>
    </>
  );
}

function HistoirePage() {
  const storyParallaxRef = useParallaxOnScroll({ strength: 28 });

  return (
    <div>
      <RevealSection>
        <section className="page-hero page-hero-histoire">
          <div className="container page-hero-grid">
            <div className="page-hero-inner">
              <h1>Historique, missions &amp; valeurs</h1>
              <p>
                Comprendre la raison d&apos;être de Possibility, sa vision et les principes
                qui guident son action au quotidien.
              </p>
            </div>
            <div className="page-hero-image">
              <img src="/images/mobiliers-bureau.jpg" alt="Mobiliers de bureau - Possibility" />
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 1. Nos valeurs */}
      <RevealSection>
        <section className="section section-alt">
          <div className="container">
            <header className="section-header values-section-header">
              <h2>Nos valeurs</h2>
              <p>
                Ce parcours historique s&apos;appuie sur des valeurs fortes, qui orientent chaque
                décision et chaque mission confiée à Possibility.
              </p>
            </header>

            <div className="grid grid-2 values-grid-cards">
              <article className="card service-card value-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <rect x="2" y="7" width="20" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M12 12v4M10 16h4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </div>
                <h3>Professionnalisme</h3>
                <p>Compétence et expertise au service de nos clients.</p>
              </article>

              <article className="card service-card value-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Fiabilité</h3>
                <p>Respect des engagements et des délais.</p>
              </article>

              <article className="card service-card value-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" strokeWidth="1.7" />
                    <path d="m9 12 2 2 4-4" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Qualité</h3>
                <p>Excellence dans la prestation des services.</p>
              </article>

              <article className="card service-card value-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="9" cy="7" r="4" fill="none" stroke="currentColor" strokeWidth="1.7" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Respect</h3>
                <p>Envers les clients, partenaires et employés.</p>
              </article>

              <article className="card service-card value-card">
                <div className="service-card-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 18h6M10 22h4M12 3a5 5 0 0 1 3 9v1a2 2 0 0 1-2 2h-2a2 2 0 0 1-2-2v-1a5 5 0 0 1 3-9z" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <h3>Innovation</h3>
                <p>Recherche de solutions nouvelles et adaptées.</p>
              </article>
            </div>

            <div className="history-values-cta">
              <Link to="/contact" className="btn btn-primary">
                Nous contacter
              </Link>
              <Link to="/services" className="btn btn-outline">
                Voir nos services
              </Link>
            </div>
          </div>
        </section>
      </RevealSection>

      {/* 2. Parallax */}
      <RevealSection>
        <section ref={storyParallaxRef} className="section section-parallax-video section-parallax-story">
          <div
            className="parallax-video-bg parallax-video-bg-image"
            style={{ backgroundImage: "url('/images/history-company.jpg')" }}
          />
          <div className="parallax-video-overlay" />
          <div className="container parallax-video-content">
            <h2>Un récit guidé par l&apos;utilité et la fiabilité</h2>
            <p>
              Dans chaque mission, l&apos;objectif reste le même : livrer des solutions concrètes,
              coordonnées et adaptées au contexte, avec un niveau d&apos;exigence constant.
            </p>
          </div>
        </section>
      </RevealSection>

      {/* 3. Sections de l&apos;histoire */}
      <RevealSection>
        <section className="section section-alt">
          <div className="container">
            <header className="section-header">
              <h2>Notre histoire, en trois étapes</h2>
              <p>Un parcours construit autour des besoins du terrain en RDC.</p>
            </header>

            <div className="grid grid-3 history-chapters">
              <article className="card history-chapter-card">
                <div className="history-chapter-step history-chapter-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path className="svg-draw" d="M12 22c4-4 8-8 8-14a6 6 0 0 0-12 0c0 6 4 10 8 14z" />
                    <path className="svg-draw" d="M12 8v8M9 11h6" />
                  </svg>
                </div>
                <p className="about-kicker">Les origines</p>
                <h3>Naissance de Possibility</h3>
                <p className="card-intro">
                  Une réponse aux difficultés d&apos;importation et à la dépendance aux fournisseurs étrangers.
                </p>
                <ul className="icon-list">
                  <li>Réduire la dépendance aux importations par des solutions locales.</li>
                  <li>Répondre vite aux besoins concrets des clients.</li>
                  <li>S&apos;ancrer dans la réalité économique et sociale du pays.</li>
                </ul>
              </article>

              <article className="card history-chapter-card">
                <div className="history-chapter-step history-chapter-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect className="svg-draw" x="3" y="3" width="7" height="7" rx="1" />
                    <rect className="svg-draw" x="14" y="3" width="7" height="7" rx="1" />
                    <rect className="svg-draw" x="14" y="14" width="7" height="7" rx="1" />
                    <rect className="svg-draw" x="3" y="14" width="7" height="7" rx="1" />
                  </svg>
                </div>
                <p className="about-kicker">Structurer les services</p>
                <h3>Vers une offre multiservices</h3>
                <p className="card-intro">
                  Travaux, fournitures, services et prestations intellectuelles réunis sous une même structure.
                </p>
                <ul className="icon-list">
                  <li>Devenir un interlocuteur unique pour les clients.</li>
                  <li>Assurer la qualité et la satisfaction sur chaque mission.</li>
                  <li>Gérer les projets et opérations de manière coordonnée.</li>
                </ul>
              </article>

              <article className="card history-chapter-card">
                <div className="history-chapter-step history-chapter-icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path className="svg-draw" d="M12 2L2 7l10 5 10-5-10-5z" />
                    <path className="svg-draw" d="M2 17l10 5 10-5" />
                  </svg>
                </div>
                <p className="about-kicker">Un engagement durable</p>
                <h3>Au service du pays</h3>
                <p className="card-intro">
                  Un engagement à long terme auprès des entreprises, institutions et forces armées.
                </p>
                <ul className="icon-list">
                  <li>Innover pour adapter les solutions au contexte local.</li>
                  <li>Contribuer au développement et à l&apos;autosuffisance du pays.</li>
                  <li>Créer des emplois et des opportunités de croissance locale.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
}

function ReferencesPage() {
  return (
    <>
      <RevealSection>
        <section className="page-hero page-hero-references">
          <div className="container page-hero-grid">
            <div className="page-hero-inner">
              <h1>Références &amp; projets</h1>
              <p>
                Une sélection de contrats et de missions réalisés avec nos clients civils et
                institutionnels.
              </p>
            </div>
            <div className="page-hero-image">
              <img src="/images/services-logistics.jpg" alt="Références et projets" />
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section className="section">
          <div className="container">
            <header className="section-header">
              <h2>Nos projets représentatifs</h2>
              <p>Quelques grandes familles de projets réalisés avec nos clients civils et institutionnels.</p>
            </header>

            <div className="grid grid-3 history-chapters">
              <article className="card history-chapter-card">
                <p className="about-kicker">Travaux &amp; infrastructures</p>
                <h3>Préparation de bases &amp; réhabilitation</h3>
                <p className="card-intro">
                  Projets de construction, aménagement et réhabilitation de sites civils et militaires.
                </p>
                <ul className="icon-list">
                  <li>Construction et aménagement de sites stratégiques.</li>
                  <li>Études de terrain et réhabilitation de bases.</li>
                </ul>
              </article>

              <article className="card history-chapter-card">
                <p className="about-kicker">Fournitures &amp; logistique</p>
                <h3>Équipements civils et militaires</h3>
                <p className="card-intro">
                  Contrats d&apos;approvisionnement en fournitures, équipements et logistique de soutien.
                </p>
                <ul className="icon-list">
                  <li>Uniformes, dotations et matériels de campement.</li>
                  <li>Fournitures de bureau, industrielles et de sécurité.</li>
                </ul>
              </article>

              <article className="card history-chapter-card">
                <p className="about-kicker">Services &amp; prestations</p>
                <h3>Projets clés en main</h3>
                <p className="card-intro">
                  Missions combinant prestations intellectuelles, coordination et suivi opérationnel.
                </p>
                <ul className="icon-list">
                  <li>Gestion de projets et assistance à maîtrise d&apos;ouvrage.</li>
                  <li>Logistique, services et accompagnement sur le terrain.</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
      </RevealSection>
    </>
  );
}

function OrganigrammePage() {
  return (
    <>
      <RevealSection>
        <section className="page-hero page-hero-organigramme">
          <div className="container page-hero-grid">
            <div className="page-hero-inner">
              <h1>Organisation &amp; gouvernance</h1>
              <p>
                Une structure claire pour piloter les opérations techniques, commerciales et
                administratives de Possibility.
              </p>
            </div>
            <div className="page-hero-image">
              <img src="/images/services-security.jpg" alt="Organisation" />
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section className="section section-alt">
          <div className="container">
            <header className="section-header">
              <h2>Notre équipe</h2>
              <p>Les femmes et hommes qui font vivre Possibility au quotidien.</p>
            </header>

            <div className="team-lead">
              <article className="team-card team-card-lead">
                <div className="team-card-avatar" aria-hidden="true">
                  <span className="team-avatar-initials">ST</span>
                </div>
                <div className="team-card-body">
                  <p className="team-card-dept">Direction Générale</p>
                  <h3 className="team-card-name">Mme Sylvie TSHALA</h3>
                  <p className="team-card-role">Directrice Générale</p>
                  <p className="team-card-detail">Stratégie &amp; développement</p>
                </div>
              </article>
            </div>

            <div className="team-grid">
              <article className="team-card">
                <div className="team-card-avatar" aria-hidden="true">
                  <span className="team-avatar-initials">—</span>
                </div>
                <div className="team-card-body">
                  <p className="team-card-dept">Services Techniques</p>
                  <h3 className="team-card-name">[Nom du responsable]</h3>
                  <p className="team-card-role">Responsable</p>
                  <ul className="icon-list">
                    <li>Travaux et maintenance</li>
                    <li>Prestations intellectuelles</li>
                  </ul>
                </div>
              </article>

              <article className="team-card">
                <div className="team-card-avatar" aria-hidden="true">
                  <span className="team-avatar-initials">—</span>
                </div>
                <div className="team-card-body">
                  <p className="team-card-dept">Fournitures &amp; Équipements</p>
                  <h3 className="team-card-name">[Nom du responsable]</h3>
                  <p className="team-card-role">Responsable</p>
                  <ul className="icon-list">
                    <li>Matériels divers</li>
                  </ul>
                </div>
              </article>

              <article className="team-card">
                <div className="team-card-avatar" aria-hidden="true">
                  <span className="team-avatar-initials">—</span>
                </div>
                <div className="team-card-body">
                  <p className="team-card-dept">Administration &amp; Finances</p>
                  <h3 className="team-card-name">[Nom du responsable]</h3>
                  <p className="team-card-role">Responsable</p>
                  <ul className="icon-list">
                    <li>Gestion administrative</li>
                    <li>Comptabilité &amp; finances</li>
                  </ul>
                </div>
              </article>

              <article className="team-card">
                <div className="team-card-avatar" aria-hidden="true">
                  <span className="team-avatar-initials">—</span>
                </div>
                <div className="team-card-body">
                  <p className="team-card-dept">Équipe Commerciale</p>
                  <h3 className="team-card-name">[Nom du responsable]</h3>
                  <p className="team-card-role">Responsable</p>
                  <ul className="icon-list">
                    <li>Développement commercial</li>
                    <li>Relation clients</li>
                  </ul>
                </div>
              </article>
            </div>
          </div>
        </section>
      </RevealSection>
    </>
  );
}

const MOCK_USERS = [
  { id: "1", nom: "Jean Kabongo", email: "jean.kabongo@possibility.cd", role: "Administrateur", actif: true },
  { id: "2", nom: "Marie Tshilombo", email: "marie.tshilombo@possibility.cd", role: "Éditeur", actif: true },
  { id: "3", nom: "Paul Mutombo", email: "paul.mutombo@possibility.cd", role: "Utilisateur", actif: false },
  { id: "4", nom: "Grace Mbala", email: "grace.mbala@possibility.cd", role: "Éditeur", actif: true },
  { id: "5", nom: "David Kalala", email: "david.kalala@possibility.cd", role: "Utilisateur", actif: true },
];

function GestionUtilisateursPage() {
  const [users, setUsers] = useState(() => [...MOCK_USERS]);
  const [selectedIds, setSelectedIds] = useState(() => new Set());

  const toggleSelectAll = () => {
    if (selectedIds.size === users.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(users.map((u) => u.id)));
    }
  };

  const toggleSelect = (id) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const selectedList = users.filter((u) => selectedIds.has(u.id));

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
    setSelectedIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  const handleBulkDelete = () => {
    if (selectedList.length === 0) return;
    setUsers((prev) => prev.filter((u) => !selectedIds.has(u.id)));
    setSelectedIds(new Set());
  };

  const handleBulkActivate = () => {
    if (selectedList.length === 0) return;
    setUsers((prev) =>
      prev.map((u) => (selectedIds.has(u.id) ? { ...u, actif: true } : u))
    );
    setSelectedIds(new Set());
  };

  const handleBulkDeactivate = () => {
    if (selectedList.length === 0) return;
    setUsers((prev) =>
      prev.map((u) => (selectedIds.has(u.id) ? { ...u, actif: false } : u))
    );
    setSelectedIds(new Set());
  };

  const handleBulkExport = () => {
    if (selectedList.length === 0) return;
    const data = JSON.stringify(selectedList, null, 2);
    const blob = new Blob([data], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `utilisateurs-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const allSelected = users.length > 0 && selectedIds.size === users.length;
  const someSelected = selectedIds.size > 0;

  return (
    <div className="page-gestion-utilisateurs">
      <RevealSection>
        <section className="section">
          <div className="container">
            <header className="section-header">
              <h1>Gestion des utilisateurs</h1>
              <p>Utilisez les cases à cocher pour sélectionner des utilisateurs, puis les boutons d’actions groupées ci-dessous.</p>
            </header>

            <div className={`bulk-actions-bar ${someSelected ? "has-selection" : ""}`}>
              <span className="bulk-actions-count">
                {someSelected
                  ? `${selectedIds.size} utilisateur${selectedIds.size > 1 ? "s" : ""} sélectionné${selectedIds.size > 1 ? "s" : ""}`
                  : "Sélectionnez des lignes pour afficher les actions"}
              </span>
              <div className="bulk-actions-buttons">
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleBulkActivate}
                  disabled={!someSelected}
                  title={someSelected ? "Activer la sélection" : "Sélectionnez au moins un utilisateur"}
                >
                  Activer
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleBulkDeactivate}
                  disabled={!someSelected}
                  title={someSelected ? "Désactiver la sélection" : "Sélectionnez au moins un utilisateur"}
                >
                  Désactiver
                </button>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={handleBulkExport}
                  disabled={!someSelected}
                  title={someSelected ? "Exporter la sélection" : "Sélectionnez au moins un utilisateur"}
                >
                  Exporter (JSON)
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm btn-danger"
                  onClick={handleBulkDelete}
                  disabled={!someSelected}
                  title={someSelected ? "Supprimer la sélection" : "Sélectionnez au moins un utilisateur"}
                >
                  Supprimer
                </button>
              </div>
            </div>

            <div className="table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th className="col-checkbox">
                      <input
                        type="checkbox"
                        checked={allSelected}
                        onChange={toggleSelectAll}
                        aria-label="Tout sélectionner"
                      />
                    </th>
                    <th>Nom</th>
                    <th>Email</th>
                    <th>Rôle</th>
                    <th>Statut</th>
                    <th className="col-actions">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id}>
                      <td className="col-checkbox">
                        <input
                          type="checkbox"
                          checked={selectedIds.has(user.id)}
                          onChange={() => toggleSelect(user.id)}
                          aria-label={`Sélectionner ${user.nom}`}
                        />
                      </td>
                      <td>{user.nom}</td>
                      <td>{user.email}</td>
                      <td>{user.role}</td>
                      <td>
                        <span className={`badge badge-${user.actif ? "actif" : "inactif"}`}>
                          {user.actif ? "Actif" : "Inactif"}
                        </span>
                      </td>
                      <td className="col-actions">
                        <button
                          type="button"
                          className="btn-delete-row"
                          onClick={() => handleDeleteUser(user.id)}
                          aria-label={`Supprimer ${user.nom}`}
                          title="Supprimer"
                        >
                          Supprimer
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {users.length === 0 && (
              <p className="no-users">Aucun utilisateur. Les données sont réinitialisables en rechargeant la page.</p>
            )}
          </div>
        </section>
      </RevealSection>
    </div>
  );
}

function ContactPage() {
  return (
    <div>
      <RevealSection>
        <section className="page-hero page-hero-contact">
          <div className="container page-hero-grid">
            <div className="page-hero-inner">
              <h1>Contact &amp; coordonnées</h1>
              <p>
                Un projet, une demande de devis ou une question spécifique ? Prenez contact
                avec nos équipes.
              </p>
            </div>
            <div className="page-hero-image">
              <img src="/images/services-cleaning.jpg" alt="Contact" />
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section className="section section-contact">
          <div className="container contact-grid">
            <div>
              <header className="section-header left">
                <h2>Contact &amp; coordonnées</h2>
                <p>
                  Un projet, une demande de devis ou un besoin spécifique ? Notre équipe se
                  tient à votre disposition.
                </p>
              </header>

              <div className="contact-info">
                <h3>Coordonnées</h3>
                <ul className="icon-list">
                  <li>
                    <strong>Siège national :</strong>
                    <br />
                    Avenue Kabanga, Pigeon, Kinshasa, RDC
                  </li>
                  <li>
                    <strong>Siège d&apos;exploitation :</strong>
                    <br />
                    Gombe, Kinshasa, RDC
                  </li>
                  <li>
                    <strong>Téléphone :</strong> +243 XX XXX XX XX
                  </li>
                  <li>
                    <strong>Email :</strong>{" "}
                    <a href="mailto:contact@possibility-rdc.com">
                      contact@possibility-rdc.com
                    </a>
                  </li>
                  <li>
                    <strong>Site web :</strong>{" "}
                    <span>www.possibility-rdc.com</span> (adresse proposée pour votre nom de
                    domaine)
                  </li>
                </ul>
              </div>
            </div>

            <div>
              <h3>Formulaire de contact</h3>
              <form
                className="contact-form"
                onSubmit={(e) => {
                  e.preventDefault();
                }}
              >
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="name">Nom complet</label>
                    <input id="name" name="name" type="text" placeholder="Votre nom" />
                  </div>
                  <div className="form-field">
                    <label htmlFor="company">Entreprise / Institution</label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      placeholder="Nom de l&apos;organisation"
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="email">Email</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="vous@example.com"
                    />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Téléphone</label>
                    <input id="phone" name="phone" type="tel" placeholder="+243 ..." />
                  </div>
                </div>
                <div className="form-field">
                  <label htmlFor="subject">Objet</label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="Ex : Demande de devis, partenariat..."
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    placeholder="Décrivez votre besoin..."
                  ></textarea>
                </div>
                <button type="submit" className="btn btn-primary btn-full">
                  Envoyer le message
                </button>
                <p className="form-note">
                  Ce formulaire est une maquette front-end. L&apos;envoi réel des messages
                  devra être connecté à votre serveur ou à un service d&apos;emailing.
                </p>
              </form>
            </div>
          </div>
        </section>
      </RevealSection>
    </div>
  );
}

function HomePage() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      <RevealSection>
        <section className="home-intro">
          <div className="container home-intro-grid">
            <div>
              <div className="home-intro-badge">
                Possibility x Défense &amp; Multiservices
              </div>
              <h2 className="home-intro-title">
                Votre partenaire unique pour les{" "}
                <strong>travaux</strong>, <strong>fournitures</strong> et{" "}
                <strong>équipements militaires</strong>.
              </h2>
              <p className="home-intro-text">
                Possibility accompagne les entreprises, institutions publiques et forces
                armées avec des solutions intégrées : construction, fournitures civiles et
                militaires, prestations intellectuelles et services opérationnels.
              </p>
              <div className="home-intro-domains">
                <div className="home-intro-domain" title="Travaux">
                  <span className="home-intro-domain-icon" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
                  </span>
                  <span className="home-intro-domain-label">Travaux</span>
                </div>
                <div className="home-intro-domain" title="Fournitures">
                  <span className="home-intro-domain-icon" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>
                  </span>
                  <span className="home-intro-domain-label">Fournitures</span>
                </div>
                <div className="home-intro-domain" title="Services">
                  <span className="home-intro-domain-icon" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
                  </span>
                  <span className="home-intro-domain-label">Services</span>
                </div>
                <div className="home-intro-domain" title="Prestations intellectuelles">
                  <span className="home-intro-domain-icon" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2a10 10 0 0 1 10 10c0 5.52-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2z"/><path d="M12 6v6l4 2"/></svg>
                  </span>
                  <span className="home-intro-domain-label">Prestations</span>
                </div>
              </div>
              <div className="hero-actions">
                <Link to="/services" className="btn btn-primary">
                  Voir tous les services
                </Link>
                <Link to="/contact" className="btn btn-outline">
                  Demander un devis
                </Link>
              </div>
            </div>
            <div className="home-intro-image home-intro-image-slider">
              <IntroImageSlider />
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section className="home-categories">
          <div className="container">
            <div className="home-section-title">
              <h2>Nos services principaux</h2>
              <p>Découvrez les principaux services et domaines d'intervention proposés par Possibility.</p>
            </div>

            <div className="home-category-grid">
              <article className="home-category-card">
                <img
                  src="/images/category-travaux.jpg"
                  alt="Travaux de construction et rénovation"
                />
                <div className="home-category-body">
                  <div className="home-category-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M3 21V10.5L12 3l9 7.5V21"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M9 21v-6h6v6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3>Travaux</h3>
                  <p>Construction, rénovation et aménagement pour vos projets civils.</p>
                  <div className="home-category-tags">
                    <span className="home-category-tag">Bâtiment</span>
                    <span className="home-category-tag">Maintenance</span>
                  </div>
                  <Link to="/services" className="home-card-cta">
                    Voir les travaux &rarr;
                  </Link>
                </div>
              </article>

              <article className="home-category-card">
                <img
                  src="/images/category-fournitures.jpg"
                  alt="Fournitures et équipements civils"
                />
                <div className="home-category-body">
                  <div className="home-category-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <rect
                        x="3.5"
                        y="7"
                        width="17"
                        height="12"
                        rx="2"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M8 7V5.5A2.5 2.5 0 0 1 10.5 3h3A2.5 2.5 0 0 1 16 5.5V7"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <h3>Fournitures</h3>
                  <p>Matériel de bureau, équipements industriels, sécurité et plus.</p>
                  <div className="home-category-tags">
                    <span className="home-category-tag">Bureau</span>
                    <span className="home-category-tag">Industriel</span>
                  </div>
                  <Link to="/services" className="home-card-cta">
                    Découvrir les fournitures &rarr;
                  </Link>
                </div>
              </article>

              <article className="home-category-card">
                <img
                  src="/images/category-services.jpg"
                  alt="Services de nettoyage, gardiennage, logistique"
                />
                <div className="home-category-body">
                  <div className="home-category-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <circle
                        cx="12"
                        cy="7"
                        r="3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <path
                        d="M5 19a7 7 0 0 1 14 0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <h3>Services</h3>
                  <p>Nettoyage, sécurité, logistique et gestion de projets clés en main.</p>
                  <div className="home-category-tags">
                    <span className="home-category-tag">Nettoyage</span>
                    <span className="home-category-tag">Sécurité</span>
                  </div>
                  <Link to="/services" className="home-card-cta">
                    Explorer les services &rarr;
                  </Link>
                </div>
              </article>

              <article className="home-category-card">
                <img
                  src="/images/category-ppe.jpg"
                  alt="Équipements de protection individuelle"
                />
                <div className="home-category-body">
                  <div className="home-category-icon" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                  <h3>Équipements de protection</h3>
                  <p>
                    Casques, gants, lunettes, EPI et tenues de travail pour la sécurité sur site.
                  </p>
                  <div className="home-category-tags">
                    <span className="home-category-tag">EPI</span>
                    <span className="home-category-tag">Sécurité</span>
                  </div>
                  <Link to="/services" className="home-card-cta">
                    Découvrir les EPI &rarr;
                  </Link>
                </div>
              </article>
            </div>

            <div className="home-services-cta">
              <Link to="/services" className="btn btn-primary">
                Voir tous les services
              </Link>
            </div>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section className="home-featured">
          <div className="container home-featured-grid">
            <div>
              <div className="home-section-title">
                <h2>Sécurité industrielle, logistique &amp; EPI</h2>
                <p>Équipements de protection, transport et chaîne d&apos;approvisionnement pour vos chantiers et sites.</p>
              </div>
              <div className="home-featured-list">
                <div className="home-featured-card">
                  <h3>Logistique &amp; approvisionnement</h3>
                  <ul className="icon-list">
                    <li>Transport et livraison de matériel</li>
                    <li>Gestion des stocks et entrepôts</li>
                    <li>Chaîne d&apos;approvisionnement intégrée</li>
                  </ul>
                  <Link to="/contact" className="btn btn-outline">
                    Demander une étude
                  </Link>
                </div>
                <div className="home-featured-card">
                  <h3>Protection &amp; tenues de travail</h3>
                  <ul className="icon-list">
                    <li>EPI et équipements de sécurité</li>
                    <li>Tenues de chantier &amp; vêtements adaptés</li>
                    <li>Casques, gants, lunettes et fournitures</li>
                  </ul>
                  <Link to="/contact" className="btn btn-outline">
                    Discuter de vos besoins
                  </Link>
                </div>
              </div>
            </div>
            <aside className="home-featured-banner">
              <div className="home-featured-svg-safety" aria-hidden="true">
                <svg
                  className="svg-safety-industrial"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="safetyGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#1d4ed8" />
                    </linearGradient>
                    <linearGradient id="safetyGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#fbbf24" />
                      <stop offset="100%" stopColor="#f59e0b" />
                    </linearGradient>
                  </defs>
                  <path
                    className="svg-safety-helmet"
                    d="M100 42c-30 0-54 20-54 48v28c0 9 7 16 16 16h76c9 0 16-7 16-16V90c0-28-24-48-54-48z"
                    fill="url(#safetyGrad2)"
                    stroke="#0f172a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    className="svg-safety-helmet-inner"
                    d="M58 88h84v32H58z"
                    fill="rgba(15,23,42,0.12)"
                  />
                  <path
                    className="svg-safety-shield"
                    d="M100 118L68 134v38Q100 195 132 172v-38z"
                    fill="url(#safetyGrad1)"
                    stroke="#0f172a"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    className="svg-safety-shield-check"
                    d="M88 152l10 10 24-28"
                    stroke="#fff"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    fill="none"
                  />
                </svg>
              </div>
            </aside>
          </div>
        </section>
      </RevealSection>

      <RevealSection>
        <section className="home-video home-video-cta">
          <div className="home-video-cta-inner">
            <button
              type="button"
              className="home-video-play"
              onClick={() => setIsVideoOpen(true)}
              aria-label="Lire la vidéo de présentation de Possibility"
            >
              <span className="home-video-play-ring" />
              <span className="home-video-play-icon">▶</span>
            </button>
          </div>
        </section>
      </RevealSection>

      {isVideoOpen && (
        <div className="video-modal" onClick={() => setIsVideoOpen(false)}>
          <div className="video-modal-backdrop" />
          <div
            className="video-modal-dialog"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="video-modal-close"
              onClick={() => setIsVideoOpen(false)}
              aria-label="Fermer la vidéo"
            >
              ✕
            </button>
            <div className="video-modal-frame">
              <iframe
                src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                title="Présentation de Possibility"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      )}

      <RevealSection>
        <TestimonialsSlider />
      </RevealSection>
    </>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="utilisateurs" element={<AdminUsers />} />
        <Route path="articles" element={<AdminArticles />} />
        <Route path="categories" element={<AdminCategories />} />
        <Route path="theme" element={<AdminTheme />} />
        <Route path="widgets" element={<AdminWidgets />} />
        <Route path="menus" element={<AdminMenus />} />
        <Route path="reglages" element={<AdminSettings />} />
        <Route path="builder" element={<BuilderPage />} />
      </Route>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="histoire" element={<HistoirePage />} />
        <Route path="references" element={<ReferencesPage />} />
        <Route path="organigramme" element={<OrganigrammePage />} />
        <Route path="contact" element={<ContactPage />} />
      </Route>
    </Routes>
  );
}

export default App;

