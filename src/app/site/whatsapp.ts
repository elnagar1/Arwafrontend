/** A chat with a number. Egyptian numbers are stored as 01XXXXXXXXX, foreign ones with their country code. */
export function whatsappLink(phone: string, text = ''): string {
  const number = phone.startsWith('+') ? phone.slice(1) : `2${phone}`;
  return `https://wa.me/${number}${text && `?text=${encodeURIComponent(text)}`}`;
}
