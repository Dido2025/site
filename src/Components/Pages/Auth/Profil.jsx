import React, { useState } from "react";
import styles from "./Profil.module.css";
import { FaUser, FaLock, FaCogs } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Profil = () => {
  const { t } = useTranslation();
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
      <h2 className={styles.title}>{t("profil.title")}</h2>
      <p className={styles.subtitle}>{t("profil.subtitle")}</p>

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
              <FaUser />{t("profil.personalInfo")}
            </li>
            <li
              className={activeTab === "securite" ? styles.active : ""}
              onClick={() => setActiveTab("securite")}
            >
              <FaLock /> {t("profil.security")}
            </li>
            <li
              className={activeTab === "preferences" ? styles.active : ""}
              onClick={() => setActiveTab("preferences")}
            >
              <FaCogs /> {t("profil.preferences")}
            </li>
          </ul>
        </div>

        {/* Contenu principal */}
        <div className={styles.content}>
          {activeTab === "infos" && (
            <div className={styles.section}>
              <div className={styles.header}>
                <h3>{t("profil.personalInfo")}</h3>
                <button
                  className={styles.btnEdit}
                  onClick={() => setEditMode(!editMode)}
                >
                  {editMode ? t("profil.save") : t("profil.edit")}
                </button>
              </div>

              <form className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>{t("profil.firstname")}</label>
                    <input type="text" defaultValue={user.prenom} disabled={!editMode} />
                  </div>
                  <div className={styles.field}>
                    <label>{t("profil.lastname")}</label>
                    <input type="text" defaultValue={user.nom} disabled={!editMode} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>{t("profil.email")}</label>
                    <input type="email" defaultValue={user.email} disabled />
                  </div>
                  <div className={styles.field}>
                    <label>{t("profil.phone")}</label>
                    <input type="text" defaultValue={user.telephone} disabled={!editMode} />
                  </div>
                </div>

                <div className={styles.row}>
                  <div className={styles.field}>
                    <label>{t("profil.birthdate")}</label>
                    <input type="text" defaultValue={user.dateNaissance} disabled={!editMode} />
                  </div>
                  <div className={styles.field}>
                    <label>{t("profil.nationality")}</label>
                    <input type="text" defaultValue={user.nationalite} disabled={!editMode} />
                  </div>
                </div>

                <div className={styles.field}>
                  <label>{t("profil.address")}</label>
                  <input type="text" defaultValue={user.adresse} disabled={!editMode} />
                </div>

                <div className={styles.field}>
                  <label>{t("profil.emergencyContact")}</label>
                  <input type="text" defaultValue={user.contactUrgence} disabled={!editMode} />
                </div>
              </form>
            </div>
          )}

          {activeTab === "securite" && (
            <div className={styles.section}>
              <h3>{t("profil.security")}</h3>
              <p>{t("profil.securityText")}</p>
            </div>
          )}

          {activeTab === "preferences" && (
            <div className={styles.section}>
              <h3>{t("profil.preferences")}</h3>
              <p>{t("profil.preferencesText")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profil;
