import { Link, useOutletContext } from "react-router-dom";
import { getWhatsAppUrl } from "../Utils/whatsapp";
import { useCart } from "../Components/CartFeature.jsx";
import { getProductImage } from "../Utils/images";
import { useProducts } from "../Utils/ProductsContext.jsx";

export default function Cart() {
  const { whatsappNumber } = useOutletContext();
  const { items, setQuantity, removeFromCart } = useCart();
  const { products, loading, error } = useProducts();
  if (loading) {
    return (
      <section className="section page-section cart-page">
        <p role="status">Memuat produk...</p>
      </section>
    );
  }
  if (error) {
    return (
      <section className="section page-section cart-page">
        <p className="error-message" role="alert">
          Produk gagal dimuat: {error}
        </p>
      </section>
    );
  }
  const entries = items.map((item) => ({
    ...item,
    product: products.find((product) => product.id === item.productId),
  }));
  const validEntries = entries.filter(({ product }) => product);
  const canCheckout =
    entries.length > 0 &&
    entries.every(({ product }) => product?.available);
  const message = [
    "Halo Home Baked Happiness, saya ingin memesan:",
    ...validEntries.map(({ product, quantity }) => `- ${product.name} x${quantity}`),
    "Mohon konfirmasi pesanan saya. Terima kasih.",
  ].join("\n");

  return (
    <section className="section page-section cart-page">
      <span className="eyebrow">Shopping cart</span>
      <h1>Keranjang</h1>
      {!entries.length ? (
        <div className="cart-empty">
          <p>Keranjang kamu masih kosong.</p>
          <Link className="button" to="/katalog">
            Lihat Katalog
          </Link>
        </div>
      ) : (
        <>
          <div className="cart-items">
            {entries.map(({ product, productId, quantity }) => (
              <article className="cart-item" key={productId}>
                {product ? (
                  <>
                    <div className="cart-item-info">
                      <img src={getProductImage(product)} alt="" />
                      <div>
                        <h2>{product.name}</h2>
                        {!product.available && <p>Saat ini habis</p>}
                      </div>
                    </div>
                    <div className="cart-item-actions">
                      <div
                        className="quantity-control"
                        aria-label={`Jumlah ${product.name}`}
                      >
                        <button
                          type="button"
                          aria-label={`Kurangi ${product.name}`}
                          disabled={quantity <= 1}
                          onClick={() => setQuantity(productId, quantity - 1)}
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          aria-label={`Tambah ${product.name}`}
                          onClick={() => setQuantity(productId, quantity + 1)}
                        >
                          +
                        </button>
                      </div>
                      <button
                        className="small-button danger"
                        type="button"
                        onClick={() => removeFromCart(productId)}
                      >
                        Hapus
                      </button>
                    </div>
                  </>
                ) : (
                  <>
                    <p>Produk ini sudah tidak tersedia.</p>
                    <button
                      className="small-button danger"
                      type="button"
                      onClick={() => removeFromCart(productId)}
                    >
                      Hapus
                    </button>
                  </>
                )}
              </article>
            ))}
          </div>
          {canCheckout ? (
            <a
              className="button cart-checkout"
              href={getWhatsAppUrl(message, whatsappNumber)}
              target="_blank"
              rel="noreferrer"
            >
              Checkout via WhatsApp
            </a>
          ) : (
            <button className="button cart-checkout" type="button" disabled>
              Checkout tidak tersedia karena ada produk habis
            </button>
          )}
        </>
      )}
    </section>
  );
}
