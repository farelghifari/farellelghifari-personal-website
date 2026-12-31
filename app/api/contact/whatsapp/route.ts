import { NextResponse } from 'next/server'
import { resolveWhatsAppUrl } from '@/lib/contact-privacy'

export const dynamic = 'force-dynamic'

export async function GET() {
  return NextResponse.redirect(resolveWhatsAppUrl(), 302)
}
