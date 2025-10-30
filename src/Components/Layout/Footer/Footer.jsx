import React, { useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaYoutube
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";
import styles from "./Footer.module.css";

const contacts = [
  {
    country: "Togo",
    flag: "https://flagcdn.com/w40/tg.png",
    city: "AvéDji, Lomé",
    phone: "(+228) 70 73 83 19",
    email: "info.tg@groupeisdafrik.com",
  },
  {
    country: "Bénin",
    flag: "https://flagcdn.com/w40/bj.png",
    city: "Cotonou",
    phone: "(+229) 01 65 23 89 21",
    email: "info.bj@groupeisdafrik.com",
  },
  {
    country: "Côte d’Ivoire",
    flag: "https://flagcdn.com/w40/ci.png",
    city: "Yamoussoukro",
    phone: "(+225) 03 71 18 42",
    email: "info.ci@groupeisdafrik.com",
  },
  {
    country: "Burkina-Faso",
    flag: "https://flagcdn.com/w40/bf.png",
    city: "Ouagadougou",
    phone: "(+226) 66 00 66 54",
    email: "info.bf@groupeisdafrik.com",
  },
  {
    country: "Niger",
    flag: "https://flagcdn.com/w40/ne.png",
    city: "Niamey",
    phone: "(+227) 97 76 07 29",
    email: "info.ne@groupeisdafrik.com",
  },
];

const Footer = () => {
  const { t } = useTranslation();

  useEffect(() => {
    AOS.init({ duration: 1200, offset: 150 });
  }, []);

  return (
    <footer className={styles.footer}>
      <div className={styles.overlay}></div>

      <div className={styles.container}>
        {/* Bloc À propos */}
        <div className={styles.about} data-aos="fade-up">
          <h2 className={styles.logo}>{t("aboutUs")}</h2>
          <p className={styles.description}>{t("aboutText")}</p>

          {/* Réseaux sociaux */}
          <div className={styles.socials}>
            <a
              href="https://www.facebook.com/share/16F7Qkbf9N/?mibextid=wwXIfr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
            >
              <FaFacebookF />
            </a>

            <a
              href="https://x.com/akwabaafricaof?s=21"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (anciennement Twitter)"
            >
              <FaXTwitter />
            </a>

            <a
              href="https://www.instagram.com/akwabaafrica?igsh=MXR1dWJ4eGlxNmxuMg%3D%3D&utm_source=qr"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/company/akwaba-africa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn />
            </a>
            <a
              href="http://www.youtube.com/@AkwabaAfrica"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="YouTube"
            >
              <FaYoutube />
            </a>
          </div>
        </div>

        {/* Navigation */}
        <div className={styles.links} data-aos="fade-up" data-aos-delay="150">
          <h3>{t("quickLinks")}</h3>
          <ul>
            <li><Link to="/">{t("home")}</Link></li>
            <li><Link to="/services">{t("tourism")}</Link></li>
            <li><Link to="/decouverte">{t("discover")}</Link></li>
            <li><Link to="/about">{t("aboutUs")}</Link></li>
            <li><Link to="/contact">{t("contactUs")}</Link></li>
          </ul>
        </div>

        {/* Section Pays */}
        <div
          className={styles.paysSection}
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <h3>{t("offices")}</h3>
          <div className={styles.paysGrid}>
            {contacts.map((c, index) => (
              <div key={index} className={styles.paysCard}>
                <div className={styles.flagRow}>
                  <img src={c.flag} alt={c.country} className={styles.flag} />
                  <span>{c.country}</span>
                </div>
                <p><FaEnvelope /> {c.email}</p>
                <p><FaPhone /> {c.phone}</p>
                <p>{c.city}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className={styles.copy}>
        &copy; {new Date().getFullYear()} <span>Groupe ISD AFRIK</span> —{" "}
        {t("rights")}
      </div>
    </footer>
  );
};

export default Footer;
