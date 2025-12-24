
"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export default function ScrollRestoration() {
    const pathname = usePathname();

    useEffect(() => {
        // Save scroll position on unload
        const saveScrollPos = () => {
            sessionStorage.setItem(
                `scrollPos:${pathname}`,
                JSON.stringify({ x: window.scrollX, y: window.scrollY })
            );
        };

        // Restore scroll position
        const restoreScrollPos = () => {
            const saved = sessionStorage.getItem(`scrollPos:${pathname}`);
            if (saved) {
                const { x, y } = JSON.parse(saved);
                window.scrollTo(x, y);
            } else {
                window.scrollTo(0, 0);
            }
        };

        // Save on route change (before leaving)
        window.addEventListener("beforeunload", saveScrollPos);
        // Save on navigation (Next.js soft navigation)
        const handleRouteChange = () => saveScrollPos();
        window.addEventListener("popstate", handleRouteChange);

        // Restore on mount
        restoreScrollPos();

        return () => {
            window.removeEventListener("beforeunload", saveScrollPos);
            window.removeEventListener("popstate", handleRouteChange);
        };
    }, [pathname]);

    return null;
}