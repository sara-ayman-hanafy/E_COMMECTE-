// import { authOptions } from "@/auth"
// import NextAuth from "next-auth"

// const handler = NextAuth(authOptions)

// export { handler as GET, handler as POST }



import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    console.log('Received from client:', body);

    // هنا بتعملي أي لوجيك محتاجاه (زي إضافة منتج للسلة)
    // مبدأياً نرجع رسالة نجاح
    return NextResponse.json({ message: 'Product added to cart successfully' });
  } catch (error) {
    console.error('Error in POST /api/cart:', error);
    return NextResponse.json({ error: 'Failed to add to cart' }, { status: 500 });
  }
}

export async function GET() {
  return NextResponse.json({ message: 'Cart endpoint working' });
}
