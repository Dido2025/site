import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import { useTranslation } from "react-i18next";
import { FaHotel, FaPlane, FaCar, FaMapMarkedAlt, FaUtensils, FaGlobeAfrica,} from "react-icons/fa";
import styles from "./Home.module.css";

import img1 from "../../../Assets/slider3.jpg";
import img2 from "../../../Assets/slider2.jpg";
import img3 from "../../../Assets/image-24.jpg";
import img4 from "../../../Assets/Slide2.jpg";
import img5 from "../../../Assets/Slide4.1.jpg";
import img6 from "../../../Assets/slider2.jpg";
import imgVehicule from "../../../Assets/vehicule_location.jpg";
import imgVol from "../../../Assets/reservation_de_vol.jpg";
import imgtourisme from "../../../Assets/slider3.jpg";
import imgcircuitTouristique from "../../../Assets/Slide4.1.jpg";
import imgHebergement from "../../../Assets/image_8.jpg";

const Home = () => {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  const carouselText = [
  {
    title: "Les plages paradisiaques",
    desc: "Détendez-vous sur les plages de sable blanc de Zanzibar ou des Seychelles. Profitez du soleil, des eaux turquoise et des couchers de soleil inoubliables.",
  },
  {
    title: "Les montagnes majestueuses",
    desc: "Découvrez les sommets de l’Atlas ou du Kilimandjaro, idéaux pour les amateurs de randonnées et d’expériences en pleine nature.",
  },
  {
    title: "Les villes culturelles",
    desc: "Plongez dans l’ambiance vibrante de Marrakech, Dakar ou Accra. Des marchés colorés, une gastronomie raffinée et des traditions riches.",
  },
  {
    title: "Les déserts et savanes",
    desc: "Partez en safari à la découverte des animaux emblématiques ou vivez la magie d’une nuit dans le désert sous un ciel étoilé.",
  },
];
const destinations = [
  {
    img: img1,
    titre: "Plage de Zanzibar",
    desc: "Profitez d’un séjour paradisiaque sur les plages blanches et les eaux turquoise de Zanzibar.",
  },
  {
    img: img2,
    titre: "Aventure dans les Alpes",
    desc: "Explorez les sentiers pittoresques et profitez de la fraîcheur des montagnes alpines.",
  },
  {
    img: img3,
    titre: "Découverte de Paris",
    desc: "Plongez dans la romance, l’art et la gastronomie de la ville lumière.",
  },
  {
    img: img4,
    titre: "Expédition au Sahara",
    desc: "Vivez l’expérience unique d’un coucher de soleil dans les dunes dorées du Sahara.",
  },
];
const [textIndex, setTextIndex] = useState(0);

useEffect(() => {
  const interval = setInterval(() => {
    setTextIndex((prev) => (prev + 1) % carouselText.length);
  }, 5000);
  return () => clearInterval(interval);
}, []);


  const images = [
    { src: img1, title: t("hero1") },
    { src: img2, title: t("hero2") },
    { src: img3, title: t("hero3") },
    { src: img4, title: t("hero4") },
    { src: img5, title: t("hero5") },
    { src: img6, title: t("hero6") },
  ];

  const services = [
    { icon: <FaHotel />, title: t("accommodationTitle"), text: t("accommodationText") },
    { icon: <FaPlane />, title: t("flightTitle"), text: t("flightText") },
    { icon: <FaCar />, title: t("carTitle"), text: t("carText") },
    { icon: <FaUtensils />, title: t("restaurantTitle"), text: t("restaurantText") },
    { icon: <FaMapMarkedAlt />, title: t("circuitTitle"), text: t("circuitText") },
    { icon: <FaGlobeAfrica />, title: t("tourismTitle"), text: t("tourismText") },
  ];

  const discoverCards = [
    { img: imgVehicule, title: t("carTitle") },
    { img: imgVol, title: t("flightTitle") },
    { img: imgtourisme, title: t("tourismTitle") },
    { img: imgcircuitTouristique, title: t("circuitTitle") },
    { img: imgHebergement, title: t("accommodationTitle") },
  ];

  useEffect(() => {
    const interval = setInterval(
      () => setCurrentIndex((prev) => (prev + 1) % images.length),
      3000
    );

    AOS.init({
      duration: 1200,
      once: true,
      offset: 150,
      easing: "ease-out-cubic",
    });

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className={styles.home}>
      {/* === CAROUSEL SECTION === */}
      <section className={styles.hero}>
        {images.map((img, index) => (
          <div
            key={index}
            className={`${styles.slide} ${index === currentIndex ? styles.active : ""}`}
            style={{ backgroundImage: `url(${img.src})` }}
          >
            <div className={styles.overlay}></div>
            <div className={styles.textContainer}>
              <h1 className={styles.title}>{img.title}</h1>
              <Link to="/services">
                <button className={styles.btn}>{t("bookNow")}</button>
              </Link>
            </div>
          </div>
        ))}
      </section>

      {/* === DISCOVER SECTION === */}
      <section className={styles.discoverSection}>
        <h2
          className={styles.discoverTitle}
          data-aos="fade-up"
          data-aos-anchor-placement="top-bottom"
        >
          {t("discover")} <span className={styles.highlight}>AKWABA AFRICA</span>
        </h2>

        <div className={styles.discoverCards}>
          {discoverCards.map((card, index) => (
            <div
              key={index}
              className={styles.card}
              data-aos="fade-up"
              data-aos-delay={index * 200}
              data-aos-anchor-placement="top-bottom"
            >
              <img src={card.img} alt={card.title} className={styles.cardImage} />
              <h3>{card.title}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* === SERVICES SECTION === */}
      <section className={styles.services} data-aos="fade-up">
        <div className={styles.cardContainer}>
          {services.map((srv, i) => (
            <div
              key={i}
              className={styles.card}
              data-aos="fade-up"
              data-aos-delay={i * 150}
            >
              <div className={styles.icon}>{srv.icon}</div>
              <div className={styles.content}>
                <h3>{srv.title}</h3>
                <p>{srv.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* === SECTION DESTINATION === */}
<section className={styles.voyagesSection}>
  <div className={styles.left}>
  <div
    className={styles.row}
    data-aos="fade-up"
    data-aos-duration="1000"
    data-aos-delay="100"
  >
    <img
      src={destinations[0].img}
      alt={destinations[0].titre}
      className={styles.largeImg}
      data-aos="zoom-in"
      data-aos-duration="1000"
      data-aos-delay="150"
    />
    <img
      src={destinations[1].img}
      alt={destinations[1].titre}
      className={styles.smallImg}
      data-aos="zoom-in"
      data-aos-duration="1000"
      data-aos-delay="300"
    />
  </div>

  <div
    className={styles.row}
    data-aos="fade-up"
    data-aos-duration="1000"
    data-aos-delay="200"
  >
    <img
      src={destinations[2].img}
      alt={destinations[2].titre}
      className={styles.smallImg}
      data-aos="zoom-in"
      data-aos-duration="1000"
      data-aos-delay="350"
    />
    <img
      src={destinations[3].img}
      alt={destinations[3].titre}
      className={styles.largeImg}
      data-aos="zoom-in"
      data-aos-duration="1000"
      data-aos-delay="500"
    />
  </div>
</div>


  <div className={styles.right} data-aos="fade-left">
    <h2>Nos Destinations Incontournables</h2>
    <p>
      Découvrez nos plus belles destinations à travers le monde. 
      Que vous soyez amateur de plages exotiques, d’aventures en montagne, 
      de cultures urbaines ou d’explorations dans le désert, 
      nous avons le voyage parfait pour vous.
    </p>

    {/* === CARROUSEL TEXTUEL === */}
    <div className={styles.textCarousel}>
      <button className={styles.arrow} onClick={() => setTextIndex((prev) => (prev - 1 + carouselText.length) % carouselText.length)}>
        ‹
      </button>

      <div className={styles.textSlide}>
        <h3>{carouselText[textIndex].title}</h3>
        <p>{carouselText[textIndex].desc}</p>
      </div>

      <button className={styles.arrow} onClick={() => setTextIndex((prev) => (prev + 1) % carouselText.length)}>
        ›
      </button>
    </div>
  </div>
</section>


    </div>
  );
};

export default Home;
