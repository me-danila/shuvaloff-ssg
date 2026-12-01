"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import BookingForm from "./BookingForm";

export function BookingFormDesktop({ offer }: { offer?: string }) {
    const isDesktop = useMediaQuery("(min-width: 1280px)");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // По умолчанию на сервере и до гидратации рендерим как для десктопа
    if (!mounted) return <BookingForm offer={offer} />;

    if (!isDesktop) return null;

    return <BookingForm offer={offer} />;
}

export function BookingFormMobile({ offer }: { offer?: string }) {
    const isDesktop = useMediaQuery("(min-width: 1280px)");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || isDesktop) return null;

    return <BookingForm offer={offer} />;
}
