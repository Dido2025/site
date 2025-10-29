import React, { useEffect } from "react";
import styles from "./CircuitTouristique.module.css";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaMapMarkerAlt, FaStar, FaPhoneAlt, FaClipboardList } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import img1 from "../../../Assets/circuits/ivoire1.jpg";
import img2 from "../../../Assets/circuits/ivoire6.jpg";
import img3 from "../../../Assets/circuits/savane.jpg";
import img4 from "../../../Assets/circuits/benin5.jpg";
import img5 from "../../../Assets/circuits/burkina2.jpg";
import img6 from "../../../Assets/circuits/benin1.jpg";
import img7 from "../../../Assets/circuits/niger1.avif";
import img9 from "../../../Assets/circuits/benin6.jpg";
import img10 from "../../../Assets/circuits/afrique.jpg";
import img11 from "../../../Assets/circuits/togo2.jpg";
import img12 from "../../../Assets/circuits/Site_Amazone.jpg";
import img13 from "../../../Assets/circuits/burkina.jpg";
import img14 from "../../../Assets/circuits/niger.jpg";
import img15 from "../../../Assets/circuits/ivoire5.jpg";

const circuits = [

  {
    id: 1,
    titre: "Grand Tour de l’Afrique de l’Ouest",
    pays: "Togo, Bénin, Burkina Faso, Côte d’Ivoire",
    duree: "14 jours",
    prix: "850000",
    avis: 67,
    note: 4.9,
    niveau: "Facile",
    image: img1,
    points: ["Palais Royal d'Abomey", "Basilique de Yamoussoukro", "Marchés traditionnels de Lomé", "Villages Lobi"],
    description: "Un itinéraire d’exception à travers quatre pays fascinants. Du golfe de Guinée aux savanes du Sahel, plongez dans l’âme de l’Afrique de l’Ouest entre traditions royales, hospitalité légendaire et paysages vibrants de vie."
  },
  {
    id: 2,
    titre: "Les Secrets du Golfe de Guinée",
    pays: "Togo, Bénin, Côte d’Ivoire",
    duree: "10 jours",
    prix: "720000",
    avis: 58,
    note: 4.8,
    niveau: "Facile",
    image: img2 ,
    points: ["Lomé", "Ouidah", "Grand-Bassam", "Yamoussoukro"],
    description: "De la côte togolaise aux plages ivoiriennes, ce circuit vous fait découvrir les perles du Golfe de Guinée : art, histoire coloniale, spiritualité vaudou et raffinement urbain se mêlent pour une expérience inoubliable."
  },
  {
    id: 3,
    titre: "Entre Désert et Savane",
    pays: "Niger, Burkina Faso",
    duree: "8 jours",
    prix: "640000",
    avis: 43,
    note: 4.7,
    niveau: "Modérée",
    image: img3,
    points: ["Parc W du Niger", "Réserve de Nazinga", "Gorom-Gorom", "Dori"],
    description: "Un voyage authentique entre dunes et plaines sauvages. Explorez les grands espaces du Sahel, observez les éléphants et vivez au rythme des communautés nomades pour une aventure pure et sereine."
  },
  {
    id: 4,
    titre: "Terres Royales et Traditions Vivantes",
    pays: "Bénin, Togo, Burkina Faso",
    duree: "11 jours",
    prix: "780000",
    avis: 54,
    note: 4.9,
    niveau: "Facile",
    image: img4,
    points: ["Abomey", "Kpalimé", "Tiébélé", "Sokodé"],
    description: "Des palais d’Abomey aux cases peintes de Tiébélé, partez à la rencontre des peuples fiers et des traditions millénaires. Un circuit riche en couleurs, en danses et en émotions humaines."
  },
  {
    id: 5,
    titre: "Escapade Culturelle Côte d’Ivoire – Burkina Faso",
    pays: "Burkina Faso, Côte d’Ivoire",
    duree: "12 jours",
    prix: "880000",
    avis: 62,
    note: 4.8,
    niveau: "Modérée",
    image: img5,
    points: ["Abidjan – la perle des lagunes",
    "Yamoussoukro – Basilique Notre-Dame de la Paix",
    "Man – montagnes, cascades et ponts de lianes",
    "Korhogo – art et masques Sénoufo",
    "Bobo-Dioulasso – capitale culturelle du Burkina",
    "Banfora – cascades de Karfiguéla et Dômes de Fabédougou",
    "Tiébélé – cases peintes du peuple Kasséna"],
    description: "Un voyage au cœur de l’Afrique de l’Ouest : entre les forêts tropicales ivoiriennes et les savanes du Burkina, découvrez la richesse de deux cultures sœurs. Du luxe urbain d’Abidjan à l’authenticité des villages kasséna, ce circuit est une symphonie de couleurs, de sourires et de traditions vivantes."
  },
  {
    id: 6,
    titre: "Entre Savanes et Forêts Sacrées",
    pays: "Togo, Bénin",
    duree: "7 jours",
    prix: "480000",
    avis: 49,
    note: 4.7,
    niveau: "Facile",
    image: img6,
    points: ["Cascade de Kpimé", "Ouidah", "Lac Ahémé", "Togoville"],
    description: "Un condensé de nature et de culture : montagnes verdoyantes, lagunes mystérieuses et cérémonies traditionnelles. Idéal pour s’imprégner du rythme doux et profond du Golfe de Guinée."
  },
  {
    id: 7,
    titre: "Aventure Sahélienne",
    pays: "Niger, Burkina Faso",
    duree: "13 jours",
    prix: "920000",
    avis: 36,
    note: 4.6,
    niveau: "Difficile",
    image: img7,
    points: ["Tombouctou", "Niamey", "Gao", "Bandiagara"],
    description: "Une odyssée pour les vrais aventuriers : dunes, fleuves et falaises mythiques se succèdent dans un décor de légende. Là où le désert rencontre la mémoire des anciens royaumes."
  },

  {
    id: 9,
    titre: "L’Essence du Vaudou",
    pays: "Togo, Bénin",
    duree: "5 jours",
    prix: "360000",
    avis: 52,
    note: 4.9,
    niveau: "Facile",
    image: img9,
    points: ["Ouidah", "Togoville", "Porto-Novo"],
    description: "Une immersion spirituelle et culturelle au cœur du vaudou ancestral. Entre cérémonies, symboles et rencontres initiatiques, découvrez une autre dimension de la culture ouest-africaine."
  },
  {
    id: 10,
    titre: "Afrique Authentique",
    pays: "Togo, Bénin, Burkina Faso, Niger, Côte d’Ivoire",
    duree: "21 jours",
    prix: "1200000",
    avis: 28,
    note: 5.0,
    niveau: "Modérée",
    image: img10,
    points: ["Lomé", "Ouidah", "Ouagadougou", "Niamey", "Yamoussoukro"],
    description: "Trois semaines pour vivre l’Afrique en grand : rites, gastronomie, artisanat, paysages et visages. Un périple rare où chaque frontière franchie révèle un nouveau visage de la même âme africaine."
  },
{
  id: 11,
  titre: "Trésors du Togo",
  pays: "Togo",
  duree: "7 jours",
  prix: "450000",
  avis: 52,
  note: 4.8,
  niveau: "Facile",
  image: img11,
  points: ["Lomé", "Togoville", "Kpalimé", "Cascade de Kpimé", "Mont Agou"],
  description: "Un circuit entre mer, montagnes et traditions. Découvrez le charme paisible du Togo, entre marchés colorés, plages tranquilles et villages perchés dans la verdure tropicale."
},
{
  id: 12,
  titre: "Royaumes et Mystères du Bénin",
  pays: "Bénin",
  duree: "8 jours",
  prix: "520000",
  avis: 61,
  note: 4.9,
  niveau: "Facile",
  image: img12,
  points: ["Ouidah", "Abomey", "Ganvié", "Porto-Novo", "Lac Ahémé"],
  description: "Voyagez sur la terre des anciens royaumes. Entre la magie du vaudou, les palais d’Abomey et la cité lacustre de Ganvié, le Bénin vous révèle une culture unique et vibrante."
},

{
  id: 13,
  titre: "Burkina Faso Authentique",
  pays: "Burkina Faso",
  duree: "9 jours",
  prix: "600000",
  avis: 44,
  note: 4.8,
  niveau: "Modérée",
  image: img13,
  points: ["Ouagadougou", "Bobo-Dioulasso", "Banfora", "Dômes de Fabédougou", "Tiébélé"],
  description: "Une immersion dans le pays des hommes intègres. Des paysages de savane aux cascades de Banfora, partez à la rencontre d’un peuple fier, d’un artisanat d’exception et d’une culture chaleureuse."
},

{
  id: 14,
  titre: "Sahara et Fleuve : Le Niger Éternel",
  pays: "Niger",
  duree: "10 jours",
  prix: "700000",
  avis: 37,
  note: 4.7,
  niveau: "Modérée",
  image: img14,
  points: ["Niamey", "Parc National du W", "Agadez", "Aïr", "Fleuve Niger"],
  description: "Un voyage entre désert, culture touarègue et faune sauvage. Du fleuve au Sahara, découvrez un pays de contrastes et de lumière, où chaque horizon raconte une histoire."
},
{
  id: 15,
  titre: "Splendeurs de la Côte d’Ivoire",
  pays: "Côte d’Ivoire",
  duree: "8 jours",
  prix: "630000",
  avis: 56,
  note: 4.9,
  niveau: "Facile",
  image: img15,
  points: ["Abidjan", "Grand-Bassam", "Yamoussoukro", "Man", "Korhogo"],
  description: "Entre modernité et traditions, ce circuit vous plonge dans l’énergie ivoirienne : villes dynamiques, forêts luxuriantes, artisanat sénoufo et hospitalité légendaire au rendez-vous."
}




];

const CircuitTouristique = () => {
  const { t } = useTranslation();
  useEffect(() => {
    AOS.init({ duration: 800 });
  }, []);

  return (
    <div className={styles.container}>
      {/* ===== HERO SECTION ===== */}
      <header className={styles.hero}>
        <div className={styles.overlay}>
          <h1>{t("circuits.heroTitle")}</h1>
          <p>
            {t("circuits.heroSubtitle")}
          </p>
          <div className={styles.heroBtns}>
            <button>{t("circuits.unescoSites")}</button>
            <button>{t("circuits.nationalParks")}</button>
            <button>{t("circuits.beaches")}</button>
          </div>
        </div>
      </header>

      {/* ===== STATISTIQUES ===== */}
      <h2 className={styles.title}>{t("circuits.findCircuit")}</h2> <div className={styles.stats}> <div> <h3>15+</h3> <p>{t("circuits.available")}</p> </div> <div> <h3>500+</h3> <p>{t("circuits.satisfied")}</p> </div> <div> <h3>4.8</h3> <p>{t("circuits.averageRating")}</p> </div> <div> <h3>24h/7</h3> <p>{t("circuits.support")}</p> </div> </div>

      {/* ===== CARTES ===== */}
      <h3 className={styles.subtitle}> {circuits.length} {t("circuits.availableCircuits")} </h3> <div className={styles.grid}> {circuits.map((circuit) => ( <div key={circuit.id} className={styles.card} data-aos="fade-up"> <img src={circuit.image} alt={circuit.titre} /> <div className={styles.info}> <h4>{circuit.titre}</h4> <p className={styles.country}> <FaMapMarkerAlt /> {circuit.pays} </p> <div className={styles.rating}> <FaStar className={styles.star} /> {circuit.note} ({circuit.avis} {t("circuits.reviews")}) <span className={styles.level}>{circuit.niveau}</span> </div> 
      <ul> {circuit.points.map((pt, i) => ( <li key={i}>{pt}</li> ))} </ul> 
      <div className={styles.footer}> 
        {/* ===== CARTES ===== <span className={styles.price}>{circuit.prix} FCFA</span> */}
        <span className={styles.duration}> <FaClipboardList /> {circuit.duree} </span> </div> <div className={styles.btns}> <button className={styles.details}>{t("circuits.details")}</button> <button className={styles.reserve}>{t("circuits.book")}</button> </div> </div> </div> ))} </div>

      {/* ===== POURQUOI NOUS CHOISIR ===== */}
      <section className={styles.why}> <h3>{t("circuits.whyChooseUs")}</h3> <div className={styles.whyGrid}> <div> <h4>{t("circuits.expertGuides")}</h4> <p>{t("circuits.expertGuidesText")}</p> </div> <div> <h4>{t("circuits.safetyTitle")}</h4> <p>{t("circuits.safetyText")}</p> </div> <div> <h4>{t("circuits.supportTitle")}</h4> <p>{t("circuits.supportText")}</p> </div> </div> </section>

      {/* ===== CTA ===== */}
      <section className={styles.cta}> <h3>{t("circuits.readyForAdventure")}</h3> <p>{t("circuits.contactText")}</p> <div className={styles.ctaButtons}> <button className={styles.call}> <FaPhoneAlt /> {t("circuits.callUs")} </button> <button className={styles.quote}>{t("circuits.getQuote")}</button> </div> </section>
    </div>
  );
};

export default CircuitTouristique;
