import { createGiveaway, giveawayImages } from "@/data/giveaway";
import { siberianLights } from "@/data/siberianLightsData";

const order = "Закажите в «Anna Bistrot» завтрак питерского интеллигента";

export const annaBistrot = createGiveaway({
    path: "/annabistrot/",
    partner: "Anna Bistrot",
    logo: {
        src: "/images/annabistrot/logo.svg",
        alt: "Anna Bistrot",
        width: 168,
        height: 72,
        compact: true,
    },
    interior: "/images/annabistrot/interior.jpg",
    successBackground: giveawayImages.hero,
    backgroundAlt: "Фасад особняка Шувалова на Моховой улице",
    order: `${order}.`,
    formIntro: `${order} и заполните форму — так вы станете участником розыгрыша.`,
    mobileDiscountNote:
        "После регистрации вы получите промокод на скидку 15% на проживание в ACADEMIA",
    period: "Акция действует с 11 декабря по 11 января включительно.",
    room: "Супериор",
    roomDescription: "супериоре",
    reservationEmail: "reservation@academia-suites.ru",
    promoCode: siberianLights.copy.success.promoCode,
    bookingHref: siberianLights.copy.success.booking.href,
    utmSource: "annabistrot",
    rulesUrl: siberianLights.rulesUrl,
});
