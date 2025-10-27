import React, { useState } from "react";
import styles from "./Car.module.css";

import suv from "../../../Assets/car1.jpg";
import berline from "../../../Assets/car2.jpg";
import quatrexquatre from "../../../Assets/car3.jpg";
import citadine from "../../../Assets/car4.jpg";
import pickup from "../../../Assets/car5.jpg";
import utilitaire from "../../../Assets/car6.jpg";
import cabriolet from "../../../Assets/car7.jpg";
import sport from "../../../Assets/car8.jpg";
import van from "../../../Assets/car9.jpg";
import mini from "../../../Assets/car10.jpg";

import locationIcon from "../../../Assets/car11.jpg";
import gasIcon from "../../../Assets/car12.jpg";
import seatIcon from "../../../Assets/car13.jpg";

const carsData = [
  { id: 1, type: "SUV", marque: "Toyota RAV4", image: suv, lieu: "Abidjan, Côte d’Ivoire", carburant: "Essence", sieges: 5, prix: 65, ancienPrix: 80, reduction: "-19%" },
  { id: 2, type: "Berline", marque: "Mercedes Classe C", image: berline, lieu: "Abidjan Plateau", carburant: "Diesel", sieges: 5, prix: 120, ancienPrix: 150, reduction: "-20%" },
  { id: 3, type: "4x4", marque: "Range Rover Evoque", image: quatrexquatre, lieu: "Cocody, Abidjan", carburant: "Essence", sieges: 5, prix: 180, ancienPrix: 200, reduction: "-10%" },
  { id: 4, type: "Citadine", marque: "Hyundai i10", image: citadine, lieu: "Treichville, Abidjan", carburant: "Essence", sieges: 4, prix: 45, ancienPrix: 55, reduction: "-18%" },
  { id: 5, type: "Pickup", marque: "Ford Ranger", image: pickup, lieu: "Yopougon, Abidjan", carburant: "Diesel", sieges: 5, prix: 90, ancienPrix: 110, reduction: "-18%" },
  { id: 6, type: "Utilitaire", marque: "Peugeot Boxer", image: utilitaire, lieu: "Marcory, Abidjan", carburant: "Diesel", sieges: 3, prix: 75, ancienPrix: 95, reduction: "-21%" },
  { id: 7, type: "Cabriolet", marque: "BMW Z4", image: cabriolet, lieu: "Riviera, Abidjan", carburant: "Essence", sieges: 2, prix: 200, ancienPrix: 240, reduction: "-17%" },
  { id: 8, type: "Sport", marque: "Porsche 911", image: sport, lieu: "Zone 4, Abidjan", carburant: "Essence", sieges: 2, prix: 350, ancienPrix: 400, reduction: "-12%" },
  { id: 9, type: "Van", marque: "Mercedes Vito", image: van, lieu: "Port-Bouët, Abidjan", carburant: "Diesel", sieges: 8, prix: 150, ancienPrix: 170, reduction: "-12%" },
  { id: 10, type: "Mini", marque: "Mini Cooper", image: mini, lieu: "Angré, Abidjan", carburant: "Essence", sieges: 4, prix: 80, ancienPrix: 100, reduction: "-20%" },
];

const Car = () => {
  const [prixMax, setPrixMax] = useState(400);
  const voituresFiltrees = carsData.filter((v) => v.prix <= prixMax);

  return (
    <div className={styles.page}>
      {/* === HERO HEADER === */}
      <header className={styles.hero}>
        <div className={styles.overlay}>
          <h1>Louez votre voiture en Afrique de l’Ouest</h1>
          <p>Voyagez librement à travers le Togo, le Bénin, la Côte d’Ivoire et plus encore.</p>
          <div className={styles.heroBtns}>
            <button>Voitures de luxe</button>
            <button>4x4 et SUV</button>
            <button>Économiques</button>
          </div>
        </div>
      </header>

      {/* === CONTENU PRINCIPAL === */}
      <div className={styles.container}>
        {/* --- SIDEBAR --- */}
        <aside className={styles.sidebar}>
          <div className={styles.searchBox}>
            <h3>Rechercher</h3>

            <label>Lieu de retrait</label>
            <input type="text" defaultValue="Abidjan, Côte d’Ivoire" />

            <label>Date de départ</label>
            <input type="date" />

            <label>Date de retour</label>
            <input type="date" />

            <label>Conducteurs</label>
            <select defaultValue="2 conducteurs">
              <option>1 conducteur</option>
              <option>2 conducteurs</option>
              <option>3 conducteurs</option>
            </select>

            <button className={styles.searchBtn}>Rechercher</button>
          </div>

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

          <div className={styles.filters}>
            <h3>Filtres</h3>
            <label>Prix par jour (€)</label>
            <input
              type="range"
              min="0"
              max="400"
              value={prixMax}
              onChange={(e) => setPrixMax(e.target.value)}
            />
            <div className={styles.rangeValues}>
              <span>0€</span>
              <span>400€</span>
            </div>
          </div>
        </aside>

        {/* --- LISTE DES VOITURES --- */}
        <main className={styles.list}>
          <h2>{voituresFiltrees.length} voitures disponibles</h2>
          <div className={styles.grid}>
            {voituresFiltrees.map((v) => (
              <div key={v.id} className={styles.card}>
                <div className={styles.header}>
                  <span className={styles.reduction}>{v.reduction}</span>
                  <span className={styles.type}>{v.type}</span>
                </div>

                <img src={v.image} alt={v.marque} className={styles.carImage} />

                <h3>{v.marque}</h3>
                <p className={styles.location}>
                  <img src={locationIcon} alt="location" className={styles.iconSmall} />
                  {v.lieu}
                </p>

                <div className={styles.details}>
                  <span>
                    <img src={gasIcon} alt="carburant" className={styles.iconSmall} /> {v.carburant}
                  </span>
                  <span>
                    <img src={seatIcon} alt="sièges" className={styles.iconSmall} /> {v.sieges} sièges
                  </span>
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
    </div>
  );
};

export default Car;
