/** wa.me links take digits only, starting with the country code. */
export const whatsappUrl = (number: string) => `https://wa.me/${number.replace(/\D/g, "")}`;
