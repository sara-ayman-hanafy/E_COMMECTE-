// 'use client'

// import React from 'react'
// import { useMutation } from '@tanstack/react-query'
// import { toast } from 'react-toastify'

// async function addProductRequest(productId: string) {
//   const res = await fetch('/api/cart', {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({ productId, count: 1 }),
//   })

//   let data: any = null
//   const text = await res.text() //  read as text first to inspect content

//   try {
//     data = JSON.parse(text)
//   } catch {
//     console.error('Non-JSON response from /api/cart', text)
//     throw new Error('Server returned invalid JSON — check if API/cart route or auth is working')
//   }
//   if (!res.ok) {
//     throw new Error(data?.message || 'Add to cart failed')
//   }

//   return data
// }
// export default function ProductItemBtn({
//   id,
//   revealOnParentHover = true,
//   className = '',
// }: {
//   id: string
//   revealOnParentHover?: boolean
//   className?: string
// }) {
//   const { mutate, isPending } = useMutation({
//     mutationFn: (productId: string) => addProductRequest(productId),
//     onSuccess: (data: any) => {
//       toast.success(data?.message ?? 'Added to cart')
//       console.log('Cart success data:', data)
//     },
//     onError: (err: any) => toast.error(err?.message ?? 'Add to cart failed'),
//   })

//   const base =
//     'w-full bg-main text-white py-2 rounded-md transition-all duration-300 flex items-center justify-center'
//   const revealClasses =
//     'translate-y-10 opacity-0 pointer-events-none group-hover:translate-y-0 group-hover:opacity-100 group-hover:pointer-events-auto'
//   const visibleClasses = 'translate-y-0 opacity-100 pointer-events-auto'
//   return (
//     <button
//       onClick={() => mutate(id)}
//       disabled={isPending}
//       className={`${base} ${revealOnParentHover ? revealClasses : visibleClasses} ${className}`}
//     >
//       {isPending ? (
//         <i className="fa-solid fa-spinner fa-spin" />
//       ) : (
//         <>
//         <i className="fa-solid fa-plus mx-2" /> Add to Cart
//         </>
//       )}
//     </button>
//   )
// }

'use client';

import React from 'react';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'react-toastify';

async function addProductRequest(productId: string) {
  const res = await fetch('/api/cart', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, count: 1 }),
  });

  const text = await res.text();

  let data;
  try {
    data = JSON.parse(text);
  } catch {
    console.error('Non-JSON response from /api/cart:', text);
    throw new Error('Server returned invalid JSON — check API/cart route');
  }

  if (!res.ok) throw new Error(data?.error || 'Add to cart failed');
  return data;
}

export default function ProductItemBtn({ id }: { id: string }) {
  const { mutate, isPending } = useMutation({
    mutationFn: addProductRequest,
    onSuccess: (data) => {
      toast.success(data?.message || 'Added to cart');
    },
    onError: (err: any) => {
      toast.error(err?.message || 'Add to cart failed');
    },
  });

  return (
    <button
      onClick={() => mutate(id)}
      disabled={isPending}
      className="w-full bg-main text-white py-2 rounded-md flex justify-center items-center"
    >
      {isPending ? (
        <i className="fa-solid fa-spinner fa-spin" />
      ) : (
        <>
          <i className="fa-solid fa-plus mx-2" /> Add to Cart
        </>
      )}
    </button>
  );
}
