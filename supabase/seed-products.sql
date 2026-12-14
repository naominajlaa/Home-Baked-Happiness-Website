create unique index if not exists products_name_unique_idx
  on public.products (name);

insert into public.products
  (name, category, description, image_url, available, featured, variants)
values
  (
    'Chicken Katsu',
    'Catering',
    'Chicken katsu untuk menu katering.',
    '/assets/photos/chicken-katsu.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Chicken Salted Egg',
    'Catering',
    'Ayam salted egg dengan cita rasa gurih.',
    '/assets/photos/chicken-salted-egg.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Choco Spikoek',
    'Bakery',
    'Kue spikoek dengan rasa cokelat.',
    '/assets/photos/choco-spikoek.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Egg Tart',
    'Pastry',
    'Tart dengan isian telur yang lembut.',
    '/assets/photos/egg-tart.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Kastangel',
    'Pastry',
    'Kue kering keju untuk teman bersantai.',
    '/assets/photos/kastangel.jpe',
    true,
    true,
    jsonb_build_array('Reguler')
  ),
  (
    'Mango Sticky Rice',
    'Dessert',
    'Ketan manis dengan mangga sebagai hidangan penutup.',
    '/assets/photos/mango-sticky-rice.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Mede Salted Egg',
    'Pastry',
    'Kacang mede dengan rasa salted egg.',
    '/assets/photos/Mede-Salted-Egg.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Nastar',
    'Pastry',
    'Kue kering dengan isian nanas.',
    '/assets/photos/nastar.jpe',
    true,
    true,
    jsonb_build_array('Reguler')
  ),
  (
    'Pudding Buah Fantasy',
    'Pudding',
    'Puding buah untuk sajian penutup.',
    '/assets/photos/pudding-buah-fanstasy.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Pudding Buah Hampers',
    'Pudding',
    'Paket puding buah untuk hampers.',
    '/assets/photos/pudding-buah-hampers.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Pudding Longan Kelapa',
    'Pudding',
    'Puding dengan rasa longan dan kelapa.',
    '/assets/photos/pudding-longan-kelapa.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Putri Salju Pandan Keju',
    'Pastry',
    'Kue kering pandan dengan rasa keju.',
    '/assets/photos/putri-salju-pandan-keju.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Sagu Keju',
    'Pastry',
    'Kue sagu dengan rasa keju.',
    '/assets/photos/sagu-keju.jpe',
    true,
    true,
    jsonb_build_array('Reguler')
  ),
  (
    'Spaghetti Katsu Bolognese',
    'Catering',
    'Spaghetti dengan chicken katsu dan saus bolognese.',
    '/assets/photos/spagetti-katsu-bolognese.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  ),
  (
    'Strawberry Buttercookie',
    'Pastry',
    'Buttercookie dengan rasa strawberry.',
    '/assets/photos/strawberry-buttercookie.jpe',
    true,
    false,
    jsonb_build_array('Reguler')
  )
on conflict (name) do update set
  category = excluded.category,
  description = excluded.description,
  image_url = excluded.image_url,
  available = excluded.available,
  featured = excluded.featured,
  variants = excluded.variants;
