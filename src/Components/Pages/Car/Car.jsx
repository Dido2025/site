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
import { useTranslation } from "react-i18next";

const carsData = [
  { id: 1, type: "SUV", marque: "Toyota RAV4", image: suv, lieu: "Abidjan, Côte d’Ivoire", carburant: "Essence", sieges: 5, prix: 65, ancienPrix: 80, reduction: "-19%" },
  { id: 2, type: "Berline", marque: "Mercedes Classe C", image: berline, lieu: "Abidjan Plateau", carburant: "Diesel", sieges: 5, prix: 120, ancienPrix: 150, reduction: "-20%" },
  { id: 3, type: "4x4", marque: "Range Rover Evoque", image: quatrexquatre, lieu: "Cocody, Abidjan", carburant: "Essence", sieges: 5, prix: 180, ancienPrix: 200, reduction: "-10%" },
  { id: 4, type: "Citadine", marque: "Hyundai i10", image: citadine, lieu: "Treichville, Abidjan", carburant: "Essence", sieges: 4, prix: 45, ancienPrix: 55, reduction: "-18%" },
  { id: 5, type: "Pickup", marque: "Ford Ranger", image: pickup, lieu: "Yopougon, Abidjan", carburant: "Diesel", sieges: 5, prix: 90, ancienPrix: 110, reduction: "-18%" },
  { id: 6, type: "Utilitaire", marque: "2025 Peugeot 408 GT", image: utilitaire, lieu: "Marcory, Abidjan", carburant: "Diesel", sieges: 3, prix: 75, ancienPrix: 95, reduction: "-21%" },
  { id: 7, type: "Cabriolet", marque: "BMW M5", image: cabriolet, lieu: "Riviera, Abidjan", carburant: "Essence", sieges: 2, prix: 200, ancienPrix: 240, reduction: "-17%" },
  { id: 8, type: "Berline", marque: "Chevrolet Onix Sedan", image: sport, lieu: "Zone 4, Abidjan", carburant: "Essence", sieges: 2, prix: 350, ancienPrix: 400, reduction: "-12%" },
  { id: 9, type: "Berline", marque: "Audi", image: van, lieu: "Port-Bouët, Abidjan", carburant: "Diesel", sieges: 8, prix: 150, ancienPrix: 170, reduction: "-12%" },
  { id: 10, type: "Mini", marque: "Suzuki", image: mini, lieu: "Angré, Abidjan", carburant: "Essence", sieges: 4, prix: 80, ancienPrix: 100, reduction: "-20%" },
];

const Car = () => {
  const { t } = useTranslation();
  const [prixMax, setPrixMax] = useState(400);
  const voituresFiltrees = carsData.filter((v) => v.prix <= prixMax);

  return (
    <div className={styles.page}>
      {/* === HERO HEADER === */}
    <header className={styles.hero}>
        <div className={styles.overlay}>
          <h1>{t("carTitleS")}</h1>
          <p>{t("carSubtitle")}</p>
          <div className={styles.heroBtns}>
            <button>{t("luxuryCars")}</button>
            <button>{t("suvCars")}</button>
            <button>{t("economyCars")}</button>
          </div>
        </div>
      </header>
      {/* === CONTENU PRINCIPAL === */}
      <div className={styles.container}>
        {/* --- SIDEBAR --- */}
        <aside className={styles.sidebar}>
          <div className={styles.searchBox}>
            <h3>{t("searchTitle")}</h3>

            <label>{t("pickupLocation")}</label>
            <input type="text" defaultValue="Abidjan, Côte d’Ivoire" />

            <label>{t("startDate")}</label>
            <input type="date" />

            <label>{t("endDate")}</label>
            <input type="date" />

            <label>{t("drivers")}</label>
            <select defaultValue="2 conducteurs">
              <option>{t("oneDriver")}</option>
              <option>{t("twoDrivers")}</option>
              <option>{t("threeDrivers")}</option>
            </select>

            <button className={styles.searchBtn}>{t("searchBtn")}</button>
          </div>

          <div className={styles.types}>
            <h3>{t("vehicleTypes")}</h3>
            <ul>
              <li>SUV <span>25</span></li>
              <li>{t("sedans")} <span>40</span></li>
              <li>{t("cityCars")} <span>33</span></li>
              <li>4x4 <span>15</span></li>
              <li>{t("utility")} <span>12</span></li>
            </ul>
          </div>

          <div className={styles.filters}>
            {/*<h3>{t("filters")}</h3>
             <label>{t("pricePerDay")}</label>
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
            </div> */}
          </div>
        </aside>

        {/* --- LISTE DES VOITURES --- */}
<main className={styles.list}>
          <h2>{voituresFiltrees.length} {t("carsAvailable")}</h2>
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
                    <img src={seatIcon} alt="sièges" className={styles.iconSmall} /> {v.sieges} {t("seats")}
                  </span>
                </div>
                 {/* --- Prix  
                <div className={styles.prix}>
                  <span className={styles.ancienPrix}>{v.ancienPrix}€</span>
                  <span className={styles.nouveauPrix}>{v.prix}€</span>
                  <span className={styles.unit}>/ {t("perDay")}</span>
                </div>
                --- */}
                

                <button className={styles.btn}>{t("rentNow")}</button>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Car;
