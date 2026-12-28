'use server'

import { getTokenAuth } from "@/utilities/getTokenAuth"

export async function addProduct(productId: string) {
  const token = await getTokenAuth()
  if (!token) throw new Error('User not authenticated')

  const res = await fetch(`${process.env.API}/cart`, {
    cache: 'no-store',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      token: String(token),
    },
    body: JSON.stringify({ productId }),
  })

  const payload = await res.json()
  console.log('Add to cart payload:', payload)
  return payload
}




//change 
