import React, { useState } from "react";
import styles from "./MesReservations.module.css";

const MesReservations = () => {
  const [filtre, setFiltre] = useState("toutes");

  const reservations = [
    {
      id: 1,
      image: "https://images.unsplash.com/photo-1576678927484-cc907957088c",
      titre: "Hôtel Ivoire Palace",
      lieu: "Abidjan, Côte d'Ivoire",
      reference: "AKW-H001",
      dateDebut: "15/03/2024",
      dateFin: "20/03/2024",
      prix: "750 000 CFA",
      statut: "confirmée",
      type: "hébergement",
    },
    {
      id: 2,
      image: "https://images.unsplash.com/photo-1583508915901-b5f84c1dcde1",
      titre: "Vol Accra - Dakar",
      lieu: "Dakar, Sénégal",
      reference: "AKW-V002",
      dateDebut: "10/04/2024",
      prix: "420 000 CFA",
      statut: "en attente",
      type: "vol",
    },
    {
      id: 3,
      image: "https://images.unsplash.com/photo-1503264116251-35a269479413",
      titre: "Circuit Découverte du Mali",
      lieu: "Bamako, Mali",
      reference: "AKW-C003",
      dateDebut: "05/05/2024",
      dateFin: "12/05/2024",
      prix: "1 250 000 CFA",
      statut: "confirmée",
      type: "circuit",
    },
    {
      id: 4,
      image: "https://images.unsplash.com/photo-1605559424843-9e4c18a7c84c",
      titre: "Emplacement Toyota Camry",
      lieu: "Lagos, Nigéria",
      reference: "AKW-L004",
      dateDebut: "25/03/2024",
      dateFin: "30/03/2024",
      prix: "180 000 CFA",
      statut: "annulée",
      type: "location",
    },
  ];

  const filtreReservations =
    filtre === "toutes"
      ? reservations
      : reservations.filter((r) => r.statut === filtre);

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mes Réservations</h2>
      <p className={styles.subtitle}>
        Gérez et suivez toutes vos réservations
      </p>

      {/* Filtres */}
      <div className={styles.filters}>
        {["toutes", "confirmée", "en attente", "annulée"].map((type) => (
          <button
            key={type}
            className={`${styles.filterBtn} ${
              filtre === type ? styles.active : ""
            }`}
            onClick={() => setFiltre(type)}
          >
            {type === "toutes"
              ? `Toutes (${reservations.length})`
              : `${type.charAt(0).toUpperCase() + type.slice(1)} (${
                  reservations.filter((r) => r.statut === type).length
                })`}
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
                    res.statut === "confirmée"
                      ? styles.confirmed
                      : res.statut === "en attente"
                      ? styles.pending
                      : styles.cancelled
                  }`}
                >
                  {res.statut.charAt(0).toUpperCase() + res.statut.slice(1)}
                </span>
              </div>
              <p className={styles.location}>{res.lieu}</p>
              <div className={styles.infoGrid}>
                <p>
                  <strong>Référence :</strong> {res.reference}
                </p>
                <p>
                  <strong>Prix total :</strong> {res.prix}
                </p>
                <p>
                  <strong>Date de début :</strong> {res.dateDebut}
                </p>
                {res.dateFin && (
                  <p>
                    <strong>Date de fin :</strong> {res.dateFin}
                  </p>
                )}
              </div>

              <div className={styles.actions}>
                <button className={styles.btnPrimary}>Voir détails</button>
                {res.statut === "en attente" && (
                  <button className={styles.btnCancel}>Annuler</button>
                )}
                <button className={styles.btnLight}>
                  {res.type === "vol" ? "Support" : "Télécharger"}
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
