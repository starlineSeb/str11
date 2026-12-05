import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import { getConvexUrl, isAdminAuthenticated, subscribeToAdminAuth } from "@/lib/adminAuth";
import {
  getCustomSectionBySlug,
  getCustomSectionItems,
  sanitizeMediaUrl,
  subscribeToPortfolioUpdates,
  syncCustomSectionFromConvex,
  type CustomPortfolioItem,
  type CustomPortfolioSection
} from "@/lib/portfolioStore";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ImagePlus,
  MapPin,
  SlidersHorizontal,
  X
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";

interface CustomPortfolioPageProps {
  slug: string;
}

export default function CustomPortfolioPage({ slug }: CustomPortfolioPageProps) {
  const [section, setSection] = useState<CustomPortfolioSection | null>(() =>
    getCustomSectionBySlug(slug)
  );
  const [items, setItems] = useState<CustomPortfolioItem[]>(() => getCustomSectionItems(slug));
  const [isAdmin, setIsAdmin] = useState<boolean>(() => isAdminAuthenticated());
  const [isSyncingCold, setIsSyncingCold] = useState<boolean>(
    () => !getCustomSectionBySlug(slug) && Boolean(getConvexUrl())
  );
  const [activeCategory, setActiveCategory] = useState<string>("ALL COMMISSIONS");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    let mounted = true;
    setActiveCategory("ALL COMMISSIONS");
    setLightboxIndex(null);

    const localSection = getCustomSectionBySlug(slug);
    const localItems = getCustomSectionItems(slug);
    setSection(localSection);
    setItems(localItems);

    if (!localSection && getConvexUrl()) {
      setIsSyncingCold(true);
    }

    void syncCustomSectionFromConvex(slug).then((res) => {
      if (!mounted) return;
      setSection(res.section);
      setItems(res.items);
      setIsSyncingCold(false);
    });

    const unsubPortfolio = subscribeToPortfolioUpdates(() => {
      if (!mounted) return;
      setSection(getCustomSectionBySlug(slug));
      setItems(getCustomSectionItems(slug));
    });

    const unsubAuth = subscribeToAdminAuth(() => {
      if (!mounted) return;
      setIsAdmin(isAdminAuthenticated());
    });

    return () => {
      mounted = false;
      unsubPortfolio();
      unsubAuth();
    };
  }, [slug]);

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroParallax = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);

  // 1. Cold-load waiting state while Convex Cloud responds on direct link visits
  if (isSyncingCold && !section) {
    return (
      <div className="starline-page-shell">
        <Navbar variant="light" />
        <main
          className="starline-page-main"
          style={{
            minHeight: "75vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "120px 24px 80px",
            textAlign: "center"
          }}
        >
          <span className="minimal-overline">STARLINE ATELIER // ARCHIVE</span>
          <h2
            style={{
              fontFamily: "var(--font-display-serif)",
              fontSize: "clamp(1.6rem, 3vw, 2.2rem)",
              fontWeight: 400,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              marginTop: "12px"
            }}
          >
            Loading Curated Exhibition...
          </h2>
        </main>
        <Footer showClosingCta={false} />
      </div>
    );
  }

  // 2. Not Found state (only after Convex sync has completed)
  if (!section) {
    return (
      <div className="starline-page-shell">
        <Navbar variant="light" />
        <main
          className="starline-page-main"
          style={{
            minHeight: "75vh",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "120px 24px 80px",
            textAlign: "center"
          }}
        >
          <span className="minimal-overline">STARLINE ATELIER // 404</span>
          <h1
            style={{
              fontFamily: "var(--font-display-condensed)",
              fontSize: "clamp(2.2rem, 5vw, 3.6rem)",
              fontWeight: 300,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              margin: "12px 0 16px"
            }}
          >
            Exhibition Collection Not Found
          </h1>
          <p
            style={{
              fontFamily: "var(--font-sans)",
              fontSize: "14px",
              color: "#52525b",
              maxWidth: "480px",
              marginBottom: "28px"
            }}
          >
            The requested portfolio collection does not exist or may have been removed from the
            active exhibition archive.
          </p>
          <div style={{ display: "flex", gap: "14px", flexWrap: "wrap", justifyContent: "center" }}>
            <Link href="/portfolio/photography" className="minimal-btn-solid">
              <span>EXPLORE PHOTOGRAPHY</span>
              <ArrowUpRight size={15} />
            </Link>
            {isAdmin && (
              <Link href="/admin" className="admin-outline-pill-btn">
                <SlidersHorizontal size={13} />
                <span>OPEN ADMIN STUDIO</span>
              </Link>
            )}
          </div>
        </main>
        <Footer showClosingCta={false} />
      </div>
    );
  }

  const allCategories = ["ALL COMMISSIONS", ...(section.categories || [])];
  const filteredItems =
    activeCategory === "ALL COMMISSIONS"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const activePhoto = lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null && filteredItems.length > 0) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  return (
    <div className="starline-page-shell">
      <Navbar variant="transparent" />

      <main className="starline-page-main">
        {/* ===================================================================
            1. FULL-BLEED EDITORIAL PARALLAX HERO BANNER
            =================================================================== */}
        <section className="portfolio-hero-section" ref={heroRef}>
          <div className="portfolio-hero-bg-container">
            <motion.img
              src={sanitizeMediaUrl(section.heroImage)}
              alt=""
              aria-hidden="true"
              className="portfolio-hero-bg-img"
              style={{
                y: heroParallax,
                objectFit: "cover",
                objectPosition: "center 35%"
              }}
            />
            <div className="portfolio-hero-overlay" />
          </div>

          <div className="portfolio-hero-content">
            <span className="portfolio-hero-kicker">{section.kicker}</span>
            <h1 className="portfolio-hero-title">{section.title}</h1>
            <p className="portfolio-hero-subtitle">{section.subtitle}</p>
          </div>
        </section>

        {/* ===================================================================
            2. STICKY EDITORIAL FILTER BAR
            =================================================================== */}
        <section className="portfolio-filter-bar-section">
          <div className="portfolio-filter-container">
            <div className="portfolio-filter-tabs">
              {allCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`portfolio-filter-tab ${activeCategory === cat ? "is-active" : ""}`}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                >
                  {cat}
                </button>
              ))}
              {isAdmin && (
                <Link
                  href={`/admin?section=${section.slug}`}
                  className="portfolio-admin-quick-pill"
                  title={`Curate ${section.navLabel}`}
                >
                  <SlidersHorizontal size={11} />
                  <span>CURATE PAGE</span>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. CURATED GALLERY (PORTRAIT 4:5 OR WIDESCREEN 16:9.5)
            =================================================================== */}
        <section className="portfolio-gallery-section">
          <div className="portfolio-gallery-container">
            {filteredItems.length === 0 ? (
              <div className="custom-portfolio-empty-state">
                <div className="admin-dropzone-icon-ring">
                  <ImagePlus size={24} strokeWidth={1.4} />
                </div>
                <h3 className="custom-portfolio-empty-title">
                  Exhibition Archive Awaiting Frames
                </h3>
                <p className="custom-portfolio-empty-desc">
                  {activeCategory === "ALL COMMISSIONS"
                    ? `No frames have been published to "${section.title}" yet.`
                    : `No frames found under "${activeCategory}".`}
                </p>
                {isAdmin && (
                  <Link
                    href={`/admin?section=${section.slug}`}
                    className="minimal-btn-solid"
                    style={{ marginTop: "14px" }}
                  >
                    <span>ADD IMAGES IN ADMIN STUDIO</span>
                    <ArrowUpRight size={14} />
                  </Link>
                )}
              </div>
            ) : section.layoutMode === "widescreen" ? (
              <motion.div layout className="portfolio-video-grid-2col">
                <AnimatePresence>
                  {filteredItems.map((item, idx) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 28, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.45,
                        ease: [0.23, 1, 0.32, 1],
                        delay: (idx % 2) * 0.06
                      }}
                      className="portfolio-video-card"
                      onClick={() => setLightboxIndex(idx)}
                    >
                      <div className="portfolio-video-thumb-frame">
                        <img
                          src={item.image}
                          alt={item.title}
                          className="portfolio-video-thumb-img"
                          style={{ objectPosition: item.focalPoint || "center center" }}
                          loading="lazy"
                        />
                        <div className="portfolio-video-badges-row">
                          <span className="portfolio-video-duration-pill">{item.year}</span>
                          <span className="portfolio-video-format-pill">{item.medium}</span>
                        </div>
                      </div>

                      <div className="portfolio-video-info-box">
                        <div className="portfolio-video-meta-top">
                          <span className="portfolio-video-location">
                            <MapPin size={12} />
                            <span>{item.location}</span>
                          </span>
                          <span className="portfolio-video-year">{item.category}</span>
                        </div>
                        <h3 className="portfolio-video-title">{item.title}</h3>
                        <p className="portfolio-video-desc">{item.subtitle}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            ) : (
              <motion.div layout className="portfolio-photo-grid">
                <AnimatePresence>
                  {filteredItems.map((photo, idx) => (
                    <motion.div
                      key={photo.id}
                      layout
                      initial={{ opacity: 0, y: 24, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{
                        duration: 0.45,
                        ease: [0.23, 1, 0.32, 1],
                        delay: (idx % 3) * 0.05
                      }}
                      className="portfolio-photo-card"
                      onClick={() => setLightboxIndex(idx)}
                    >
                      <div className="portfolio-photo-inner">
                        <img
                          src={photo.image}
                          alt={photo.title}
                          className="portfolio-photo-img"
                          style={{ objectPosition: photo.focalPoint || "center center" }}
                          loading="lazy"
                        />
                        <div className="portfolio-photo-overlay">
                          <div className="portfolio-photo-top-meta">
                            <span className="portfolio-badge-pill">{photo.medium}</span>
                            <span className="portfolio-badge-pill">{photo.year}</span>
                          </div>
                          <div className="portfolio-photo-bottom-meta">
                            <h3 className="portfolio-card-heading">{photo.title}</h3>
                            <p className="portfolio-card-location">
                              <MapPin size={12} />
                              <span>{photo.location}</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </motion.div>
            )}
          </div>
        </section>

        {/* ===================================================================
            4. EDITORIAL CRAFT PHILOSOPHY BREAK
            =================================================================== */}
        <section className="portfolio-statement-break">
          <div className="portfolio-statement-inner">
            <span className="minimal-overline">STARLINE ATELIER // CURATED ARCHIVE</span>
            <blockquote className="portfolio-quote">
              “Every commission is approached as a timeless heirloom—uniting four generations of
              visual artistry, natural light sensitivity, and honest human emotion.”
            </blockquote>
            <p className="portfolio-quote-author">— STARLINE STUDIO // DALLAS &amp; WORLDWIDE</p>
          </div>
        </section>

        {/* ===================================================================
            5. BESPOKE INQUIRY BANNER
            =================================================================== */}
        <section className="portfolio-closing-cta">
          <div className="portfolio-closing-inner">
            <span className="minimal-overline">BESPOKE COMMISSIONS</span>
            <h2 className="portfolio-closing-title">Document Your Celebration</h2>
            <p className="portfolio-closing-desc">
              Operating out of Dallas, Texas and accepting bespoke commissions worldwide each
              season.
            </p>
            <div style={{ marginTop: "28px" }}>
              <Link href="/contact" className="minimal-btn-solid">
                <span>INQUIRE FOR YOUR DATE</span>
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* ===================================================================
          FULLSCREEN LUXURY LIGHTBOX MODAL
          =================================================================== */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="starline-lightbox-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
          >
            <button
              className="starline-lightbox-close"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close Lightbox"
            >
              <X size={20} />
            </button>

            <button
              className="starline-lightbox-nav prev"
              onClick={handlePrevPhoto}
              aria-label="Previous Photo"
            >
              <ChevronLeft size={24} />
            </button>

            <button
              className="starline-lightbox-nav next"
              onClick={handleNextPhoto}
              aria-label="Next Photo"
            >
              <ChevronRight size={24} />
            </button>

            <motion.div
              className="starline-lightbox-card"
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="starline-lightbox-img-wrap">
                <img
                  src={activePhoto.image}
                  alt={activePhoto.title}
                  className="starline-lightbox-img"
                />
              </div>

              <div className="starline-lightbox-caption-bar">
                <div className="starline-lightbox-caption-left">
                  <span className="starline-lightbox-meta-tag">
                    {activePhoto.location} — {activePhoto.year}
                  </span>
                  <h3 className="starline-lightbox-photo-title">{activePhoto.title}</h3>
                  <p className="starline-lightbox-photo-sub">{activePhoto.subtitle}</p>
                </div>
                <div className="starline-lightbox-caption-right">
                  <span className="starline-lightbox-medium-pill">{activePhoto.medium}</span>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Footer showClosingCta={false} />
    </div>
  );
}
