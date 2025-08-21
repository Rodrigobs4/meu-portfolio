import PropTypes from "prop-types";
import "./Portfolio.scss";
import SectionHeading from "../SectionHeading/SectionHeading";
import { useState, useMemo, useEffect } from "react";

const PortfolioSection = ({ data }) => {
  // 1) Fonte dos dados
  const items = data?.portfolioItems ?? [];

  // 2) Filtro (all | dev | design)
  const [filter, setFilter] = useState("all");
  const filtered = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((it) => it.category === filter);
  }, [items, filter]);

  // 3) Paginação sobre a LISTA FILTRADA
  const ITEMS_PER_PAGE = 6;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);
  useEffect(() => {
    setVisibleCount(ITEMS_PER_PAGE);
  }, [filter]);
  const visibleItems = filtered.slice(0, visibleCount);
  const canLoadMore = visibleCount < filtered.length;

  // 4) Modal embutido
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeItem, setActiveItem] = useState(null);

  const openModal = (item) => {
    setActiveItem(item);
    setIsModalOpen(true);
  };
  const closeModal = () => setIsModalOpen(false);

  return (
    <section id="portfolio" className="st-section">
      <div className="container">
        <SectionHeading title="Projetos" />

        {/* Filtros */}
        <div
          className="st-filter"
          role="tablist"
          aria-label="Filtro do portfólio"
          style={{ marginBottom: 16 }}
        >
          <button
            className={`st-chip ${filter === "all" ? "is-active" : ""}`}
            onClick={() => setFilter("all")}
            aria-pressed={filter === "all"}
          >
            Todos
          </button>
          <button
            className={`st-chip ${filter === "dev" ? "is-active" : ""}`}
            onClick={() => setFilter("dev")}
            aria-pressed={filter === "dev"}
          >
            Desenvolvimento
          </button>
          <button
            className={`st-chip ${filter === "design" ? "is-active" : ""}`}
            onClick={() => setFilter("design")}
            aria-pressed={filter === "design"}
          >
            Design
          </button>
        </div>

        {/* Cards em grid, alturas iguais */}
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {visibleItems.map((p, i) => (
            <div className="col d-flex" key={`${p.title}-${i}`}>
              <article
                className="card flex-fill st-portfolio-card"
                data-aos={p.effect}
                data-aos-duration={p.duration}
                data-aos-delay={p.delay}
                onClick={() => openModal(p)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter") openModal(p);
                }}
                style={{ cursor: "pointer" }}
              >
                <img
                  src={p.imgLink}
                  alt={p.title}
                  className="card-img-top"
                  style={{ aspectRatio: "16 / 9", objectFit: "cover" }}
                />
                <div className="card-body d-flex flex-column">
                  <h3 className="card-title mb-2">{p.title}</h3>
                  <p className="card-text text-muted">{p.subTitle}</p>
                </div>
              </article>
            </div>
          ))}
        </div>

        {canLoadMore && (
          <div style={{ textAlign: "center", marginTop: 24 }}>
            <button
              className="st-btn st-style1"
              onClick={() => setVisibleCount((v) => v + ITEMS_PER_PAGE)}
            >
              Carregar mais
            </button>
          </div>
        )}
      </div>

      {/* Modal embutido */}
      {isModalOpen && activeItem && (
        <div className="st-modal-backdrop" onClick={closeModal}>
          <div className="st-modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="st-modal-close"
              onClick={closeModal}
              aria-label="Fechar modal"
            >
              ×
            </button>
            <img
              src={activeItem.imgLinkLg || activeItem.imgLink}
              alt={activeItem.title}
            />
            <div className="st-modal-body">
              <h3 className="mb-2">{activeItem.title}</h3>
              <p className="text-muted">{activeItem.subTitle}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

PortfolioSection.propTypes = {
  data: PropTypes.shape({
    portfolioItems: PropTypes.arrayOf(
      PropTypes.shape({
        imgLink: PropTypes.string,
        imgLinkLg: PropTypes.string,
        title: PropTypes.string,
        subTitle: PropTypes.string,
        category: PropTypes.oneOf(["dev", "design"]),
        effect: PropTypes.string,
        duration: PropTypes.string,
        delay: PropTypes.string,
      })
    ),
  }),
};

export default PortfolioSection;
