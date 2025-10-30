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
  FaBars,
  FaTimes,
} from "react-icons/fa";
import styles from "./Navbar.module.css";
import logo from "../../../Assets/logo.png";

const languages = [
  { code: "fr", name: "Français" },
  { code: "en", name: "English" },
  { code: "es", name: "Español" },
  { code: "zh", name: "中文" },
];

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
  const [menuOpen, setMenuOpen] = useState(false);

  // Fermer dropdowns et menu mobile si clic en dehors
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(`.${styles.countrySelector}`))
        setShowCountryDropdown(false);
      if (!e.target.closest(`.${styles.languageSelector}`))
        setShowLangDropdown(false);
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleCountrySelect = (country) => {
    setSelectedCountry(country);
    setShowCountryDropdown(false);
  };

  const initialLang = (i18n.language || "fr").split?.("-")?.[0] || "fr";
  const [currentLang, setCurrentLang] = useState(initialLang);

  const handleLanguageChange = (lang) => {
    i18n.changeLanguage(lang);
    setCurrentLang(lang);
    setShowLangDropdown(false);
  };

  const toggleMenu = () => setMenuOpen((prev) => !prev);

  return (
    <header className={styles.navbarContainer}>
      {/* ====== BARRE D’ALERTE akwabaafrica2025@gmail.com ====== */}
      <div className={styles.alertBar}>
        <p className={styles.alertText}>
          Akwaba Africa est actuellement en construction. Merci de votre 
          patience ! (+228) 70738319 / (+229) 0165238921 / info@akwaba-africa.com
        </p>
      </div>

      {/* ====== TOP BAR ====== */}
      <div className={styles.topBar}>
        <div className={styles.logoContainer}>
          <img src={logo} alt="Logo" className={styles.logo} />
          <h1 className={styles.brand}>
            <span className={styles.akwaba}>Akwaba</span>{" "}
            <span className={styles.africa}>Africa</span>
          </h1>
        </div>

        {/* Burger menu button visible sur mobile */}
        <button
          className={styles.menuToggle}
          onClick={toggleMenu}
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

        <div className={styles.rightControls}>
          <div className={styles.countrySelector}>
            <button
              className={styles.countryButton}
              onClick={() => setShowCountryDropdown((s) => !s)}
            >
              
              <img
                src={selectedCountry.flag}
                alt={selectedCountry.name}
                className={styles.countryFlag}
              />
              <span className={styles.countryname}>{selectedCountry.name}</span>
            </button>

            {showCountryDropdown && (
              <div className={styles.countryDropdown}>
                {countries.map((c) => (
                  <button
                    key={c.code}
                    className={styles.countryOption}
                    onClick={() => handleCountrySelect(c)}
                  >
                    <img
                      src={c.flag}
                      alt={c.name}
                      className={styles.countryFlag}
                    />
                    <span>{c.name}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className={styles.languageSelector}>
            <button
              type="button"
              className={styles.langButton}
              onClick={() => setShowLangDropdown((s) => !s)}
            >
              {languages.find((l) => l.code === currentLang)?.name ||
                "Français"}
            </button>

            {showLangDropdown && (
              <div className={styles.langDropdown}>
                {languages
                  .filter((l) => l.code !== currentLang)
                  .map((lang) => (
                    <button
                      key={lang.code}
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
      </div>

      {/* ====== NAVIGATION ====== */}
      <nav
        className={`${styles.navbar} ${
          menuOpen ? styles.navbarOpen : styles.navbarClosed
        }`}
      >
        <div className={styles.navLinks}>
          {[
            { to: "/", label: t("home"), icon: <FaHome /> },
            { to: "/flight-search", label: t("flight"), icon: <FaPlane /> },
            { to: "/accomodation", label: t("accommodation"), icon: <FaHotel /> },
            { to: "/car", label: t("car"), icon: <FaCar /> },
            { to: "/tourisme", label: t("tourism"), icon: <FaGlobeAfrica /> },
            { to: "/circuit", label: t("circuit"), icon: <FaRoute /> },
            { to: "/contact", label: t("contactUs"), icon: <FaEnvelope /> },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
              onClick={() => setMenuOpen(false)} // ferme menu mobile au clic
            >
              {item.icon} {item.label}
            </NavLink>
          ))}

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
                  Profil
                </NavLink>
                <NavLink
                  to="/mes-reservations"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  Mes réservations
                </NavLink>
                <NavLink
                  to="/login"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  Connexion
                </NavLink>
                <NavLink
                  to="/signup"
                  className={styles.dropdownItem}
                  onClick={() => setShowUserMenu(false)}
                >
                  Inscription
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
