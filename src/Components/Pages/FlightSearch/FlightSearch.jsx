import React, { useState } from "react";
import styles from "./FlightSearch.module.css";
import { FaPlaneDeparture, FaFilter, FaWifi, FaUtensils } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const FlightSearch = () => {
  const { t } = useTranslation();
  // ------------------ Données simulées ------------------
  const allFlights = [
    { id: 1, company: "Air Côte d'Ivoire", rating: 4.2, depart: "08:30", arrive: "14:45", duration: "6h 15m", price: 450, type: "Direct", class: "Économique" },
    { id: 2, company: "Asky airlines", rating: 4.5, depart: "10:15", arrive: "17:30", duration: "7h 15m", price: 520, type: "1 escale", class: "Économique" },
    { id: 3, company: "Ethiopian Airlines", rating: 4.0, depart: "23:45", arrive: "12:30 +1", duration: "12h 45m", price: 380, type: "1 escale", class: "Premium Économique" },
    { id: 4, company: "Air Côte d'Ivoire", rating: 3.8, depart: "15:20", arrive: "06:35 +1", duration: "15h 15m", price: 320, type: "2 escales", class: "Affaires" },
    { id: 5, company: "Turkish Airlines", rating: 4.3, depart: "18:50", arrive: "08:25 +1", duration: "13h 35m", price: 410, type: "1 escale", class: "Économique" },
    { id: 6, company: "Brussels Airlines", rating: 4.0, depart: "06:10", arrive: "14:20", duration: "8h 10m", price: 460, type: "1 escale", class: "Première classe" },
    { id: 2, company: "Air France", rating: 4.5, depart: "10:15", arrive: "17:30", duration: "7h 15m", price: 520, type: "1 escale", class: "Économique" },
  ];

  // ------------------ États du formulaire ------------------
  const [tripType, setTripType] = useState("oneway");
  const [travelClass, setTravelClass] = useState("Économique");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [babies, setBabies] = useState(0);

  // ------------------ Pagination ------------------
  const [currentPage, setCurrentPage] = useState(1);
  const flightsPerPage = 3;
  const totalPages = Math.ceil(allFlights.length / flightsPerPage);

  const indexOfLast = currentPage * flightsPerPage;
  const indexOfFirst = indexOfLast - flightsPerPage;
  const currentFlights = allFlights.slice(indexOfFirst, indexOfLast);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) setCurrentPage(page);
  };

  return (
    <>
      {/* === HERO === */}
      <header className={styles.hero}>
        <div className={styles.overlay}>
          <h1>{t("heroTitleS")}</h1>
          <p>{t("heroText")}</p>

          <div className={styles.heroBtns}>
             <button>{t("unesco")}</button>
            <button>{t("parks")}</button>
            <button>{t("beaches")}</button>
          </div>
        </div>
      </header>

      {/* === MAIN PAGE === */}
      <div className={styles.container}>
        {/* ==================== SIDEBAR ==================== */}
        <aside className={styles.sidebar}>
          <h2 className={styles.title}>
            <FaPlaneDeparture className={styles.icon} /> {t("searchTitle")}
          </h2>

          {/* === Type de vol === */}
          <div className={styles.tripType}>
            <label>
              <input
                type="radio"
                name="tripType"
                value="oneway"
                checked={tripType === "oneway"}
                onChange={(e) => setTripType(e.target.value)}
              />
              {t("oneWay")}
            </label>
            <label>
              <input
                type="radio"
                name="tripType"
                value="roundtrip"
                checked={tripType === "roundtrip"}
                onChange={(e) => setTripType(e.target.value)}
              />
              {t("roundTrip")}
            </label>
          </div>

          {/* === Départ / Destination === */}
          <div className={styles.formGroup}>
            <label>{t("depart")}</label>
            <input type="text" placeholder="Abidjan (ABJ)" />
          </div>

          <div className={styles.formGroup}>
            <label>{t("destination")}</label>
            <input type="text" placeholder="Paris (CDG)" />
          </div>

          {/* === Dates === */}
          <div className={styles.row}>
            <div className={styles.formGroup}>
              <label>{t("departDate")}</label>
              <input type="date" />
            </div>
            <div className={styles.formGroup}>
              <label>{t("returnDate")}</label>
              <input type="date" disabled={tripType === "oneway"} />
            </div>
          </div>

          {/* === Classe de vol === */}
          <div className={styles.formGroup}>
            <label>{t("class")}</label>
            <select
              value={travelClass}
              onChange={(e) => setTravelClass(e.target.value)}
            >
              <option>Économique</option>
              <option>Premium Économique</option>
              <option>Affaires</option>
              <option>Première classe</option>
            </select>
          </div>

          {/* === Passagers === */}
          <div className={styles.passengerGroup}>
            <div>
              <label>{t("adults")}</label>
              <select
                value={adults}
                onChange={(e) => setAdults(Number(e.target.value))}
              >
                {[...Array(6)].map((_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>{t("children")}</label>
              <select
                value={children}
                onChange={(e) => setChildren(Number(e.target.value))}
              >
                {[...Array(6)].map((_, i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label>{t("babies")}</label>
              <select
                value={babies}
                onChange={(e) => setBabies(Number(e.target.value))}
              >
                {[...Array(4)].map((_, i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <button className={styles.searchBtn}>{t("searchFlights")}</button>

          {/* === Filtres === */}
           <div className={styles.filters}>
            <h3>
              <FaFilter /> {t("filters")}
            </h3>
            <label>
              <input type="checkbox" /> {t("direct")}
            </label>
            <label>
              <input type="checkbox" /> {t("wifi")}
            </label>
            <label>
              <input type="checkbox" /> {t("meal")}
            </label>
          </div>

          {/* === Destinations populaires === */}
  <div className={styles.popular}>
            <h3>{t("popular")}</h3>
            <ul>
              <li>
                <a href="#">Paris</a>
                <span>{t("from")} 450€</span>
              </li>
              <li>
                <a href="#">Londres</a>
                <span>{t("from")} 520€</span>
              </li>
              <li>
                <a href="#">New York</a>
                <span>{t("from")} 780€</span>
              </li>
              <li>
                <a href="#">Casablanca</a>
                <span>{t("from")} 280€</span>
              </li>
            </ul>
          </div>
        </aside>

        {/* ==================== RESULTATS ==================== */}
       <section className={styles.results}>
          <h2>{t("results")}</h2>

          {currentFlights.map((flight) => (
            <div key={flight.id} className={styles.flightCard}>
              <div className={styles.flightInfo}>
                <h3>{flight.company}</h3>
                <p>⭐ {flight.rating}</p>
              </div>
              <div className={styles.details}>
                <div>
                  <strong>{flight.depart}</strong> <span>ABJ</span>
                </div>
                <div>
                  <span>{flight.duration}</span>
                  <span className={styles.stop}>{flight.type}</span>
                </div>
                <div>
                  <strong>{flight.arrive}</strong> <span>CDG</span>
                </div>
              </div>
              <div className={styles.features}>
                <FaWifi /> <FaUtensils /> <span>{flight.class}</span>
              </div>
              <div className={styles.price}>
                <h3>{flight.price}€</h3>
                <button>{t("book")}</button>
              </div>
            </div>
          ))}

          {/* ==================== PAGINATION ==================== */}
         <div className={styles.pagination}>
            <button
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              {t("previous")}
            </button>
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => handlePageChange(index + 1)}
                className={currentPage === index + 1 ? styles.activePage : ""}
              >
                {index + 1}
              </button>
            ))}
            <button
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === totalPages}
            >
              {t("next")}
            </button>
          </div>
        </section>
      </div>
    </>
  );
};

export default FlightSearch;
