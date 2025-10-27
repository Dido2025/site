import React, { useState } from "react";
import styles from "./Profil.module.css";
import { FaUser, FaLock, FaCogs } from "react-icons/fa";

const Profil = () => {
  const [activeTab, setActiveTab] = useState("infos");
  const [editMode, setEditMode] = useState(false);

  const user = {
    prenom: "Kofi",
    nom: "Mensah",
    email: "kofi.mensah@email.com",
    telephone: "+233 24 123 4567",
    dateNaissance: "15/05/1990",
    nationalite: "Ghana",
    adresse: "Accra, Ghana",
    contactUrgence: "+233 20 987 6543",
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Mon Profil</h2>
      <p className={styles.subtitle}>
        Gérez vos informations personnelles et préférences
      </p>

      <div className={styles.profileContainer}>
        {/* Barre latérale */}
        <div className={styles.sidebar}>
          <div className={styles.userCard}>
            <div className={styles.avatar}>
              <FaUser className={styles.icon} />
            </div>
            <p className={styles.name}>{user.prenom} {user.nom}</p>
            <p className={styles.email}>{user.email}</p>
          </div>

          <ul className={styles.menu}>
            <li
              className={activeTab === "infos" ? styles.active : ""}
              onClick={() => setActiveTab("infos")}
            >
              <FaUser /> Informations personnelles
            </li>
            <li
              className={activeTab === "securite" ? styles.active : ""}
              onClick={() => setActiveTab("securite")}
            >
              <FaLock /> Sécurité
            </li>
            <li
              className={activeTab === "preferences" ? styles.active : ""}
              onClick={() => setActiveTab("preferences")}
            >
              <FaCogs /> Préférences
            </li>
          </ul>
        </div>

        {/* Contenu principal */}
        <div className={styles.content}>
          {activeTab === "infos" && (
            <div className={styles.section}>
              <div className={styles.header}>
                <h3>Informations personnelles</h3>
                <button
                  className={styles.btnEdit}
                  onClick={() => setEditMode(!editMode)}
                >
                  {editMode ? "Enregistrer" : "Modifier"}
                </button>
              </div>

              <form className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Prénom</label>
                    <input type="text" defaultValue={user.prenom} disabled={!editMode} />
                  </div>
                  <div className={styles.field}>
                    <label>Nom</label>
                    <input type="text" defaultValue={user.nom} disabled={!editMode} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Email</label>
                    <input type="email" defaultValue={user.email} disabled />
                  </div>
                  <div className={styles.field}>
                    <label>Téléphone</label>
                    <input type="text" defaultValue={user.telephone} disabled={!editMode} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>Date de naissance</label>
                    <input type="text" defaultValue={user.dateNaissance} disabled={!editMode} />
                  </div>
                  <div className={styles.field}>
                    <label>Nationalité</label>
                    <input type="text" defaultValue={user.nationalite} disabled={!editMode} />
                  </div>
                </div>

                <div className={styles.field}>
                  <label>Adresse</label>
                  <input type="text" defaultValue={user.adresse} disabled={!editMode} />
                </div>

                <div className={styles.field}>
                  <label>Contact d'urgence</label>
                  <input type="text" defaultValue={user.contactUrgence} disabled={!editMode} />
                </div>
              </form>
            </div>
          )}

          {activeTab === "securite" && (
            <div className={styles.section}>
              <h3>Sécurité</h3>
              <p>Changer votre mot de passe et gérer vos paramètres de sécurité ici.</p>
            </div>
          )}

          {activeTab === "preferences" && (
            <div className={styles.section}>
              <h3>Préférences</h3>
              <p>Définissez vos préférences d'affichage et de notifications ici.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profil;
