import React, { useState, useEffect } from 'react';
import { 
  INITIAL_PRODUCTS, 
  INITIAL_GALLERY, 
  INITIAL_REVIEWS, 
  INITIAL_BLOGS, 
  INITIAL_PROFILES 
} from './data/bakeryData';
import { Product, Order, Review, BlogPost, CustomerProfile, CartItem, ContactMessage, OrderStatus, BlogComment } from './types';

// Import Views
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AboutView from './components/AboutView';
import ProductsView from './components/ProductsView';
import SafetyView from './components/SafetyView';
import GalleryView from './components/GalleryView';
import BlogView from './components/BlogView';
import ContactView from './components/ContactView';
import DeliverySystem from './components/DeliverySystem';
import OrderingSystem from './components/OrderingSystem';
import AdminDashboard from './components/AdminDashboard';

// Define initial preset orders to showcase tracer immediately
const getPresetOrders = (products: Product[]): Order[] => [
  {
    id: 'ORD-102',
    customerName: 'Amani Kweli',
    phoneNumber: '+254 712 345 678',
    deliveryAddress: 'Galleria Mall Flagship Branch, Langata Rd, Nairobi',
    deliveryDate: '2026-06-21',
    preferredTime: '11:00 AM - 1:00 PM',
    status: 'Baking',
    items: [
      { product: products[0], quantity: 1 } // Royal Chocolate Fudge Cake
    ],
    totalAmount: 34.99,
    paymentMethod: 'M-pesa',
    createdAt: '2026-06-19',
    loyaltyPointsEarned: 17,
    invoiceNumber: 'TXN-876251'
  },
  {
    id: 'ORD-103',
    customerName: 'Elijah Mwangi',
    phoneNumber: '+254 722 987 654',
    deliveryAddress: 'Yaya Centre Patisserie Loft, Argwings Kodhek Rd, Nairobi',
    deliveryDate: '2026-06-20',
    preferredTime: '7:00 AM - 9:00 AM',
    status: 'Out for delivery',
    items: [
      { product: products[4], quantity: 2 }, // Crispy French Butter Croissants (x2)
      { product: products[7], quantity: 1 }  // Heritage Sourdough Artisan Boule
    ],
    totalAmount: 13.50,
    paymentMethod: 'Credit/Debit Card',
    createdAt: '2026-06-19',
    loyaltyPointsEarned: 6,
    invoiceNumber: 'TXN-156321'
  }
];

export default function App() {
  // Navigation State
  const [activeView, setActiveView] = useState<string>('home');
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedTrackingOrderId, setSelectedTrackingOrderId] = useState<string>('');

  // Primary State Trees - persistence loaded from localStorage or default constants
  const [products, setProducts] = useState<Product[]>(() => {
    const cached = localStorage.getItem('bakery_products_db');
    return cached ? JSON.parse(cached) : INITIAL_PRODUCTS;
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    const cached = localStorage.getItem('bakery_orders_db');
    return cached ? JSON.parse(cached) : getPresetOrders(INITIAL_PRODUCTS);
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const cached = localStorage.getItem('bakery_reviews_db');
    return cached ? JSON.parse(cached) : INITIAL_REVIEWS;
  });

  const [blogs, setBlogs] = useState<BlogPost[]>(() => {
    const cached = localStorage.getItem('bakery_blogs_db');
    return cached ? JSON.parse(cached) : INITIAL_BLOGS;
  });

  const [profiles, setProfiles] = useState<CustomerProfile[]>(() => {
    const cached = localStorage.getItem('bakery_profiles_db');
    return cached ? JSON.parse(cached) : INITIAL_PROFILES;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const cached = localStorage.getItem('bakery_cart_db');
    return cached ? JSON.parse(cached) : [];
  });

  const [contactMessages, setContactMessages] = useState<ContactMessage[]>(() => {
    const cached = localStorage.getItem('bakery_messages_db');
    return cached ? JSON.parse(cached) : [];
  });

  // Sync to LocalStorage on modifications
  useEffect(() => {
    localStorage.setItem('bakery_products_db', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('bakery_orders_db', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('bakery_reviews_db', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('bakery_blogs_db', JSON.stringify(blogs));
  }, [blogs]);

  useEffect(() => {
    localStorage.setItem('bakery_profiles_db', JSON.stringify(profiles));
  }, [profiles]);

  useEffect(() => {
    localStorage.setItem('bakery_cart_db', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('bakery_messages_db', JSON.stringify(contactMessages));
  }, [contactMessages]);


  // CART ACTIONS
  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
    // Triggers feedback opening
    setIsCartOpen(true);
  };

  const handleUpdateCartQty = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveCartItem(productId);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const handleRemoveCartItem = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCart([]);
  };


  // ORDER PROCESSING AND LOYALTY PROFILE LINKAGE
  const handlePlaceOrder = (newOrder: Order) => {
    // 1. Add order to rosters
    setOrders((prev) => [newOrder, ...prev]);

    // 2. Adjust product stocks inside inventory
    setProducts((prev) =>
      prev.map((prod) => {
        const boughtItem = newOrder.items.find((item) => item.product.id === prod.id);
        if (boughtItem) {
          return {
            ...prod,
            stock: Math.max(0, prod.stock - boughtItem.quantity),
            ratingCount: prod.ratingCount + boughtItem.quantity
          };
        }
        return prod;
      })
    );

    // 3. Connect to Loyalty Profiles (lookup by Name or Phone query)
    setProfiles((prev) => {
      const cleanPhone = newOrder.phoneNumber.replace(/\s+/g, '');
      const existingIdx = prev.findIndex(
        (prof) =>
          prof.phone.replace(/\s+/g, '') === cleanPhone ||
          prof.name.toLowerCase() === newOrder.customerName.toLowerCase()
      );

      if (existingIdx !== -1) {
        // Increment existing stats
        const updatedProfiles = [...prev];
        const existing = updatedProfiles[existingIdx];
        const newTotalSpent = existing.totalSpent + newOrder.totalAmount;
        const newTotalOrders = existing.totalOrders + 1;
        const newPoints = existing.loyaltyPoints + newOrder.loyaltyPointsEarned;
        
        // Dynamic Tier determination
        let newTier = existing.tier;
        if (newPoints >= 300) newTier = 'Platinum';
        else if (newPoints >= 150) newTier = 'Gold';
        else if (newPoints >= 50) newTier = 'Silver';

        updatedProfiles[existingIdx] = {
          ...existing,
          totalSpent: newTotalSpent,
          totalOrders: newTotalOrders,
          loyaltyPoints: newPoints,
          tier: newTier,
          orderHistory: [...existing.orderHistory, newOrder.id]
        };
        return updatedProfiles;
      } else {
        // Register a clean new customer profile dynamically
        const newPoints = newOrder.loyaltyPointsEarned;
        let newTier: 'Bronze' | 'Silver' | 'Gold' | 'Platinum' = 'Bronze';
        if (newPoints >= 300) newTier = 'Platinum';
        else if (newPoints >= 150) newTier = 'Gold';
        else if (newPoints >= 50) newTier = 'Silver';

        const newProfile: CustomerProfile = {
          id: `cp_${Date.now()}`,
          name: newOrder.customerName,
          email: `${newOrder.customerName.replace(/\s+/g, '').toLowerCase()}@safaricom.com`,
          phone: newOrder.phoneNumber,
          totalOrders: 1,
          totalSpent: newOrder.totalAmount,
          loyaltyPoints: newPoints,
          tier: newTier,
          orderHistory: [newOrder.id]
        };
        return [...prev, newProfile];
      }
    });
  };


  // PRODUCT CRUD OPERATIONS (Admin Dashboard)
  const handleAddProduct = (prod: Product) => {
    setProducts((prev) => [prod, ...prev]);
  };

  const handleEditProduct = (updated: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p))
    );
  };

  const handleDeleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };


  // STATUS SURVAILLANCE & ORDER MANAGEMENT
  const handleUpdateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) =>
      prev.map((order) => (order.id === orderId ? { ...order, status } : order))
    );
  };


  // REVIEW DISPATCH SOLUTIONS
  const handleAddReviewDraft = (draft: Review) => {
    setReviews((prev) => [draft, ...prev]);
  };

  const handleApproveReview = (reviewId: string) => {
    setReviews((prev) =>
      prev.map((rev) => (rev.id === reviewId ? { ...rev, approved: true } : rev))
    );
  };

  const handleDeleteReview = (reviewId: string) => {
    setReviews((prev) => prev.filter((rev) => rev.id !== reviewId));
  };


  // BLOG ENGAGEMENT MANAGEMENT
  const handleAddBlogPost = (post: BlogPost) => {
    setBlogs((prev) => [post, ...prev]);
  };

  const handleDeleteBlogPost = (postId: string) => {
    setBlogs((prev) => prev.filter((b) => b.id !== postId));
  };

  const handleAddCommentToBlog = (postId: string, comment: BlogComment) => {
    setBlogs((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, comment]
          };
        }
        return post;
      })
    );
  };

  const handleLikeBlogPost = (postId: string) => {
    setBlogs((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            likes: post.likes + 1
          };
        }
        return post;
      })
    );
  };


  // CONTACT FORM NOTIFY
  const handleAddContactMessage = (msg: ContactMessage) => {
    setContactMessages((prev) => [msg, ...prev]);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans text-stone-850">
      
      {/* 1. Header Navigation Bar */}
      <Navbar 
        activeView={activeView} 
        setActiveView={setActiveView} 
        cart={cart}
        setIsCartOpen={setIsCartOpen}
      />

      {/* 2. Core View Renders based on active tab state */}
      <main className="flex-grow pt-4">
        
        {activeView === 'home' && (
          <HomeView 
            setActiveView={setActiveView} 
            products={products}
            reviews={reviews}
            onAddToCart={(prod) => handleAddToCart(prod, 1)}
          />
        )}

        {activeView === 'about' && (
          <AboutView />
        )}

        {activeView === 'products' && (
          <ProductsView 
            products={products}
            onAddToCart={(prod) => handleAddToCart(prod, 1)}
            setActiveView={setActiveView}
          />
        )}

        {activeView === 'safety' && (
          <SafetyView />
        )}

        {activeView === 'gallery' && (
          <GalleryView 
            galleryItems={INITIAL_GALLERY}
          />
        )}

        {activeView === 'blog' && (
          <BlogView 
            blogs={blogs}
            onAddComment={handleAddCommentToBlog}
            onLikePost={handleLikeBlogPost}
          />
        )}

        {activeView === 'contact' && (
          <ContactView 
            onAddContactMessage={handleAddContactMessage}
            onAddReview={handleAddReviewDraft}
            reviews={reviews}
          />
        )}

        {activeView === 'delivery' && (
          <DeliverySystem 
            orders={orders}
            onAddManualOrder={handlePlaceOrder}
            selectedTrackingOrderId={selectedTrackingOrderId}
            setSelectedTrackingOrderId={setSelectedTrackingOrderId}
          />
        )}

        {activeView === 'admin' && (
          <AdminDashboard 
            products={products}
            orders={orders}
            reviews={reviews}
            blogs={blogs}
            profiles={profiles}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onUpdateOrderStatus={handleUpdateOrderStatus}
            onApproveReview={handleApproveReview}
            onDeleteReview={handleDeleteReview}
            onAddBlogPost={handleAddBlogPost}
            onDeleteBlogPost={handleDeleteBlogPost}
          />
        )}

      </main>

      {/* 3. Sliding Basket Sidebar Drawer */}
      <OrderingSystem 
        cart={cart}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onPlaceOrder={handlePlaceOrder}
        setActiveView={setActiveView}
        setSelectedTrackingOrderId={setSelectedTrackingOrderId}
      />

      {/* 4. Footer Segment */}
      <Footer 
        setActiveView={setActiveView} 
        activeView={activeView}
      />

    </div>
  );
}
