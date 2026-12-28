'use client'
import React, { createContext, useContext, useEffect, useState } from 'react'

type WishlistContextType = {
  ids: string[]
  toggle: (id: string) => void
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([])

  useEffect(() => {
    const raw = localStorage.getItem('wishlist')
    if (raw) setIds(JSON.parse(raw))
  }, [])

  useEffect(() => {
    localStorage.setItem('wishlist', JSON.stringify(ids))
  }, [ids])

  function toggle(id: string) {
    setIds(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]))
  }

  return <WishlistContext.Provider value={{ ids, toggle }}>{children}</WishlistContext.Provider>
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used inside WishlistProvider')
  return ctx
}
