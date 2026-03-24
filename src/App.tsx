import { useState, useEffect, FormEvent, MouseEvent } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'motion/react';
import { 
  ShoppingCart, 
  X, 
  Plus, 
  Minus, 
  ChevronLeft,
  ChevronRight, 
  ArrowRight, 
  Menu,
  Instagram,
  Twitter,
  Github,
  Search,
  Heart,
  Star,
  MessageSquare,
  ArrowUpDown,
  Sun,
  Moon
} from 'lucide-react';
import { products, type Product, type Review } from './data';
import { Product3DViewer } from './components/Product3DViewer';

interface CartItem {
  product: Product;
  colorIndex: number;
  quantity: number;
}

interface ProductCardProps {
  key?: string | number;
  product: Product;
  onAddToCart: (product: Product, colorIndex: number) => void;
  isWishlisted: boolean;
  onToggleWishlist: () => void;
  averageRating: number;
  reviewCount: number;
  onClick: () => void;
}

function ProductCard({ 
  product, 
  onAddToCart, 
  isWishlisted, 
  onToggleWishlist,
  averageRating,
  reviewCount,
  onClick
}: ProductCardProps) {
  const [activeColor, setActiveColor] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(product.colors[0].imageIndex);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 300, damping: 30 });
  const mouseY = useSpring(y, { stiffness: 300, damping: 30 });

  const bgX = useTransform(mouseX, (v) => v * -0.5);
  const bgY = useTransform(mouseY, (v) => v * -0.5);
  const imgX = useTransform(mouseX, (v) => v * 0.2);
  const imgY = useTransform(mouseY, (v) => v * 0.2);
  const rotateX = useTransform(mouseY, (v) => v * -0.5);
  const rotateY = useTransform(mouseX, (v) => v * 0.5);
  const shadowX = useTransform(mouseX, (v) => v * -2);
  const shadowY = useTransform(mouseY, (v) => v * -2);
  const rimX = useTransform(mouseX, (v) => v * 10);
  const rimY = useTransform(mouseY, (v) => v * 10);

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    x.set(xPct * 30);
    y.set(yPct * 30);
  }

  function handleMouseLeave() {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  }

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const nextIndex = (currentImageIndex + 1) % product.images.length;
    setCurrentImageIndex(nextIndex);
    
    // Sync active color if possible
    const colorIdx = product.colors.findIndex(c => c.imageIndex === nextIndex);
    if (colorIdx !== -1) setActiveColor(colorIdx);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    const prevIndex = (currentImageIndex - 1 + product.images.length) % product.images.length;
    setCurrentImageIndex(prevIndex);
    
    // Sync active color if possible
    const colorIdx = product.colors.findIndex(c => c.imageIndex === prevIndex);
    if (colorIdx !== -1) setActiveColor(colorIdx);
  };

  const handleColorChange = (i: number) => {
    setActiveColor(i);
    setCurrentImageIndex(product.colors[i].imageIndex);
  };

  return (
    <motion.div 
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      whileHover={{ y: -32, scale: 1.05 }}
      transition={{ 
        duration: 0.6, 
        type: "spring", 
        stiffness: 200, 
        damping: 20 
      }}
      className="group cursor-pointer perspective-2000"
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{ 
        rotateX: isHovered ? rotateX : 0, 
        rotateY: isHovered ? rotateY : 0,
        transformStyle: "preserve-3d"
      }}
    >
      {/* Dynamic Shadow Layer */}
      <motion.div 
        className="absolute inset-0 bg-black/20 dark:bg-black/60 rounded-3xl blur-3xl pointer-events-none -z-10"
        style={{ 
          x: isHovered ? shadowX : 0, 
          y: isHovered ? shadowY : 0,
          scale: isHovered ? 1.1 : 1,
          opacity: isHovered ? 0.4 : 0,
        }}
      />

      <div className="relative aspect-[4/5] bg-white dark:bg-zinc-900 rounded-3xl overflow-hidden mb-6 border border-zinc-200 dark:border-zinc-800 group-hover:border-zinc-300 dark:group-hover:border-zinc-700 transition-all duration-500 shadow-3d group-hover:shadow-3d-hover active:shadow-3d-active preserve-3d">
        {/* Rim Light Effect */}
        <motion.div 
          className="absolute inset-0 bg-gradient-to-br from-white/40 to-transparent pointer-events-none z-40 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ x: rimX, y: rimY }}
        />

        {/* Parallax Background Grid */}
        <motion.div 
          className="absolute inset-0 opacity-20 pointer-events-none z-0"
          style={{ 
            backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
            backgroundSize: '24px 24px',
            x: bgX,
            y: bgY,
          }}
        />

        <AnimatePresence mode="wait">
          <motion.img
            key={currentImageIndex}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: isHovered ? 1.15 : 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            src={product.images[currentImageIndex]}
            alt={product.name}
            className="w-full h-full object-cover relative z-10"
            style={{ x: imgX, y: imgY }}
            referrerPolicy="no-referrer"
          />
        </AnimatePresence>

        {/* Carousel Controls */}
        {product.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className={`absolute left-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass transition-all duration-300 z-30 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`}
            >
              <ChevronLeft size={18} className="text-white" />
            </button>
            <button 
              onClick={nextImage}
              className={`absolute right-4 top-1/2 -translate-y-1/2 p-2 rounded-full glass transition-all duration-300 z-30 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}
            >
              <ChevronRight size={18} className="text-white" />
            </button>
            
            {/* Carousel Dots */}
            <div className={`absolute bottom-24 left-1/2 -translate-x-1/2 flex gap-1.5 z-30 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
              {product.images.map((_, i) => (
                <div 
                  key={i}
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${currentImageIndex === i ? 'bg-white w-3' : 'bg-white/40'}`}
                />
              ))}
            </div>
          </>
        )}

        {/* Overlay on hover */}
        <div className={`absolute inset-0 bg-black/40 transition-opacity duration-500 z-10 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
        
        <div className="absolute top-4 left-4 flex flex-col gap-2 z-20">
          <span className="px-3 py-1 glass rounded-full text-[10px] font-bold tracking-widest uppercase self-start">
            {product.category}
          </span>
          {averageRating > 0 && (
            <div className="px-2 py-1 glass rounded-full flex items-center gap-1 self-start">
              <Star size={10} className="text-white fill-white" />
              <span className="text-[10px] font-bold font-mono">{averageRating.toFixed(1)}</span>
            </div>
          )}
        </div>

        <button 
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist();
          }}
          className={`absolute top-4 right-4 p-2 rounded-full glass transition-all duration-300 z-20 ${
            isWishlisted ? 'text-red-500 bg-white/20' : 'text-white hover:bg-white/20'
          } ${isHovered ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}
        >
          <Heart size={18} fill={isWishlisted ? 'currentColor' : 'none'} />
        </button>

        {/* Quick View Button */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
          <div className={`px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[10px] font-bold tracking-widest uppercase transition-all duration-500 ${isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
            Quick View
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out z-20">
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product, activeColor);
            }}
            className="w-full py-4 bg-zinc-900 text-white font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors active:scale-95 shadow-xl"
          >
            Add to Cart
            <Plus size={18} />
          </button>
        </div>
      </div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold mb-1 group-hover:text-zinc-600 dark:group-hover:text-zinc-400 transition-all text-zinc-900 dark:text-zinc-100">{product.name}</h3>
          <div className="flex items-center gap-3">
            <p className="text-sm text-zinc-400 font-mono">${product.price.toLocaleString()}</p>
            {reviewCount > 0 && (
              <span className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest">
                {reviewCount} {reviewCount === 1 ? 'Review' : 'Reviews'}
              </span>
            )}
          </div>
        </div>
        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
          {product.colors.map((color, i) => (
            <button
              key={color.name}
              onClick={() => handleColorChange(i)}
              className={`w-4 h-4 rounded-full border-2 transition-all ${
                activeColor === i ? 'border-zinc-900 dark:border-white scale-125' : 'border-transparent'
              }`}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            />
          ))}
        </div>
      </div>
      
      <motion.p 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed line-clamp-2"
      >
        {product.description}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
        transition={{ duration: 0.4, ease: "easeOut", delay: 0.05 }}
        className="mt-3 flex flex-wrap gap-x-4 gap-y-2"
      >
        {product.colors.map((color, i) => (
          <div key={color.name} className="flex items-center gap-1.5">
            <div 
              className={`w-2 h-2 rounded-full border border-zinc-200 dark:border-zinc-800 ${activeColor === i ? 'ring-1 ring-zinc-900 dark:ring-zinc-100 ring-offset-1 dark:ring-offset-zinc-950' : ''}`}
              style={{ backgroundColor: color.hex }}
            />
            <span className={`text-[10px] font-bold uppercase tracking-widest ${activeColor === i ? 'text-zinc-900 dark:text-zinc-100' : 'text-zinc-400'}`}>
              {color.name}
            </span>
          </div>
        ))}
      </motion.div>
    </motion.div>
  );
}

function ReviewForm({ productId, onAddReview }: { productId: string, onAddReview: (id: string, r: any) => void }) {
  const [userName, setUserName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!userName || !comment) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      onAddReview(productId, { userName, rating, comment });
      setUserName('');
      setRating(5);
      setComment('');
      setIsSubmitting(false);
    }, 600);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-50 dark:bg-zinc-900/50 p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800">
      <h5 className="font-bold text-sm uppercase tracking-widest text-zinc-900 dark:text-zinc-100">Leave a Review</h5>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Name</label>
          <input 
            type="text" 
            value={userName}
            onChange={(e) => setUserName(e.target.value)}
            placeholder="Your name"
            className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
            required
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Rating</label>
          <div className="flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setRating(s)}
                className="p-1 hover:scale-110 transition-transform"
              >
                <Star 
                  size={20} 
                  className={s <= rating ? 'text-zinc-900 dark:text-zinc-100 fill-zinc-900 dark:fill-zinc-100' : 'text-zinc-200 dark:text-zinc-800'} 
                />
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="space-y-2">
        <label className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 uppercase tracking-widest">Comment</label>
        <textarea 
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Share your thoughts..."
          rows={3}
          className="w-full bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 transition-colors resize-none text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
          required
        />
      </div>
      <button 
        type="submit"
        disabled={isSubmitting}
        className="px-6 py-3 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold text-xs uppercase tracking-widest hover:bg-black dark:hover:bg-white transition-all shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-0.5 disabled:opacity-50"
      >
        {isSubmitting ? 'Submitting...' : 'Submit Review'}
      </button>
    </form>
  );
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [is3DView, setIs3DView] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('darkMode');
      return saved ? JSON.parse(saved) : false;
    }
    return false;
  });

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('darkMode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);
  const [productReviews, setProductReviews] = useState<Record<string, Review[]>>(() => {
    const saved = localStorage.getItem('apex_reviews');
    if (saved) return JSON.parse(saved);
    return products.reduce((acc, p) => ({ ...acc, [p.id]: p.reviews }), {});
  });
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Karts' | 'Hardware' | 'Art' | 'Building Construction'>('All');
  const [sortOption, setSortOption] = useState<'price-asc' | 'price-desc' | 'name-asc' | 'name-desc' | 'rating-desc'>('price-desc');
  const [searchQuery, setSearchQuery] = useState('');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    localStorage.setItem('apex_reviews', JSON.stringify(productReviews));
  }, [productReviews]);

  const addToCart = (product: Product, colorIndex: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id && item.colorIndex === colorIndex);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id && item.colorIndex === colorIndex 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, colorIndex, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, colorIndex: number) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.colorIndex === colorIndex)));
  };

  const updateQuantity = (productId: string, colorIndex: number, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.colorIndex === colorIndex) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId) 
        : [...prev, productId]
    );
  };

  const addReview = (productId: string, review: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      ...review,
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0]
    };
    setProductReviews(prev => ({
      ...prev,
      [productId]: [newReview, ...(prev[productId] || [])]
    }));
  };

  const getAverageRating = (productId: string) => {
    const reviews = productReviews[productId] || [];
    if (reviews.length === 0) return 0;
    return reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  }).sort((a, b) => {
    switch (sortOption) {
      case 'price-asc':
        return a.price - b.price;
      case 'price-desc':
        return b.price - a.price;
      case 'name-asc':
        return a.name.localeCompare(b.name);
      case 'name-desc':
        return b.name.localeCompare(a.name);
      case 'rating-desc':
        return getAverageRating(b.id) - getAverageRating(a.id);
      default:
        return 0;
    }
  });

  return (
    <div className="min-h-screen bg-zinc-50 selection:bg-black selection:text-white">
      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass py-4 shadow-3d' : 'bg-transparent py-8'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2 text-zinc-900 dark:text-zinc-100">
              <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 rounded-full flex items-center justify-center">
                <div className="w-4 h-4 bg-white dark:bg-zinc-900 rotate-45" />
              </div>
              APEX
            </a>
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-500">
              <a href="#collection" className="hover:text-black dark:hover:text-white transition-colors">Shop</a>
              <a href="#features" className="hover:text-black dark:hover:text-white transition-colors">Features</a>
              <div className="w-px h-4 bg-zinc-200 dark:bg-zinc-800" />
              {['All', 'Karts', 'Hardware', 'Art', 'Building Construction'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`hover:text-black dark:hover:text-white transition-colors ${selectedCategory === cat ? 'text-black dark:text-white font-bold' : ''}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex items-center relative group">
              <Search size={16} className="absolute left-3 text-zinc-400 group-focus-within:text-zinc-900 dark:group-focus-within:text-zinc-100 transition-colors" />
              <input
                type="text"
                placeholder="Search gear..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full py-2 pl-10 pr-4 text-xs focus:outline-none focus:border-zinc-400 dark:focus:border-zinc-600 focus:bg-white dark:focus:bg-zinc-800 transition-all w-40 focus:w-64 text-zinc-900 dark:text-zinc-100"
              />
              {searchQuery && (
                <button 
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-zinc-400 hover:text-zinc-900 transition-colors"
                >
                  <X size={14} />
                </button>
              )}
            </div>
            <button 
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-900 dark:text-zinc-100"
              aria-label="Toggle dark mode"
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={() => setIsWishlistOpen(true)}
              className="relative p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-900 dark:text-zinc-100"
            >
              <Heart size={20} className={wishlist.length > 0 ? 'text-red-500' : ''} fill={wishlist.length > 0 ? 'currentColor' : 'none'} />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-900 dark:text-zinc-100"
            >
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 text-[10px] font-bold rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
            <button className="md:hidden p-2 hover:bg-zinc-100 rounded-full text-zinc-900">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center overflow-hidden bg-white dark:bg-zinc-950 perspective-2000">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1590674899484-13da0d1b58f5?auto=format&fit=crop&q=80&w=2000" 
            className="w-full h-full object-cover opacity-10 grayscale dark:invert dark:opacity-5"
            alt="Hero Background"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/0 via-white/50 to-zinc-50 dark:from-zinc-950/0 dark:via-zinc-950/50 dark:to-zinc-900" />
          
          {/* Floating 3D Elements */}
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotateZ: [0, 5, 0],
              rotateX: [0, 10, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 right-1/4 w-64 h-64 bg-zinc-100/50 dark:bg-zinc-900/30 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-3d backdrop-blur-sm -rotate-12 preserve-3d hidden lg:block"
          >
            <div className="absolute inset-0 flex items-center justify-center text-zinc-200 dark:text-zinc-800 font-bold text-6xl select-none">01</div>
          </motion.div>

          <motion.div 
            animate={{ 
              y: [0, 20, 0],
              rotateZ: [0, -5, 0],
              rotateX: [0, -10, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-1/4 left-1/4 w-48 h-48 bg-zinc-100/30 dark:bg-zinc-900/20 rounded-full border border-zinc-200 dark:border-zinc-800 shadow-3d backdrop-blur-sm rotate-12 preserve-3d hidden lg:block"
          >
            <div className="absolute inset-0 flex items-center justify-center text-zinc-200 dark:text-zinc-800 font-bold text-4xl select-none">APEX</div>
          </motion.div>
        </div>

        <div className="container mx-auto px-6 relative z-10 preserve-3d">
          <motion.div
            initial={{ opacity: 0, y: 30, translateZ: -100 }}
            animate={{ opacity: 1, y: 0, translateZ: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-block px-3 py-1 bg-zinc-100 dark:bg-zinc-900 rounded-full text-[10px] font-bold tracking-widest uppercase mb-6 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 shadow-sm">
              New Season 2026
            </span>
            <h1 className="text-7xl md:text-9xl font-bold leading-[0.9] mb-8 tracking-tighter text-zinc-900 dark:text-zinc-100 drop-shadow-2xl">
              PRECISION <br />
              <span className="text-zinc-300 dark:text-zinc-700">ENGINEERED.</span>
            </h1>
            <p className="text-xl text-zinc-500 mb-10 max-w-xl leading-relaxed">
              High-performance gear for those who demand absolute control. From the track to your workspace, Apex delivers uncompromising quality.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#collection" className="px-8 py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold flex items-center gap-2 hover:bg-black dark:hover:bg-white transition-all group shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-1 active:scale-95">
                Shop Collection
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="px-8 py-4 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 font-bold hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-1 active:scale-95">
                View Lookbook
              </button>
            </div>
          </motion.div>
        </div>

        <a href="#collection" className="absolute bottom-12 right-12 hidden lg:block group">
          <div className="flex flex-col gap-4 text-zinc-300 dark:text-zinc-700 text-xs font-mono tracking-widest uppercase vertical-rl group-hover:text-zinc-900 dark:group-hover:text-zinc-100 transition-colors">
            <span>Scroll to explore</span>
            <div className="w-px h-24 bg-zinc-200 dark:bg-zinc-800 mx-auto mt-4 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 transition-colors" />
          </div>
        </a>
      </section>

      {/* Product Grid */}
      <section id="collection" className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl font-bold tracking-tighter mb-4 text-zinc-900 dark:text-zinc-100">THE COLLECTION</h2>
            <p className="text-zinc-500 dark:text-zinc-400 max-w-md">Our curated selection of high-end performance hardware and interactive art.</p>
          </div>
          <div className="flex flex-wrap gap-4 items-center">
            <div className="flex gap-2">
              {['All', 'Karts', 'Hardware', 'Art', 'Building Construction'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat as any)}
                  className={`px-6 py-2 rounded-full text-xs font-bold transition-all ${
                    selectedCategory === cat 
                      ? 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-0.5' 
                      : 'bg-white dark:bg-zinc-900 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 border border-zinc-200 dark:border-zinc-800 shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-0.5'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            
            <div className="relative group">
              <select 
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="appearance-none bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 text-xs font-bold px-6 py-2 pr-10 rounded-full border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-600 transition-all cursor-pointer focus:outline-none focus:ring-2 focus:ring-zinc-200 dark:focus:ring-zinc-800 shadow-sm"
              >
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="name-asc">Name: A-Z</option>
                <option value="name-desc">Name: Z-A</option>
                <option value="rating-desc">Top Rated</option>
              </select>
              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-400">
                <ArrowUpDown size={14} />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          <AnimatePresence mode="popLayout">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                  averageRating={getAverageRating(product.id)}
                  reviewCount={productReviews[product.id]?.length || 0}
                  onClick={() => setSelectedProductId(product.id)}
                />
              ))
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full py-24 text-center"
              >
                <div className="w-16 h-16 bg-zinc-900 dark:bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 dark:text-zinc-400 mx-auto mb-6">
                  <Search size={32} />
                </div>
                <h3 className="text-xl font-bold mb-2 text-zinc-900 dark:text-zinc-100">No results found</h3>
                <p className="text-zinc-500 dark:text-zinc-400">Try adjusting your search or category filters.</p>
                <button 
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('All');
                  }}
                  className="mt-6 text-sm font-bold underline underline-offset-4 hover:text-zinc-400 dark:text-zinc-100 dark:hover:text-zinc-300"
                >
                  Clear all filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Feature Section */}
      <section id="features" className="py-24 bg-zinc-50 dark:bg-zinc-950 border-y border-zinc-200 dark:border-zinc-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Global Shipping', desc: 'Secure, tracked delivery to over 50 countries worldwide.' },
              { title: 'Lifetime Support', desc: 'Expert technical assistance for all Apex performance gear.' },
              { title: 'Precision Quality', desc: 'Every item is hand-inspected for absolute perfection.' },
            ].map((feature, i) => (
              <div key={i} className="group p-8 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-100 dark:border-zinc-800 shadow-3d-card hover:shadow-3d-hover transition-all duration-500 hover:-translate-y-2 active:shadow-3d-active">
                <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-800 rounded-xl flex items-center justify-center mb-6 group-hover:bg-zinc-900 dark:group-hover:bg-zinc-100 group-hover:text-white dark:group-hover:text-zinc-900 transition-all duration-500 shadow-inner">
                  <ChevronRight size={20} />
                </div>
                <h3 className="text-xl font-bold mb-3 text-zinc-900 dark:text-zinc-100">{feature.title}</h3>
                <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="footer" className="py-24 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2">
              <a href="#" className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-8 text-zinc-900 dark:text-zinc-100">
                <div className="w-8 h-8 bg-zinc-900 dark:bg-zinc-100 rounded-full flex items-center justify-center">
                  <div className="w-4 h-4 bg-white dark:bg-zinc-900 rotate-45" />
                </div>
                APEX
              </a>
              <p className="text-zinc-500 dark:text-zinc-400 max-w-sm mb-8 leading-relaxed">
                Redefining the boundaries of performance and aesthetics. Join our community of enthusiasts and professionals.
              </p>
              <div className="flex gap-4">
                <a href="#" className="group p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-white dark:hover:text-zinc-900 transition-all shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-1">
                  <motion.div whileHover={{ rotate: 15, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                    <Twitter size={18} />
                  </motion.div>
                </a>
                <a href="#" className="group p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-white dark:hover:text-zinc-900 transition-all shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-1">
                  <motion.div whileHover={{ rotate: -15, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                    <Instagram size={18} />
                  </motion.div>
                </a>
                <a href="#" className="group p-3 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full hover:bg-zinc-900 dark:hover:bg-zinc-100 hover:text-white dark:hover:text-zinc-900 transition-all shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-1">
                  <motion.div whileHover={{ y: -2, scale: 1.1 }} transition={{ type: "spring", stiffness: 400, damping: 10 }}>
                    <Github size={18} />
                  </motion.div>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-900 dark:text-zinc-100">Shop</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400 text-sm">
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Drift Karts</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Precision Hardware</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Kinetic Art</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Accessories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-zinc-900 dark:text-zinc-100">Support</h4>
              <ul className="space-y-4 text-zinc-500 dark:text-zinc-400 text-sm">
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Shipping Policy</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Returns & Exchanges</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Warranty</a></li>
                <li><a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6 text-zinc-400 text-[10px] font-bold uppercase tracking-widest">
            <span>© 2026 Apex Precision Gear. All rights reserved.</span>
            <div className="flex gap-8">
              <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Product Detail Modal */}
      <AnimatePresence>
        {selectedProductId && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setSelectedProductId(null);
                setIs3DView(false);
              }}
              className="absolute inset-0 bg-black/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-5xl max-h-[90vh] bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-3xl overflow-hidden flex flex-col md:flex-row shadow-3d"
            >
              <button 
                onClick={() => {
                  setSelectedProductId(null);
                  setIs3DView(false);
                }}
                className="absolute top-6 right-6 p-2 bg-white/50 dark:bg-zinc-900/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors z-10 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100"
              >
                <X size={20} />
              </button>

              {(() => {
                const product = products.find(p => p.id === selectedProductId);
                if (!product) return null;
                const reviews = productReviews[product.id] || [];
                const avgRating = getAverageRating(product.id);

                return (
                  <>
                    <div className="w-full md:w-1/2 bg-zinc-100 dark:bg-zinc-900 border-r border-zinc-200 dark:border-zinc-800 overflow-hidden relative group/viewer">
                      <AnimatePresence mode="wait">
                        {is3DView ? (
                          <motion.div 
                            key="3d"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="w-full h-full"
                          >
                            <Product3DViewer 
                              productId={product.id} 
                              color={product.colors[0].hex} 
                            />
                          </motion.div>
                        ) : (
                          <motion.div 
                            key="image"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="w-full h-full"
                          >
                            <img 
                              src={product.images[0]} 
                              className="w-full h-full object-cover"
                              alt={product.name}
                              referrerPolicy="no-referrer"
                            />
                          </motion.div>
                        )}
                      </AnimatePresence>

                      <button 
                        onClick={() => setIs3DView(!is3DView)}
                        className="absolute bottom-6 left-6 px-4 py-2 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md border border-zinc-200 dark:border-zinc-800 rounded-full text-[10px] font-bold uppercase tracking-widest text-zinc-900 dark:text-zinc-100 shadow-3d hover:shadow-3d-hover active:shadow-3d-active transition-all flex items-center gap-2 z-10"
                      >
                        {is3DView ? (
                          <>
                            <X size={12} />
                            Exit 3D View
                          </>
                        ) : (
                          <>
                            <div className="w-2 h-2 bg-zinc-900 dark:bg-zinc-100 rounded-full animate-pulse" />
                            Interactive 3D View
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex-1 overflow-y-auto p-8 md:p-12 custom-scrollbar bg-white dark:bg-zinc-950">
                      <div className="space-y-12">
                        <div className="space-y-6">
                          {/* Breadcrumbs */}
                          <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400">
                            <button onClick={() => {
                              setSelectedProductId(null);
                              setIs3DView(false);
                            }} className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Shop</button>
                            <ChevronRight size={10} />
                            <button onClick={() => {
                              setSelectedCategory(product.category as any);
                              setSelectedProductId(null);
                              setIs3DView(false);
                            }} className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">{product.category}</button>
                            <ChevronRight size={10} />
                            <span className="text-zinc-900 dark:text-zinc-100">{product.name}</span>
                          </nav>

                          <div>
                            <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-400 mb-2 block">
                              {product.category}
                            </span>
                            <h2 className="text-4xl font-bold tracking-tighter leading-none text-zinc-900 dark:text-zinc-100">{product.name}</h2>
                          </div>
                          
                          <div className="flex items-center gap-6">
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((s) => (
                                <Star 
                                  key={s} 
                                  size={18} 
                                  className={s <= Math.round(avgRating) ? 'text-zinc-900 dark:text-zinc-100 fill-zinc-900 dark:fill-zinc-100' : 'text-zinc-200 dark:text-zinc-800'} 
                                />
                              ))}
                            </div>
                            <span className="text-sm text-zinc-400 font-mono">
                              {avgRating.toFixed(1)} ({reviews.length} reviews)
                            </span>
                          </div>

                          <p className="text-3xl font-bold font-mono tracking-tighter text-zinc-900 dark:text-zinc-100">${product.price.toLocaleString()}</p>
                          <p className="text-zinc-500 dark:text-zinc-400 leading-relaxed">{product.description}</p>
                          
                          <button 
                            onClick={() => {
                              addToCart(product, 0);
                              setSelectedProductId(null);
                              setIs3DView(false);
                            }}
                            className="w-full py-5 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold hover:bg-black dark:hover:bg-white transition-all flex items-center justify-center gap-3 active:scale-95 shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-1"
                          >
                            Add to Cart
                            <Plus size={20} />
                          </button>
                        </div>

                        <div className="pt-12 border-t border-zinc-200 dark:border-zinc-800">
                          <div className="flex items-center justify-between mb-8">
                            <h4 className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-100">REVIEWS</h4>
                            <div className="flex items-center gap-2 text-zinc-400">
                              <MessageSquare size={18} />
                              <span className="text-sm font-bold">{reviews.length}</span>
                            </div>
                          </div>

                          <ReviewForm productId={product.id} onAddReview={addReview} />

                          <div className="mt-12 space-y-6">
                            {reviews.length === 0 ? (
                              <p className="text-zinc-400 text-center py-12 italic border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
                                No reviews yet. Be the first to review!
                              </p>
                            ) : (
                              reviews.map((review) => (
                                <div key={review.id} className="p-6 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 space-y-4">
                                  <div className="flex justify-between items-start">
                                    <div>
                                      <p className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{review.userName}</p>
                                      <p className="text-[10px] text-zinc-400 font-mono uppercase">{review.date}</p>
                                    </div>
                                    <div className="flex items-center gap-1">
                                      {[1, 2, 3, 4, 5].map((s) => (
                                        <Star 
                                          key={s} 
                                          size={12} 
                                          className={s <= review.rating ? 'text-zinc-900 dark:text-zinc-100 fill-zinc-900 dark:fill-zinc-100' : 'text-zinc-200 dark:text-zinc-800'} 
                                        />
                                      ))}
                                    </div>
                                  </div>
                                  <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed italic">"{review.comment}"</p>
                                </div>
                              ))
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Wishlist Sidebar */}
      <AnimatePresence>
        {isWishlistOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsWishlistOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white dark:bg-zinc-950 z-[70] border-l border-zinc-200 dark:border-zinc-800 flex flex-col shadow-3d"
            >
              <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-100">YOUR WISHLIST ({wishlist.length})</h3>
                <button 
                  onClick={() => setIsWishlistOpen(false)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-900 dark:text-zinc-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {/* Breadcrumbs */}
                <nav className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-zinc-400 mb-4">
                  <button onClick={() => setIsWishlistOpen(false)} className="hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors">Home</button>
                  <ChevronRight size={10} />
                  <span className="text-zinc-900 dark:text-zinc-100">Wishlist</span>
                </nav>

                {wishlist.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-zinc-900 dark:bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                      <Heart size={32} />
                    </div>
                    <p className="text-zinc-500 dark:text-zinc-400">Your wishlist is empty</p>
                    <button 
                      onClick={() => setIsWishlistOpen(false)}
                      className="text-sm font-bold underline underline-offset-4 hover:text-zinc-400 dark:text-zinc-100 dark:hover:text-zinc-300"
                    >
                      Explore Collection
                    </button>
                  </div>
                ) : (
                  wishlist.map((productId) => {
                    const product = products.find(p => p.id === productId);
                    if (!product) return null;
                    return (
                      <div key={product.id} className="flex gap-6 group">
                        <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-xl overflow-hidden flex-shrink-0 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                          <img 
                            src={product.images[0]} 
                            className="w-full h-full object-cover"
                            alt={product.name}
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="flex-1 flex flex-col justify-between">
                          <div>
                            <div className="flex justify-between items-start mb-1">
                              <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{product.name}</h4>
                              <button 
                                onClick={() => toggleWishlist(product.id)}
                                className="text-zinc-400 hover:text-red-500 transition-colors"
                              >
                                <X size={14} />
                              </button>
                            </div>
                            <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">{product.category}</p>
                            <p className="text-sm font-mono text-zinc-900 dark:text-zinc-100">${product.price.toLocaleString()}</p>
                          </div>
                          <button 
                            onClick={() => {
                              addToCart(product, 0);
                              setIsWishlistOpen(false);
                            }}
                            className="text-xs font-bold underline underline-offset-4 hover:text-zinc-900 dark:hover:text-zinc-100 text-zinc-400 transition-colors text-left"
                          >
                            Add to Cart
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Cart Sidebar */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[60]"
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-white dark:bg-zinc-950 z-[70] border-l border-zinc-200 dark:border-zinc-800 flex flex-col shadow-3d"
            >
              <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
                <h3 className="text-xl font-bold tracking-tighter text-zinc-900 dark:text-zinc-100">YOUR CART ({cartCount})</h3>
                <button 
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-900 dark:text-zinc-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-8">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-16 h-16 bg-zinc-900 dark:bg-zinc-100 rounded-full flex items-center justify-center text-zinc-500 dark:text-zinc-400">
                      <ShoppingCart size={32} />
                    </div>
                    <p className="text-zinc-500 dark:text-zinc-400">Your cart is empty</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="text-sm font-bold underline underline-offset-4 hover:text-zinc-400 dark:text-zinc-100 dark:hover:text-zinc-300"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cart.map((item, i) => (
                    <div key={`${item.product.id}-${item.colorIndex}`} className="flex gap-6 group">
                      <div className="w-24 h-24 bg-zinc-100 dark:bg-zinc-900 rounded-xl overflow-hidden flex-shrink-0 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <img 
                          src={item.product.images[item.colorIndex]} 
                          className="w-full h-full object-cover"
                          alt={item.product.name}
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start mb-1">
                            <h4 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">{item.product.name}</h4>
                            <button 
                              onClick={() => removeFromCart(item.product.id, item.colorIndex)}
                              className="text-zinc-400 hover:text-red-500 transition-colors"
                            >
                              <X size={14} />
                            </button>
                          </div>
                          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-2">{item.product.colors[item.colorIndex].name}</p>
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.colorIndex, -1)}
                              className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100"
                            >
                              <Minus size={10} />
                            </button>
                            <span className="text-xs font-mono text-zinc-900 dark:text-zinc-100">{item.quantity}</span>
                            <button 
                              onClick={() => updateQuantity(item.product.id, item.colorIndex, 1)}
                              className="p-1 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100"
                            >
                              <Plus size={10} />
                            </button>
                          </div>
                        </div>
                        <p className="text-sm font-mono text-zinc-900 dark:text-zinc-100">${(item.product.price * item.quantity).toLocaleString()}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-zinc-200 dark:border-zinc-800 space-y-6 bg-zinc-50 dark:bg-zinc-900/50">
                  <div className="flex justify-between items-end">
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-bold uppercase tracking-widest">Subtotal</span>
                    <span className="text-2xl font-bold font-mono text-zinc-900 dark:text-zinc-100">${cartTotal.toLocaleString()}</span>
                  </div>
                  <button className="w-full py-4 bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 font-bold hover:bg-black dark:hover:bg-white transition-all flex items-center justify-center gap-2 group shadow-3d hover:shadow-3d-hover active:shadow-3d-active hover:-translate-y-1 active:scale-95">
                    Checkout
                    <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <p className="text-[10px] text-zinc-400 dark:text-zinc-500 text-center uppercase tracking-widest">
                    Shipping and taxes calculated at checkout
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
