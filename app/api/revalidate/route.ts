import { revalidatePath } from 'next/cache'
import { type NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const secret = req.headers.get('authorization')
    if (process.env.SANITY_REVALIDATE_SECRET && secret !== `Bearer ${process.env.SANITY_REVALIDATE_SECRET}`) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 })
    }

    await req.json()

    // Invalidate the internal locale paths used by the public routes.
    for (const locale of ['en', 'vi']) {
      revalidatePath(`/${locale}`, 'layout')
    }

    return NextResponse.json({ revalidated: true, now: Date.now() })
  } catch (err: any) {
    return NextResponse.json({ message: err.message }, { status: 500 })
  }
}
