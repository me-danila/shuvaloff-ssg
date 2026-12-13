import type { HtmlLang } from "@/lib/i18n/routing";

export const CONTACTS_COPY = {
    ru: {
        linksTitle: "Об отеле и проживании",
        title: "Контакты отеля ACADEMIA Особняк Шувалова",
        description:
            "Адрес отеля ACADEMIA Особняк Шувалова в Санкт-Петербурге — ул. Моховая, 10. Карта проезда, телефон и почта круглосуточного отдела бронирования.",
        facade: "Вечерний фасад особняка на Моховой улице",
        room: "Завтрак в номере особняка",
        restaurant: "Зал ресторана с хрустальной люстрой",
        intro: "На тихой Моховой улице, недалеко от Летнего сада, вас ждёт бутик-отель в особняке графа Шувалова XIX века. Начните утро с графского завтрака, прогуляйтесь по набережной Фонтанки, а вечером вернитесь к ужину под хрустальной люстрой.",
        times: "Стандартное время заезда — с 14:00, выезда — до 12:00",
    },
    en: {
        linksTitle: "Explore the hotel",
        title: "Contact ACADEMIA Mansion Shuvaloff",
        description:
            "Find ACADEMIA Mansion Shuvaloff at 10 Mokhovaya Street in Saint Petersburg. View the map or contact our 24-hour reservations team by phone or email.",
        facade: "The mansion on Mokhovaya Street at dusk",
        room: "Breakfast in a guest room",
        restaurant: "The restaurant beneath a crystal chandelier",
        intro: "Our boutique hotel occupies Count Shuvalov’s 19th-century mansion on quiet Mokhovaya Street, a short walk from the Summer Garden. Enjoy the Count’s breakfast, stroll along the Fontanka and return for dinner beneath a crystal chandelier.",
        times: "Standard check-in from 14:00 and check-out by 12:00",
    },
    it: {
        linksTitle: "Scopri l’hotel",
        title: "Contatti — ACADEMIA Palazzo Shuvaloff",
        description:
            "ACADEMIA Palazzo Shuvaloff si trova in via Mokhovaya 10, a San Pietroburgo. Consulta la mappa o contatta l’ufficio prenotazioni 24 ore su 24 per telefono o email.",
        facade: "La facciata del palazzo al tramonto",
        room: "Colazione in camera",
        restaurant: "Sala del ristorante con lampadario di cristallo",
        intro: "A pochi passi dal Giardino d’Estate, il nostro boutique hotel occupa il palazzo ottocentesco del conte Shuvalov. Iniziate la giornata con la colazione del conte, passeggiate lungo la Fontanka e tornate per cenare sotto il lampadario di cristallo.",
        times: "Orari standard di check-in dalle 14:00 e check-out entro le 12:00",
    },
    de: {
        linksTitle: "Das Hotel entdecken",
        title: "Kontakt — ACADEMIA Shuvaloff-Anwesen",
        description:
            "ACADEMIA Shuvaloff-Anwesen in der Mokhova-Straße 10 in Sankt Petersburg. Hier finden Sie die Karte und erreichen unser Reservierungsteam rund um die Uhr.",
        facade: "Das Herrenhaus in der Abenddämmerung",
        room: "Frühstück auf dem Zimmer",
        restaurant: "Restaurant mit Kristalllüster",
        intro: "Unser Boutiquehotel liegt im Herrenhaus des Grafen Schuwalow aus dem 19. Jahrhundert, nur einen kurzen Spaziergang vom Sommergarten entfernt. Beginnen Sie den Tag mit einem Grafenfrühstück, flanieren Sie an der Fontanka und genießen Sie abends ein Dinner unter dem Kristalllüster.",
        times: "Reguläre Anreise ab 14:00 Uhr, Abreise bis 12:00 Uhr",
    },
    fr: {
        linksTitle: "Découvrir l’hôtel",
        title: "Contact — ACADEMIA Maison de Maître de Shuvaloff",
        description:
            "Retrouvez ACADEMIA au 10, rue Mokhovaya à Saint-Pétersbourg. Consultez le plan ou joignez le service de réservation par téléphone ou e-mail 24 h/24.",
        facade: "La façade de la demeure au crépuscule",
        room: "Petit-déjeuner en chambre",
        restaurant: "Salle du restaurant avec lustre en cristal",
        intro: "À quelques pas du Jardin d’été, notre hôtel de charme occupe la demeure du comte Chouvalov, construite au XIXᵉ siècle. Savourez le petit-déjeuner du comte, longez les quais de la Fontanka puis retrouvez la lumière du lustre en cristal pour le dîner.",
        times: "Horaires habituels d’arrivée et de départ : arrivée dès 14 h, départ au plus tard à 12 h",
    },
    es: {
        linksTitle: "Descubre el hotel",
        title: "Contacto — ACADEMIA Mansión Shuvaloff",
        description:
            "Encuentra ACADEMIA Mansión Shuvaloff en la calle Mokhovaya, 10, en San Petersburgo. Consulta el mapa o contacta con reservas las 24 horas por teléfono o correo.",
        facade: "La fachada de la mansión al anochecer",
        room: "Desayuno en la habitación",
        restaurant: "Restaurante con lámpara de cristal",
        intro: "A pocos pasos del Jardín de Verano, nuestro hotel boutique ocupa la mansión del conde Shuvalov, construida en el siglo XIX. Disfruta del desayuno del conde, pasea junto al río Fontanka y vuelve para cenar bajo la lámpara de cristal.",
        times: "Horario habitual de entrada a partir de las 14:00 y salida hasta las 12:00",
    },
} satisfies Record<HtmlLang, Record<string, string>>;

export const CONTACT_LINKS = [
    {
        href: "/rooms/",
        ru: "Номера и люксы",
        en: "Rooms and suites",
        it: "Camere e suite",
        de: "Zimmer und Suiten",
        fr: "Chambres et suites",
        es: "Habitaciones y suites",
    },
    {
        href: "/sales/",
        ru: "Специальные предложения",
        en: "Special offers",
        it: "Offerte speciali",
        de: "Sonderangebote",
        fr: "Offres spéciales",
        es: "Ofertas especiales",
    },
    {
        href: "/services/all/",
        ru: "Услуги отеля",
        en: "Hotel services",
        it: "Servizi dell’hotel",
        de: "Hotelservices",
        fr: "Services de l’hôtel",
        es: "Servicios del hotel",
    },
    {
        href: "/history/",
        ru: "История особняка",
        en: "History of the mansion",
        it: "Storia del palazzo",
        de: "Geschichte des Hauses",
        fr: "Histoire de la demeure",
        es: "Historia de la mansión",
    },
    {
        href: "/reviews/",
        ru: "Отзывы гостей",
        en: "Guest reviews",
        it: "Recensioni degli ospiti",
        de: "Gästebewertungen",
        fr: "Avis des clients",
        es: "Opiniones de huéspedes",
    },
    {
        href: "/rewards/",
        ru: "Программа привилегий",
        en: "Loyalty program",
        it: "Programma fedeltà",
        de: "Treueprogramm",
        fr: "Programme de fidélité",
        es: "Programa de fidelización",
    },
] satisfies Array<{ href: string } & Record<HtmlLang, string>>;
