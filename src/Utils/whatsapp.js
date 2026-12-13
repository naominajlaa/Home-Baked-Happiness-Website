export const getWhatsAppUrl = (
  message = "Halo Home Baked Happiness, saya ingin bertanya mengenai pemesanan.",
) => {
  const settings = JSON.parse(localStorage.getItem("hbh_settings") || "{}");
  const phone = settings.whatsapp || "6289514981990";
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
