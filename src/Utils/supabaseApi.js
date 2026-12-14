import { supabase } from "./supabase";

// AMBIL PRODUK
export async function fetchProducts() {
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .order("id");

  if (error) throw error;

  return data.map((p) => ({
    id: p.id,
    name: p.name,
    category: p.category,
    price: Number(p.price),
    description: p.description,
    image: p.image_url,
    stock: p.stock,
    available: p.available,
    featured: p.featured,
    variants: p.variants,
  }));
}

// TAMBAH / EDIT PRODUK
export async function saveProduct(product) {
  const payload = {
    name: product.name,
    category: product.category,
    price: Number(product.price),
    description: product.description,
    stock: Number(product.stock),
    image_url: product.image || null,
    available: product.available,
    featured: product.featured,
    variants: product.variants || ["Reguler"],
  };

  let query = supabase.from("products");

  if (product.id) {
    query = query.update(payload).eq("id", product.id);
  } else {
    query = query.insert(payload);
  }

  const { data, error } = await query.select().single();

  if (error) throw error;

  return data;
}

// HAPUS PRODUK
export async function deleteProduct(id) {
  const { error } = await supabase.from("products").delete().eq("id", id);

  if (error) throw error;
}

// UPLOAD FOTO
export async function uploadProductImage(file) {
  const extension = file.name.split(".").pop();
  const path = `${crypto.randomUUID()}.${extension}`;

  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file);

  if (error) throw error;

  const { data } = supabase.storage.from("product-images").getPublicUrl(path);

  return data.publicUrl;
}

// CHECKOUT
export async function checkoutOrder(customer, items) {
  const { data, error } = await supabase.rpc("create_public_order", {
    p_customer_name: customer.name,
    p_customer_phone: customer.phone,
    p_customer_email: customer.email || null,
    p_delivery_address: customer.address,
    p_delivery_date: customer.date || null,
    p_delivery_time: customer.time || null,
    p_note: customer.note || "",
    p_items: items.map((item) => ({
      product_id: item.product.id,
      quantity: Number(item.quantity),
    })),
  });

  if (error) throw error;

  return data;
}

// AMBIL PESANAN ADMIN
export async function fetchOrders() {
  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data;
}

// UPDATE STATUS PESANAN
export async function updateOrderStatus(id, status) {
  const { error } = await supabase
    .from("orders")
    .update({ status })
    .eq("id", id);

  if (error) throw error;
}
