export const productImages = {
  "mede salted egg": "/assets/Mede-Salted-Egg.jpe",
  "choco spikoek": "/assets/choco-spikoek.jpe",
  kastangel: "/assets/kastangel.jpe",
  nastar: "/assets/nastar.jpe",
  "putri salju pandan keju": "/assets/putri-salju-pandan-keju.jpe",
  "sagu keju": "/assets/sagu-keju.jpe",
  "strawberry buttercookie": "/assets/strawberry-buttercookie.jpe",
};

export function getProductImage(product = {}) {
  const normalizedName = product.name?.toLowerCase().trim();
  const nameMatch = Object.entries(productImages).find(([name]) =>
    normalizedName?.includes(name),
  );

  return (
    productImages[normalizedName] ||
    nameMatch?.[1] ||
    product.image ||
    "/assets/nastar.jpe"
  );
}
