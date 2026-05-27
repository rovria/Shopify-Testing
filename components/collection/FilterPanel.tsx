'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface FilterCategory {
  id: string
  label: string
  options: { id: string; label: string }[]
}

const FILTER_CATEGORIES: FilterCategory[] = [
  {
    id: 'size',
    label: 'SIZE',
    options: [
      { id: 'xs', label: 'XS' },
      { id: 's',  label: 'S'  },
      { id: 'm',  label: 'M'  },
      { id: 'l',  label: 'L'  },
    ],
  },
  {
    id: 'color',
    label: 'COLOR',
    options: [
      { id: 'black', label: 'Black' },
      { id: 'white', label: 'White' },
      { id: 'grey',  label: 'Grey'  },
      { id: 'olive', label: 'Olive' },
    ],
  },
  {
    id: 'type',
    label: 'PRODUCT TYPE',
    options: [
      { id: 'hoodies',     label: 'Hoodies'     },
      { id: 'tshirts',     label: 'T-Shirts'    },
      { id: 'cargos',      label: 'Cargos'      },
      { id: 'accessories', label: 'Accessories' },
    ],
  },
]

interface FilterPanelProps {
  open: boolean
  onClose: () => void
  productCount: number
}

export default function FilterPanel({ open, onClose, productCount }: FilterPanelProps) {
  const [selected, setSelected] = useState<Set<string>>(new Set())

  function toggle(id: string) {
    setSelected((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const activeCount = selected.size

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          initial={{ x: '-100%' }}
          animate={{ x: 0 }}
          exit={{ x: '-100%' }}
          transition={{ duration: 0.38, ease: [0.19, 1, 0.22, 1] as const }}
          /* Sits directly below the sticky filter bar */
          style={{ top: 'var(--filter-panel-top)' }}
          className="fixed left-0 bottom-0 z-30 w-[360px] bg-white border-r border-[#E5E5E5] flex flex-col"
          aria-label="Product filters"
        >

          {/* ── Scrollable filter list ─────────────────────────── */}
          <div className="flex-1 overflow-y-auto px-6 py-7 space-y-8">
            {FILTER_CATEGORIES.map((cat) => (
              <div key={cat.id}>

                {/* Category heading */}
                <p className="font-serif text-[9px] tracking-[0.22em] uppercase text-stone-400 mb-4">
                  Filter Category
                </p>

                {/* Options */}
                <ul className="space-y-0">
                  {cat.options.map((opt) => {
                    const isOn = selected.has(opt.id)
                    return (
                      <li key={opt.id}>
                        <button
                          onClick={() => toggle(opt.id)}
                          className="flex items-center gap-3 w-full py-2 group"
                          aria-pressed={isOn}
                        >
                          {/* Circle indicator */}
                          <span
                            className={cn(
                              'w-3 h-3 rounded-full border shrink-0 flex items-center justify-center transition-colors duration-150',
                              isOn
                                ? 'border-black bg-black'
                                : 'border-stone-400 bg-transparent group-hover:border-black'
                            )}
                          >
                            {isOn && (
                              <span className="w-1 h-1 rounded-full bg-white" />
                            )}
                          </span>

                          {/* Label */}
                          <span
                            className={cn(
                              'font-serif text-[11px] tracking-[0.12em] uppercase transition-colors duration-150',
                              isOn ? 'text-black' : 'text-stone-500 group-hover:text-black'
                            )}
                          >
                            {opt.label}
                          </span>
                        </button>
                      </li>
                    )
                  })}
                </ul>

              </div>
            ))}
          </div>

          {/* ── Show items button ──────────────────────────────── */}
          <div className="shrink-0 px-6 pb-6 pt-4 border-t border-[#E5E5E5]">
            <button
              onClick={onClose}
              className="w-full bg-black text-white font-serif text-[10px] tracking-[0.22em] uppercase py-3 rounded-full hover:bg-stone-900 transition-colors duration-200"
            >
              {activeCount > 0
                ? `Show Results (${activeCount} filter${activeCount === 1 ? '' : 's'})`
                : `Show ${productCount} Items`}
            </button>
          </div>

        </motion.aside>
      )}
    </AnimatePresence>
  )
}
