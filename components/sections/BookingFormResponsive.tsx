"use client";

import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import BookingForm, { type BookingFormProps } from "./BookingForm";

export function BookingFormDesktop(props: BookingFormProps) {
    const isDesktop = useMediaQuery("(min-width: 1280px)");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // По умолчанию на сервере и до гидратации рендерим как для десктопа
    if (!mounted) return <BookingForm {...props} />;

    if (!isDesktop) return null;

    return <BookingForm {...props} />;
}

export function BookingFormMobile(props: BookingFormProps) {
    const isDesktop = useMediaQuery("(min-width: 1280px)");
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted || isDesktop) return null;

    return <BookingForm {...props} />;
}
