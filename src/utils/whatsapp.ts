/**
 * WhatsApp Utility
 * Generates WhatsApp URL with pre-filled message (Marathi)
 */

/**
 * Generates WhatsApp URL for inquiry
 * @param phoneNumber - WhatsApp number in format "919284659587" (with country code, no +)
 * @param cakeName - Name of the cake being inquired about
 * @returns WhatsApp URL with pre-filled message (Marathi)
 */
export const generateWhatsAppURL = (phoneNumber: string, cakeName: string): string => {
  const message = `नमस्कार! मला *${cakeName}* बद्दल माहिती हवी आहे. कृपया त्याची किंमत आणि अधिक माहिती सांगाल का?`;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
};

/**
 * Opens WhatsApp in new tab
 */
export const openWhatsApp = (phoneNumber: string, cakeName: string): void => {
  const url = generateWhatsAppURL(phoneNumber, cakeName);
  window.open(url, '_blank', 'noopener,noreferrer');
};
