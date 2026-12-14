export const productImages = {
  "mede salted egg": "/assets/photos/Mede-Salted-Egg.jpe",
  "choco spikoek": "/assets/photos/choco-spikoek.jpe",
  kastangel: "/assets/photos/kastangel.jpe",
  nastar: "/assets/photos/nastar.jpe",
  "putri salju pandan keju": "/assets/photos/putri-salju-pandan-keju.jpe",
  "sagu keju": "/assets/photos/sagu-keju.jpe",
  "strawberry buttercookie": "/assets/photos/strawberry-buttercookie.jpe",
};

export function getProductImage(product = {}) {
  const normalizedName = product.name?.toLowerCase().trim();
  const nameMatch = Object.entries(productImages).find(([name]) =>
    normalizedName?.includes(name),
  );

  return (
    product.image ||
    productImages[normalizedName] ||
    nameMatch?.[1] ||
    "/assets/photos/nastar.jpe"
  );
}
