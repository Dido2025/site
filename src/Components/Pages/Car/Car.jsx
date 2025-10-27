import React, { useState } from "react";
import styles from "./Car.module.css";
import {
  FaMapMarkerAlt,
  FaCarSide,
  FaGasPump,
  FaUserFriends,
  FaSnowflake,
  FaBluetooth,
} from "react-icons/fa";

const carsData = [
  {
    id: 1,
    type: "SUV",
    marque: "Toyota RAV4",
    lieu: "Abidjan, Côte d’Ivoire",
    carburant: "Essence",
    sieges: 5,
    prix: 65,
    ancienPrix: 80,
    reduction: "-19%",
    options: ["Climatisation", "Bluetooth"],
  },
  {
    id: 2,
    type: "Berline",
    marque: "Mercedes Classe C",
    lieu: "Abidjan Plateau",
    carburant: "Diesel",
    sieges: 5,
    prix: 120,
    ancienPrix: 150,
    reduction: "-20%",
    options: ["Climatisation", "Bluetooth"],
  },
  {
    id: 3,
    type: "4x4",
    marque: "Range Rover Evoque",
    lieu: "Cocody, Abidjan",
    carburant: "Essence",
    sieges: 5,
    prix: 180,
    ancienPrix: 200,
    reduction: "-10%",
    options: ["Climatisation", "Bluetooth"],
  },
  {
    id: 4,
    type: "Citadine",
    marque: "Hyundai i10",
    lieu: "Treichville, Abidjan",
    carburant: "Essence",
    sieges: 4,
    prix: 45,
    ancienPrix: 55,
    reduction: "-18%",
    options: ["Climatisation"],
  },
];

const Car = () => {
  const [prixMax, setPrixMax] = useState(200);

  const voituresFiltrees = carsData.filter((v) => v.prix <= prixMax);

  return (
    <div className={styles.container}>
      {/* --- SIDEBAR --- */}
      <aside className={styles.sidebar}>
        {/* --- RECHERCHE --- */}
        <div className={styles.searchBox}>
          <h3>Rechercher</h3>

          <label>Lieu de retrait</label>
          <input type="text" defaultValue="Abidjan, Côte d’Ivoire" />

          <label>Date de départ</label>
          <input type="date" />

          <label>Date de retour</label>
          <input type="date" />

          <label>Conducteurs</label>
          <select>
            <option>1 conducteur</option>
            <option selected>2 conducteurs</option>
            <option>3 conducteurs</option>
          </select>

          <button className={styles.searchBtn}>Rechercher</button>
        </div>

        {/* --- TYPES DE VÉHICULES --- */}
        <div className={styles.types}>
          <h3>Types de véhicules</h3>
          <ul>
            <li>SUV <span>25</span></li>
            <li>Berlines <span>40</span></li>
            <li>Citadines <span>33</span></li>
            <li>4x4 <span>15</span></li>
            <li>Utilitaires <span>12</span></li>
          </ul>
        </div>

        {/* --- FILTRES --- */}
        <div className={styles.filters}>
          <h3>Filtres</h3>
          <label>Prix par jour (€)</label>
          <input
            type="range"
            min="0"
            max="200"
            value={prixMax}
            onChange={(e) => setPrixMax(e.target.value)}
          />
          <div className={styles.rangeValues}>
            <span>0€</span>
            <span>200€</span>
          </div>

          <h4>Équipements</h4>
          <div className={styles.options}>
            <label><input type="checkbox" /> Climatisation</label>
            <label><input type="checkbox" /> Bluetooth</label>
            <label><input type="checkbox" /> GPS</label>
            <label><input type="checkbox" /> Siège enfant</label>
            <label><input type="checkbox" /> Transmission automatique</label>
          </div>
        </div>
      </aside>

      {/* --- CONTENU PRINCIPAL --- */}
      <main className={styles.list}>
        <h2>{voituresFiltrees.length} voitures disponibles</h2>
        <div className={styles.grid}>
          {voituresFiltrees.map((v) => (
            <div key={v.id} className={styles.card}>
              <div className={styles.header}>
                <span className={styles.reduction}>{v.reduction}</span>
                <span className={styles.type}>{v.type}</span>
              </div>

              <div className={styles.icon}>
                <FaCarSide />
              </div>

              <h3>{v.marque}</h3>
              <p className={styles.location}><FaMapMarkerAlt /> {v.lieu}</p>

              <div className={styles.details}>
                <span><FaGasPump /> {v.carburant}</span>
                <span><FaUserFriends /> {v.sieges} sièges</span>
              </div>

              <div className={styles.optionsList}>
                {v.options.includes("Climatisation") && <FaSnowflake />}
                {v.options.includes("Bluetooth") && <FaBluetooth />}
              </div>

              <div className={styles.prix}>
                <span className={styles.ancienPrix}>{v.ancienPrix}€</span>
                <span className={styles.nouveauPrix}>{v.prix}€</span>
                <span className={styles.unit}>/ jour</span>
              </div>

              <button className={styles.btn}>Louer maintenant</button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Car;
