import { useEffect, useState } from "react";
import { supabase } from "../../Utils/supabase";
import {
  saveProduct,
  deleteProduct,
  uploadProductImage,
} from "../../Utils/supabaseApi";
import { useProducts } from "../../Utils/ProductsContext.jsx";

const initialForm = {
  name: "",
  category: "Pastry",
  description: "",
  image: "",
  available: true,
  featured: false,
  variants: ["Reguler"],
};

export default function Products() {
  const { refresh: refreshCatalogProducts } = useProducts();
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  async function loadProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("id");

    if (error) {
      setMessage(error.message);
      return;
    }

    setProducts(data);
  }

  useEffect(() => {
    loadProducts();
  }, []);

  function update(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      let image = form.image;

      if (file) {
        image = await uploadProductImage(file);
      }

      await saveProduct({
        ...form,
        image,
        id: editing,
      });

      setForm(initialForm);
      setFile(null);
      setEditing(null);
      setMessage("Produk berhasil disimpan!");

      await Promise.all([loadProducts(), refreshCatalogProducts()]);
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleDelete(id) {
    if (!confirm("Yakin ingin menghapus produk?")) return;

    try {
      await deleteProduct(id);
      setMessage("Produk berhasil dihapus!");
      await Promise.all([loadProducts(), refreshCatalogProducts()]);
    } catch (error) {
      setMessage(error.message);
    }
  }

  function handleEdit(product) {
    setEditing(product.id);

    setForm({
      name: product.name,
      category: product.category,
      description: product.description || "",
      image: product.image_url || "",
      available: product.available,
      featured: product.featured,
      variants: product.variants || ["Reguler"],
    });
  }

  return (
    <section className="section">
      <h1>Kelola Produk</h1>

      <form className="form-card" onSubmit={handleSubmit}>
        <h2>{editing ? "Edit Produk" : "Tambah Produk"}</h2>

        <label>Nama Produk</label>
        <input name="name" required value={form.name} onChange={update} />

        <label>Kategori</label>
        <select name="category" value={form.category} onChange={update}>
          <option>Pastry</option>
          <option>Bakery</option>
          <option>Dessert</option>
          <option>Catering</option>
          <option>Pudding</option>
        </select>

        <label>Deskripsi</label>
        <textarea
          name="description"
          value={form.description}
          onChange={update}
        />

        <label>Foto Produk</label>
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button className="button">
          {editing ? "Simpan Perubahan" : "Tambah Produk"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={() => {
              setEditing(null);
              setForm(initialForm);
            }}
          >
            Batal Edit
          </button>
        )}

        {message && <p>{message}</p>}
      </form>

      <h2>Daftar Produk</h2>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Nama</th>
              <th>Kategori</th>
              <th>Status</th>
              <th>Aksi</th>
            </tr>
          </thead>

          <tbody>
            {products.map((product) => (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.category}</td>
                <td>{product.available ? "Tersedia" : "Tidak tersedia"}</td>
                <td>
                  <button onClick={() => handleEdit(product)}>Edit</button>

                  <button onClick={() => handleDelete(product.id)}>
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
