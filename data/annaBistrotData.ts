import { createGiveaway, giveawayImages } from "@/data/giveaway";
import { siberianLights } from "@/data/siberianLightsData";

const order = "Закажите в Anna Bistrot «Завтрак питерского интеллигента»";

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
    applicationStepText:
        "Заполните форму на этой странице.\nУкажите телефон и электронную почту\nдля\u00a0связи.",
    mobileDiscountNote:
        "После регистрации вы получите промокод на скидку 15% на проживание в ACADEMIA",
    period: "Акция действует с 11 декабря\nпо 11 января включительно.",
    invitationNote: "\nДождитесь розыгрыша — мы свяжемся с победителем.",
    prizeHotelName: "ACADEMIA особняк Шувалова",
    room: "Супериор",
    prizeRoomLabel: "Супериор",
    roomDescription: "супериоре",
    reservationEmail: "reservation@academia-suites.ru",
    promoCode: siberianLights.copy.success.promoCode,
    bookingHref: siberianLights.copy.success.booking.href,
    utmSource: "annabistrot",
    rulesUrl: siberianLights.rulesUrl,
});
