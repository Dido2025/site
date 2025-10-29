import React, { useState } from "react";
import styles from "./Accomodation.module.css";
import {
  FaMapMarkerAlt,
  FaWifi,
  FaParking,
  FaUtensils,
  FaSwimmer,
  FaDumbbell,
} from "react-icons/fa";

// === IMPORTS D’IMAGES ===
import hotel1 from "../../../Assets/hotel1.jpg";
import hotel2 from "../../../Assets/hotel2.jpg";
import hotel3 from "../../../Assets/hotel3.jpg";
import hotel4 from "../../../Assets/hotel4.jpg";
import hotel5 from "../../../Assets/hotel5.jpg";
import hotel6 from "../../../Assets/hotel6.jpg";
import hotel7 from "../../../Assets/hotel7.jpg";
import hotel8 from "../../../Assets/hotel8.jpg";
import hotel9 from "../../../Assets/hotel9.jpg";
import hotel10 from "../../../Assets/hotel10.jpg";
import { useTranslation } from "react-i18next";

// === DONNÉES DES HÉBERGEMENTS ===
const accomodationsData = [
  {
    id: 1,
    type: "Hôtel de luxe",
    nom: "Hôtel Ivoire InterContinental",
    lieu: "Cocody, Abidjan",
    distance: "2.5 km du centre-ville",
    prix: 180,
    ancienPrix: 220,
    reduction: "-18%",
    avis: 1250,
    etoiles: 5,
    image: hotel1,
    options: ["Wi-Fi", "Parking", "Piscine", "Gym", "Restaurant"],
  },
  {
    id: 2,
    type: "Villa privée",
    nom: "Villa Bella Vista",
    lieu: "Riviera Golf, Abidjan",
    distance: "5.2 km du centre-ville",
    prix: 320,
    ancienPrix: 380,
    reduction: "-16%",
    avis: 89,
    etoiles: 4,
    image: hotel2,
    options: ["Wi-Fi", "Parking", "Piscine", "Gym"],
  },
  {
    id: 3,
    type: "Maison d'hôtes",
    nom: "Maison d’Hôtes Akwaba",
    lieu: "Plateau, Abidjan",
    distance: "0.8 km du centre-ville",
    prix: 85,
    ancienPrix: 100,
    reduction: "-15%",
    avis: 342,
    etoiles: 4,
    image: hotel3,
    options: ["Wi-Fi", "Petit-déj", "Restaurant"],
  },
  {
    id: 4,
    type: "Resort",
    nom: "Resort Assinie Paradise",
    lieu: "Assinie, Grand-Bassam",
    distance: "45 km d’Abidjan",
    prix: 250,
    ancienPrix: 300,
    reduction: "-17%",
    avis: 567,
    etoiles: 4,
    image: hotel4,
    options: ["Wi-Fi", "Parking", "Piscine", "Restaurant", "Petit-déj"],
  },
  {
    id: 5,
    type: "Hôtel boutique",
    nom: "Le Prestige Hôtel",
    lieu: "Cotonou, Bénin",
    distance: "3.2 km du centre",
    prix: 140,
    ancienPrix: 170,
    reduction: "-18%",
    avis: 412,
    etoiles: 4,
    image: hotel5,
    options: ["Wi-Fi", "Parking", "Restaurant"],
  },
  {
    id: 6,
    type: "Maison de charme",
    nom: "Résidence Kora",
    lieu: "Lomé, Togo",
    distance: "1.4 km du centre",
    prix: 110,
    ancienPrix: 135,
    reduction: "-19%",
    avis: 298,
    etoiles: 4,
    image: hotel6,
    options: ["Wi-Fi", "Parking", "Petit-déj"],
  },
  {
    id: 7,
    type: "Eco-lodge",
    nom: "Savanes Lodge",
    lieu: "Kara, Togo",
    distance: "2 km du centre",
    prix: 95,
    ancienPrix: 115,
    reduction: "-17%",
    avis: 221,
    etoiles: 3,
    image: hotel7,
    options: ["Wi-Fi", "Restaurant", "Petit-déj"],
  },
  {
    id: 8,
    type: "Resort côtier",
    nom: "Lagune Beach Resort",
    lieu: "Grand-Popo, Bénin",
    distance: "12 km de Cotonou",
    prix: 210,
    ancienPrix: 260,
    reduction: "-19%",
    avis: 678,
    etoiles: 4,
    image: hotel8,
    options: ["Wi-Fi", "Piscine", "Restaurant"],
  },
  {
    id: 9,
    type: "Auberge urbaine",
    nom: "City Inn Ouaga",
    lieu: "Ouagadougou, Burkina Faso",
    distance: "1.8 km du centre",
    prix: 90,
    ancienPrix: 110,
    reduction: "-18%",
    avis: 154,
    etoiles: 3,
    image: hotel9,
    options: ["Wi-Fi", "Parking"],
  },
  {
    id: 10,
    type: "Hôtel business",
    nom: "Niamey Palace Hotel",
    lieu: "Niamey, Niger",
    distance: "0.9 km du centre",
    prix: 170,
    ancienPrix: 200,
    reduction: "-15%",
    avis: 331,
    etoiles: 4,
    image: hotel10,
    options: ["Wi-Fi", "Parking", "Restaurant", "Gym"],
  },
];

const Accomodation = () => {
  const { t } = useTranslation();
  const [prixMax, setPrixMax] = useState(500);
  const hebergementsFiltres = accomodationsData.filter((h) => h.prix <= prixMax);

  return (
    <div className={styles.page}>
      {/* === HERO HEADER === */}
      <header className={styles.hero}>
        <div className={styles.overlay}>
          <h1>{t("accommodationTitleS")}</h1>
          <p>{t("accommodationSubtitle")}</p>
          <div className={styles.heroBtns}>
            <button>{t("unescoSites")}</button>
            <button>{t("nationalParks")}</button>
            <button>{t("paradiseBeaches")}</button>
          </div>
        </div>
      </header>

      {/* === CONTENU PRINCIPAL === */}
      <div className={styles.container}>
        {/* --- SIDEBAR --- */}
       <aside className={styles.sidebar}>
          <div className={styles.searchBox}>
            <h3>{t("searchTitle")}</h3>

            <label>{t("destination")}</label>
            <input type="text" defaultValue="Abidjan, Côte d'Ivoire" />

            <label>{t("arrival")}</label>
            <input type="date" />

            <label>{t("departure")}</label>
            <input type="date" />

            <label>{t("travelers")}</label>
            <select defaultValue="2 Voyageurs">
              <option>{t("oneTraveler")}</option>
              <option>{t("twoTravelers")}</option>
              <option>{t("threeTravelers")}</option>
              <option>{t("fourTravelers")}</option>
            </select>

            <button className={styles.searchBtn}>{t("searchBtn")}</button>
          </div>

          <div className={styles.types}>
            <h3>{t("accommodationTypes")}</h3>
            <ul>
              <li>{t("hotels")} <span>150</span></li>
              <li>{t("villas")} <span>45</span></li>
              <li>{t("houses")} <span>78</span></li>
              <li>{t("resorts")} <span>23</span></li>
              <li>{t("guestHouses")} <span>67</span></li>
            </ul>
          </div>

          <div className={styles.filters}>
            <h3>{t("filters")}</h3>
            <label>{t("pricePerNight")}</label>
            <input
              type="range"
              min="0"
              max="500"
              value={prixMax}
              onChange={(e) => setPrixMax(e.target.value)}
            />
            <div className={styles.rangeValues}>
              <span>0€</span>
              <span>500€</span>
            </div>

            <h4>{t("amenities")}</h4>
            <div className={styles.options}>
              <label><input type="checkbox" /> Wi-Fi</label>
              <label><input type="checkbox" /> Parking</label>
              <label><input type="checkbox" /> Piscine</label>
              <label><input type="checkbox" /> Salle de sport</label>
              <label><input type="checkbox" /> Restaurant</label>
              <label><input type="checkbox" /> Petit-déjeuner</label>
            </div>
          </div>
        </aside>

        {/* --- LISTE DES HÉBERGEMENTS --- */}
          <main className={styles.list}>
          <h2>{hebergementsFiltres.length} {t("foundAccommodations")}</h2>
          <div className={styles.grid}>
            {hebergementsFiltres.map((h) => (
              <div key={h.id} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <img src={h.image} alt={h.nom} className={styles.image} />
                  <span className={styles.reduction}>{h.reduction}</span>
                  <span className={styles.type}>{h.type}</span>
                </div>

                <h3>{h.nom}</h3>
                <p className={styles.location}><FaMapMarkerAlt /> {h.lieu}</p>
                <p className={styles.distance}>{h.distance}</p>

                <div className={styles.stars}>
                  {"⭐".repeat(h.etoiles)} <span>{h.avis} {t("reviews")}</span>
                </div>

                <div className={styles.optionsList}>
                  {h.options.includes("Wi-Fi") && <FaWifi />}
                  {h.options.includes("Parking") && <FaParking />}
                  {h.options.includes("Piscine") && <FaSwimmer />}
                  {h.options.includes("Gym") && <FaDumbbell />}
                  {h.options.includes("Restaurant") && <FaUtensils />}
                </div>

                <div className={styles.prix}>
                  <span className={styles.ancienPrix}>{h.ancienPrix}€</span>
                  <span className={styles.nouveauPrix}>{h.prix}€</span>
                  <span className={styles.unit}>{t("perNight")}</span>
                </div>

                <button className={styles.btn}>{t("bookBtn")}</button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Accomodation;
