import { useState } from "react";
import { getTestimonials, saveData } from "../../Utils/storage";

export default function ManageTestimonials() {
  const [items, setItems] = useState(getTestimonials());
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const persist = (next) => {
    setItems(next);
    saveData("hbh_testimonials", next);
  };
  const add = (e) => {
    e.preventDefault();
    persist([...items, { id: Date.now(), name, message, visible: true }]);
    setName("");
    setMessage("");
  };
  return (
    <>
      <div className="admin-title">
        <h1>Kelola Testimoni</h1>
      </div>
      <form className="admin-panel admin-form" onSubmit={add}>
        <h2>Tambah Testimoni</h2>
        <label>
          Nama pelanggan
          <input
            value={name}
            required
            onChange={(e) => setName(e.target.value)}
          />
        </label>
        <label>
          Ulasan
          <textarea
            value={message}
            required
            onChange={(e) => setMessage(e.target.value)}
          />
        </label>
        <button className="button">Tambah</button>
      </form>
      <div className="admin-list">
        {items.map((item) => (
          <article className="admin-panel" key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.message}</p>
            <label>
              <input
                type="checkbox"
                checked={item.visible}
                onChange={(e) =>
                  persist(
                    items.map((i) =>
                      i.id === item.id
                        ? { ...i, visible: e.target.checked }
                        : i,
                    ),
                  )
                }
              />{" "}
              Tampilkan di website
            </label>
            <button
              className="small-button danger"
              onClick={() => persist(items.filter((i) => i.id !== item.id))}
            >
              Hapus
            </button>
          </article>
        ))}
      </div>
    </>
  );
}
