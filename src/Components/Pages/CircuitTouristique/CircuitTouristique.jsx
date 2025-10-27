import React, { useEffect } from "react";
import styles from "./CircuitTouristique.module.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaMapMarkerAlt, FaStar, FaPhoneAlt, FaClipboardList } from "react-icons/fa";

const circuits = [
  {
    id: 1,
    titre: "Grand Tour de l'Afrique de l'Ouest",
    pays: "Togo, Bénin, Burkina Faso, Côte d'Ivoire",
    duree: "14 jours",
    prix: "850000",
    avis: 67,
    note: 4.9,
    niveau: "Facile",
    image: "https://images.unsplash.com/photo-1589391886645-d51941bcb1db",
    points: ["Palais Royal d'Abomey", "Basilique de Yamoussoukro", "Marchés traditionnels de Lomé", "Villages Lobi"],
  },
  {
    id: 2,
    titre: "Safari & Nature Niger-Burkina",
    pays: "Niger, Burkina Faso",
    duree: "8 jours",
    prix: "650000",
    avis: 43,
    note: 4.8,
    niveau: "Modérée",
    image: "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb",
    points: ["Parc National du W", "Réserve de Nazinga", "Observation des éléphants", "Dômes de Fabédougou"],
  },
  {
    id: 3,
    titre: "Découverte du Ghana",
    pays: "Ghana",
    duree: "7 jours",
    prix: "480000",
    avis: 51,
    note: 4.7,
    niveau: "Facile",
    image: "https://images.unsplash.com/photo-1562083161-03e9e6b8b2b4",
    points: ["Accra", "Cap Coast", "Elmina Castle", "Kakum Park"],
  },
  {
    id: 4,
    titre: "Randonnée au Mont Cameroun",
    pays: "Cameroun",
    duree: "10 jours",
    prix: "600000",
    avis: 38,
    note: 4.6,
    niveau: "Difficile",
    image: "https://images.unsplash.com/photo-1529921879218-f8452b3f7309",
    points: ["Buea", "Ascension du Mont Cameroun", "Bimbia Village"],
  },
  {
    id: 5,
    titre: "Culture et Histoire du Sénégal",
    pays: "Sénégal",
    duree: "6 jours",
    prix: "520000",
    avis: 45,
    note: 4.8,
    niveau: "Facile",
    image: "https://images.unsplash.com/photo-1601918774946-258d5f1b7e7f",
    points: ["Île de Gorée", "Lac Rose", "Dakar", "Village de Joal Fadiouth"],
  },
  {
    id: 6,
    titre: "Expédition au Mali Mystique",
    pays: "Mali",
    duree: "9 jours",
    prix: "700000",
    avis: 52,
    note: 4.7,
    niveau: "Modérée",
    image: "https://images.unsplash.com/photo-1527771126950-7a8b6f3c4a48",
    points: ["Tombouctou", "Djenné", "Falaises de Bandiagara"],
  },
  {
    id: 7,
    titre: "Aventure au Maroc",
    pays: "Maroc",
    duree: "10 jours",
    prix: "780000",
    avis: 60,
    note: 4.9,
    niveau: "Modérée",
    image: "https://images.unsplash.com/photo-1563915213914-44e0b3c19002",
    points: ["Marrakech", "Désert du Sahara", "Chefchaouen", "Atlas"],
  },
  {
    id: 8,
    titre: "Beauté du Cap-Vert",
    pays: "Cap-Vert",
    duree: "8 jours",
    prix: "730000",
    avis: 39,
    note: 4.8,
    niveau: "Facile",
    image: "https://images.unsplash.com/photo-1526498460520-4c246339dccb",
    points: ["Praia", "Île de Sal", "Mont Fogo", "Plages de Boa Vista"],
  },
  {
    id: 9,
    titre: "Mystères de Madagascar",
    pays: "Madagascar",
    duree: "12 jours",
    prix: "880000",
    avis: 55,
    note: 4.9,
    niveau: "Modérée",
    image: "https://images.unsplash.com/photo-1610986603169-0044e3e10f5a",
    points: ["Tsingy de Bemaraha", "Nosy Be", "Baobabs d’Avenue"],
  },
];

const CircuitTouristique = () => {
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className={styles.container}>
      {/* ===== HERO SECTION ===== */}
      <header className={styles.hero}>
        <div className={styles.overlay}>
          <h1>Découvrez l’Afrique de l’Ouest</h1>
          <p>
            Explorez les merveilles du Togo, Bénin, Niger, Burkina Faso et Côte
            d’Ivoire.
          </p>
          <div className={styles.heroBtns}>
            <button>Sites UNESCO</button>
            <button>Parcs Nationaux</button>
            <button>Plages Paradisiaques</button>
          </div>
        </div>
      </header>

      {/* ===== STATISTIQUES ===== */}
      <h2 className={styles.title}>Trouvez Votre Circuit Idéal</h2>

      <div className={styles.stats}>
        <div><h3>15+</h3><p>Circuits Disponibles</p></div>
        <div><h3>500+</h3><p>Voyageurs Satisfaits</p></div>
        <div><h3>4.8</h3><p>Note Moyenne</p></div>
        <div><h3>24/7</h3><p>Support Client</p></div>
      </div>

      {/* ===== CARTES ===== */}
      <h3 className={styles.subtitle}>{circuits.length} circuits disponibles</h3>
      <div className={styles.grid}>
        {circuits.map((circuit) => (
          <div key={circuit.id} className={styles.card} data-aos="fade-up">
            <img src={circuit.image} alt={circuit.titre} />
            <div className={styles.info}>
              <h4>{circuit.titre}</h4>
              <p className={styles.country}><FaMapMarkerAlt /> {circuit.pays}</p>
              <div className={styles.rating}>
                <FaStar className={styles.star} /> {circuit.note} ({circuit.avis} avis)
                <span className={styles.level}>{circuit.niveau}</span>
              </div>
              <ul>
                {circuit.points.map((pt, i) => (
                  <li key={i}>• {pt}</li>
                ))}
              </ul>
              <div className={styles.footer}>
                <span className={styles.price}>{circuit.prix} FCFA</span>
                <span className={styles.duration}><FaClipboardList /> {circuit.duree}</span>
              </div>
              <div className={styles.btns}>
                <button className={styles.details}>Détails</button>
                <button className={styles.reserve}>Réserver</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== POURQUOI NOUS CHOISIR ===== */}
      <section className={styles.why}>
        <h3>Pourquoi Choisir Nos Circuits ?</h3>
        <div className={styles.whyGrid}>
          <div><h4>Guides Experts</h4><p>Guides locaux expérimentés et passionnés pour une expérience authentique.</p></div>
          <div><h4>Sécurité Garantie</h4><p>Assurance voyage incluse et protocoles stricts.</p></div>
          <div><h4>Support 24/7</h4><p>Assistance disponible à tout moment pendant votre voyage.</p></div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className={styles.cta}>
        <h3>Prêt pour l'Aventure ?</h3>
        <p>Contactez-nous pour personnaliser votre circuit ou obtenir plus d'informations</p>
        <div className={styles.ctaButtons}>
          <button className={styles.call}><FaPhoneAlt /> Nous Appeler</button>
          <button className={styles.quote}>Demander un Devis</button>
        </div>
      </section>
    </div>
  );
};

export default CircuitTouristique;
