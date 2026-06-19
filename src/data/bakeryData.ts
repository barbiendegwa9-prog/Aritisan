import { Product, GalleryItem, Review, BlogPost, CustomerProfile } from '../types';

export const INITIAL_PRODUCTS: Product[] = [
  // Cakes
  {
    id: 'c1',
    name: 'Royal Chocolate Fudge Cake',
    description: 'Decadent multi-layered ultimate chocolate cake frosted with premium dark chocolate ganache and adorned with chocolate shavings.',
    price: 34.99,
    category: 'Cakes',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    ratingCount: 124,
    ingredients: ['Premium Cocoa beans', 'Madagascar Vanilla Extract', 'Organic Butter', 'Belgian Chocolate Chunks'],
    isBestSeller: true,
    stock: 12,
    tags: ['Chocolate', 'Fudge', 'Celebration', 'Signature']
  },
  {
    id: 'c2',
    name: 'Fresh Velvet Strawberry Celebration Cake',
    description: 'Moist red velvet sponge layers filled with sweet organic strawberries and frosted in silky-smooth cream cheese icing.',
    price: 38.50,
    category: 'Cakes',
    imageUrl: 'https://images.unsplash.com/photo-1535141192574-5d4897c13636?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    ratingCount: 98,
    ingredients: ['Fresh Strawberries', 'Buttermilk sponge', 'Premium Cream Cheese', 'Organic Beet Extract'],
    isBestSeller: true,
    stock: 8,
    tags: ['Strawberry', 'Red Velvet', 'Birthday', 'Anniversary']
  },
  {
    id: 'c3',
    name: 'Custom White Gold Wedding Cake',
    description: 'Bespoke triple-tiered vanilla bean wedding cake draped in delicate edible white-gold leafing and matching fondant roses.',
    price: 189.99,
    category: 'Cakes',
    imageUrl: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop&q=80',
    rating: 5.0,
    ratingCount: 32,
    ingredients: ['Tahitian Vanilla Bean', 'Almond extract buttercream', 'Organic Sugars', 'Premium fondant decoration'],
    isBestSeller: false,
    stock: 3,
    tags: ['Wedding', 'Tiered', 'Bespoke', 'Gold Leaf']
  },
  {
    id: 'c4',
    name: 'Zesty Lemon Elderflower anniversary Cake',
    description: 'Refreshing citrus layers infused with organic elderflower syrup, decorated with candied lemon slices and botanical petals.',
    price: 42.00,
    category: 'Cakes',
    imageUrl: 'https://images.unsplash.com/photo-1621303837174-89787a7d4729?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    ratingCount: 45,
    ingredients: ['Meyer Lemon Zest', 'Organic Elderflower syrup', 'Organic Flour', 'Buttercream icing'],
    isBestSeller: false,
    stock: 6,
    tags: ['Lemon', 'Elderflower', 'Anniversary', 'Fresh']
  },

  // Pastries
  {
    id: 'p1',
    name: 'Crispy French Butter Croissants',
    description: 'Authentic 81-layered golden laminated French butter croissants, hand-rolled and baked fresh to crispy, airy perfection daily.',
    price: 3.50,
    category: 'Pastries',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    ratingCount: 312,
    ingredients: ['AOP French Butter', 'Organic Wheat Flour', 'Natural levain yeast', 'Sea salt'],
    isBestSeller: true,
    stock: 45,
    tags: ['Laminated', 'Crispy', 'French', 'Breakfast']
  },
  {
    id: 'p2',
    name: 'Glazed Blueberry Danish Pastries',
    description: 'Sweet and buttery puff pastry basket loaded with custom home-cooked dynamic wild blueberry compote and warm crème pâtissière.',
    price: 4.25,
    category: 'Pastries',
    imageUrl: 'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    ratingCount: 154,
    ingredients: ['Wild blueberries', 'Fresh Crème Pâtissière', 'Buttery puff dough', 'Apricot glaze'],
    isBestSeller: true,
    stock: 30,
    tags: ['Blueberry', 'Danish', 'Sweet', 'Glazed']
  },
  {
    id: 'p3',
    name: 'Cinnamon Apple Puff Pastry Shield',
    description: 'Flaky rectangular puff pastry topped with thinly sliced caramelized organic apples and a dusting of cinnamon sugar.',
    price: 3.99,
    category: 'Pastries',
    imageUrl: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=600&auto=format&fit=crop&q=80',
    rating: 4.6,
    ratingCount: 89,
    ingredients: ['Granny Smith Apples', 'Ceylon Cinnamon', 'Laminated dough', 'Maple glaze syrup'],
    isBestSeller: false,
    stock: 25,
    tags: ['Apple', 'Cinnamon', 'Puff Pastry', 'Warm']
  },

  // Breads
  {
    id: 'b1',
    name: 'Heritage Sourdough Artisan Boule',
    description: 'Naturally leavened sourdough, fermented for 36 hours. Open crumb, chewy dynamic texture, and deep caramelized crust.',
    price: 6.50,
    category: 'Breads',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    ratingCount: 220,
    ingredients: ['15-Year Starter Sourdough', 'Whole Rye Flour', 'Filtered Water', 'Pacific Sea Salt'],
    isBestSeller: true,
    stock: 15,
    tags: ['Sourdough', 'Crusty', 'Wild Ferment', 'Vegan']
  },
  {
    id: 'b2',
    name: 'Classic Golden Crust Baguettes',
    description: 'Traditional Parisian long bread with a thin, crispy, glass-like crust structure and a soft, highly aerated inner crumb.',
    price: 3.20,
    category: 'Breads',
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    ratingCount: 180,
    ingredients: ['Organic unbleached bread flour', 'Pure spring water', 'Yeast', 'Sea salt'],
    isBestSeller: false,
    stock: 20,
    tags: ['Baguette', 'French', 'Crispy Crust', 'Dinner Roll']
  },
  {
    id: 'b3',
    name: 'Ancient Grain German Dark Bread',
    description: 'Nutritious malted brown bread packed with flax seeds, pumpkin seeds, toasted sunflower seeds, and rolled organic oats.',
    price: 5.95,
    category: 'Breads',
    imageUrl: 'https://images.unsplash.com/photo-1586444248902-2f64eddc13df?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    ratingCount: 74,
    ingredients: ['Wholemeal Rye', 'Malted Barley', 'Flaxseeds', 'Pumpkin Seeds', 'Sunflower Kernels'],
    isBestSeller: false,
    stock: 14,
    tags: ['Ancient Grains', 'Whole Wheat', 'Nutty', 'Seeds']
  },

  // Desserts
  {
    id: 'd1',
    name: 'Classic New York Blueberry Cheesecake',
    description: 'Incredibly smooth, rich, and dense cream cheese cake on a golden buttery graham cracker crust with rich blueberry coulis topping.',
    price: 24.99,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=600&auto=format&fit=crop&q=80',
    rating: 4.9,
    ratingCount: 195,
    ingredients: ['Premium Cream Cheese', 'Crushed Graham crackers', 'Fresh cream', 'Wild Blueberry compote'],
    isBestSeller: true,
    stock: 10,
    tags: ['Cheesecake', 'Blueberry', 'New York Style', 'Creamy']
  },
  {
    id: 'd2',
    name: 'Ultimate Fudge Walnut Brownies',
    description: 'Moist and chewy triple chocolate fudge brownies packed with premium toasted California walnuts and a crackly top.',
    price: 4.50,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    ratingCount: 135,
    ingredients: ['Dark Cocoa', 'Buttery fudge mixture', 'California walnuts', 'Semi-sweet chocolate chips'],
    isBestSeller: true,
    stock: 35,
    tags: ['Brownie', 'Walnut', 'Chocolate Fudge', 'Chewy']
  },
  {
    id: 'd3',
    name: 'Warm Vanilla Raspberry Cupcakes',
    description: 'Light, moist sponge cupcakes loaded with real vanilla seeds, centered with raspberry coulis, and piped with cream frosting.',
    price: 3.50,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?w=600&auto=format&fit=crop&q=80',
    rating: 4.7,
    ratingCount: 112,
    ingredients: ['Madagascar Vanilla pods', 'Raspberries', 'Egg whites', 'Powdered sugar'],
    isBestSeller: false,
    stock: 40,
    tags: ['Cupcake', 'Raspberry', 'Vanilla Bean', 'Soft']
  },
  {
    id: 'd4',
    name: 'Glazed Artisan Ring Doughnuts',
    description: 'Pillowy yeast dough fried to a golden hue, covered in our custom secret hot translucent vanilla bean sugar glaze coating.',
    price: 2.99,
    category: 'Desserts',
    imageUrl: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&auto=format&fit=crop&q=80',
    rating: 4.8,
    ratingCount: 240,
    ingredients: ['Yeast cloud dough', 'Vanilla glaze coat', 'Farm butter', 'Pure sugar'],
    isBestSeller: true,
    stock: 50,
    tags: ['Doughnut', 'Glazed', 'Yeast Raised', 'Pillowy']
  }
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: 'Custom Chocolate Berry Royale',
    imageUrl: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=600&auto=format&fit=crop&q=80',
    category: 'Cakes',
    description: 'Double layer decadence frosted with ganache and topped with fresh garden berries.'
  },
  {
    id: 'g2',
    title: 'Golden Parisian Croissants',
    imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80',
    category: 'Pastries',
    description: 'Hand-rolled butter croissants after exiting our stone convection oven.'
  },
  {
    id: 'g3',
    title: 'Crusty Artisanal Boule',
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    category: 'Bread',
    description: '36-hour slow ferment bread cooling on racks in the early dawn.'
  },
  {
    id: 'g4',
    title: 'Fairytale Wedding Banquet',
    imageUrl: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop&q=80',
    category: 'Event',
    description: 'A bespoke four-tier royal wedding cake designed for a classical cathedral ceremony.'
  },
  {
    id: 'g5',
    title: 'Early Morning Kneading Sessions',
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80',
    category: 'Behind the scenes',
    description: 'Our master baker shaping French baguettes using natural, wild heritage flour structures.'
  },
  {
    id: 'g6',
    title: 'The Glazing Room Magic',
    imageUrl: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&auto=format&fit=crop&q=80',
    category: 'Behind the scenes',
    description: 'Pillowy yeast dough rings submerged in warm translucent sugar syrups.'
  }
];

export const INITIAL_REVIEWS: Review[] = [
  {
    id: 'r1',
    customerName: 'Amani Kweli',
    rating: 5,
    comment: 'The Royal Chocolate Fudge cake was out of this world! It was highly moist, rich, and not overly sweet. Prompt, secure delivery exactly on my birthday!',
    date: '2026-06-15',
    approved: true,
    category: 'Cakes'
  },
  {
    id: 'r2',
    customerName: 'Elijah Mwangi',
    rating: 5,
    comment: 'Best sourdough baguettes in town. They are crunchy on the outside, light on the inside, and hold perfect flavor. I buy one every single morning.',
    date: '2026-06-18',
    approved: true,
    category: 'Breads'
  },
  {
    id: 'r3',
    customerName: 'Sophia Lin',
    rating: 5,
    comment: 'I requested catering for a 50-person corporate summit. The pastries arrived beautifully warm, and the packaging was extremely clean and professional. Outstanding standards!',
    date: '2026-06-12',
    approved: true,
    category: 'Pastries'
  },
  {
    id: 'r4',
    customerName: 'Naomie Nduta',
    rating: 4,
    comment: 'The blueberry cheesecake tastes incredibly premium and fresh. Ordering was breezy, and the tracking map let us know exactly when the baker completed customization.',
    date: '2026-06-17',
    approved: true,
    category: 'Desserts'
  }
];

export const INITIAL_BLOGS: BlogPost[] = [
  {
    id: 'blog1',
    title: 'Mastering Sourdough: 5 Golden Tips for the Perfect Open Crumb',
    excerpt: 'Bread baking is a science and an art. Learn how to feed your starter and achieve the gorgeous airy texture with elastic, crunchy crusts.',
    content: `Sourdough baking is a therapeutic journey that starts with three foundational elements: flour, water, and salt. Here are our top professional bakery tips to master your loaves at home:

1. Maintain an Active Starter: Feed your starter at least twice before baking. A triple-rise sourdough starter provides the ultimate lift and tang.
2. High Hydration Rules: High hydration percentages (75-80%) ensure deep, steam-driven pocket formation inside the hot dough, giving you the coveted airy structural crumb.
3. Cold Retardation Is Key: After shaping, refrigerate your rising dough for 12-18 hours. This slow cold ferment concentrates the lactic acid, producing rich notes and incredible outer blisters during the baking process.
4. Steam Convection emulation: Bake inside a pre-heated heavy cast iron Dutch oven with the lid on for the first 20 minutes to trap precious rising steam, then uncover to develop a dark, crispy caramel glass crust.
5. Gentle Degassing: Handle your dough gently during the final shaping stage. Preserving the pockets of natural gasses ensures your bread stays aerated.`,
    imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=600&auto=format&fit=crop&q=80',
    category: 'Baking Tips',
    author: 'Chef David Henderson',
    date: '2026-06-10',
    likes: 84,
    comments: [
      {
        id: 'c_b1_1',
        author: 'Sarah Jenkins',
        content: 'These tips completely transformed my Saturday baking routine! The cold retard step gives a beautiful sour kick!',
        date: '2026-06-12'
      }
    ]
  },
  {
    id: 'blog2',
    title: 'Under the Hood: How We Care for HACCP Food Safety and Staff Hygiene',
    excerpt: 'A glimpse behind the flour clouds. Explore our detailed protocol for raw material testing, daily sanitization, and team health training.',
    content: `At our bakery, baking delicious goods is only half our mission. The primary pillar of everything we create is impeccable hygiene, governed by rigorous HACCP food safety standards.

Our Daily Safeguards:
- Temperature Logs: We maintain cold chain surveillance on dairy, strawberries, and cream fillings, keeping everything on high-precision telemetry.
- Double-Filter Water purification: Water for dough hydration is micro-filtered to remove chlorine and impurities, allowing natural sourdough yeasts to thrive free of biological contaminants.
- Sterile Equipment Runs: All metal mixers, proofing wooden bannetons, and stone hearth decks undergo meticulous dry-heat and safe organic sanitizer wipes twice daily.
- Comprehensive Professional Staff Training: Our bakers undergo weekly health tests, sport complete hair/beard restraints, and perform sterile surgical hand-washing procedures before starting a shift.

By sourcing only certified, non-GMO grains and pristine fruits, we commit to serving meals that nourish both the palate and the heart safely.`,
    imageUrl: 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80',
    category: 'News',
    author: 'QA Lead Brenda Wanjiru',
    date: '2026-06-14',
    likes: 45,
    comments: []
  },
  {
    id: 'blog3',
    title: 'Bespoke Cakes: Crafting Custom Celebrations for Birthdays and Weddings',
    excerpt: 'An inside look into our customization atelier, from custom hand-sketched cake profiles down to edible gold embroidery.',
    content: `Every celebration is a unique narrative. In our bespoke custom design studio, we transform customer dreams into towering, sweet edible architecture.

Our step-by-step bespoke flow:
- Initial Flavor Pairing: We sit with our clients to pair classic tastes with unexpected accents—such as dense dark devonshire chocolate matched with zesty rosemary-lemongrass compotes.
- 3D Visual Drafting: We produce custom concept drawings detailing tiers, color matching, and structural stability.
- Sculpting with Fresh Organic Ingredients: Hand-sculpted flowers are built petal-by-petal using organic honey paste, while metallic highlights use certified gold foil leaf.
- Climate-controlled Dispatching: We ship with custom insulated delivery vehicles, minimizing thermal shock and ensuring the cake arrives structurally flawless.`,
    imageUrl: 'https://images.unsplash.com/photo-1550617931-e17a7b70dce2?w=600&auto=format&fit=crop&q=80',
    category: 'New Products',
    author: 'Chief Pastry Designer Sophia Wang',
    date: '2026-06-17',
    likes: 120,
    comments: []
  }
];

export const INITIAL_PROFILES: CustomerProfile[] = [
  {
    id: 'cp1',
    name: 'Amani Kweli',
    email: 'amani@kweli.com',
    phone: '+254 712 345 678',
    totalOrders: 8,
    totalSpent: 280.00,
    loyaltyPoints: 140,
    tier: 'Gold',
    orderHistory: ['ord-102', 'ord-105']
  },
  {
    id: 'cp2',
    name: 'Elijah Mwangi',
    email: 'elijah.m@gmail.com',
    phone: '+254 722 987 654',
    totalOrders: 15,
    totalSpent: 412.50,
    loyaltyPoints: 310,
    tier: 'Platinum',
    orderHistory: ['ord-098', 'ord-103', 'ord-106']
  },
  {
    id: 'cp3',
    name: 'Sarah Jenkins',
    email: 'sarah.j@hotmail.com',
    phone: '+254 733 444 555',
    totalOrders: 3,
    totalSpent: 45.90,
    loyaltyPoints: 22,
    tier: 'Bronze',
    orderHistory: ['ord-101']
  }
];

export const SERVICES = [
  {
    title: 'Event Catering',
    description: 'Delectable, beautiful spreads featuring pre-portioned cakes, elegant tarts, macarons, and warm savoury pastries tailored for guest counts from 20 to 500.',
    features: ['Custom portioning', 'Gourmet dessert tables', 'Flexible drop-off/setup options']
  },
  {
    title: 'Wedding Cake Design',
    description: 'Our master cake designers work closely with brides and grooms to coordinate towering multi-tier centerpieces matching themes and flora.',
    features: ['Exquisite tasting trays', 'Bespoke structural engineering', 'Safe delivery & setup']
  },
  {
    title: 'Corporate Packages',
    description: 'Keep your team inspired with recurring shipments of fresh morning sourdough, butter croissants, vegan pastries, and premium snack boxes.',
    features: ['Weekly automated subscription', 'M-pesa and Corporate invoicing', 'Direct meeting room delivery']
  },
  {
    title: 'Bulk & Wholesale Breads',
    description: 'Supplying fine dining bistros, cafes, and gourmet grocers with premium sourdough boules, rustic country wheat loaves, and French baguettes.',
    features: ['Artisanal stone-deck baking', 'Early 4:00 AM daily deliveries', 'Consistent quality guarantee']
  }
];
