import { useState } from "react";
import { getEditions, getProducts, saveData } from "../../Utils/storage";

export default function ManageEditions() {
  const [items, setItems] = useState(getEditions());
  const [products] = useState(getProducts());
  const [periods, setPeriods] = useState(
    Object.fromEntries(items.map((i) => [i.id, i.period])),
  );
  const [selectedProducts, setSelectedProducts] = useState(() =>
    Object.fromEntries(
      items.map((item) => [
        item.id,
        item.productIds ??
          products
            .filter((product) => product.available)
            .slice(0, 3)
            .map((product) => product.id),
      ]),
    ),
  );
  const [productSearch, setProductSearch] = useState({});
  const toggle = (id) => {
    const next = items.map((i) =>
      i.id === id ? { ...i, active: !i.active, period: periods[id] } : i,
    );
    setItems(next);
    saveData("hbh_editions", next);
  };
  const savePeriod = (id) => {
    const next = items.map((i) =>
      i.id === id ? { ...i, period: periods[id] } : i,
    );
    setItems(next);
    saveData("hbh_editions", next);
    alert("Periode disimpan.");
  };
  const saveProducts = (id) => {
    const next = items.map((item) =>
      item.id === id ? { ...item, productIds: selectedProducts[id] } : item,
    );
    setItems(next);
    saveData("hbh_editions", next);
    alert("Produk edisi disimpan.");
  };

  return (
    <>
      <div className="admin-title">
        <h1>Kelola Edisi Musiman</h1>
      </div>
      <div className="admin-list">
        {items.map((item) => (
          <article className="admin-panel" key={item.id}>
            <h2>{item.name}</h2>
            <label>
              Periode pre-order
              <input
                value={periods[item.id] || ""}
                onChange={(event) =>
                  setPeriods((old) => ({
                    ...old,
                    [item.id]: event.target.value,
                  }))
                }
              />
            </label>
            <p>
              Status: <strong>{item.active ? "Aktif" : "Nonaktif"}</strong>
            </p>
            <button className="button" onClick={() => toggle(item.id)}>
              {item.active ? "Nonaktifkan" : "Aktifkan"}
            </button>{" "}
            <button
              className="button button-outline"
              onClick={() => savePeriod(item.id)}
            >
              Simpan Periode
            </button>
            <h3>Produk edisi ({(selectedProducts[item.id] || []).length})</h3>
            {(selectedProducts[item.id] || []).length ? (
              <ul className="edition-selected-products">
                {(selectedProducts[item.id] || []).map((productId) => {
                  const product = products.find(
                    (entry) => entry.id === productId,
                  );
                  if (!product) return null;
                  return (
                    <li key={product.id}>
                      <span>
                        {product.name}
                        {product.available ? "" : " (Habis)"}
                      </span>
                      <button
                        className="small-button danger"
                        type="button"
                        aria-label={`Hapus ${product.name} dari edisi`}
                        onClick={() =>
                          setSelectedProducts((old) => ({
                            ...old,
                            [item.id]: (old[item.id] || []).filter(
                              (id) => id !== product.id,
                            ),
                          }))
                        }
                      >
                        Hapus
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="edition-product-empty">
                Belum ada produk yang dipilih.
              </p>
            )}
            <label className="edition-product-search">
              Cari dan tambahkan produk
              <input
                type="search"
                value={productSearch[item.id] || ""}
                placeholder="Ketik nama produk..."
                onChange={(event) =>
                  setProductSearch((old) => ({
                    ...old,
                    [item.id]: event.target.value,
                  }))
                }
              />
            </label>
            {(productSearch[item.id] || "").trim() && (
              <div className="edition-product-results">
                {products
                  .filter(
                    (product) =>
                      !(selectedProducts[item.id] || []).includes(product.id),
                  )
                  .filter((product) =>
                    product.name
                      .toLowerCase()
                      .includes(productSearch[item.id].trim().toLowerCase()),
                  )
                  .map((product) => (
                    <button
                      className="edition-product-result"
                      key={product.id}
                      type="button"
                      onClick={() => {
                        setSelectedProducts((old) => ({
                          ...old,
                          [item.id]: [...(old[item.id] || []), product.id],
                        }));
                        setProductSearch((old) => ({ ...old, [item.id]: "" }));
                      }}
                    >
                      {product.name}
                      {product.available ? "" : " (Habis)"}
                      <span>Tambah</span>
                    </button>
                  ))}
                {!products.some(
                  (product) =>
                    !(selectedProducts[item.id] || []).includes(product.id) &&
                    product.name
                      .toLowerCase()
                      .includes(productSearch[item.id].trim().toLowerCase()),
                ) && (
                  <p className="edition-product-empty">
                    Tidak ada produk yang cocok.
                  </p>
                )}
              </div>
            )}
            <button
              className="button button-outline"
              onClick={() => saveProducts(item.id)}
            >
              Simpan Produk
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
