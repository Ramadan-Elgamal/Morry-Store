-- ============================================================
-- Morry Store — Seed Data
-- Run this AFTER schema.sql to populate sample products.
-- Images will be placeholder URLs until you upload real ones
-- via the admin dashboard.
-- ============================================================

insert into products (name, slug, description, price, images, category, age_range, stock_quantity, sales_count, is_featured, is_active)
values

-- ── Puzzles ────────────────────────────────────────────────
(
  'Enchanted Forest Puzzle',
  'enchanted-forest-puzzle',
  'A magical 48-piece puzzle featuring a vibrant forest scene full of friendly animals. Perfect for developing spatial thinking and fine motor skills. Made from thick, premium-quality cardboard with smooth, rounded edges for little hands.',
  149.00,
  '{}',
  'puzzle',
  '3-5',
  25,
  120,
  true,
  true
),
(
  'Under the Sea Puzzle',
  'under-the-sea-puzzle',
  'Dive into an ocean adventure with this beautiful 60-piece puzzle. Bright, vivid colors and large pieces make it ideal for young explorers. Every piece is perfectly cut to ensure a satisfying fit.',
  179.00,
  '{}',
  'puzzle',
  '4-6',
  20,
  85,
  true,
  true
),
(
  'Around the World Puzzle',
  'around-the-world-puzzle',
  'A 100-piece educational puzzle that takes children on a journey across continents. Features iconic landmarks and cultural illustrations that spark curiosity. Encourages geography awareness and global thinking.',
  229.00,
  '{}',
  'puzzle',
  '6-9',
  15,
  45,
  false,
  true
),
(
  'Safari Animals Puzzle',
  'safari-animals-puzzle',
  'A friendly 24-piece floor puzzle sized for little ones. Large chunky pieces feature lions, elephants, zebras, and giraffes in a warm, illustrative art style. Great for group play and storytelling.',
  119.00,
  '{}',
  'puzzle',
  '2-4',
  30,
  150,
  true,
  true
),
(
  'Space Explorers Puzzle',
  'space-explorers-puzzle',
  'Blast off with this 80-piece space-themed puzzle. Features rockets, planets, astronauts, and stars. An ideal gift for curious kids who dream of the cosmos. Includes a poster of the completed image.',
  199.00,
  '{}',
  'puzzle',
  '5-8',
  18,
  60,
  false,
  true
),
(
  'Farmyard Friends Puzzle',
  'farmyard-friends-puzzle',
  'A charming 36-piece puzzle showcasing life on a colorful farm. Cheerful characters include cows, chickens, horses, and a friendly farmer. Helps children learn about animals and nature.',
  139.00,
  '{}',
  'puzzle',
  '3-5',
  22,
  70,
  false,
  true
),

-- ── Building Blocks ──────────────────────────────────────────
(
  'Rainbow Stacker Blocks',
  'rainbow-stacker-blocks',
  'A set of 20 smooth wooden blocks in 6 rainbow colors. Perfectly sized for small hands, these open-ended building blocks spark creativity and teach color recognition, balance, and spatial reasoning.',
  259.00,
  '{}',
  'blocks',
  '1-4',
  20,
  130,
  true,
  true
),
(
  'Magnetic Tiles Starter Set',
  'magnetic-tiles-starter-set',
  '32-piece magnetic construction tiles in transparent rainbow colors. Clip them together to build castles, cars, towers, and anything imagination allows. STEM-focused toy that grows with your child.',
  349.00,
  '{}',
  'blocks',
  '3-8',
  12,
  110,
  true,
  true
),

-- ── Memory Cards ─────────────────────────────────────────────
(
  'Animal Pairs Memory Game',
  'animal-pairs-memory-game',
  'Classic matching game with a twist — 40 beautifully illustrated animal cards featuring 20 unique species. Turn over cards and find the matching pair. Boosts concentration, memory, and visual recognition.',
  99.00,
  '{}',
  'memory',
  '3-7',
  35,
  90,
  false,
  true
),
(
  'Fruits & Veggies Memory Match',
  'fruits-veggies-memory-match',
  '28-card memory game with vibrant illustrations of fruits and vegetables. A fun way to learn healthy foods while sharpening memory skills. Comes in a sturdy tin box for easy storage.',
  89.00,
  '{}',
  'memory',
  '2-5',
  40,
  80,
  false,
  true
),

-- ── Coloring Kits ────────────────────────────────────────────
(
  'Magical Garden Coloring Kit',
  'magical-garden-coloring-kit',
  'Everything needed to create a masterpiece — 12 premium coloring pages with intricate garden illustrations, 24 high-pigment colored pencils, and 4 gel pens. Pages are perforated for easy removal and display.',
  189.00,
  '{}',
  'coloring',
  '5-10',
  28,
  140,
  true,
  true
),
(
  'Dino World Coloring Kit',
  'dino-world-coloring-kit',
  'Roar into creativity with 16 dinosaur-themed coloring pages, 20 washable markers, and 2 glitter gel pens. Includes fun dinosaur facts on every page. Markers are non-toxic and washable.',
  159.00,
  '{}',
  'coloring',
  '4-8',
  25,
  95,
  false,
  true
);
