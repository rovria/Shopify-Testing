// components/layout/PageTransition.tsx
//
// Wraps page content with a fade transition on every route change.
//
// How it works:
//   usePathname() returns the current URL path.
//   We use it as the `key` prop on the motion.div.
//   When the key changes (new page), React unmounts the old div
//   and mounts a new one — AnimatePresence catches the unmount
//   and plays the exit animation before removal.
//
// WHY A SEPARATE COMPONENT?
//   usePathname() is a hook — hooks require 'use client'.
//   layout.tsx is a server component and can't use hooks.
//   So we extract just this piece into a client component,
//   keeping the rest of layout.tsx on the server.
//
// DESIGN DECISION — subtle fade, not a slide:
//   Luxury transitions are understated. A full-page slide would feel
//   like a mobile app. A quick opacity fade feels editorial and calm.

'use client'

import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={pathname}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{
          duration: 0.4,
          ease: [0.25, 0.1, 0.25, 1],
        }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}