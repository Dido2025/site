import React, { useState } from "react";
import styles from "./MesReservations.module.css";
import { useTranslation } from "react-i18next";
import img1 from "../../../Assets/azalaihotel.jpeg";
import img2 from "../../../Assets/reservation_de_vol2.jpg";
import img3 from "../../../Assets/Site_Amazone.jpg";
import img4 from "../../../Assets/car1.jpg";


const MesReservations = () => {
  const { t } = useTranslation();
  const [filtre, setFiltre] = useState("toutes");

  const reservations = [
    {
      id: 1,
      image: img1,
      titre: "AZALAI Hôtel",
      lieu: "Lomé, Togo",
      reference: "AKW-H001",
      dateDebut: "15/03/2024",
      dateFin: "20/03/2024",
      prix: "750 000 CFA",
      statut: "confirmed",
      type: "hébergement",
    },
    
    {
      id: 2,
      image: img2,
      titre: "Vol Turquie - Benin",
      lieu: "Cotonou, Benin",
      reference: "AKW-V002",
      dateDebut: "10/04/2024",
      prix: "420 000 CFA",
      statut: "pending",
      type: "vol",
    },
    {
      id: 3,
      image: img3,
      titre: "Circuit Découverte du Bénin",
      lieu: "Cotonou, Benin",
      reference: "AKW-C003",
      dateDebut: "05/05/2024",
      dateFin: "12/05/2024",
      prix: "1 250 000 CFA",
      statut: "confirmed",
      type: "circuit",
    },
    {
      id: 4,
      image: img4,
      titre: "Emplacement Toyota Camry",
      lieu: "Cotonou, Benin",
      reference: "AKW-L004",
      dateDebut: "25/03/2024",
      dateFin: "30/03/2024",
      prix: "180 000 CFA",
      statut: "cancelled",
      type: "location",
    },
  ];

  const filtreReservations =
    filtre === "toutes"
      ? reservations
      : reservations.filter((r) => r.statut === filtre);

  return (
    <div className={styles.container}>
     <h2 className={styles.title}>{t("reservations.title")}</h2>
<p className={styles.subtitle}>{t("reservations.subtitle")}</p>


      {/* Filtres */}
      <div className={styles.filters}>
  {["toutes", "confirmed", "pending", "cancelled"].map((type) => (
    <button
      key={type}
      className={`${styles.filterBtn} ${filtre === type ? styles.active : ""}`}
      onClick={() => setFiltre(type)}
    >
      {type === "toutes"
        ? `${t("reservations.filters.all")} (${reservations.length})`
        : `${t(
            `reservations.filters.${
              type === "confirmed"
                ? "confirmed"
                : type === "pending"
                ? "pending"
                : "cancelled"
            }`
          )} (${reservations.filter((r) => r.statut === type).length})`}
    </button>
  ))}
</div>

      {/* Liste des réservations */}
      <div className={styles.list}>
        {filtreReservations.map((res) => (
          <div key={res.id} className={styles.card}>
            <img src={res.image} alt={res.titre} className={styles.image} />

            <div className={styles.details}>
              <div className={styles.header}>
                <h3>{res.titre}</h3>
                <span
                  className={`${styles.status} ${
                    res.statut === "confirmed"
                      ? styles.confirmed
                      : res.statut === "pending"
                      ? styles.pending
                      : styles.cancelled
                  }`}
                >
                  {t(`reservations.filters.${res.statut}`)}
                </span>
              </div>
              <p className={styles.location}>{res.lieu}</p>
              <div className={styles.infoGrid}>
                <p>
  <strong>{t("reservations.labels.reference")} :</strong> {res.reference}
</p>
{/* <p>
  <strong>{t("reservations.labels.totalPrice")} :</strong> {res.prix}
</p> */}
<p>
  <strong>{t("reservations.labels.startDate")} :</strong> {res.dateDebut}
</p>
{res.dateFin && (
  <p>
    <strong>{t("reservations.labels.endDate")} :</strong> {res.dateFin}
  </p>
)}
              </div>

              <div className={styles.actions}>
  <button className={styles.btnPrimary}>{t("reservations.buttons.details")}</button>
  {res.statut === "en attente" && (
    <button className={styles.btnCancel}>{t("reservations.buttons.cancel")}</button>
  )}
  <button className={styles.btnLight}>
    {res.type === "vol"
      ? t("reservations.buttons.support")
      : t("reservations.buttons.download")}
  </button>
</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MesReservations;
