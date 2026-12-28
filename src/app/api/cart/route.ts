
import { NextResponse } from 'next/server'
import { cookies } from 'next/headers'          
import { decode } from 'next-auth/jwt'



// async function getNextAuthToken() {
//   const cookieStore = cookies()
//   const sessionToken =
//     (await cookieStore).get('next-auth.session-token')?.value ||
//     (await cookieStore).get('__Secure-next-auth.session-token')?.value

//   if (!sessionToken) return null

//   const decoded = await decode({
//     token: sessionToken,
//     secret: process.env.NEXTAUTH_SECRET!,
//   })

//   return (decoded as any)?.token || (decoded as any)?.user?.token || null
// }

// export async function POST(req: Request) {
//   try {
//     const { productId, count } = await req.json()
//     const token = await getNextAuthToken()

//     if (!token) {
//       return NextResponse.json(
//         { message: 'Unauthorized: please log in' },
//         { status: 401 }
//       )
//     }

//     const res = await fetch('https://ecommerce.routemisr.com/api/v1/cart', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//         token: String(token),
//       },
//       body: JSON.stringify({ productId, count: count ?? 1 }),
//     })

//     const data = await res.json()
//     return NextResponse.json(data, { status: res.status })
//   } catch {
//     return NextResponse.json(
//       { message: 'Internal Server Error' },
//       { status: 500 }
//     )
//   }
// }





//change
import { NextRequest } from 'next/server';
import { getToken } from 'next-auth/jwt';
export async function GET(req: NextRequest) {
  const token = await getToken({ req });

  // 🔒 Check authentication
  if (!token) {
    return NextResponse.json({ message: 'Unauthorized: please log in' }, { status: 401 });
  }

  try {
    // 🛒 Fetch the cart data from your external API
    const res = await fetch(`${process.env.API}/cart`, {
      method: 'GET',
      headers: {
        token: token.token as string,
      },
    });

    // ⚠️ If the external API fails or returns non-JSON
    if (!res.ok) {
      const text = await res.text();
      return NextResponse.json({ message: 'Failed to fetch from external API', details: text }, { status: res.status });
    }

    const payload = await res.json();

    // ✅ Return the API response to frontend
    return NextResponse.json(payload, { status: res.status });
  } catch (err: any) {
    console.error('Error in /api/cart route:', err);
    return NextResponse.json({ message: 'Internal server error' }, { status: 500 });
  }
}

