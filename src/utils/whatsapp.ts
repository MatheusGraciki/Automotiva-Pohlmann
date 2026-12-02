import { company } from "@/config/company";

export function createWhatsAppUrl(
  message: string = company.quoteMessage,
): string {
  return `https://wa.me/${company.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
