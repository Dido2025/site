import React, { useState } from "react";
import styles from "./Accomodation.module.css";
import { FaMapMarkerAlt, FaWifi, FaParking, FaUtensils, FaSwimmer, FaDumbbell } from "react-icons/fa";

// --- Données des hébergements ---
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
    etoiles: 4,
    icone: "🏨",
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
    icone: "🏡",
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
    icone: "🏠",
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
    icone: "🏖️",
    options: ["Wi-Fi", "Parking", "Piscine", "Restaurant", "Petit-déj"],
  },
];

const Accomodation = () => {
  const [prixMax, setPrixMax] = useState(500);

  const hebergementsFiltres = accomodationsData.filter((h) => h.prix <= prixMax);

  return (
    <div className={styles.container}>
      {/* --- SIDEBAR COMPLET --- */}
      <aside className={styles.sidebar}>
        {/* --- RECHERCHER --- */}
        <div className={styles.searchBox}>
          <h3>Rechercher</h3>

          <label>Destination</label>
          <input type="text" defaultValue="Abidjan, Côte d'Ivoire" />

          <label>Arrivée</label>
          <input type="date" />

          <label>Départ</label>
          <input type="date" />

          <label>Voyageurs</label>
          <select>
            <option>1 Voyageur</option>
            <option selected>2 Voyageurs</option>
            <option>3 Voyageurs</option>
            <option>4 Voyageurs</option>
          </select>

          <button className={styles.searchBtn}>Rechercher</button>
        </div>

        {/* --- TYPES D’HÉBERGEMENT --- */}
        <div className={styles.types}>
          <h3>Types d'hébergement</h3>
          <ul>
            <li>Hôtels <span>150</span></li>
            <li>Villas <span>45</span></li>
            <li>Maisons <span>78</span></li>
            <li>Resorts <span>23</span></li>
            <li>Maisons d'hôtes <span>67</span></li>
          </ul>
        </div>

        {/* --- FILTRES --- */}
        <div className={styles.filters}>
          <h3>Filtres</h3>
          <label>Prix par nuit (€)</label>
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

          <h4>Équipements</h4>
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
        <h2>{hebergementsFiltres.length} hébergements trouvés</h2>
        <div className={styles.grid}>
          {hebergementsFiltres.map((h) => (
            <div key={h.id} className={styles.card}>
              <div className={styles.header}>
                <span className={styles.reduction}>{h.reduction}</span>
                <span className={styles.type}>{h.type}</span>
              </div>

              <div className={styles.icone}>{h.icone}</div>

              <h3>{h.nom}</h3>
              <p className={styles.location}><FaMapMarkerAlt /> {h.lieu}</p>
              <p className={styles.distance}>{h.distance}</p>

              <div className={styles.stars}>
                {"⭐".repeat(h.etoiles)} <span>{h.avis} avis</span>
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
                <span className={styles.unit}>par nuit</span>
              </div>

              <button className={styles.btn}>Réserver</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Accomodation;
