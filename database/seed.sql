-- ============================================
-- CAFE BRUJULA — Seed Data
-- ============================================

INSERT INTO menu_items (name, description, price, category) VALUES
  ('Espresso de la casa',  'Cuerpo redondo, final dulce. Nuestra mezcla insignia.', 2.40, 'espresso'),
  ('Cortado',              'Espresso cortado con un toque de leche texturizada.',   2.80, 'espresso'),
  ('Cappuccino',           'Espuma densa, bien estructurada. El clásico perfecto.', 3.20, 'espresso'),
  ('Flat White',           'Doble shot con leche sedosa. Equilibrio que buscabas.', 3.20, 'espresso'),
  ('Latte',                'Suave y cremoso, ideal para cualquier momento del día.', 3.50, 'espresso'),
  ('V60 Origen único',     'Filtrado lento. Cambiamos la finca cada semana.',       3.80, 'filtrado'),
  ('Aeropress',            'Concentrado y limpio. Para paladares exigentes.',        3.60, 'filtrado'),
  ('Chemex 2 tazas',       'Extracción lenta para dos personas, cristalino y dulce.',4.50, 'filtrado'),
  ('Cold Brew 18h',        'Extracción en frío toda la noche. Suave y refrescante.', 3.50, 'frio'),
  ('Nitro Cold Brew',      'Cold brew infusionado con nitrógeno. Textura aterciopelada.',4.00,'frio'),
  ('Tostada con tomate',   'Pan de masa madre, tomate natural, aceite de oliva.',   3.00, 'food'),
  ('Croissant mantequilla','Horneado cada mañana. Crujiente por fuera, suave por dentro.',2.80,'food');

INSERT INTO reservations (name, email, party_size, date, time, status) VALUES
  ('María García', 'maria@example.com', 2, CURRENT_DATE + 1, '10:00', 'confirmed'),
  ('Juan López',   'juan@example.com',  4, CURRENT_DATE + 2, '12:00', 'pending');

