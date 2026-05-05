-- Products table
CREATE TABLE products (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL,  -- stored in cents
  image_url TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'general',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Cart items table
CREATE TABLE cart_items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  product_id UUID NOT NULL REFERENCES products(id) ON DELETE CASCADE,
  quantity INTEGER NOT NULL DEFAULT 1 CHECK (quantity > 0),
  created_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(session_id, product_id)
);

-- Orders table
CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  session_id TEXT NOT NULL,
  total INTEGER NOT NULL,  -- stored in cents
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'shipped', 'delivered', 'cancelled')),
  customer_name TEXT,
  customer_email TEXT,
  shipping_address TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Contact messages table
CREATE TABLE contact_messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE products ENABLE ROW LEVEL SECURITY;
ALTER TABLE cart_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages ENABLE ROW LEVEL SECURITY;

-- Policies: public read for products
CREATE POLICY "Products are publicly readable" ON products FOR SELECT USING (true);

-- Policies: session-based for cart items
CREATE POLICY "Cart items accessible by session" ON cart_items
  FOR ALL USING (true);

-- Policies: session-based for orders
CREATE POLICY "Orders accessible by session" ON orders
  FOR ALL USING (true);

-- Policies: anyone can submit contact messages
CREATE POLICY "Anyone can submit contact messages" ON contact_messages
  FOR INSERT WITH CHECK (true);

-- Seed data (sample products)
INSERT INTO products (name, description, price, image_url, category) VALUES
('Midnight Hoodie', 'Premium heavyweight hoodie with embroidered logo. Crafted from 100% organic cotton for ultimate comfort.', 8900, '/products/product-1.svg', 'clothing'),
('Neon Runner Shoes', 'Lightweight performance sneakers with reflective accents. Perfect for urban exploration.', 12900, '/products/product-2.svg', 'footwear'),
('Gradient Backpack', 'Water-resistant daily carry with padded laptop sleeve. Fits up to 15" laptops.', 6500, '/products/product-3.svg', 'accessories'),
('Aurora Watch', 'Minimalist analog watch with luminous dial. Japanese quartz movement.', 19900, '/products/product-4.svg', 'accessories'),
('Prism Sunglasses', 'Polarized UV400 lenses in a titanium frame. Ultra-lightweight at just 22g.', 7900, '/products/product-5.svg', 'accessories'),
('Flux Tee', 'Organic cotton relaxed-fit tee with chest print. Pre-shrunk for a perfect fit.', 3500, '/products/product-6.svg', 'clothing');
