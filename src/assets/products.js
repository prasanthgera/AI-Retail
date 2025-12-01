const products = [
  // Shoes (12 items)
  { id: 'sh-1', name: 'Smart Shoes', price: 79.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=701', description: 'Comfortable smart shoes that adapt to your mood.' },
  { id: 'sh-2', name: 'Running Sneakers', price: 89.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=702', description: 'Lightweight sneakers built for speed and comfort.' },
  { id: 'sh-3', name: 'Leather Boots', price: 129.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=703', description: 'Durable leather boots for everyday wear.' },
  { id: 'sh-4', name: 'Trail Runners', price: 99.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=704', description: 'Grippy trail shoes for off-road adventures.' },
  { id: 'sh-5', name: 'Casual Slip-Ons', price: 49.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=705', description: 'Easy slip-on shoes for everyday use.' },
  { id: 'sh-6', name: 'High-Top Sneakers', price: 94.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=706', description: 'Retro high-tops with modern cushioning.' },
  { id: 'sh-7', name: 'Minimal Trainers', price: 69.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=707', description: 'Lightweight minimal trainers for gym and street.' },
  { id: 'sh-8', name: 'Classic Loafers', price: 119.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=708', description: 'Timeless loafers for a polished look.' },
  { id: 'sh-9', name: 'Canvas Shoes', price: 39.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=709', description: 'Classic canvas sneakers in multiple colors.' },
  { id: 'sh-10', name: 'Performance Runners', price: 139.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=710', description: 'Engineered for speed and long-distance comfort.' },
  { id: 'sh-11', name: 'Waterproof Boots', price: 149.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=711', description: 'Keep feet dry in wet conditions.' },
  { id: 'sh-12', name: 'Orthopedic Comfort', price: 119.99, category: 'shoes', image: 'https://loremflickr.com/1600/900/historical?lock=712', description: 'Supportive shoes designed for comfort.' },

  // Clothes (12 items)
  { id: 'cl-1', name: 'Classic T-Shirt', price: 19.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=501', description: 'Soft cotton t-shirt available in multiple colors.' },
  { id: 'cl-2', name: 'Denim Jacket', price: 79.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=502', description: 'Stylish denim jacket with classic fit.' },
  { id: 'cl-3', name: 'Summer Dress', price: 59.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=503', description: 'Lightweight dress perfect for warm days.' },
  { id: 'cl-4', name: 'Denim Jeans', price: 69.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=504', description: 'Comfortable jeans with a modern cut.' },
  { id: 'cl-5', name: 'Hooded Sweatshirt', price: 49.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=505', description: 'Cozy hoodie for cool evenings.' },
  { id: 'cl-6', name: 'Tailored Blazer', price: 129.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=506', description: 'Sharp blazer for formal and casual wear.' },
  { id: 'cl-7', name: 'Silk Scarf', price: 29.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=507', description: 'Lightweight silk scarf with vibrant patterns.' },
  { id: 'cl-8', name: 'Chinos', price: 59.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=508', description: 'Smart-casual chinos for everyday wear.' },
  { id: 'cl-9', name: 'Knit Sweater', price: 89.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=509', description: 'Warm knit sweater for chilly days.' },
  { id: 'cl-10', name: 'Pleated Skirt', price: 49.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=510', description: 'Flowy skirt with elegant pleats.' },
  { id: 'cl-11', name: 'Button-Up Shirt', price: 39.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=511', description: 'Crisp shirt suitable for work or weekend.' },
  { id: 'cl-12', name: 'Summer Shorts', price: 29.99, category: 'clothes', image: 'https://loremflickr.com/1600/900/baby-toys?lock=512', description: 'Breathable shorts for warm weather.' },

  // Furniture (12 items)
  { id: 'fu-1', name: 'Wooden Chair', price: 129.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=301', description: 'Comfortable wooden chair for your living room.' },
  { id: 'fu-2', name: 'Modern Sofa', price: 799.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=302', description: 'Spacious sofa with contemporary design.' },
  { id: 'fu-3', name: 'Coffee Table', price: 199.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=303', description: 'Sleek coffee table made from solid wood.' },
  { id: 'fu-4', name: 'Office Desk', price: 299.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=304', description: 'Spacious desk for work and study.' },
  { id: 'fu-5', name: 'Floor Lamp', price: 89.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=305', description: 'Warm floor lamp to brighten your space.' },
  { id: 'fu-6', name: 'Dining Table', price: 599.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=306', description: 'Solid dining table for family meals.' },
  { id: 'fu-7', name: 'Bookshelf', price: 249.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=307', description: 'Tall bookshelf with adjustable shelves.' },
  { id: 'fu-8', name: 'Recliner', price: 399.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=308', description: 'Cozy recliner for relaxing evenings.' },
  { id: 'fu-9', name: 'Storage Cabinet', price: 299.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=309', description: 'Multi-purpose storage cabinet.' },
  { id: 'fu-10', name: 'Bed Frame', price: 699.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=310', description: 'Sturdy bed frame with headboard.' },
  { id: 'fu-11', name: 'Accent Bench', price: 129.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=311', description: 'Stylish bench for entryways.' },
  { id: 'fu-12', name: 'Area Rug', price: 199.99, category: 'furniture', image: 'https://loremflickr.com/1600/900/furniture?lock=312', description: 'Soft area rug to tie the room together.' },

// New category: Phones (8 items)
  { id: 'ph-1', name: 'Smartphone X1', price: 699.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=801', description: 'Flagship smartphone with edge-to-edge display.' },
  { id: 'ph-2', name: 'Budget Phone A', price: 149.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=802', description: 'Affordable phone with long battery life.' },
  { id: 'ph-3', name: 'Camera Pro Phone', price: 899.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=803', description: 'Phone optimized for photography and low-light shots.' },
  { id: 'ph-4', name: 'Gaming Phone', price: 799.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=804', description: 'High-refresh display and aggressive cooling for gamers.' },
  { id: 'ph-5', name: 'Compact Phone', price: 499.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=805', description: 'Small form-factor phone with powerful specs.' },
  { id: 'ph-6', name: 'Foldable Phone', price: 1199.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=806', description: 'Innovative foldable display for multitasking.' },
  { id: 'ph-7', name: 'Rugged Phone', price: 259.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=807', description: 'Durable phone built for outdoor use.' },
  { id: 'ph-8', name: '5G Starter', price: 229.99, category: 'phones', image: 'https://loremflickr.com/1600/900/smartphone?lock=808', description: 'Entry-level 5G phone with essential features.' },

// New category: Home Lightings (8 items)
  { id: 'hl-1', name: 'Ceiling Pendant', price: 129.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=811', description: 'Stylish pendant light for dining areas.' },
  { id: 'hl-2', name: 'Smart Bulb Kit', price: 49.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=812', description: 'Color-changing smart bulbs with app control.' },
  { id: 'hl-3', name: 'Floor Lamp LED', price: 89.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=813', description: 'Modern LED floor lamp with dimmer.' },
  { id: 'hl-4', name: 'Wall Sconce Pair', price: 79.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=814', description: 'Elegant wall sconces to frame your artwork.' },
  { id: 'hl-5', name: 'Outdoor Lantern', price: 59.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=815', description: 'Weather-resistant lantern for patios.' },
  { id: 'hl-6', name: 'Desk Lamp', price: 39.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=816', description: 'Adjustable desk lamp with USB charging.' },
  { id: 'hl-7', name: 'Chandelier Mini', price: 249.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=817', description: 'Small chandelier to add glamour to rooms.' },
  { id: 'hl-8', name: 'LED Strip Kit', price: 29.99, category: 'home-lightings', image: 'https://loremflickr.com/1600/900/lighting?lock=818', description: 'Easy-install LED strips for accent lighting.' },

// New category: Cars (8 items)
  { id: 'car-1', name: 'City Hatch', price: 15999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=821', description: 'Efficient city car ideal for commuting.' },
  { id: 'car-2', name: 'Electric Sedan', price: 34999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=822', description: 'Zero-emission sedan with premium features.' },
  { id: 'car-3', name: 'Compact SUV', price: 27999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=823', description: 'Versatile SUV for family adventures.' },
  { id: 'car-4', name: 'Sports Coupe', price: 55999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=824', description: 'High-performance coupe with sleek lines.' },
  { id: 'car-5', name: 'Luxury SUV', price: 79999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=825', description: 'Premium SUV with advanced comfort.' },
  { id: 'car-6', name: 'Pickup Truck', price: 32999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=826', description: 'Work-ready pickup with strong towing capacity.' },
  { id: 'car-7', name: 'Convertible', price: 45999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=827', description: 'Open-top convertible for sunny drives.' },
  { id: 'car-8', name: 'Hybrid Hatch', price: 21999.99, category: 'cars', image: 'https://loremflickr.com/1600/900/cars?lock=828', description: 'Fuel-efficient hybrid hatchback.' },

  // Children (16 items)
  { id: 'ch-1', name: 'Colorful Stacking Rings', price: 9.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=901', description: 'Bright stacking rings to develop motor skills.' },
  { id: 'ch-2', name: 'Soft Plush Bunny', price: 14.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=902', description: 'Cuddly plush bunny for nap time and play.' },
  { id: 'ch-3', name: 'Wooden Building Blocks', price: 19.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=903', description: 'Durable wooden blocks for creative building.' },
  { id: 'ch-4', name: 'Musical Toy Piano', price: 24.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=904', description: 'Mini piano to encourage early music play.' },
  { id: 'ch-5', name: 'Animal Puzzle Set', price: 12.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=905', description: 'Colorful puzzles featuring friendly animals.' },
  { id: 'ch-6', name: 'Bath Time Duckies', price: 8.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=906', description: 'Floating duckies for splashy bath fun.' },
  { id: 'ch-7', name: 'Kids Storybook', price: 11.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=907', description: 'Illustrated storybook for bedtime adventures.' },
  { id: 'ch-8', name: 'Play Kitchen Set', price: 39.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=908', description: 'Mini kitchen with utensils for pretend play.' },
  { id: 'ch-9', name: 'Coloring Crayon Pack', price: 7.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=909', description: 'Washable crayons in a rainbow of colors.' },
  { id: 'ch-10', name: 'Ride-On Toy Car', price: 49.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=910', description: 'Push-and-ride car for little explorers.' },
  { id: 'ch-11', name: 'Educational Shape Sorter', price: 13.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=911', description: 'Shape sorter that teaches colors and shapes.' },
  { id: 'ch-12', name: 'Toddler Activity Cube', price: 29.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=912', description: 'Multi-activity cube for hands-on learning.' },
  { id: 'ch-13', name: 'Bubble Blower Toy', price: 9.49, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=913', description: 'Automatic bubble blower for outdoor fun.' },
  { id: 'ch-14', name: 'Stuffed Dinosaur', price: 16.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=914', description: 'Friendly stuffed dino for imaginative play.' },
  { id: 'ch-15', name: 'Glow Night Light', price: 12.49, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=915', description: 'Soft glow night light to soothe bedtime.' },
  { id: 'ch-16', name: 'Toddler Puzzle Mat', price: 21.99, category: 'children', image: 'https://loremflickr.com/1600/900/kids?lock=916', description: 'Interlocking foam mats for safe play areas.' }
]

export default products
