// ...existing code...
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaEnvelope, FaLock } from "react-icons/fa";
import styles from "./Login.module.css";
import { useTranslation } from "react-i18next";

const Login = () => {
  const { t } = useTranslation();

  const [form, setForm] = useState({ email: "", password: "", remember: false });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // TODO: validation / appel API
    console.log("login", form);
  };

  return (
    <div className={styles.container}>
      {/* LEFT: formulaire */}
      <div className={styles.left}>
        <h1 className={styles.logo}>Akwaba Africa</h1>
        <h2>{t("login.welcomeBack")}</h2>
<p>{t("login.connectToAccount")}</p>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <label className={styles.label}>{t("login.email")}</label>
          <div className={styles.inputGroup}>
            <span className={styles.inputIcon}><FaEnvelope /></span>
            <input
              name="email"
              type="email"
              placeholder="votre@email.com"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <label className={styles.label}>{t("login.password")}</label>
          <div className={styles.inputGroup}>
            <span className={styles.inputIcon}><FaLock /></span>
            <input
              name="password"
              type="password"
              placeholder="********"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className={styles.rowCheckbox}>
            <label className={styles.checkboxRow}>
              <input
                type="checkbox"
                name="remember"
                checked={form.remember}
                onChange={handleChange}
              />
              <span>{t("login.rememberMe")}</span>
            </label>

            <Link to="/forgot" className={styles.forgot}>{t("login.forgotPassword")} ?</Link>
          </div>

          <button type="submit" className={styles.submitBtn}> {t("login.signIn")}</button>
        </form>

        {/* <div className={styles.social}>
          <p>Ou continuer avec</p>
          <div className={styles.socialBtns}>
            <button className={styles.google}>Google</button>
            <button className={styles.facebook}>Facebook</button>
          </div>
        </div> */}

       <p className={styles.bottomText}>
  {t("login.noAccount")} <Link to="/signup">{t("login.createAccount")}</Link>
</p>
      </div>

      {/* RIGHT: image */}
      <div className={styles.right}>
        <div className={styles.rightContent}>
          <h2>{t("login.exploreAfricaTitle")}</h2>
<p>{t("login.exploreAfricaText")}</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
// ...existing code...