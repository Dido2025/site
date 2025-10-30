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
import hotel1 from "../../../Assets/hotel2février.jpg";
import hotel2 from "../../../Assets/hotel-sarakawa.jpg";
import hotel3 from "../../../Assets/hotel-concorde.jpg";
import hotel4 from "../../../Assets/hotel-onomo.jpg";
import hotel5 from "../../../Assets/hotelbenin1.jpg";
import hotel6 from "../../../Assets/hotelbenin2.jpg";
import hotel7 from "../../../Assets/hotelivoire1.jpg";
import hotel8 from "../../../Assets/hotelivoire2.jpg";
import hotel9 from "../../../Assets/hotelbf1.jpg";
import hotel10 from "../../../Assets/hotelbf2.jpg";
import hotel11 from "../../../Assets/hotelniger1.jpg";
import hotel12 from "../../../Assets/hotelniger2.jpg";
import { useTranslation } from "react-i18next";

// === DONNÉES DES HÉBERGEMENTS ===
const accomodationsData = [
  {
    id: 1,
    type: "Hôtel de luxe",
    nom: "Hôtel 2 Février",
    lieu: "Lomé, Togo",
    distance: "1 km du centre-ville",
    prix: 200,
    ancienPrix: 250,
    reduction: "-20%",
    avis: 1280,
    etoiles: 5,
    image: hotel1,
    options: ["Wi-Fi", "Piscine", "Restaurant", "Spa", "Salle de conférence"]
  },
  {
    id: 2,
    type: "Hôtel business",
    nom: "Hôtel Sarakawa",
    lieu: "Lomé, Togo",
    distance: "2.5 km du centre",
    prix: 150,
    ancienPrix: 180,
    reduction: "-17%",
    avis: 765,
    etoiles: 4,
    image: hotel2,
    options: ["Wi-Fi", "Piscine", "Parking", "Restaurant", "Vue mer"]
  },
  {
    id: 3,
    type: "Hôtel moderne",
    nom: "Hotel Sancta Maria ",
    lieu: "Lomé, Togo",
    distance: "1.8 km du centre",
    prix: 130,
    ancienPrix: 160,
    reduction: "-19%",
    avis: 412,
    etoiles: 4,
    image: hotel3,
    options: ["Wi-Fi", "Parking", "Piscine", "Petit-déj"]
  },
  {
    id: 4,
    type: "Hôtel urbain",
    nom: "Onomo Hôtel Lomé",
    lieu: "Lomé, Togo",
    distance: "0.9 km du centre",
    prix: 110,
    ancienPrix: 130,
    reduction: "-15%",
    avis: 510,
    etoiles: 3,
    image: hotel4,
    options: ["Wi-Fi", "Piscine", "Restaurant", "Parking"]
  },
  {
    id: 5,
    type: "Hôtel de luxe",
    nom: "Bénin Royal Hotel",
    lieu: "Cotonou, Bénin",
    distance: "2 km du centre",
    prix: 180,
    ancienPrix: 210,
    reduction: "-14%",
    avis: 830,
    etoiles: 4,
    image: hotel5,
    options: ["Wi-Fi", "Piscine", "Gym", "Restaurant", "Salle de réunion"]
  },
  {
    id: 6,
    type: "Hôtel business",
    nom: "Golden Tulip Le Diplomate",
    lieu: "Cotonou, Bénin",
    distance: "1.5 km du centre",
    prix: 195,
    ancienPrix: 230,
    reduction: "-15%",
    avis: 950,
    etoiles: 5,
    image: hotel6,
    options: ["Wi-Fi", "Piscine", "Restaurant", "Spa", "Salle de conférence"]
  },
  {
    id: 7,
    type: "Hôtel de prestige",
    nom: "Sofitel Abidjan Hôtel Ivoire",
    lieu: "Cocody, Abidjan (Côte d'Ivoire)",
    distance: "3 km du Plateau",
    prix: 250,
    ancienPrix: 310,
    reduction: "-19%",
    avis: 1740,
    etoiles: 5,
    image: hotel7,
    options: ["Wi-Fi", "Piscine", "Spa", "Restaurant", "Vue lagune"]
  },
  {
    id: 8,
    type: "Hôtel urbain",
    nom: "Golf Hôtel",
    lieu: "Abidjan, Côte d'Ivoire",
    distance: "4 km du Plateau",
    prix: 180,
    ancienPrix: 210,
    reduction: "-14%",
    avis: 640,
    etoiles: 4,
    image: hotel8,
    options: ["Wi-Fi", "Piscine", "Restaurant", "Gym"]
  },
  {
    id: 9,
    type: "Hôtel moderne",
    nom: "Bravia Hotel Ouagadougou",
    lieu: "Ouagadougou, Burkina Faso",
    distance: "1 km du centre",
    prix: 160,
    ancienPrix: 190,
    reduction: "-16%",
    avis: 560,
    etoiles: 4,
    image: hotel9,
    options: ["Wi-Fi", "Piscine", "Restaurant", "Salle de conférence"]
  },
  {
    id: 10,
    type: "Hôtel de luxe",
    nom: "Sofitel (Silmandé Mercure)",
    lieu: "Ouagadougou, Burkina Faso",
    distance: "3 km du centre",
    prix: 190,
    ancienPrix: 230,
    reduction: "-17%",
    avis: 720,
    etoiles: 5,
    image: hotel10,
    options: ["Wi-Fi", "Piscine", "Spa", "Restaurant"]
  },
  {
    id: 11,
    type: "Hôtel business",
    nom: "Bravia Hotel Niamey",
    lieu: "Niamey, Niger",
    distance: "1.2 km du centre",
    prix: 170,
    ancienPrix: 200,
    reduction: "-15%",
    avis: 630,
    etoiles: 4,
    image: hotel11,
    options: ["Wi-Fi", "Piscine", "Restaurant", "Gym"]
  },
  {
    id: 12,
    type: "Hôtel de prestige",
    nom: "Soluxe Hotel Niamey",
    lieu: "Niamey, Niger",
    distance: "0.9 km du centre",
    prix: 210,
    ancienPrix: 250,
    reduction: "-16%",
    avis: 480,
    etoiles: 5,
    image: hotel12,
    options: ["Wi-Fi", "Piscine", "Restaurant", "Spa", "Parking"]
  }


  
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
            {/*<label>{t("pricePerNight")}</label>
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
            </div> */}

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
                 {/* === prix ===
                <div className={styles.prix}>
                  <span className={styles.ancienPrix}>{h.ancienPrix}€</span>
                  <span className={styles.nouveauPrix}>{h.prix}€</span>
                  <span className={styles.unit}>{t("perNight")}</span>
                </div>
                   */}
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
