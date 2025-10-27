import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: {
        translation: {
          // NAVBAR
          home: "Accueil",
          flight: "Réservation de vol",
          accommodation: "Hébergement",
          car: "Location de voiture",
          tourism: "Tourisme",
          circuit: "Circuits touristiques",
          contact: "Contact",

          // HERO SECTION
          hero1: "Akwaba Africa, la première Plateforme Africaine tout-en-un de réservation en ligne, d’hébergements, de voyage de location de véhicules et de services touristiques",
          hero2: "Séjournez, savourez, profitez. Hôtels, appartements, villas, maisons et restaurants à portée de clic. Akwaba Africa, votre clé du confort et de l’élégance",
          hero3: "Prenez votre envol avec Akwaba Africa ! Trouvez le bon vol, au bon moment, au meilleur prix. Voyagez sereinement, l’Afrique vous attend",
          hero4: "Explorez l’Afrique en toute liberté ! De la citadine au 4x4, trouvez le véhicule idéal pour vos aventures. Akwaba Africa, votre partenaire de route",
          hero5: "Découvrez l’Afrique autrement ! Circuits, excursions et expériences uniques avec Akwaba Africa — votre passeport pour l’aventure. ",
          hero6: "Voyagez au cœur de l’Afrique authentique. Des destinations de rêve, des expériences inoubliables, une organisation sur mesure. Akwaba Africa, l’art de voyager autrement ",
          bookNow: "Réserver maintenant",

          // DISCOVER SECTION
          discover: "Découvrez",

          // SERVICES SECTION
          accommodationTitle: "Hébergements",
          accommodationText:
            "Séjournez dans les meilleurs hôtels, maisons, villas ou appartements. Confort et hospitalité garantis !",
          flightTitle: "Réservation de vol",
          flightText:
            "Réservez vos billets d’avion facilement et au meilleur prix avec Akwaba Africa.",
          carTitle: "Location de voiture",
          carText:
            "Voyagez librement à votre rythme avec nos véhicules fiables et abordables.",
          restaurantTitle: "Restaurants",
          restaurantText:
            "Savourez la gastronomie africaine : réservez dans les meilleurs restaurants.",
          circuitTitle: "Circuits touristiques",
          circuitText:
            "Découvrez des circuits uniques et authentiques à travers la beauté de l’Afrique.",
          tourismTitle: "Tourisme & Découverte",
          tourismText:
            "Vivez des expériences inoubliables à travers les paysages et cultures africaines.",

          // FOOTER
          aboutUs: "À propos de nous",
          aboutText:
            "Akwaba Africa est votre passerelle vers l’Afrique. Nous vous aidons à réserver vos vols, hébergements, locations de voiture et circuits touristiques en toute simplicité.",
          quickLinks: "Liens rapides",
          terms: "Conditions d'utilisation",
          privacy: "Politique de confidentialité",
          help: "Aide et support",
          newsletter: "Abonnez-vous à notre newsletter",
          newsletterText:
            "Recevez nos meilleures offres et nouveautés directement dans votre boîte mail.",
          subscribe: "S'abonner",
          rights: "© 2025 Akwaba Africa. Tous droits réservés.",
          followUs: "Suivez-nous",
          offices: "Nos bureaux",
          
        },
      },

      en: {
        translation: {
          home: "Home",
          flight: "Flight reservation",
          accommodation: "Accommodation",
          car: "Car rental",
          tourism: "Tourism",
          circuit: "Tourist circuits",
          contact: "Contact",

          hero1: "Akwaba Africa: The African online booking platform",
          hero2: "Book your next trip to Africa",
          hero3: "Your adventure begins here",
          hero4: "Travel, explore, and enjoy",
          hero5: "Akwaba Africa: Your journey, our passion!",
          hero6: "Book your next trip to Africa",
          bookNow: "Book Now",

          discover: "Discover",

          accommodationTitle: "Accommodations",
          accommodationText:
            "Stay in the best hotels, homes, villas, or apartments. Comfort and hospitality guaranteed!",
          flightTitle: "Flight Booking",
          flightText:
            "Book your plane tickets easily and at the best prices with Akwaba Africa.",
          carTitle: "Car Rental",
          carText:
            "Travel freely at your own pace with our reliable and affordable vehicles.",
          restaurantTitle: "Restaurants",
          restaurantText:
            "Taste African gastronomy: reserve a table in the best restaurants.",
          circuitTitle: "Tourist Circuits",
          circuitText:
            "Discover unique and authentic tours to explore Africa’s beauty.",
          tourismTitle: "Tourism & Discovery",
          tourismText:
            "Live unforgettable experiences through Africa’s landscapes, cultures, and people.",

          aboutUs: "About us",
          aboutText:
            "Akwaba Africa is your gateway to Africa. We help you book flights, accommodations, car rentals, and tourist circuits with ease.",
          quickLinks: "Quick Links",
          terms: "Terms of Use",
          privacy: "Privacy Policy",
          help: "Help & Support",
          newsletter: "Subscribe to our newsletter",
          newsletterText:
            "Get our best deals and updates straight to your inbox.",
          subscribe: "Subscribe",
          rights: "© 2025 Akwaba Africa. All rights reserved.",
          followUs: "Follow us",
          offices: "Our offices",
        },
      },

      zh: {
        translation: {
          home: "首页",
          flight: "航班预订",
          accommodation: "住宿",
          car: "租车",
          tourism: "旅游",
          circuit: "旅游线路",
          contact: "联系我们",

          hero1: "Akwaba Africa：非洲在线预订平台",
          hero2: "预订您下一次的非洲之旅",
          hero3: "您的冒险从这里开始",
          hero4: "旅行、探索、享受",
          hero5: "Akwaba Africa：您的旅程，我们的热情！",
          hero6: "立即预订您的非洲之旅",
          bookNow: "立即预订",

          discover: "探索",

          accommodationTitle: "住宿",
          accommodationText: "入住最好的酒店、公寓或别墅。舒适与热情保证！",
          flightTitle: "航班预订",
          flightText: "通过 Akwaba Africa 轻松预订航班，享受最佳价格。",
          carTitle: "租车",
          carText: "以自己的节奏自由出行，享受可靠且实惠的车辆。",
          restaurantTitle: "餐厅",
          restaurantText: "品尝非洲美食：预订最佳餐厅座位。",
          circuitTitle: "旅游线路",
          circuitText: "探索独特而真实的路线，欣赏非洲之美。",
          tourismTitle: "旅游与发现",
          tourismText: "通过非洲的风景、文化和人民体验难忘的旅程。",

          aboutUs: "关于我们",
          aboutText:
            "Akwaba Africa 是您通往非洲的门户。我们帮助您轻松预订航班、住宿、租车和旅游线路。",
          quickLinks: "快速链接",
          terms: "使用条款",
          privacy: "隐私政策",
          help: "帮助与支持",
          newsletter: "订阅我们的新闻通讯",
          newsletterText: "获取我们的最佳优惠和最新消息，直接发送到您的邮箱。",
          subscribe: "订阅",
          rights: "© 2025 Akwaba Africa. 保留所有权利。",
          followUs: "关注我们",
          offices: "我们的办事处",
        },
      },

      es: {
        translation: {
          home: "Inicio",
          flight: "Reserva de vuelo",
          accommodation: "Alojamiento",
          car: "Alquiler de coche",
          tourism: "Turismo",
          circuit: "Circuitos turísticos",
          contact: "Contacto",

          hero1: "Akwaba Africa: La plataforma africana de reservas en línea",
          hero2: "Reserva tu próximo viaje a África",
          hero3: "Tu aventura comienza aquí",
          hero4: "Viaja, explora y disfruta",
          hero5: "Akwaba Africa: ¡Tu viaje, nuestra pasión!",
          hero6: "Reserva tu próximo viaje a África",
          bookNow: "Reservar ahora",

          discover: "Descubrir",

          accommodationTitle: "Alojamientos",
          accommodationText:
            "Alójate en los mejores hoteles, casas, villas o apartamentos. ¡Comodidad y hospitalidad garantizadas!",
          flightTitle: "Reserva de vuelo",
          flightText:
            "Reserva tus billetes de avión fácilmente y al mejor precio con Akwaba Africa.",
          carTitle: "Alquiler de coches",
          carText:
            "Viaja libremente a tu propio ritmo con nuestros vehículos fiables y asequibles.",
          restaurantTitle: "Restaurantes",
          restaurantText:
            "Disfruta de la gastronomía africana: reserva en los mejores restaurantes.",
          circuitTitle: "Circuitos turísticos",
          circuitText:
            "Descubre recorridos únicos y auténticos por la belleza de África.",
          tourismTitle: "Turismo y descubrimiento",
          tourismText:
            "Vive experiencias inolvidables a través de los paisajes y culturas de África.",

          aboutUs: "Sobre nosotros",
          aboutText:
            "Akwaba Africa es tu puerta de entrada a África. Te ayudamos a reservar vuelos, alojamientos, alquileres de coches y circuitos turísticos fácilmente.",
          quickLinks: "Enlaces rápidos",
          terms: "Términos de uso",
          privacy: "Política de privacidad",
          help: "Ayuda y soporte",
          newsletter: "Suscríbete a nuestro boletín",
          newsletterText:
            "Recibe nuestras mejores ofertas y novedades directamente en tu correo electrónico.",
          subscribe: "Suscribirse",
          rights: "© 2025 Akwaba Africa. Todos los derechos reservados.",
          followUs: "Síguenos",
          offices: "Nuestras oficinas",
        },
      },
    },
    fallbackLng: "fr",
    interpolation: { escapeValue: false },
  });

export default i18n;
