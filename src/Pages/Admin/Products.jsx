import { useState } from "react";
import { categories, money } from "../../Data";
import { getProducts, saveData } from "../../Utils/storage";

const blank = {
  name: "",
  category: "Katering",
  price: "",
  description: "",
  image: "",
  available: true,
  featured: false,
  variants: ["Reguler"],
};

export default function Products() {
  const [items, setItems] = useState(getProducts);
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const update = (e) =>
    setForm((old) => ({
      ...old,
      [e.target.name]:
        e.target.type === "checkbox" ? e.target.checked : e.target.value,
    }));
  const persist = (next) => {
    setItems(next);
    saveData("hbh_products", next);
  };
  const submit = (e) => {
    e.preventDefault();
    const product = {
      ...form,
      id: editing ?? Date.now(),
      price: Number(form.price),
      variants: String(form.variants)
        .split(",")
        .map((v) => v.trim())
        .filter(Boolean),
    };
    persist(
      editing
        ? items.map((item) => (item.id === editing ? product : item))
        : [...items, product],
    );
    setForm(blank);
    setEditing(null);
  };
  const edit = (item) => {
    const product = { ...item };
    delete product.minOrder;
    delete product.orderBefore;
    setEditing(item.id);
    setForm({ ...product, variants: item.variants.join(", ") });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const remove = (id) => {
    if (confirm("Hapus produk ini?"))
      persist(items.filter((item) => item.id !== id));
  };
  return (
    <>
      <div className="admin-title">
        <h1>Kelola Produk</h1>
      </div>
      <form className="admin-panel admin-form" onSubmit={submit}>
        <h2>{editing ? "Edit Produk" : "Tambah Produk"}</h2>
        <div className="form-row">
          <label>
            Nama produk
            <input name="name" required value={form.name} onChange={update} />
          </label>
          <label>
            Kategori
            <select name="category" value={form.category} onChange={update}>
              {categories.slice(1, 4).map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="form-row">
          <label>
            Harga
            <input
              name="price"
              type="number"
              min="0"
              required
              value={form.price}
              onChange={update}
            />
          </label>
          <label>
            Varian (pisahkan koma)
            <input name="variants" value={form.variants} onChange={update} />
          </label>
        </div>
        <label>
          Deskripsi
          <textarea
            name="description"
            value={form.description}
            onChange={update}
          />
        </label>
        <label>
          URL foto
          <input name="image" value={form.image} onChange={update} />
        </label>
        <div className="check-row">
          <label>
            <input
              type="checkbox"
              name="available"
              checked={form.available}
              onChange={update}
            />{" "}
            Tersedia
          </label>
          <label>
            <input
              type="checkbox"
              name="featured"
              checked={form.featured}
              onChange={update}
            />{" "}
            Produk unggulan
          </label>
        </div>
        <button className="button">
          {editing ? "Simpan Perubahan" : "Tambah Produk"}
        </button>{" "}
        {editing && (
          <button
            type="button"
            className="button button-outline"
            onClick={() => {
              setEditing(null);
              setForm(blank);
            }}
          >
            Batal
          </button>
        )}
      </form>
      <section className="admin-panel">
        <h2>Daftar Produk</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Produk</th>
                <th>Kategori</th>
                <th>Harga</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.category}</td>
                  <td>{money(item.price)}</td>
                  <td>{item.available ? "Tersedia" : "Habis"}</td>
                  <td>
                    <button className="small-button" onClick={() => edit(item)}>
                      Edit
                    </button>{" "}
                    <button
                      className="small-button danger"
                      onClick={() => remove(item.id)}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
