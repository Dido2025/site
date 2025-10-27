import React from "react";
import styles from "./Contact.module.css";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const contacts = [
  {
    country: "Togo",
    city: "AvéDji, Lomé",
    phone: "(+228) 70 73 83 19",
    email: "info.tg@groupeisdafrik.com",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3148.1961313895204!2d1.1824791818075202!3d6.200372173649028!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10215f63ddc07c15%3A0x999f888c184cf017!2sGroupe%20ISD%20AFRIK!5e0!3m2!1sfr!2stg!4v1760981457959!5m2!1sfr!2stg"
  },
  {
    country: "Bénin",
    city: "Cotonou",
    phone: "(+229) 65 23 89 21",
    email: "info.bj@groupeisdafrik.com",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3941.1422363838113!2d2.4200947!3d6.3702928!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1024a9412be8b5d7%3A0x6bcb9d58e9088a1e!2sCotonou%2C%20B%C3%A9nin!5e0!3m2!1sfr!2sbj!4v1722242594959!5m2!1sfr!2sbj",
  },
  {
    country: "Côte d’Ivoire",
    city: "Yamoussoukro",
    phone: "(+225) 03 71 18 42",
    email: "info.ci@groupeisdafrik.com",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.2567072684794!2d-5.2772217!3d6.8208615!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xfc1eb6e1d52f4f%3A0x6b5a3e02f8a9b9b9!2sYamoussoukro%2C%20C%C3%B4te%20d'Ivoire!5e0!3m2!1sfr!2sci!4v1722243594959!5m2!1sfr!2sci",
  },
  {
    country: "Burkina-Faso",
    city: "Ouagadougou",
    phone: "(+226) 66 00 66 54",
    email: "info.bf@groupeisdafrik.com",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3921.527219173017!2d-1.5352427!3d12.3714279!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xe2ebed6cdbfa4d7%3A0x6d9b8a08b8a3a9d9!2sOuagadougou%2C%20Burkina%20Faso!5e0!3m2!1sfr!2sbf!4v1722244594959!5m2!1sfr!2sbf",
  },
  {
    country: "Niger",
    city: "Niamey",
    phone: "(+227) 97 76 07 29",
    email: "info.ne@groupeisdafrik.com",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3895.378187462933!2d2.1104973!3d13.512668!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xe1aa12d9e4228f87%3A0xb0a1f7a9a6b6d9f1!2sNiamey%2C%20Niger!5e0!3m2!1sfr!2sne!4v1722245594959!5m2!1sfr!2sne",
  },
];

const Contact = () => {
  return (
    <div className={styles.container}>
      {/* --- HERO --- */}
      <header className={styles.hero}>
        <div className={styles.overlay}>
          <h1>Découvrez l’Afrique de l’Ouest</h1>
          <p>
            Explorez les merveilles du Togo, Bénin, Niger, Burkina Faso et Côte d’Ivoire.
          </p>
          <div className={styles.heroBtns}>
            <button>Sites UNESCO</button>
            <button>Parcs Nationaux</button>
            <button>Plages Paradisiaques</button>
          </div>
        </div>
      </header>

      {/* --- CONTACTS --- */}
      <h1 className={styles.title}>Nos Agences en Afrique de l’Ouest</h1>
      <p className={styles.subtitle}>
        Retrouvez-nous dans plusieurs pays pour une assistance rapide et personnalisée 🌍
      </p>

      <div className={styles.cards}>
        {contacts.map((item, index) => (
          <div key={index} className={styles.card}>
            <h2>{item.country}</h2>

            <div className={styles.infoRow}>
              <div className={styles.textInfo}>
                <p><FaMapMarkerAlt className={styles.icon} /> {item.city}</p>
                <p><FaPhoneAlt className={styles.icon} /> {item.phone}</p>
                <p><FaEnvelope className={styles.icon} /> {item.email}</p>
              </div>

              <div className={styles.map}>
                <iframe
                  title={item.country}
                  src={item.map}
                  width="100%"
                  height="200"
                  style={{ border: 0, borderRadius: "10px" }}
                  allowFullScreen=""
                  loading="lazy"
                ></iframe>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contact;
