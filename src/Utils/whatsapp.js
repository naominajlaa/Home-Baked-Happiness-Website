import { readData } from "./storage.js";

export const DEFAULT_WHATSAPP_NUMBER = "6289514981990";

export const getWhatsAppNumber = () => {
  const settings = readData("hbh_settings", {});
  return settings.whatsapp || DEFAULT_WHATSAPP_NUMBER;
};

export const getWhatsAppUrl = (
  message = "Halo Home Baked Happiness, saya ingin bertanya mengenai pemesanan.",
  phoneNumber = getWhatsAppNumber(),
) => {
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
};
