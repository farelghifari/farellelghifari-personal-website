// Runtime contact assembly so plain-text phone numbers are never embedded in SSR HTML.

const MASKED_PHONE_DISPLAY = '+62 813 •••• ••77'

// Split base64 segments decoded only on user interaction or server redirect
const _p = ['NjI4', 'MTM0', 'Njg2', 'NDM3Nw==']

function decodeDigits(): string {
  const b64 = _p.join('')
  if (typeof window === 'undefined') {
    return Buffer.from(b64, 'base64').toString('utf8')
  }
  return window.atob(b64)
}

export function getMaskedPhone(): string {
  return MASKED_PHONE_DISPLAY
}

export function resolvePhoneDigits(): string {
  return decodeDigits()
}

export function resolvePhoneFormatted(): string {
  const d = decodeDigits()
  // Format international mobile digits as +CC XXX XXXX XXXX
  return `+${d.slice(0, 2)} ${d.slice(2, 5)} ${d.slice(5, 9)} ${d.slice(9)}`
}

export function resolveWhatsAppUrl(prefillText?: string): string {
  const d = decodeDigits()
  if (!prefillText) return `https://wa.me/${d}`
  return `https://wa.me/${d}?text=${encodeURIComponent(prefillText)}`
}

export function downloadVCard(options?: {
  email?: string
  location?: string
  website?: string
}) {
  if (typeof window === 'undefined') return
  const formatted = resolvePhoneFormatted()
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Putratama;Farell Elghifari;;;',
    'FN:Farell Elghifari Putratama',
    'TITLE:Officer, Bullion Bank Operations',
    'ORG:PT Bank Mandiri (Persero) Tbk',
    `TEL;TYPE=CELL,VOICE:${formatted.replace(/\s+/g, '')}`,
    options?.email ? `EMAIL;TYPE=INTERNET:${options.email}` : '',
    options?.location ? `ADR;TYPE=WORK:;;${options.location};;;;` : '',
    options?.website ? `URL:${options.website}` : '',
    'END:VCARD',
  ].filter(Boolean)

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/vcard;charset=utf-8',
  })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'Farell-Elghifari-Putratama.vcf'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
