// File: Home.jsx
import React from "react";
import styles from "./Services.module.css";
import { Link } from "react-router-dom";

const FeatureCard = ({ icon, title, children }) => (
  <div className={styles.card} role="article">
    <div className={styles.cardIcon} aria-hidden>
      {icon}
    </div>
    <div className={styles.cardBody}>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardText}>{children}</p>
    </div>
  </div>
);

export default function Services() {
  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <h1 className={styles.title}>Akwaba Africa</h1>
          <p className={styles.subtitle}>
            Réservez hébergements, vols, véhicules, restaurants et circuits — tout
            en un seul endroit.
          </p>

          <form className={styles.searchForm} onSubmit={(e) => e.preventDefault()}>
            <div className={styles.fieldRow}>
              <label className={styles.srOnly} htmlFor="destination">Destination</label>
              <input id="destination" placeholder="Destination (ville, pays)" className={styles.input} />

              <label className={styles.srOnly} htmlFor="dates">Dates</label>
              <input id="dates" placeholder="Dates (arrivée - départ)" className={styles.input} />

              <label className={styles.srOnly} htmlFor="type">Type</label>
              <select id="type" className={styles.select} defaultValue="hebergement">
                <option value="hebergement">Hébergement</option>
                <option value="vols">Vols</option>
                <option value="vehicules">Véhicules</option>
                <option value="restaurants">Restaurants</option>
                <option value="circuits">Circuits</option>
              </select>

              <button type="submit" className={styles.searchBtn}>Rechercher</button>
            </div>

            <div className={styles.quickFilters}>
              <button type="button" className={styles.filterBtn}>Wifi</button>
              <button type="button" className={styles.filterBtn}>Piscine</button>
              <button type="button" className={styles.filterBtn}>Climatisation</button>
              <button type="button" className={styles.filterBtn}>Flexible</button>
            </div>
          </form>
        </div>
      </header>

      <section className={styles.features} aria-label="Fonctionnalités principales">
        <h2 className={styles.sectionTitle}>Ce que propose Akwaba Africa</h2>
        <div className={styles.grid}>
          <FeatureCard icon={"🏨"} title="Hébergements">
            Recherche multi-critères, photos HD, politiques d'annulation et comparateurs.
          </FeatureCard>

          <FeatureCard icon={"✈️"} title="Vols">
            Recherche par origine/destination, choix de classe et options bagages.
          </FeatureCard>

          <FeatureCard icon={"🚗"} title="Véhicules">
            Location flexible, options d'assurance, GPS et livraison.
          </FeatureCard>

          <FeatureCard icon={"🍽️"} title="Restaurants & Commandes">
            Menus en ligne, réservation de table et commande à emporter.
          </FeatureCard>

          <FeatureCard icon={"🗺️"} title="Circuits touristiques">
            Itinéraires accompagnés, visites culturelles et activités locales.
          </FeatureCard>

          <FeatureCard icon={"🔒"} title="Paiement & Sécurité">
            Intégration ISD Pay / FedaPay, chiffrement et conformité RGPD.
          </FeatureCard>
        </div>
      </section>

      <section className={styles.howItWorks} aria-label="Comment ça marche">
        <h2 className={styles.sectionTitle}>Comment ça marche</h2>
        <ol className={styles.steps}>
          <li>
            <strong>Recherchez</strong> — Saisissez destination, dates et type de
            service. 
          </li>
          <li>
            <strong>Comparez</strong> — Consultez photos, avis et options
            tarifaires.
          </li>
          <li>
            <strong>Réservez</strong> — Paiement sécurisé, confirmation par
            email/SMS.
          </li>
        </ol>
      </section>

      <section className={styles.partners} aria-label="Partenaires">
        <h2 className={styles.sectionTitle}>Partenaires & Statistiques</h2>
        <div className={styles.partnerRow}>
          <div className={styles.partnerCard}>
            <p className={styles.partnerNumber}>+120</p>
            <p className={styles.partnerLabel}>Hébergements partenaires</p>
          </div>
          <div className={styles.partnerCard}>
            <p className={styles.partnerNumber}>+30</p>
            <p className={styles.partnerLabel}>Agences de voyages</p>
          </div>
          <div className={styles.partnerCard}>
            <p className={styles.partnerNumber}>+50</p>
            <p className={styles.partnerLabel}>Restaurateurs</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
  <div className={styles.footerInner}>
    <p>© {new Date().getFullYear()} Akwaba Africa — Tous droits réservés.</p>
    <nav aria-label="Liens utiles">
      <Link to="/about">À propos</Link>
      <Link to="/contact">Contact</Link>
      <Link to="/mentions-legales">Mentions légales</Link>
    </nav>
  </div>
</footer>

    </main>
  );
}


