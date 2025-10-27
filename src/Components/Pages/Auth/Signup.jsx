import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaLock } from "react-icons/fa";
import styles from "./Signup.module.css";
import { FaFileWord } from "react-icons/fa6";

const Signup = () => {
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
          <h2>Commencez votre aventure</h2>
          <p>Découvrez des offres uniques et réservez en quelques clics.</p>
        </div>
      </div>

      <div className={styles.right}>
        <h1 className={styles.logo}>Akwaba Africa</h1>
        <h2>Créer un compte</h2>
        <p>Inscrivez-vous pour commencer votre aventure</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={styles.row}>
            <div className={styles.inputGroup}>
              <span className={styles.inputIcon}><FaUser /></span>
              <input
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                type="text"
                placeholder="Prénom"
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
                placeholder="Nom"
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
              placeholder="Adresse email"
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
              placeholder="Téléphone"
            />
          </div>

          <div className={styles.passwordCriteria}>
            <span className={styles.inputIcon}><FaFileWord/></span>
            <input 
                name="country"
                value={form.country}
                onChange={handleChange}
                type="country"
                placeholder="Pays"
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
                placeholder="Mot de passe"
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
                placeholder="Confirmer le mot de passe"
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
            <span>J’accepte les conditions d’utilisation</span>
          </label>

          <button type="submit" className={styles.submitBtn}>Créer mon compte</button>
        </form>

        <p className={styles.bottomText}>
          Déjà un compte ? <a href="/login">Se connecter</a>
        </p>
      </div>
    </div>
  );
};

export default Signup;