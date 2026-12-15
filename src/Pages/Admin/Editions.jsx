import { useEffect, useState } from "react";
import { useProducts } from "../../Utils/ProductsContext.jsx";
import {
  deleteEdition,
  fetchEditions,
  saveEdition,
} from "../../Utils/supabaseApi";

const initialForm = { name: "", period: "", banner: "" };

export default function ManageEditions() {
  const { products, loading: productsLoading, error: productsError } =
    useProducts();
  const [items, setItems] = useState([]);
  const [periods, setPeriods] = useState({});
  const [selectedProducts, setSelectedProducts] = useState({});
  const [productSearch, setProductSearch] = useState({});
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadEditions() {
    setLoading(true);
    setError("");

    try {
      const editions = await fetchEditions();
      setItems(editions);
      setPeriods(
        Object.fromEntries(editions.map((edition) => [edition.id, edition.period])),
      );
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Gagal memuat data edisi.",
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEditions();
  }, []);

  const getSelectedProductIds = (item) =>
    selectedProducts[item.id] ?? item.productIds ?? [];

  async function persistEdition(edition, updates, successMessage) {
    setError("");
    setMessage("");

    try {
      const saved = await saveEdition({ ...edition, ...updates });
      setItems((current) =>
        current.map((item) => (item.id === saved.id ? saved : item)),
      );
      setPeriods((current) => ({ ...current, [saved.id]: saved.period }));
      setMessage(successMessage);
      return saved;
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menyimpan data edisi.",
      );
      return null;
    }
  }

  async function createEdition(event) {
    event.preventDefault();
    setError("");
    setMessage("");
    setSaving(true);

    try {
      const created = await saveEdition({
        ...form,
        name: form.name.trim(),
        period: form.period.trim(),
        banner: form.banner.trim(),
        active: false,
        productIds: [],
      });

      setItems((current) => [...current, created]);
      setPeriods((current) => ({ ...current, [created.id]: created.period }));
      setForm(initialForm);
      setMessage("Edisi berhasil ditambahkan.");
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : "Gagal menambahkan edisi.",
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleEdition(item) {
    await persistEdition(
      item,
      { active: !item.active, period: periods[item.id] ?? item.period },
      item.active ? "Edisi dinonaktifkan." : "Edisi diaktifkan.",
    );
  }

  async function savePeriod(item) {
    await persistEdition(
      item,
      { period: periods[item.id] ?? item.period },
      "Periode disimpan.",
    );
  }

  async function saveProducts(item) {
    const saved = await persistEdition(
      item,
      { productIds: getSelectedProductIds(item) },
      "Produk edisi disimpan.",
    );

    if (saved) {
      setSelectedProducts((current) => {
        const next = { ...current };
        delete next[item.id];
        return next;
      });
    }
  }

  async function removeEdition(item) {
    if (!window.confirm(`Hapus edisi "${item.name}"?`)) return;

    setError("");
    setMessage("");
    try {
      await deleteEdition(item.id);
      setItems((current) => current.filter((entry) => entry.id !== item.id));
      setMessage("Edisi berhasil dihapus.");
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Gagal menghapus edisi.",
      );
    }
  }

  return (
    <>
      <div className="admin-title">
        <h1>Kelola Edisi Musiman</h1>
      </div>

      <form className="form-card admin-edition-form" onSubmit={createEdition}>
        <h2>Tambah Edisi</h2>
        <label>
          Nama edisi
          <input
            required
            value={form.name}
            onChange={(event) =>
              setForm((current) => ({ ...current, name: event.target.value }))
            }
          />
        </label>
        <label>
          Periode pre-order
          <input
            required
            value={form.period}
            onChange={(event) =>
              setForm((current) => ({ ...current, period: event.target.value }))
            }
          />
        </label>
        <label>
          URL banner (opsional)
          <input
            type="url"
            value={form.banner}
            onChange={(event) =>
              setForm((current) => ({ ...current, banner: event.target.value }))
            }
          />
        </label>
        <button className="button" type="submit" disabled={saving}>
          {saving ? "Menyimpan..." : "Tambah Edisi"}
        </button>
      </form>

      {message && (
        <p className="success-message" role="status">
          {message}
        </p>
      )}
      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}
      {productsError && (
        <p className="error-message" role="alert">
          Produk gagal dimuat: {productsError}
        </p>
      )}
      {productsLoading && <p role="status">Memuat daftar produk...</p>}
      {loading ? (
        <p role="status">Memuat edisi...</p>
      ) : items.length ? (
        <div className="admin-list">
          {items.map((item) => (
            <article className="admin-panel" key={item.id}>
              <h2>{item.name}</h2>
              <label>
                Periode pre-order
                <input
                  value={periods[item.id] ?? item.period}
                  onChange={(event) =>
                    setPeriods((current) => ({
                      ...current,
                      [item.id]: event.target.value,
                    }))
                  }
                />
              </label>
              <p>
                Status: <strong>{item.active ? "Aktif" : "Nonaktif"}</strong>
              </p>
              <div className="edition-admin-actions">
                <button
                  className="button"
                  type="button"
                  onClick={() => toggleEdition(item)}
                >
                  {item.active ? "Nonaktifkan" : "Aktifkan"}
                </button>
                <button
                  className="button button-outline"
                  type="button"
                  onClick={() => savePeriod(item)}
                >
                  Simpan Periode
                </button>
                <button
                  className="small-button danger"
                  type="button"
                  onClick={() => removeEdition(item)}
                >
                  Hapus Edisi
                </button>
              </div>

              <h3>Produk edisi ({getSelectedProductIds(item).length})</h3>
              {getSelectedProductIds(item).length ? (
                <ul className="edition-selected-products">
                  {getSelectedProductIds(item).map((productId) => {
                    const product = products.find(
                      (entry) => String(entry.id) === String(productId),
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
                            setSelectedProducts((current) => ({
                              ...current,
                              [item.id]: getSelectedProductIds(item).filter(
                                (id) => String(id) !== String(product.id),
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
                    setProductSearch((current) => ({
                      ...current,
                      [item.id]: event.target.value,
                    }))
                  }
                  disabled={productsLoading || productsError}
                />
              </label>
              {(productSearch[item.id] || "").trim() && (
                <div className="edition-product-results">
                  {products
                    .filter(
                      (product) =>
                        !getSelectedProductIds(item).some(
                          (id) => String(id) === String(product.id),
                        ),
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
                          setSelectedProducts((current) => ({
                            ...current,
                            [item.id]: [
                              ...getSelectedProductIds(item),
                              product.id,
                            ],
                          }));
                          setProductSearch((current) => ({
                            ...current,
                            [item.id]: "",
                          }));
                        }}
                      >
                        {product.name}
                        {product.available ? "" : " (Habis)"}
                        <span>Tambah</span>
                      </button>
                    ))}
                  {!products.some(
                    (product) =>
                      !getSelectedProductIds(item).some(
                        (id) => String(id) === String(product.id),
                      ) &&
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
                type="button"
                onClick={() => saveProducts(item)}
                disabled={productsLoading || Boolean(productsError)}
              >
                Simpan Produk
              </button>
            </article>
          ))}
        </div>
      ) : (
        <p>Belum ada edisi. Tambahkan edisi menggunakan formulir di atas.</p>
      )}
    </>
  );
}
