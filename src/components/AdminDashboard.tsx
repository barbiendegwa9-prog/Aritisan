import React, { useState } from 'react';
import { 
  BarChart, Layers, ListOrdered, Users, Star, 
  BookOpen, Plus, Pencil, Trash2, Check, X, 
  Award, TrendingUp, DollarSign, ShoppingBag, Receipt, ArrowLeft
} from 'lucide-react';
import { Product, Order, Review, BlogPost, CustomerProfile, OrderStatus } from '../types';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  reviews: Review[];
  blogs: BlogPost[];
  profiles: CustomerProfile[];
  
  // State mutations passed from App.tsx
  onAddProduct: (prod: Product) => void;
  onEditProduct: (prod: Product) => void;
  onDeleteProduct: (prodId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onApproveReview: (reviewId: string) => void;
  onDeleteReview: (reviewId: string) => void;
  onAddBlogPost: (post: BlogPost) => void;
  onDeleteBlogPost: (postId: string) => void;
}

export default function AdminDashboard({
  products,
  orders,
  reviews,
  blogs,
  profiles,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onUpdateOrderStatus,
  onApproveReview,
  onDeleteReview,
  onAddBlogPost,
  onDeleteBlogPost
}: AdminDashboardProps) {

  // Selected tab: 'analytics' | 'products' | 'orders' | 'customers' | 'reviews' | 'blogs'
  const [adminTab, setAdminTab] = useState<'analytics' | 'products' | 'orders' | 'customers' | 'reviews' | 'blogs'>('analytics');

  // Multi-purpose modal states
  const [showAddProdModal, setShowAddProdModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Invoice visual drawer state
  const [viewInvoiceOrder, setViewInvoiceOrder] = useState<Order | null>(null);

  // New product form state
  const [npName, setNpName] = useState('');
  const [npDesc, setNpDesc] = useState('');
  const [npPrice, setNpPrice] = useState('5.00');
  const [npCategory, setNpCategory] = useState<'Cakes' | 'Pastries' | 'Breads' | 'Desserts'>('Cakes');
  const [npImgUrl, setNpImgUrl] = useState('');
  const [npIngredients, setNpIngredients] = useState('Flour, Butter, Sugar');
  const [npStock, setNpStock] = useState('20');
  const [npTags, setNpTags] = useState('Fresh');

  // Blog creation forms state
  const [showAddBlogModal, setShowAddBlogModal] = useState(false);
  const [nbTitle, setNbTitle] = useState('');
  const [nbExcerpt, setNbExcerpt] = useState('');
  const [nbContent, setNbContent] = useState('');
  const [nbCategory, setNbCategory] = useState<'Baking Tips' | 'New Products' | 'News' | 'Events'>('Baking Tips');
  const [nbImgUrl, setNbImgUrl] = useState('');
  const [nbAuthor, setNbAuthor] = useState('Admin Baker');

  // Analytics helper calculators
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const activeOrdersCount = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const pendingReviewsCount = reviews.filter(r => !r.approved).length;

  // Render horizontal bar graph simulations using CSS
  const revenueByBranchMock = [
    { name: 'Galleria Mall Flagship', sales: totalRevenue * 0.55, color: 'bg-amber-600', percent: '55%' },
    { name: 'Yaya Patisserie Loft', sales: totalRevenue * 0.28, color: 'bg-orange-500', percent: '28%' },
    { name: 'Village Market Lounge', sales: totalRevenue * 0.17, color: 'bg-teal-600', percent: '17%' },
  ];

  // Submit product creation
  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!npName.trim() || !npDesc.trim()) return;

    if (editingProduct) {
      // Edit Flow
      const updated: Product = {
        ...editingProduct,
        name: npName,
        description: npDesc,
        price: Number(npPrice) || 5.00,
        category: npCategory,
        imageUrl: npImgUrl || 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop&q=80',
        ingredients: npIngredients.split(',').map(i => i.trim()),
        stock: Number(npStock) || 10,
        tags: npTags.split(',').map(t => t.trim())
      };
      onEditProduct(updated);
      setEditingProduct(null);
    } else {
      // Create Flow
      const randomId = `prod_${Date.now()}`;
      const created: Product = {
        id: randomId,
        name: npName,
        description: npDesc,
        price: Number(npPrice) || 5.00,
        category: npCategory,
        imageUrl: npImgUrl || 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=400&auto=format&fit=crop&q=80',
        rating: 5.0,
        ratingCount: 1,
        ingredients: npIngredients.split(',').map(i => i.trim()),
        isBestSeller: false,
        stock: Number(npStock) || 20,
        tags: npTags.split(',').map(t => t.trim())
      };
      onAddProduct(created);
    }

    // Reset forms
    setNpName('');
    setNpDesc('');
    setNpPrice('5.00');
    setNpImgUrl('');
    setNpIngredients('Flour, Butter, Sugar');
    setNpStock('20');
    setNpTags('Fresh');
    setShowAddProdModal(false);
  };

  const startEditProduct = (prod: Product) => {
    setEditingProduct(prod);
    setNpName(prod.name);
    setNpDesc(prod.description);
    setNpPrice(prod.price.toString());
    setNpCategory(prod.category);
    setNpImgUrl(prod.imageUrl);
    setNpIngredients(prod.ingredients.join(', '));
    setNpStock(prod.stock.toString());
    setNpTags(prod.tags.join(', '));
    setShowAddProdModal(true);
  };

  // Submit Blog composition
  const handleBlogSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nbTitle.trim() || !nbContent.trim()) return;

    const newPost: BlogPost = {
      id: `blog_${Date.now()}`,
      title: nbTitle,
      excerpt: nbExcerpt || nbContent.slice(0, 120) + '...',
      content: nbContent,
      imageUrl: nbImgUrl || 'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=600&auto=format&fit=crop&q=80',
      category: nbCategory,
      author: nbAuthor,
      date: new Date().toISOString().split('T')[0],
      comments: [],
      likes: 5
    };

    onAddBlogPost(newPost);
    
    // Clear
    setNbTitle('');
    setNbExcerpt('');
    setNbContent('');
    setNbImgUrl('');
    setNbAuthor('Admin Baker');
    setShowAddBlogModal(false);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-12 animate-fadeIn" id="admin-dashboard-root">
      
      {/* Top Welcome Title Grid */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-bento-brown text-white rounded-3xl p-6 md:p-8">
        <div className="space-y-1">
          <span className="text-xs uppercase tracking-widest font-mono text-bento-yellow font-bold">Security Level: Authorized administrator</span>
          <h1 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">
            Golden Crust Admin Workspace
          </h1>
          <p className="text-xs text-stone-100">
            Monitor transaction volumes, dispatch orders, approve customer reviews, and update organic bake menu items.
          </p>
        </div>

        <div className="text-xs font-mono font-bold bg-bento-yellow text-bento-brown px-3.5 py-1.5 rounded-2xl flex items-center gap-1.5">
          <TrendingUp className="h-4 w-4" />
          <span>System Live Status</span>
        </div>
      </div>

      {/* Row of quick counts Metrics */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        
        <div className="rounded-3xl border border-bento-brown/10 bg-white p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">Total Revenue</span>
            <span className="text-xl font-bold font-mono text-stone-900">${totalRevenue.toFixed(2)}</span>
          </div>
          <div className="rounded-2xl bg-bento-beige p-2.5 text-bento-brown border border-bento-brown/10">
            <DollarSign className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-3xl border border-bento-brown/10 bg-white p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">Active Ovens Orders</span>
            <span className="text-xl font-bold font-mono text-stone-900">{activeOrdersCount} packages</span>
          </div>
          <div className="rounded-2xl bg-bento-beige p-2.5 text-bento-brown border border-bento-brown/10">
            <ListOrdered className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-3xl border border-bento-brown/10 bg-white p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">Unapproved Reviews</span>
            <span className="text-xl font-bold font-mono text-stone-900">{pendingReviewsCount} drafts</span>
          </div>
          <div className="rounded-2xl bg-bento-beige p-2.5 text-bento-brown border border-bento-brown/10">
            <Star className="h-5 w-5" />
          </div>
        </div>

        <div className="rounded-3xl border border-bento-brown/10 bg-white p-5 flex items-center justify-between shadow-xs">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-mono tracking-wider text-stone-400 block">Loyalty Members</span>
            <span className="text-xl font-bold font-mono text-stone-900">{profiles.length} profiles</span>
          </div>
          <div className="rounded-2xl bg-bento-beige p-2.5 text-bento-brown border border-bento-brown/10">
            <Users className="h-5 w-5" />
          </div>
        </div>

      </div>

      {/* Internal Layout Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Tab Navigation */}
        <aside className="lg:col-span-3 rounded-2xl border border-bento-brown/10 bg-white overflow-hidden p-3 space-y-1.5 shadow-xs" id="admin-sidebar">
          <span className="text-[10px] font-bold uppercase tracking-wider text-bento-brown font-mono block px-4 py-2.5">Command modules</span>
          
          <button
            onClick={() => setAdminTab('analytics')}
            className={`w-full text-left rounded-2xl px-4 py-3 text-xs font-bold transition-all flex items-center space-x-3.5 cursor-pointer ${
              adminTab === 'analytics' ? 'bg-bento-brown text-white shadow-xs' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <BarChart className="h-4.5 w-4.5" />
            <span>Sales reports & Analytics</span>
          </button>

          <button
            onClick={() => setAdminTab('products')}
            className={`w-full text-left rounded-2xl px-4 py-3 text-xs font-bold transition-all flex items-center space-x-3.5 cursor-pointer ${
              adminTab === 'products' ? 'bg-bento-brown text-white shadow-xs' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <Layers className="h-4.5 w-4.5" />
            <span>Product Inventory ({products.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('orders')}
            className={`w-full text-left rounded-2xl px-4 py-3 text-xs font-bold transition-all flex items-center space-x-3.5 cursor-pointer ${
              adminTab === 'orders' ? 'bg-bento-brown text-white shadow-xs' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <ListOrdered className="h-4.5 w-4.5" />
            <span>Orders Board ({orders.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('customers')}
            className={`w-full text-left rounded-2xl px-4 py-3 text-xs font-bold transition-all flex items-center space-x-3.5 cursor-pointer ${
              adminTab === 'customers' ? 'bg-bento-brown text-white shadow-xs' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <Users className="h-4.5 w-4.5" />
            <span>loyalty Program ({profiles.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('reviews')}
            className={`w-full text-left rounded-2xl px-4 py-3 text-xs font-bold transition-all flex items-center space-x-3.5 cursor-pointer ${
              adminTab === 'reviews' ? 'bg-bento-brown text-white shadow-xs' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <Star className="h-4.5 w-4.5" />
            <span>review Moderation ({reviews.length})</span>
          </button>

          <button
            onClick={() => setAdminTab('blogs')}
            className={`w-full text-left rounded-2xl px-4 py-3 text-xs font-bold transition-all flex items-center space-x-3.5 cursor-pointer ${
              adminTab === 'blogs' ? 'bg-bento-brown text-white shadow-xs' : 'text-stone-600 hover:bg-stone-50'
            }`}
          >
            <BookOpen className="h-4.5 w-4.5" />
            <span>Manage Blogposts ({blogs.length})</span>
          </button>

        </aside>

        {/* Right Tab Content Container */}
        <main className="lg:col-span-9 rounded-3xl border border-bento-brown/10 bg-white p-6 md:p-8 shadow-xs min-h-[500px]">
          
          {/* TAB 1: ANALYTICS & REPORTS */}
          {adminTab === 'analytics' && (
            <div className="space-y-10 animate-fadeIn" id="analytics-panel">
              <div className="border-b pb-4 space-y-1">
                <h3 className="font-display text-lg font-bold text-stone-900">Revenue Statistics & Reports</h3>
                <p className="text-xs text-stone-400">Aggregated cash inflow metrics across Mall Stations.</p>
              </div>

              {/* Branch Revenue simulated dynamic charts */}
              <div className="space-y-6">
                <h4 className="font-display text-xs uppercase tracking-wider text-stone-400 font-bold">Revenue weight per brick station</h4>
                <div className="space-y-5">
                  {revenueByBranchMock.map((branch, i) => (
                    <div key={i} className="space-y-1.5 text-xs">
                      <div className="flex justify-between items-center font-semibold">
                        <span className="text-stone-850">{branch.name}</span>
                        <span className="font-mono text-stone-900">${branch.sales.toFixed(2)} ({branch.percent})</span>
                      </div>
                      
                      {/* Interactive CSS simulated Bar */}
                      <div className="h-4 w-full bg-stone-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${branch.color} rounded-full transition-all duration-1000`} 
                          style={{ width: branch.percent }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-stone-100">
                
                {/* Popular product parameters */}
                <div className="rounded-xl border p-5 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-700 block flex items-center gap-1">
                    <TrendingUp className="h-3.5 w-3.5" /> Popular products
                  </span>
                  <div className="divide-y text-xs space-y-2.5">
                    {products.slice(0, 4).map((p, i) => (
                      <div key={i} className="flex justify-between items-center pt-2.5">
                        <span className="font-semibold text-stone-850">{p.name}</span>
                        <span className="rounded bg-stone-100 px-2.5 py-0.5 text-[10px] font-mono text-stone-700">
                          {p.ratingCount} sales
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Loyalty Tier highlights */}
                <div className="rounded-xl border p-5 space-y-3">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 block flex items-center gap-1">
                    <Award className="h-3.5 w-3.5" /> loyalty statistics
                  </span>
                  <p className="text-xs leading-relaxed text-stone-500">
                    Safaricom M-pesa loyalty programs have driven recurring visits by {profiles.length} active high-tier members. Gold and Platinum levels represent 80% of corporate orders.
                  </p>
                  <div className="pt-2 flex justify-around text-center border-t text-xs font-bold text-stone-900">
                    <div><span className="text-amber-600 font-mono block text-base">{profiles.filter(p=>p.tier === 'Platinum').length}</span><span>Platinum</span></div>
                    <div><span className="text-amber-500 font-mono block text-base">{profiles.filter(p=>p.tier === 'Gold').length}</span><span>Gold</span></div>
                    <div><span className="text-stone-400 font-mono block text-base">{profiles.filter(p=>p.tier === 'Bronze' || p.tier === 'Silver').length}</span><span>Regular</span></div>
                  </div>
                </div>

              </div>
            </div>
          )}

          {/* TAB 2: PRODUCT INVENTORY MANAGER */}
          {adminTab === 'products' && (
            <div className="space-y-6 animate-fadeIn" id="products-panel">
              <div className="flex justify-between items-center border-b pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900">Baked Inventory List</h3>
                  <p className="text-xs text-stone-400">Configure quantities, formulas, and price marks.</p>
                </div>
                <button
                  onClick={() => {
                    setEditingProduct(null);
                    setShowAddProdModal(true);
                  }}
                  className="rounded-full bg-amber-600 px-4 py-2 text-xs font-bold text-white uppercase tracking-wider inline-flex items-center space-x-1 hover:bg-amber-700 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Product</span>
                </button>
              </div>

              {/* Product management lists spreadsheet matrix */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-600 min-w-[600px] divide-y divide-stone-200">
                  <thead className="bg-stone-50 text-stone-700 font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Img</th>
                      <th className="py-3 px-4">Baked Item info</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Price</th>
                      <th className="py-3 px-4 text-center">Stock</th>
                      <th className="py-3 px-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {products.map((p) => (
                      <tr key={p.id} className="hover:bg-amber-50/10">
                        <td className="py-3 px-4 shrink-0">
                          <img 
                            src={p.imageUrl} 
                            alt={p.name} 
                            className="h-10 w-10 rounded object-cover border border-amber-100"
                          />
                        </td>
                        <td className="py-3 px-4 font-sans max-w-sm">
                          <span className="font-bold text-stone-900 block truncate">{p.name}</span>
                          <span className="text-[10px] text-stone-400 leading-tight line-clamp-1">{p.description}</span>
                        </td>
                        <td className="py-3 px-4">{p.category}</td>
                        <td className="py-3 px-4 font-mono font-bold">${p.price.toFixed(2)}</td>
                        <td className="py-3 px-4 text-center font-bold font-mono">
                          <span className={`px-2 py-0.5 rounded text-[10px] ${p.stock <= 5 ? 'bg-rose-50 text-rose-800' : 'bg-emerald-50 text-emerald-800'}`}>
                            {p.stock} units
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right space-x-2">
                          <button
                            onClick={() => startEditProduct(p)}
                            className="rounded-full bg-stone-100 p-2 text-stone-600 hover:bg-amber-100 hover:text-amber-900 cursor-pointer"
                            title="Edit entries"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm('Delete this product? It will clear from catalog instantly.')) {
                                onDeleteProduct(p.id);
                              }
                            }}
                            className="rounded-full bg-stone-100 p-2 text-stone-400 hover:bg-rose-150 hover:text-rose-700 cursor-pointer"
                            title="Delete item"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: ORDER BOARD & TAX INVOICE */}
          {adminTab === 'orders' && (
            <div className="space-y-6 animate-fadeIn" id="orders-panel">
              <div className="border-b pb-4">
                <h3 className="font-display text-lg font-bold text-stone-900">Customer active Orders Board</h3>
                <p className="text-xs text-stone-400">Audit transit progress and generate TAX invoices.</p>
              </div>

              {/* Order spreadsheet list matrix */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-stone-600 min-w-[700px] divide-y divide-stone-200">
                  <thead className="bg-stone-50 text-stone-700 font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Order ID</th>
                      <th className="py-3 px-4">Customer</th>
                      <th className="py-3 px-4">Created Date</th>
                      <th className="py-3 px-4">Invoice</th>
                      <th className="py-3 px-4">Payment</th>
                      <th className="py-3 px-4 text-center">Status</th>
                      <th className="py-3 px-4 text-right">Invoice / Update</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-amber-50/10">
                        <td className="py-3 px-4 font-mono font-bold text-stone-900">{o.id}</td>
                        <td className="py-3 px-4">
                          <span className="font-semibold block">{o.customerName}</span>
                          <span className="text-[10px] text-stone-400">{o.phoneNumber}</span>
                        </td>
                        <td className="py-3 px-4 font-mono">{o.createdAt}</td>
                        <td className="py-3 px-4 font-mono font-bold">${o.totalAmount.toFixed(2)}</td>
                        <td className="py-3 px-4">{o.paymentMethod}</td>
                        <td className="py-3 px-4 text-center">
                          <select
                            value={o.status}
                            onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                            className="rounded-lg border bg-white px-2 py-1 text-[10px] font-bold focus:outline-none"
                          >
                            <option value="Order received">Order received</option>
                            <option value="Baking">Baking</option>
                            <option value="Out for delivery">Out for delivery</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => setViewInvoiceOrder(o)}
                            className="rounded bg-amber-600 text-white px-2.5 py-1 text-[10.5px] font-bold uppercase tracking-wider inline-flex items-center space-x-1.5 hover:bg-amber-700 cursor-pointer"
                          >
                            <Receipt className="h-3.5 w-3.5" />
                            <span>Invoice</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* View Tax Invoice pop modal Section 14 */}
              {viewInvoiceOrder && (
                <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
                  <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 md:p-8 space-y-6 relative border border-amber-100">
                    
                    <button
                      onClick={() => setViewInvoiceOrder(null)}
                      className="absolute top-4 right-4 rounded-full bg-stone-150 p-1.5 text-stone-500 hover:text-stone-900 cursor-pointer"
                    >
                      <X className="h-4.5 w-4.5" />
                    </button>

                    {/* Invoice header */}
                    <div className="flex justify-between items-start border-b pb-4 border-dashed">
                      <div>
                        <h2 className="font-display font-bold text-lg text-amber-950">THE GOLDEN CRUST BAKERY</h2>
                        <p className="text-[9px] text-stone-400 uppercase tracking-widest font-mono">Branch: Galleria Mall, Nairobi</p>
                      </div>
                      <div className="text-right">
                        <span className="text-xs rounded bg-stone-900 text-stone-100 font-bold px-2 py-1 tracking-wider uppercase font-mono">TAX INVOICE</span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-sans text-stone-600 leading-normal">
                      <div>
                        <span className="text-[10px] font-bold text-stone-400 block uppercase font-mono">BILL TO:</span>
                        <span className="font-bold text-stone-900">{viewInvoiceOrder.customerName}</span>
                        <p>{viewInvoiceOrder.phoneNumber}</p>
                        <p className="line-clamp-1">{viewInvoiceOrder.deliveryAddress}</p>
                      </div>
                      <div className="text-right font-mono text-[11px]">
                        <p>Invoice #: {viewInvoiceOrder.invoiceNumber}</p>
                        <p>Order Reference: <span className="font-bold text-stone-900">{viewInvoiceOrder.id}</span></p>
                        <p>Date: {viewInvoiceOrder.createdAt}</p>
                        <p className="text-amber-800 font-bold">Payment: {viewInvoiceOrder.paymentMethod}</p>
                      </div>
                    </div>

                    {/* Table of items */}
                    <div className="space-y-2 border-y py-4 border-dashed">
                      <span className="text-[10px] font-bold text-stone-450 block uppercase font-mono">RECIPE QUANTITIES CHECKLIST:</span>
                      
                      {viewInvoiceOrder.items.length === 0 ? (
                        <p className="text-xs italic text-stone-500 font-sans">
                          Custom Local Store Purchase: "Assorted breads & custom cakes coordination"
                        </p>
                      ) : (
                        <div className="space-y-1.5 text-xs text-stone-700">
                          {viewInvoiceOrder.items.map((it, i) => (
                            <div key={i} className="flex justify-between font-sans">
                              <span>• {it.product.name} (x{it.quantity})</span>
                              <span className="font-mono">${(it.product.price * it.quantity).toFixed(2)}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="flex justify-between items-center bg-amber-500/10 p-3 rounded-lg text-xs font-bold text-stone-900">
                      <span>Invoice Total Amount Paid:</span>
                      <span className="font-mono text-sm font-extrabold text-amber-950">${viewInvoiceOrder.totalAmount.toFixed(2)}</span>
                    </div>

                    <div className="text-center text-[10px] text-stone-400 uppercase tracking-widest font-mono pt-2 border-t border-dashed">
                      Thank you for baking with us • KRA Compliant Invoice
                    </div>

                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 4: CUSTOMERS PROFILE & LOYALTY CARD */}
          {adminTab === 'customers' && (
            <div className="space-y-6 animate-fadeIn" id="customers-panel">
              <div className="border-b pb-4">
                <h3 className="font-display text-lg font-bold text-stone-900">Loyalty Program profiles</h3>
                <p className="text-xs text-stone-400">Trace points multiplier scales and membership tiers.</p>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {profiles.map((prof) => (
                  <div key={prof.id} className="rounded-xl border border-stone-200 bg-white p-5 space-y-4">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-display font-bold text-stone-900">{prof.name}</h4>
                        <span className="text-[10px] text-stone-400 font-mono">Email: {prof.email}</span>
                      </div>
                      
                      <span className={`rounded-md font-bold px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider ${
                        prof.tier === 'Platinum' ? 'bg-indigo-100 text-indigo-900' :
                        prof.tier === 'Gold' ? 'bg-amber-100 text-amber-900' :
                        'bg-stone-100 text-stone-800'
                      }`}>
                        🏅 {prof.tier} Tier
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-xs font-bold font-mono pt-3 border-t border-stone-150">
                      <div>
                        <span className="text-stone-400 block text-[9px] uppercase">Orders</span>
                        <span className="text-stone-900 text-sm mt-0.5 block">{prof.totalOrders}</span>
                      </div>
                      <div>
                        <span className="text-stone-400 block text-[9px] uppercase font-sans">Spent</span>
                        <span className="text-stone-900 text-sm mt-0.5 block">${prof.totalSpent.toFixed(2)}</span>
                      </div>
                      <div>
                        <span className="text-stone-400 block text-[9px] uppercase">Points</span>
                        <span className="text-emerald-700 text-sm mt-0.5 block">{prof.loyaltyPoints}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 5: REVIEW MODERATION WORKSPACE */}
          {adminTab === 'reviews' && (
            <div className="space-y-6 animate-fadeIn" id="reviews-panel">
              <div className="border-b pb-4">
                <h3 className="font-display text-lg font-bold text-stone-900">Reviews & Testimonials Moderation</h3>
                <p className="text-xs text-stone-400">Approve user-submitted draft reviews to publish them on the public landing page.</p>
              </div>

              <div className="space-y-4">
                {reviews.map((rev) => (
                  <div 
                    key={rev.id} 
                    className={`rounded-xl border p-5 space-y-3 flex flex-col justify-between ${
                      rev.approved ? 'border-stone-200 bg-white' : 'border-amber-400/50 bg-amber-500/5'
                    }`}
                  >
                    
                    <div className="space-y-1.5 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-stone-900">{rev.customerName}</span>
                        <div className="flex text-amber-500">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`h-3 w-3 ${i < rev.rating ? 'fill-current' : 'text-stone-200'}`} />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-stone-600 italic font-sans leading-relaxed">
                        "{rev.comment}"
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
                      <span className="text-[10px] font-mono text-stone-450">
                        Date: {rev.date} | Category: {rev.category || 'General'}
                      </span>
                      
                      <div className="space-x-2">
                        {!rev.approved ? (
                          <button
                            onClick={() => onApproveReview(rev.id)}
                            className="rounded-full bg-emerald-600 px-3 py-1 text-[10px] font-bold text-white uppercase inline-flex items-center space-x-1.5 hover:bg-emerald-700 cursor-pointer"
                          >
                            <Check className="h-3 w-3" />
                            <span>Approve Review</span>
                          </button>
                        ) : (
                          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                            ✓ Published Online
                          </span>
                        )}
                        <button
                          onClick={() => onDeleteReview(rev.id)}
                          className="rounded-full bg-stone-100 p-1 text-stone-400 hover:bg-rose-100 hover:text-rose-650 cursor-pointer"
                          title="Reject / Delete Review"
                        >
                          <X className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: BLOG ADMINISTRATOR PANEL */}
          {adminTab === 'blogs' && (
            <div className="space-y-6 animate-fadeIn" id="blogs-panel">
              <div className="flex justify-between items-center border-b pb-4">
                <div>
                  <h3 className="font-display text-lg font-bold text-stone-900">Manage Journal Articles</h3>
                  <p className="text-xs text-stone-400">Publish professional sourdough baking tips or news.</p>
                </div>
                <button
                  onClick={() => setShowAddBlogModal(true)}
                  className="rounded-full bg-amber-600 px-4 py-2 text-xs font-bold text-white uppercase tracking-wider inline-flex items-center space-x-1 hover:bg-amber-700 cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Write Post</span>
                </button>
              </div>

              {/* Blog articles spreadsheet matrix */}
              <div className="overflow-x-auto animate-fadeIn">
                <table className="w-full text-left text-xs text-stone-600 min-w-[600px] divide-y divide-stone-200">
                  <thead className="bg-stone-50 text-stone-700 font-bold uppercase tracking-wider text-[10px]">
                    <tr>
                      <th className="py-3 px-4">Article Title</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Author</th>
                      <th className="py-3 px-4">Created Date</th>
                      <th className="py-3 px-4 text-center">Likes</th>
                      <th className="py-3 px-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {blogs.map((b) => (
                      <tr key={b.id} className="hover:bg-amber-50/10">
                        <td className="py-3 px-4 max-w-sm">
                          <span className="font-bold text-stone-900 block truncate">{b.title}</span>
                          <span className="text-[10px] text-stone-400 block truncate">{b.excerpt}</span>
                        </td>
                        <td className="py-3 px-4">{b.category}</td>
                        <td className="py-3 px-4">{b.author}</td>
                        <td className="py-3 px-4 font-mono">{b.date}</td>
                        <td className="py-3 px-4 text-center font-bold font-mono">{b.likes}</td>
                        <td className="py-3 px-4 text-right">
                          <button
                            onClick={() => {
                              if (confirm('Are you sure you want to delete this blog post?')) {
                                onDeleteBlogPost(b.id);
                              }
                            }}
                            className="rounded-full bg-stone-100 p-2 text-stone-400 hover:bg-rose-150 hover:text-rose-650 cursor-pointer"
                            title="Delete article"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

        </main>

      </div>

      {/* MODAL 1: ADD / EDIT PRODUCT POPUP FORM */}
      {showAddProdModal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl max-w-lg w-full p-6 md:p-8 space-y-6 relative border border-amber-100">
            <button
              onClick={() => {
                setShowAddProdModal(false);
                setEditingProduct(null);
              }}
              className="absolute top-4 right-4 rounded-full bg-stone-100 p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <h3 className="font-display font-bold text-lg text-stone-950">
              {editingProduct ? 'Edit Menu Product Entry' : 'Add New Bakery Product'}
            </h3>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs font-semibold text-stone-600">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Baked Product Name</label>
                  <input
                    type="text"
                    required
                    value={npName}
                    onChange={(e)=>setNpName(e.target.value)}
                    placeholder="e.g. Vanilla Cream Muffins"
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Safaricom Menu Category</label>
                  <select
                    value={npCategory}
                    onChange={(e)=>setNpCategory(e.target.value as any)}
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  >
                    <option value="Cakes">Cakes</option>
                    <option value="Pastries">Pastries</option>
                    <option value="Breads">Breads</option>
                    <option value="Desserts">Desserts</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Product Description</label>
                <textarea
                  rows={2}
                  required
                  value={npDesc}
                  onChange={(e)=>setNpDesc(e.target.value)}
                  placeholder="Detail the crust thickness, moist ratio and vanilla extracts..."
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Price ($USD)</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0.10"
                    required
                    value={npPrice}
                    onChange={(e)=>setNpPrice(e.target.value)}
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Ovens Stock</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={npStock}
                    onChange={(e)=>setNpStock(e.target.value)}
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Tags (comma split)</label>
                  <input
                    type="text"
                    value={npTags}
                    onChange={(e)=>setNpTags(e.target.value)}
                    placeholder="E.g. Gluten-Free, Hot"
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Ingredients (comma split)</label>
                <input
                  type="text"
                  required
                  value={npIngredients}
                  onChange={(e)=>setNpIngredients(e.target.value)}
                  placeholder="Wheat, Butter, Sourdough starter"
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Image URL (JPEG / PNG)</label>
                <input
                  type="url"
                  value={npImgUrl}
                  onChange={(e)=>setNpImgUrl(e.target.value)}
                  placeholder="Paste high-res image link..."
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none font-mono"
                />
              </div>

              <div className="pt-2 flex justify-end space-x-3.5">
                <button
                  type="button"
                  onClick={() => {
                    setShowAddProdModal(false);
                    setEditingProduct(null);
                  }}
                  className="rounded-full bg-stone-100 px-4 py-2 text-xs text-stone-600 hover:bg-stone-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-amber-600 px-5  py-2 text-xs font-bold text-white uppercase tracking-wider hover:bg-amber-700 cursor-pointer"
                >
                  {editingProduct ? 'Save Changes' : 'Confirm Product'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {/* MODAL 2: WRITE BLOG POST POPUP FORM */}
      {showAddBlogModal && (
        <div className="fixed inset-0 bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-fadeIn">
          <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full p-6 md:p-8 space-y-6 relative border border-amber-100">
            <button
              onClick={() => setShowAddBlogModal(false)}
              className="absolute top-4 right-4 rounded-full bg-stone-100 p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            <h3 className="font-display font-bold text-lg text-stone-950">Compose Baker's Journal Entry</h3>

            <form onSubmit={handleBlogSubmit} className="space-y-4 text-xs font-semibold text-stone-600">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Article Title</label>
                  <input
                    type="text"
                    required
                    value={nbTitle}
                    onChange={(e)=>setNbTitle(e.target.value)}
                    placeholder="e.g. Sourdough Water Hydration Secrets"
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Category type</label>
                  <select
                    value={nbCategory}
                    onChange={(e)=>setNbCategory(e.target.value as any)}
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  >
                    <option value="Baking Tips">Baking Tips</option>
                    <option value="New Products">New Product Launches</option>
                    <option value="News">Bakery News</option>
                    <option value="Events">Event Announcement</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Brief Excerpt</label>
                <input
                  type="text"
                  value={nbExcerpt}
                  onChange={(e)=>setNbExcerpt(e.target.value)}
                  placeholder="Summarize the core theme details..."
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Detailed Content</label>
                <textarea
                  rows={6}
                  required
                  value={nbContent}
                  onChange={(e)=>setNbContent(e.target.value)}
                  placeholder="Write recipe guides, fermentation steps, temperature alerts or catering programs details here..."
                  className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Author Name / Chef</label>
                  <input
                    type="text"
                    required
                    value={nbAuthor}
                    onChange={(e)=>setNbAuthor(e.target.value)}
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-400 mb-1">Banner Image URL</label>
                  <input
                    type="url"
                    value={nbImgUrl}
                    onChange={(e)=>setNbImgUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none font-mono"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end space-x-3.5">
                <button
                  type="button"
                  onClick={() => setShowAddBlogModal(false)}
                  className="rounded-full bg-stone-100 px-4 py-2 text-xs text-stone-600 hover:bg-stone-200 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-amber-600 px-5 py-2 text-xs font-bold text-white uppercase tracking-wider hover:bg-amber-700 cursor-pointer"
                >
                  Confirm Post
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
