// src/components/PageTransition.tsx

"use client";

import { motion } from "framer-motion";
import { usePathname } from "next/navigation";

const variants = {
    hidden: { opacity: 0, x: -20, y: 0 },
    enter: { opacity: 1, x: 0, y: 0 },
    exit: { opacity: 0, x: 20, y: 0 },
};

export default function PageTransition({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname(); // Re-renders on route change

    return (
        <motion.main
            key={pathname} // Important: triggers animation on route change
            variants={variants}
            initial="hidden"
            animate="enter"
            exit="exit"
            transition={{
                type: "spring",
                stiffness: 300,
                damping: 30,
                duration: 0.5,
            }}
        >
            {children}
        </motion.main>
    );
}