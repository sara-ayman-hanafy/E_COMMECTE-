// import { authOptions } from '@/auth'
// import { getServerSession } from 'next-auth'
// //import Cart from './_component/Cart';
// import React from 'react'

// export default async function page() {

//  const session = await getServerSession(authOptions)//await getServerSession(authOptions);

//     console.log(session);

//   return (
//     <div></div>
//   )
// }


 //5 change
 'use client'
import { useQuery } from '@tanstack/react-query'

export default function CartPage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['cart'],
    queryFn: async () => {
      const token = localStorage.getItem('token')
      if (!token) throw new Error('Not authenticated')

      const res = await fetch('/api/cart', { headers: { token } })
      if (res.status === 401) {
        // clear token and redirect
        localStorage.removeItem('token')
        window.location.href = '/auth/login'
        throw new Error('Session expired, redirecting to login')
      }
      if (!res.ok) throw new Error(await res.text())
      return res.json()
    },
  })

  if (isLoading) return <div>Loading cart...</div>
  if (isError) return <div>Error: {(error as Error).message}</div>

  return (
    <div className="p-4">
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
      <pre>{JSON.stringify(data, null, 2)}</pre>
    </div>
  )
}
