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
    description: p.description,
    image: p.image_url,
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
    description: product.description,
    image_url: product.image || "",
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

// EDISI MUSIMAN
export async function fetchEditions() {
  const { data, error } = await supabase
    .from("editions")
    .select("*")
    .order("created_at");

  if (error) throw error;

  return data.map((edition) => ({
    id: edition.id,
    name: edition.name,
    period: edition.period,
    active: edition.active,
    banner: edition.banner,
    productIds: edition.product_ids,
  }));
}

export async function saveEdition(edition) {
  const payload = {
    name: edition.name,
    period: edition.period,
    active: edition.active,
    banner: edition.banner || null,
    product_ids: edition.productIds || [],
  };

  let query = supabase.from("editions");

  if (edition.id) {
    query = query.update(payload).eq("id", edition.id);
  } else {
    query = query.insert(payload);
  }

  const { data, error } = await query.select().single();

  if (error) throw error;

  return {
    id: data.id,
    name: data.name,
    period: data.period,
    active: data.active,
    banner: data.banner,
    productIds: data.product_ids,
  };
}

export async function deleteEdition(id) {
  const { error } = await supabase.from("editions").delete().eq("id", id);

  if (error) throw error;
}

// TESTIMONI
export async function fetchTestimonials(visibleOnly = false) {
  let query = supabase
    .from("testimonials")
    .select("*")
    .order("created_at", { ascending: false });

  if (visibleOnly) query = query.eq("visible", true);

  const { data, error } = await query;

  if (error) throw error;

  return data.map((item) => ({
    id: item.id,
    name: item.name,
    message: item.message,
    visible: item.visible,
  }));
}

export async function addTestimonial({ name, message }) {
  const { data, error } = await supabase
    .from("testimonials")
    .insert({ name: name.trim(), message: message.trim() })
    .select()
    .single();

  if (error) throw error;

  return data;
}

export async function updateTestimonialVisibility(id, visible) {
  const { error } = await supabase
    .from("testimonials")
    .update({ visible })
    .eq("id", id);

  if (error) throw error;
}

export async function deleteTestimonial(id) {
  const { error } = await supabase.from("testimonials").delete().eq("id", id);

  if (error) throw error;
}

// PENGATURAN WEBSITE
export async function fetchSettings() {
  const { data, error } = await supabase
    .from("site_settings")
    .select("whatsapp, address, instagram, payment")
    .eq("id", 1)
    .single();

  if (error) throw error;

  return data;
}

export async function saveSettings(settings) {
  const { data, error } = await supabase
    .from("site_settings")
    .update({
      whatsapp: settings.whatsapp.trim(),
      address: settings.address.trim(),
      instagram: settings.instagram.trim(),
      payment: settings.payment.trim(),
      updated_at: new Date().toISOString(),
    })
    .eq("id", 1)
    .select("whatsapp, address, instagram, payment")
    .single();

  if (error) throw error;

  return data;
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
