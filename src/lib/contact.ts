export const INSTAGRAM_HANDLE = "@iinova_3d";
export const INSTAGRAM_URL = "https://www.instagram.com/iinova_3d/";

/**
 * O perfil divulga este link curto como canal oficial de WhatsApp.
 * Ele redireciona para o número +55 88 92167-0797. Usamos o número
 * direto nos links com mensagem para garantir o texto pré-preenchido.
 */
export const WHATSAPP_PHONE = "5588921670797";
export const WHATSAPP_URL = "https://wa.me/message/UA4V5U7KS67NM1";

export function whatsappLink(message?: string): string {
  if (!message) return WHATSAPP_URL;
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function productMessage(name: string, extra?: string): string {
  const base = `Olá, IINOVA 3D! Vim pelo site e tenho interesse em: ${name}.`;
  const detail = extra ? ` ${extra}` : "";
  return `${base}${detail} Poderia me contar sobre disponibilidade, cores e prazo?`;
}

export const genericMessage =
  "Olá, IINOVA 3D! Vim pelo site e gostaria de conversar sobre uma peça personalizada.";
