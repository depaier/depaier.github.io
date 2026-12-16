import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { apps, type StudioApp } from "./data";
import { AppIcon, Phone, SectionHead, StoreButton } from "./ui";

function AppCard({ app, featured = false }: { app: StudioApp; featured?: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.article
      className={featured ? "app-card app-card--featured" : "app-card"}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
    >
      <div className="app-card__text">
        <h3 className="app-card__name">
          <AppIcon app={app} size={featured ? 56 : 48} />
          {app.name}
        </h3>
        <p className="app-card__tagline">{app.tagline}</p>
        <StoreButton app={app} />
      </div>
      <div className={`app-card__device app-card__device--${app.screens.length}`} aria-hidden="true">
        {app.screens.map((s) => (
          <Phone key={s} src={s} alt="" />
        ))}
      </div>
    </motion.article>
  );
}

export default function Studio() {
  const [featured, ...rest] = apps;

  return (
    <>
      <section className="hero">
        <h1>
          오늘의 순간을,
          <br />
          오래 남도록.
        </h1>
      </section>

      <section id="apps" className="section">
        <SectionHead label="Apps" title="depaier가 만든 앱" />
        <div className="app-grid">
          <AppCard app={featured} featured />
          {rest.map((app) => (
            <AppCard key={app.id} app={app} />
          ))}
        </div>
      </section>

      <section className="section">
        <Link to="/about" className="cta-card">
          <div>
            <span className="section-head__label">About</span>
            <p className="cta-card__title">depaier를 만드는 사람이 궁금하다면?</p>
          </div>
          <span className="cta-card__arrow" aria-hidden="true">
            <ArrowRight size={22} />
          </span>
        </Link>
      </section>
    </>
  );
}
