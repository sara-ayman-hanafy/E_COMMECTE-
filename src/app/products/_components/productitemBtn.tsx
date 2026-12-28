// 'use client'
// import { addProduct } from '@/app/cart/_actions/addProduct.action'
// import { Button } from '@/components/ui/button'
// import { useMutation } from '@tanstack/react-query'
// import React from 'react'
// import { toast } from 'react-toastify'

// export default function productitemBtn({id}:{id:string}) {
//   const { mutate, isPending , data } = useMutation({ mutationFn: addProduct,
//     onSuccess:(data)=>{
//        toast.success(data?.message)
//     },
//     onError:()=>{
//       toast.error('login first')
//     }
//    })
   
//   return (
   
//         <Button onClick={() => mutate(id)} className="w-full bg-main text-white py-2 rounded-md translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
//           {isPending ? (
//             <i className='fa-solid fa-spin fa-spinner'></i>
//           ) : (
//             <i className="fa-solid fa-plus mx-2 text-white"></i>
//           )}
//           Add to card
         
//         </Button>
//   )
// }
// /*


// */
'use client'
import { addProduct } from '@/app/cart/_actions/addProduct.action'
import { Button } from '@/components/ui/button'
import { useMutation } from '@tanstack/react-query'
import { toast } from 'react-toastify'
import { da } from 'zod/locales'

export default function ProductitemBtn({ id }: { id: string }) {
  const { mutate, isPending,data } = useMutation({
    mutationFn: addProduct,
    onSuccess: (data) => toast.success(data?.message || 'Added to cart!'),
    onError: () => toast.error('Please login first'),
  })
 console.log(data);
  return (
    <Button
      onClick={() => mutate(id)}
      className={`w-full bg-main text-white py-2 rounded-md transition-all duration-300 flex items-center justify-center
        'translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100'}`}
    >
      {isPending ? (
        <i className="fa-solid fa-spin fa-spinner"></i>
      ) : (
        <>
          <i className="fa-solid fa-plus mx-2 text-white"></i>
          Add to Cart
        </>
      )}
    </Button>
  )
}
