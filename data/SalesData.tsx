import type { Locale } from "@/lib/i18n/routing";

export type SaleLink = {
    label: string;
    href: string;
};

export type Sale = {
    title: string;
    subtitle: string;
    imgUrl: string;
    mediaObjectPosition?: string;
    bookingUrl: string;
    bookingCtaHref?: string;
    scenario?: {
        season: string;
        period?: string;
        objectPosition: string;
        imgUrl?: string;
        description: string;
    };
    actionType?: "booking" | "details";
    /**
     * Второй, outline-CTA под кнопкой брони: ведет на страницу предложения.
     * Путь пишем без локали — карточка локализует его сама.
     */
    detailsUrl?: string;
};

export const AllSales: Record<Locale, Sale[]> = {
    ru: [
        {
            title: "Графский Новый год в особняке",
            subtitle:
                "Встречайте Новый год 31 декабря в гостях у графа Шувалова",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/09/00204123-cb56-4391-9.png",
            bookingUrl: "/booking/?&be-offer=1007568%2C997212",
            bookingCtaHref:
                "https://academia-shuvaloff.ru/booking/?date=2026-12-31",
            detailsUrl: "/new-year-2027/",
        },
        {
            title: "Промокод GENIUS",
            subtitle:
                "Получите бонус при первом бронировании на сайте. Гарантия лучшей цены",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/a05a9ff67a6d51f6afd4cb1ef1e2cbdff77fdc6f-1.avif",
            bookingUrl: "/booking/?promo-code-plain=genius",
        },
        {
            title: "Раннее бронирование",
            subtitle: "Планируйте поездку заранее от 3 ночей со скидкой 20%",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/stay.avif",
            bookingUrl: "/booking?be-offer=588665",
        },
        {
            title: "Длительное проживание",
            subtitle: "Скидка 20% при бронировании от 5 ночей",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/IMG_1062.avif",
            bookingUrl: "/booking?be-offer=588673",
        },
        {
            title: "Графская зима",
            scenario: {
                season: "Зима",
                objectPosition: "14% center",
                period: "декабрь — февраль",
                description:
                    "Согревающий сценарий отдыха на 2 дня в предновогодней атмосфере",
            },
            subtitle: "Зимний сценарий отдыха в предновогодней атмосфере",
            imgUrl: "/images/counts-winter/hero.webp",
            bookingUrl: "/booking/?&be-offer=1007411",
            detailsUrl: "/counts-winter/",
        },
        {
            title: "День рождения",
            subtitle: "Привилегии для именинников и скидка 20%",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/hbd.avif",
            bookingUrl: "/booking/?be-offer=588931&promo-code-plain=birthday",
        },
        {
            title: "Аэрофлот Бонус",
            subtitle:
                "Отдыхайте в особняке Шувалова и копите мили «Аэрофлот Бонус»! До 1 000 миль за каждую ночь проживания",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/IMG_9448-ГОРИЗОНТАЛЬ.jpg",
            mediaObjectPosition: "center top",
            bookingUrl: "/sales/aeroflot/",
            actionType: "details",
        },
        // Скрыто: предложение пока неактивно.
        // {
        //     title: "В гостях у Графини: Светский этюд в Особняке",
        //     subtitle:
        //         "Отдых в особняке Шувалова с посещением мастер-класса по живописи «В гостях у графини»",
        //     imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/08/%D0%92_%D0%BC%D0%B0%D1%81%D0%BB%D0%BE.avif",
        //     bookingUrl: "/booking/?&be-offer=965554",
        // },
        {
            title: "Графский Петербург",
            scenario: {
                season: "Лето",
                objectPosition: "50% center",
                period: "май — сентябрь",
                description:
                    "Аристократический сценарий отдыха на 3 дня с графским размахом",
            },
            subtitle:
                "Особый отдых в формате пышных аристократических традиций",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/04/Frame-3.png",
            bookingUrl: "/booking?&be-offer=910895",
            detailsUrl: "/aristocratic-spb/",
        },
        {
            title: "Петербург: Погружение в историю",
            subtitle:
                "Отдых в особняке Шувалова с комплиментарным посещением лекции",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/%D0%B3%D1%80%D0%B0%D1%84-2.avif",
            bookingUrl: "/booking/?&be-offer=946722",
        },
        {
            title: "ВАШ ВЫХОДНОЙ КАК ИСКУССТВО",
            scenario: {
                season: "Круглый год",
                objectPosition: "center",
                imgUrl: "/images/weekend-as-art.webp",
                description:
                    "Воскресный день, вдохновленный традициями дворянских домов",
            },
            subtitle:
                "Особый формат, в котором выходной день становится церемонией",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/IMG_9164-2.jpg",
            bookingUrl: "/booking/?&be-offer=804866",
        },
        {
            title: "Свадебное предложение",
            subtitle:
                "Особый сценарий для дня вашей свадьбы в графском особняке",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/AP_162.jpg",
            bookingUrl: "/booking/?&be-offer=588988&promo-code-plain=wedding",
        },
        {
            title: "Командировка",
            subtitle:
                "Рабочая поездка, где о вас уже позаботились. Ранний заезд, питание полупансион в ресторане отеля",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/IMG_9300-ГОРИЗОНТАЛЬ.jpg",
            mediaObjectPosition: "center top",
            bookingUrl: "/booking?be-offer=588976&promo-code-plain=work",
        },
        {
            title: "РЖД Бонус",
            subtitle:
                "Скидка 15% на тариф Завтрак включен по программе лояльности РЖД",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/10/IMG_2937-1.avif",
            bookingUrl: "/booking?promo-code-plain=rzd",
        },
        // Скрыто: предложение пока неактивно.
        // {
        //     title: "Семейное путешествие",
        //     subtitle:
        //         "Семейная поездка — маленькое приключение для всех. По промокоду FAMILY мы сделаем ваше путешествие еще теплее и комфортнее",
        //     imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/1fb679af26b0660b3995ee5ffe668aca8196c3dd-1.avif",
        //     bookingUrl:
        //         "/booking?hotel_id=41018&be-offer=611613&promo-code-plain=family",
        // },
        {
            title: "Графская осень",
            scenario: {
                season: "Осень",
                objectPosition: "13% center",
                period: "сентябрь — ноябрь",
                description: "Сценарий отдыха на 2 дня в осеннем Петербурге",
            },
            subtitle:
                "Атмосферный сценарий отдыха с аристократическими традициями",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/09/горизонталь-1.png",
            bookingUrl: "/booking/?&be-offer=972472",
            detailsUrl: "/counts-autumn/",
        },
    ],
    en: [
        {
            title: "Count's New Year at the Mansion",
            subtitle:
                "Celebrate New Year's Eve on 31 December as guests of Count Shuvalov",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/09/00204123-cb56-4391-9.png",
            bookingUrl: "/booking/?&be-offer=1007568%2C997212",
            detailsUrl: "/new-year-2027/",
        },
        {
            title: "GENIUS Promocode",
            subtitle:
                "Get a bonus on your first booking on the site. Best price guarantee",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/a05a9ff67a6d51f6afd4cb1ef1e2cbdff77fdc6f-1.avif",
            bookingUrl: "/booking/?promo-code-plain=genius",
        },
        {
            title: "Early Booking",
            subtitle:
                "Plan your trip in advance for a stay of 3 nights or more and get a 20% discount",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/stay.avif",
            bookingUrl: "/booking?be-offer=588665",
        },
        {
            title: "Long Stay Offer",
            subtitle: "20% off when booking 5 nights or more",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/IMG_1062.avif",
            bookingUrl: "/booking?be-offer=588673",
        },
        {
            title: "Count's Winter",
            scenario: {
                season: "Winter",
                objectPosition: "14% center",
                period: "December – February",
                description:
                    "A cosy two-day winter stay filled with the festive spirit of New Year",
            },
            subtitle: "A winter getaway in the festive run-up to New Year",
            imgUrl: "/images/counts-winter/hero.webp",
            bookingUrl: "/booking/?&be-offer=1007411",
            detailsUrl: "/counts-winter/",
        },
        {
            title: "Birthday Offer",
            subtitle:
                "Special offers for people celebrating their birthdays and a 20% discount",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/hbd.avif",
            bookingUrl: "/booking/?be-offer=588931&promo-code-plain=birthday",
        },
        {
            title: "Aeroflot bonus",
            subtitle:
                "Relax at the Shuvalov Mansion and earn Aeroflot Bonus miles! Up to 1,000 miles for every night's stay.",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/IMG_9448-ГОРИЗОНТАЛЬ.jpg",
            mediaObjectPosition: "center top",
            bookingUrl: "/sales/aeroflot/",
            actionType: "details",
        },
        // Скрыто: предложение пока неактивно.
        // {
        //     title: "Guest of the Countess: A Society Étude at the Mansion",
        //     subtitle:
        //         "A stay at the Shuvalov Mansion with a painting master class, “Guest of the Countess”",
        //     imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/08/%D0%92_%D0%BC%D0%B0%D1%81%D0%BB%D0%BE.avif",
        //     bookingUrl: "/booking/?&be-offer=965554",
        // },
        {
            title: "Aristocratic St. Petersburg",
            scenario: {
                season: "Summer",
                objectPosition: "50% center",
                period: "May – September",
                description:
                    "Three days in St Petersburg in the grand tradition of the aristocracy",
            },
            subtitle:
                "A unique getaway steeped in opulent aristocratic traditions",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/04/Frame-3.png",
            bookingUrl: "/booking?&be-offer=910895",
            detailsUrl: "/aristocratic-spb/",
        },
        {
            title: "St. Petersburg: A Journey into History",
            subtitle:
                "A visit to the Shuvalov Mansion, including a complimentary lecture",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/%D0%B3%D1%80%D0%B0%D1%84-2.avif",
            bookingUrl: "/booking/?&be-offer=946722",
        },
        {
            title: "YOUR WEEKEND AS ART",
            scenario: {
                season: "Year-round",
                objectPosition: "center",
                imgUrl: "/images/weekend-as-art.webp",
                description:
                    "A Sunday inspired by the traditions of noble households",
            },
            subtitle: "A special format where your weekend becomes a ceremony",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/IMG_9164-2.jpg",
            bookingUrl: "/booking/?&be-offer=804866",
        },
        {
            title: "Wedding Offer",
            subtitle:
                "A Special Itinerary for Your Wedding Day at a County Mansion",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/AP_162.jpg",
            bookingUrl: "/booking/?&be-offer=588988&promo-code-plain=wedding",
        },
        {
            title: "Business Trip",
            subtitle:
                "A business trip where you're already taken care of. Early check-in, half-board meals in the hotel restaurant",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/07/IMG_9300-ГОРИЗОНТАЛЬ.jpg",
            mediaObjectPosition: "center top",
            bookingUrl: "/booking?be-offer=588976&promo-code-plain=work",
        },
        {
            title: "RZD Bonus",
            subtitle:
                "15% discount on Breakfast Included rate via RZD loyalty program",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/10/IMG_2937-1.avif",
            bookingUrl: "/booking?promo-code-plain=rzd",
        },
        // Скрыто: предложение пока неактивно.
        // {
        //     title: "Family Journey",
        //     subtitle:
        //         "A family trip is a little adventure for everyone. Use the promo code FAMILY, and we’ll make your trip even cozier and more comfortable",
        //     imgUrl: "https://academia.spb.ru/wp-content/uploads/2025/09/1fb679af26b0660b3995ee5ffe668aca8196c3dd-1.avif",
        //     bookingUrl:
        //         "/booking?hotel_id=41018&be-offer=611613&promo-code-plain=family",
        // },
        {
            title: "Count's Autumn",
            scenario: {
                season: "Autumn",
                objectPosition: "13% center",
                period: "September – November",
                description: "A two-day autumn escape in St Petersburg",
            },
            subtitle:
                "An atmospheric getaway scripted around aristocratic traditions",
            imgUrl: "https://academia.spb.ru/wp-content/uploads/2026/09/горизонталь-1.png",
            bookingUrl: "/booking/?&be-offer=972472",
            detailsUrl: "/counts-autumn/",
        },
    ],
};
