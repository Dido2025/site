import React from "react";
import styles from "./Tourisme.module.css";
import { FaMapMarkerAlt, FaStar, FaClock, FaSun, FaShieldAlt, FaDollarSign } from "react-icons/fa";
import img1 from '../../../Assets/cascade_kpime.jpg'
import img2 from '../../../Assets/palais_abomey.jpg'
import img3 from '../../../Assets/parcdewaza.jpeg'
import img4 from '../../../Assets/grand-popo.jpg'
import img5 from '../../../Assets/agou.jpg'
import img6 from '../../../Assets/Lac_togo.jpg'
import img7 from '../../../Assets/dantokpa.jpg'
import img8 from '../../../Assets/temberma.jpg'
import img9 from '../../../Assets/parc.jpg'
import img10 from '../../../Assets/basilique.jpg'
import img11 from '../../../Assets/bouake.jpg'
import img12 from '../../../Assets/abidjan.jpg'
import { useTranslation } from "react-i18next";

const Tourisme = () => {
  const { t } = useTranslation();
  const attractions = [
    {
      id: 1,
      image: img1,
      prix: "Gratuit",
      rating: 4.8,
      votes: 124,
      titre: "Cascade de Kpimé",
      lieu: "Togo",
      description: "Une magnifique chute d’eau entourée d’une nature luxuriante, parfaite pour une randonnée ou une baignade.",
      duree: "2-3h",
      periode: "Toute l’année",
      tags: ["Randonnée", "Baignade", "Photographie"],
    },
    {
      id: 2,
      image: img2,
      prix: "5000 FCFA",
      rating: 4.9,
      votes: 89,
      titre: "Palais Royal d’Abomey",
      lieu: "Bénin",
      description: "Un site historique classé à l’UNESCO retraçant l’histoire du royaume du Dahomey.",
      duree: "3-4h",
      periode: "Octobre - Mars",
      tags: ["Histoire", "Culture", "Musée"],
    },
    {
      id: 3,
      image: img3,
      prix: "15000 FCFA",
      rating: 4.7,
      votes: 156,
      titre: "Parc National du Waza",
      lieu: "Niger",
      description: "Un vaste parc naturel abritant une faune exceptionnelle : éléphants, lions, buffles et plus encore.",
      duree: "1-3 jours",
      periode: "Décembre - Avril",
      tags: ["Safari", "Camping", "Nature"],
    },
    {
      id: 4,
      image: img4,
      prix: "8000 FCFA",
      rating: 4.6,
      votes: 112,
      titre: "Plage de Grand-Popo",
      lieu: "Bénin",
      description: "Une plage paisible idéale pour se détendre, déguster des fruits de mer et admirer le coucher du soleil.",
      duree: "1 journée",
      periode: "Toute l’année",
      tags: ["Plage", "Détente", "Mer"],
    },
    {
      id: 5,
      image: img5,
      prix: "10000 FCFA",
      rating: 4.5,
      votes: 75,
      titre: "Mont Agou",
      lieu: "Togo",
      description: "Le plus haut sommet du Togo, parfait pour les amateurs de randonnée et de panoramas naturels.",
      duree: "4-5h",
      periode: "Mars - Juillet",
      tags: ["Aventure", "Montagne", "Nature"],
    },
    {
      id: 6,
      image: img6,
      prix: "6000 FCFA",
      rating: 4.9,
      votes: 134,
      titre: "Lac Togo",
      lieu: "Togo",
      description: "Un lac paisible parfait pour les balades en pirogue et la découverte des villages traditionnels.",
      duree: "2-3h",
      periode: "Toute l’année",
      tags: ["Nature", "Culture", "Pirogue"],
    },
    {
      id: 7,
      image: img7,
      prix: "4000 FCFA",
      rating: 4.3,
      votes: 65,
      titre: "Marché Dantokpa",
      lieu: "Cotonou, Bénin",
      description: "L’un des plus grands marchés d’Afrique de l’Ouest, vibrant et coloré, idéal pour découvrir la culture locale.",
      duree: "1-2h",
      periode: "Toute l’année",
      tags: ["Culture", "Artisanat", "Gastronomie"],
    },
    {
      id: 8,
      image: img8,
      prix: "7000 FCFA",
      rating: 4.6,
      votes: 94,
      titre: "Village Tamberma",
      lieu: "Nord Togo",
      description: "Un site culturel classé au patrimoine mondial, célèbre pour ses maisons fortifiées en terre.",
      duree: "4-5h",
      periode: "Décembre - Mai",
      tags: ["Culture", "Architecture", "Histoire"],
    },
    {
      id: 9,
      image: img9,
      prix: "12000 FCFA",
      rating: 5.0,
      votes: 210,
      titre: "Réserve de Pendjari",
      lieu: "Bénin",
      description: "Une réserve exceptionnelle, sanctuaire d’éléphants, lions et antilopes, idéale pour un safari africain.",
      duree: "2-3 jours",
      periode: "Décembre - Avril",
      tags: ["Safari", "Nature", "Aventure"],
    },

    {
    id: 10,
    image: img10,
    prix: "Gratuit",
    rating: 4.9,
    votes: 210,
    titre: "Basilique Notre-Dame de la Paix",
    lieu: "Yamoussoukro, Côte d’Ivoire",
    description:
      "Symbole de paix et de foi, cette basilique monumentale, inspirée de la Basilique Saint-Pierre de Rome, est l’une des plus grandes églises du monde. Elle impressionne par son dôme, ses vitraux et ses jardins paisibles.",
    duree: "1-2h",
    periode: "Toute l’année",
    tags: ["Patrimoine", "Architecture", "Culture", "Spiritualité"],
  },
  {
    id: 11,
    image: img11,
    prix: "Selon hébergement",
    rating: 4.7,
    votes: 156,
    titre: "N’Zi River Lodge",
    lieu: "Bouaké, Côte d’Ivoire",
    description:
      "Un écolodge en pleine nature, niché au bord de la rivière N’Zi, offrant un cadre parfait pour le repos, la découverte de la faune et les balades en forêt. Idéal pour les amateurs d’écotourisme et de sérénité.",
    duree: "Séjour libre",
    periode: "Octobre à mai",
    tags: ["Nature", "Écotourisme", "Détente", "Safari"],
  },
  {
    id: 12,
    image: img12,
    prix: "À partir de 90 000 FCFA",
    rating: 4.8,
    votes: 198,
    titre: "Hôtel Tiama",
    lieu: "Abidjan, Côte d’Ivoire",
    description:
      "Un hôtel 5 étoiles moderne situé au cœur du Plateau à Abidjan. Réputé pour son confort, son service haut de gamme et sa proximité avec les principaux centres d’affaires et attractions de la ville.",
    duree: "Séjour libre",
    periode: "Toute l’année",
    tags: ["Luxe", "Hébergement", "Affaires", "Confort"],
  },
  ];

  return (
    <div className={styles.tourisme}>
      {/* === HERO === */}
      <header className={styles.hero}>
        <div className={styles.overlay}>
         <h1>{t("heroTitle")}</h1>
          <p>{t("heroSubtitle")}</p>

          <div className={styles.heroBtns}>
            <button>{t("unescoSites")}</button>
            <button>{t("nationalParks")}</button>
            <button>{t("beachesRelax")}</button>
          </div>
        </div>
      </header>

      {/* === ATTRACTIONS === */}
      <section className={styles.attractions}> 
        <h2>{t("mustSeeDestinations")}</h2>
         <div className={styles.cards}> 
          {attractions.map((item) => ( 
            <div key={item.id} className={styles.card}> <img src={item.image} alt={item.titre} /> 
            <div className={styles.cardContent}>
          {/* === prix ===   <div className={styles.priceBadge}>{item.prix}</div>*/}
             <div className={styles.rating}> <FaStar color="gold" /> {item.rating} ({item.votes}) </div> <h3>{item.titre}</h3> <p className={styles.location}> <FaMapMarkerAlt /> {item.lieu} </p> <p>{item.description}</p> <p className={styles.details}> <FaClock /> {item.duree} | {item.periode} </p> <div className={styles.tags}> {item.tags.map((tag, i) => ( <span key={i}>{tag}</span> ))} </div> <div className={styles.btnGroup}> <button>{t("detailsBtn")}</button> <button className={styles.locate}>{t("locateBtn")}</button> </div> </div> </div> ))} </div> </section>

      {/* === CONSEILS === */}
      <section className={styles.tips}> <h2>{t("travelTips")}</h2> 
      <div className={styles.tipCards}> 
        <div className={styles.tip}> <FaShieldAlt size={28} color="#009688" /> 
        <h3>{t("healthSafetyTitle")}</h3> <p>{t("healthSafetyText")}</p> 
        </div> <div className={styles.tip}> <FaSun size={28} color="#ff9800" /> 
        <h3>{t("climateTitle")}</h3> <p>{t("climateText")}</p>
         </div> <div className={styles.tip}> <FaDollarSign size={28} color="#4caf50" /> 
         <h3>{t("currencyTitle")}</h3> <p>{t("currencyText")}</p> 
         </div> </div> </section>
    </div>
  );
};

export default Tourisme;
