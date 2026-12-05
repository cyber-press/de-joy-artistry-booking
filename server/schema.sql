CREATE TABLE IF NOT EXISTS admins (
  id uuid PRIMARY KEY,
  email text NOT NULL UNIQUE,
  password_hash text NOT NULL,
  display_name text NOT NULL DEFAULT 'Store Admin',
  role text NOT NULL DEFAULT 'owner' CHECK (role IN ('owner', 'admin')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS admin_sessions (
  id uuid PRIMARY KEY,
  admin_id uuid NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  token_hash text NOT NULL UNIQUE,
  expires_at timestamptz NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE admin_sessions ADD COLUMN IF NOT EXISTS last_seen_at timestamptz NOT NULL DEFAULT now();
ALTER TABLE admin_sessions ADD COLUMN IF NOT EXISTS ip_address text;
ALTER TABLE admin_sessions ADD COLUMN IF NOT EXISTS user_agent text;

CREATE TABLE IF NOT EXISTS admin_audit_logs (
  id uuid PRIMARY KEY,
  admin_id uuid REFERENCES admins(id) ON DELETE SET NULL,
  action text NOT NULL,
  entity_type text NOT NULL,
  entity_id text,
  metadata jsonb NOT NULL DEFAULT '{}'::jsonb,
  ip_address text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL DEFAULT '',
  price_minor integer NOT NULL CHECK (price_minor >= 0),
  compare_at_minor integer CHECK (compare_at_minor IS NULL OR compare_at_minor >= 0),
  currency char(3) NOT NULL DEFAULT 'NGN',
  inventory integer NOT NULL DEFAULT 0 CHECK (inventory >= 0),
  track_inventory boolean NOT NULL DEFAULT true,
  status text NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'active', 'archived')),
  category text NOT NULL DEFAULT 'Nail care',
  featured boolean NOT NULL DEFAULT false,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS product_images (
  id uuid PRIMARY KEY,
  product_id uuid NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  url text NOT NULL,
  alt_text text NOT NULL DEFAULT '',
  position integer NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS store_settings (
  key text PRIMARY KEY,
  value jsonb NOT NULL,
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS orders (
  id uuid PRIMARY KEY,
  order_number bigint GENERATED ALWAYS AS IDENTITY UNIQUE,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  delivery_address text NOT NULL,
  customer_notes text NOT NULL DEFAULT '',
  subtotal_minor integer NOT NULL,
  total_minor integer NOT NULL,
  currency char(3) NOT NULL DEFAULT 'NGN',
  payment_method text NOT NULL DEFAULT 'offline',
  payment_status text NOT NULL DEFAULT 'pending' CHECK (payment_status IN ('pending', 'paid', 'failed', 'refunded')),
  fulfillment_status text NOT NULL DEFAULT 'unfulfilled' CHECK (fulfillment_status IN ('unfulfilled', 'processing', 'fulfilled', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE orders ADD COLUMN IF NOT EXISTS checkout_token_hash text;

CREATE TABLE IF NOT EXISTS payment_transactions (
  id uuid PRIMARY KEY,
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  provider text NOT NULL CHECK (provider IN ('paystack','flutterwave','manual')),
  reference text NOT NULL UNIQUE,
  provider_transaction_id text,
  amount_minor integer NOT NULL CHECK (amount_minor >= 0),
  currency char(3) NOT NULL DEFAULT 'NGN',
  status text NOT NULL DEFAULT 'initialized' CHECK (status IN ('initialized','pending','successful','failed','cancelled','refunded')),
  checkout_url text,
  verified_at timestamptz,
  response_data jsonb NOT NULL DEFAULT '{}'::jsonb,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS order_items (
  id uuid PRIMARY KEY,
  order_id uuid NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  product_id uuid REFERENCES products(id) ON DELETE SET NULL,
  title text NOT NULL,
  quantity integer NOT NULL CHECK (quantity > 0),
  unit_price_minor integer NOT NULL CHECK (unit_price_minor >= 0),
  line_total_minor integer NOT NULL CHECK (line_total_minor >= 0)
);

INSERT INTO store_settings (key, value) VALUES
  ('store', '{"name":"AMAKA''S KITCHEN Store","currency":"NGN","announcement":"Meal plans, private dinners and catering, made fresh to order.","offlineInstructions":"After placing your order, contact Amaka on WhatsApp to receive payment and fulfillment instructions."}'::jsonb),
  ('contact', '{"whatsapp":"2347087777511","email":""}'::jsonb),
  ('payments', '{"activeProvider":"paystack","paystackEnabled":true,"flutterwaveEnabled":true,"manualEnabled":true,"mode":"test","manualLabel":"Bank transfer","bankName":"","accountName":"","accountNumber":"","instructions":"Payment instructions will be confirmed after checkout."}'::jsonb)
ON CONFLICT (key) DO NOTHING;

-- Seed the booking portfolio as editable starter products with placeholder pricing.
WITH booking_products(id,title,slug,description,category,price_minor) AS (
  VALUES
    ('10000000-0000-4000-8000-000000000001'::uuid,'Meal Prep Week Plan','meal-prep-week-plan','Five days of lunches and dinners, planned around your goals, cooked fresh and packed for the week.','Meal plans',8500000),
    ('10000000-0000-4000-8000-000000000002'::uuid,'Private Dinner for Two','private-dinner-for-two','A private chef cooks a three-course dinner in your home, serves it, and leaves your kitchen spotless.','Experiences',12000000),
    ('10000000-0000-4000-8000-000000000003'::uuid,'Egusi & Pounded Yam Set','egusi-pounded-yam-set','Rich egusi soup with assorted meats and stockfish, served with soft pounded yam.','Trays & platters',3800000),
    ('10000000-0000-4000-8000-000000000004'::uuid,'Signature Grill Platter','signature-grill-platter','Skewers, wings, grilled vegetables and house sauces, built for sharing.','Trays & platters',6000000),
    ('10000000-0000-4000-8000-000000000005'::uuid,'Celebration Buffet Tray','celebration-buffet-tray','A generous buffet selection for parties, weddings and gatherings.','Trays & platters',7500000),
    ('10000000-0000-4000-8000-000000000006'::uuid,'Dessert Box','dessert-box','Brownies, sundaes and sweet finishes, boxed for six people.','Desserts',2800000),
    ('10000000-0000-4000-8000-000000000007'::uuid,'Cooking Class Voucher','cooking-class-voucher','A hands-on private cooking lesson in your own kitchen, for one or two people.','Experiences',5000000)
)
INSERT INTO products (id,title,slug,description,price_minor,inventory,status,category,featured)
SELECT id,title,slug,description,price_minor,12,'active',category,false FROM booking_products
ON CONFLICT DO NOTHING;

WITH booking_images(id,product_id,url,alt_text) AS (
  VALUES
    ('20000000-0000-4000-8000-000000000001'::uuid,'10000000-0000-4000-8000-000000000001'::uuid,'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=84','Meal prep week plan'),
    ('20000000-0000-4000-8000-000000000002'::uuid,'10000000-0000-4000-8000-000000000002'::uuid,'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&w=1200&q=84','Private dinner for two'),
    ('20000000-0000-4000-8000-000000000003'::uuid,'10000000-0000-4000-8000-000000000003'::uuid,'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?auto=format&fit=crop&w=1200&q=84','Egusi and pounded yam set'),
    ('20000000-0000-4000-8000-000000000004'::uuid,'10000000-0000-4000-8000-000000000004'::uuid,'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=84','Signature grill platter'),
    ('20000000-0000-4000-8000-000000000005'::uuid,'10000000-0000-4000-8000-000000000005'::uuid,'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=84','Celebration buffet tray'),
    ('20000000-0000-4000-8000-000000000006'::uuid,'10000000-0000-4000-8000-000000000006'::uuid,'https://images.unsplash.com/photo-1551024506-0bccd828d307?auto=format&fit=crop&w=1200&q=84','Dessert box'),
    ('20000000-0000-4000-8000-000000000007'::uuid,'10000000-0000-4000-8000-000000000007'::uuid,'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=84','Cooking class voucher')
)
INSERT INTO product_images (id,product_id,url,alt_text,position)
SELECT i.id,i.product_id,i.url,i.alt_text,0 FROM booking_images i
JOIN products p ON p.id=i.product_id
ON CONFLICT (id) DO NOTHING;

CREATE INDEX IF NOT EXISTS idx_products_status ON products(status);
CREATE INDEX IF NOT EXISTS idx_product_images_product ON product_images(product_id, position);
CREATE INDEX IF NOT EXISTS idx_orders_created ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_sessions_token ON admin_sessions(token_hash);
CREATE INDEX IF NOT EXISTS idx_sessions_admin ON admin_sessions(admin_id, expires_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_created ON admin_audit_logs(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payment_order ON payment_transactions(order_id, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_payment_status ON payment_transactions(status, created_at DESC);
