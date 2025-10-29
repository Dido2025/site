import React, { useState, useEffect } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  FaHome,
  FaPlane,
  FaHotel,
  FaCar,
  FaGlobeAfrica,
  FaRoute,
  FaEnvelope,
  FaUserCircle,
} from "react-icons/fa";
import styles from "./Navbar.module.css";
import logo from "../../../Assets/logo.png";

// Liste des langues disponibles
const languages = [
  { code: "fr", name: "Français" },
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "zh", name: "中文" },
];

// Liste des pays
const countries = [
  { code: "tg", name: "Togo", flag: "https://flagcdn.com/w40/tg.png" },
  { code: "bj", name: "Bénin", flag: "https://flagcdn.com/w40/bj.png" },
  { code: "ne", name: "Niger", flag: "https://flagcdn.com/w40/ne.png" },
  { code: "bf", name: "Burkina Faso", flag: "https://flagcdn.com/w40/bf.png" },
  { code: "ci", name: "Côte d’Ivoire", flag: "https://flagcdn.com/w40/ci.png" },
];

const Navbar = () => {
  const { t, i18n } = useTranslation();
  const [showLangDropdown, setShowLangDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [selectedCountry, setSelectedCountry] = useState(countries[0]);
  const [showCountryDropdown, setShowCountryDropdown] = useState(false);

   // fermer dropdowns si clic en dehors (optionnel mais recommandé)
  useEffect(() => {
    const onDocClick = (e) => {
      // si le clic n'est pas dans un dropdown, fermer
      if (!e.target.closest?.(".countrySelector") && showCountryDropdown) {
        setShowCountryDropdown(false);
      }
      if (!e.target.closest?.(".languageSelector") && showLangDropdown) {
        setShowLangDropdown(false);
      }
    };
    document.addEventListener("click", onDocClick);
    return () => document.removeEventListener("click", onDocClick);
  }, [showCountryDropdown, showLangDropdown]);

   // appelé quand l'utilisateur choisit un pays : sélection + fermeture du menu
  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryDropdown(false); // <- fermeture immédiate
    // TODO: actions additionnelles (stockage, requête, etc.)
  };


  const initialLang = (i18n.language || "fr").split?.("-")?.[0] || "fr";
  const [currentLang, setCurrentLang] = useState(initialLang);

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
    setShowLangDropdown(false);
  };

  return (
    <header className={styles.navbarContainer}>
      {/* ====== BARRE D’ALERTE ====== */}
      <div className={styles.alertBar}>
        <p className={styles.alertText}>
          Akwaba Africa est actuellement en construction. Merci de
          votre patience ! (+228) 70738319 / (+229) 0165238921/ akwabaafrica2025@gmail.com / contact@akwaba-africa.com
        </p>
      </div>

      {/* ====== TOP BAR (logo + pays + langue + user) ====== */}
      <div className={styles.topBar}>
        <div className={styles.logoContainer}>
          <img src={logo} alt="Logo" className={styles.logo} />
          <h1 className={styles.brand}>
            <span className={styles.akwaba}>Akwaba</span>{" "}
            <span className={styles.africa}>Africa</span>
          </h1>
        </div>

        <div className={styles.rightControls}>
          <div className={styles.countrySelector}>
      <button
        className={styles.countryButton}
        onClick={() => setShowCountryDropdown((s) => !s)}
        aria-expanded={showCountryDropdown}
        aria-haspopup="true"
      >
        <img src={selectedCountry.flag} alt={selectedCountry.name} className={styles.countryFlag} />
        <span>{selectedCountry.name}</span>
      </button>

      {showCountryDropdown && (
        <div className={styles.countryDropdown} role="menu">
          {countries.map((c) => (
            <button
              key={c.code}
              className={styles.countryOption}
              onClick={() => handleCountrySelect(c)} // <- ferme le menu
              role="menuitem"
            >
              <img src={c.flag} alt={c.name} className={styles.countryFlag} />
              <span>{c.name}</span>
            </button>
          ))}
        </div>
      )}
    </div>
          </div>

          {/* Sélecteur de langue */}
          <div className={styles.languageSelector}>
            <button
              type="button"
              className={styles.langButton}
              onClick={() => setShowLangDropdown((s) => !s)}
            >
              {languages.find((l) => l.code === currentLang)?.name || "Français"}
            </button>

            {showLangDropdown && (
              <div className={styles.langDropdown}>
                {languages
                  .filter((l) => l.code !== currentLang)
                  .map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      className={styles.langDropdownButton}
                      onClick={() => handleLanguageChange(lang.code)}
                    >
                      {lang.name}
                    </button>
                  ))}
              </div>
            )}
          </div>
      </div>

      {/* ====== NAVIGATION ====== */}
      <nav className={styles.navbar}>
        <div className={styles.navLinks}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaHome className={styles.icon} /> {t("home")}
          </NavLink>

          <NavLink
            to="/flight-search"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaPlane className={styles.icon} /> {t("flight")}
          </NavLink>

          <NavLink
            to="/accomodation"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaHotel className={styles.icon} /> {t("accommodation")}
          </NavLink>

          <NavLink
            to="/car"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaCar className={styles.icon} /> {t("car")}
          </NavLink>

          <NavLink
            to="/tourisme"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaGlobeAfrica className={styles.icon} /> {t("tourism")}
          </NavLink>

          <NavLink
            to="/circuit"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaRoute className={styles.icon} /> {t("circuit")}
          </NavLink>

          <NavLink
            to="/contact"
            className={({ isActive }) =>
              isActive ? `${styles.link} ${styles.active}` : styles.link
            }
          >
            <FaEnvelope className={styles.icon} /> {t("contactUs")}
          </NavLink>

          {/* Menu utilisateur */}
          <div className={styles.userMenu}>
            <FaUserCircle
              className={styles.userIcon}
              onClick={() => setShowUserMenu((prev) => !prev)}
            />
            {showUserMenu && (
              <div className={styles.dropdownMenu}>
                <NavLink
                  to="/profil"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  👤 Profil
                </NavLink>
                <NavLink
                  to="/mes-reservations"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  📖 Mes réservations
                </NavLink>
                <NavLink
                  to="/login"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  🔐 Connexion
                </NavLink>
                <NavLink
                  to="/signup"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  📝 Inscription
                </NavLink>
              </div>
            )}
          </div>
        </div>
      </nav>

      <Outlet />
    </header>
  );
};

export default Navbar;
