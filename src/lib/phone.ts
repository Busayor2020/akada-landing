// Nigerian mobile numbers: 080, 081, 070, 090 or 091 followed by 8 digits,
// or 234 / +234 followed by 10 digits. Spaces are allowed.
const LOCAL = /^0(70|80|81|90|91)\d{8}$/
const INTERNATIONAL = /^\+?234(\d{10})$/

// Returns the number as +234XXXXXXXXXX, or null when it is not valid.
export function normaliseNigerianPhone(input: string): string | null {
  const compact = input.replace(/\s/g, '')
  if (LOCAL.test(compact)) return `+234${compact.slice(1)}`
  const match = INTERNATIONAL.exec(compact)
  if (match) return `+234${match[1]}`
  return null
}
