//1

'use client'
import { WishlistProvider } from '@/context/WishlistContext'
import React, { useState } from 'react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'

export default function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())
  return (
    <QueryClientProvider client={queryClient}>
        <WishlistProvider>
      {children}
        </WishlistProvider>
      <ToastContainer position="top-right" />
    </QueryClientProvider>
  )
}
