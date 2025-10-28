import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import styles from "./Signup.module.css";
import { FaFileWord } from "react-icons/fa6";
import { useTranslation } from "react-i18next";

const Signup = () => {
  const { t } = useTranslation();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    address: "",
    country: "",
    phone: "",
    password: "",
    confirm: "",
    accept: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    
    e.preventDefault();
    // TODO: validation & envoi
    console.log("submit", form);
  };

  return (
    <div className={styles.container}>
      <div className={styles.left}>
        <div className={styles.leftContent}>
           <h2>{t("signup.heroTitle")}</h2>
          <p>{t("signup.heroSubtitle")}</p>
        </div>
      </div>

      <div className={styles.right}>
        <h1 className={styles.logo}>Akwaba Africa</h1>
        <h2>{t("signup.title")}</h2>
        <p>{t("signup.subtitle")}</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <span className={styles.inputIcon}><FaUser /></span>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                type="text"
                 placeholder={t("signup.firstName")}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <span className={styles.inputIcon}><FaUser /></span>
              <input
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                type="text"
                placeholder={t("signup.lastName")}
                required
              />
            </div>
          </div>

          <div className={styles.inputGroup}>
            <span className={styles.inputIcon}><FaEnvelope /></span>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              type="email"
              placeholder={t("signup.email")}
              required
            />
          </div>

          <div className={styles.inputGroup}>
            <span className={styles.inputIcon}><FaPhone /></span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              type="tel"
              placeholder={t("signup.phone")}
            />
          </div>

          <div className={styles.passwordCriteria}>
            <span className={styles.inputIcon}><FaFileWord/></span>
            <input 
                name="country"
                value={form.country}
                onChange={handleChange}
                type="country"
                placeholder={t("signup.country")}
            />
          </div>

          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <span className={styles.inputIcon}><FaLock /></span>
              <input
                name="password"
                value={form.password}
                onChange={handleChange}
                type="password"
                placeholder={t("signup.password")}
                required
              />
            </div>

            <div className={styles.inputGroup}>
              <span className={styles.inputIcon}><FaLock /></span>
              <input
                name="confirm"
                value={form.confirm}
                onChange={handleChange}
                type="password"
                placeholder={t("signup.confirmPassword")}
                required
              />
            </div>
          </div>

          <label className={styles.checkboxRow}>
            <input
              name="accept"
              type="checkbox"
              checked={form.accept}
              onChange={handleChange}
              required
            />
            <span>{t("signup.acceptTerms")}</span>
          </label>

          <button type="submit" className={styles.submitBtn}>{t("signup.submit")}</button>
        </form>

        <p className={styles.bottomText}>
          {t("signup.alreadyAccount")} ? <a href="/login">{t("signup.signIn")}</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;