import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import styles from "./DiscoverSection.module.css";

// 🖼️ Import des images
import imgVehicule from "../../../Assets/vehicule_location.jpg";
import imgVol from "../../../Assets/reservation_de_vol.jpg";
import imgRestaurant from "../../../Assets/restaurant_reservation.jpg";
import imgTourisme from "../../../Assets/Slide4.1.jpg";
import imgHebergement from "../../../Assets/image_8.jpg";
import filigrane from "../../../Assets/image-24.jpg";

const DiscoverSection = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const cards = [
    { img: imgVehicule, title: "Location de véhicules" },
    { img: imgVol, title: "Réservation de vols" },
    { img: imgRestaurant, title: "Réservation de restaurants" },
    { img: imgTourisme, title: "Tourisme et circuits touristiques" },
    { img: imgHebergement, title: "Hébergements et hôtels" },
  ];

  return (
    <section
      className={styles.discoverSection}
      style={{ backgroundImage: `url(${filigrane})` }}
    >
      <h2 className={styles.title}>
        À la découverte de <span className={styles.highlight}>AKWABA AFRICA</span>
      </h2>

      <div className={styles.cardContainer}>
        {cards.map((card, index) => (
          <div
            key={index}
            className={styles.card}
            data-aos="fade-up"
            data-aos-delay={index * 150}
          >
            <img src={card.img} alt={card.title} className={styles.cardImage} />
            <h3>{card.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default DiscoverSection;
