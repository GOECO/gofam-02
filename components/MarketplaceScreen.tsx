import React, { useState } from 'react';
import { AppView, MarketItem } from '../types';

interface MarketplaceScreenProps {
  onNavigate: (view: AppView, params?: any) => void;
  onAddToCart: (item: MarketItem) => void;
  cartCount: number;
}

const mockMarketItems: MarketItem[] = [
  {
    id: 'prod_1',
    name: 'VietGAP Da Lat Japanese Strawberries (Grade A+)',
    price: 180000,
    unit: '500g box',
    category: 'Fresh Fruits',
    rating: 4.9,
    reviewsCount: 142,
    inStock: true,
    stockQuantity: 80,
    seller: 'Green Valley Smart Farm Alpha',
    farmId: 'f1',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    description: 'Sweet, fragrant Japanese cultivar grown hydroponically with zero synthetic pesticides.',
    badge: 'VietGAP Certified',
    organicCert: 'DL-2026-VGAP-991'
  },
  {
    id: 'prod_2',
    name: 'Organic Chocolate Cherry Tomatoes',
    price: 65000,
    unit: '1 kg box',
    category: 'Vegetables',
    rating: 4.8,
    reviewsCount: 88,
    inStock: true,
    stockQuantity: 120,
    seller: 'Green Valley Smart Farm Alpha',
    farmId: 'f1',
    imageUrl: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    description: 'High Brix sweetness rating (>9.5), harvested fresh at dawn.',
    badge: 'Hydroponic Clean'
  },
  {
    id: 'prod_3',
    name: 'Mekong Red Pitahaya (Export Grade)',
    price: 55000,
    unit: '1 kg',
    category: 'Fresh Fruits',
    rating: 4.7,
    reviewsCount: 65,
    inStock: true,
    stockQuantity: 300,
    seller: 'Mekong Eco Agro Park',
    farmId: 'f2',
    imageUrl: 'https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=600&q=80',
    description: 'Rich antioxidant dragonfruit directly from Can Tho cooperative.',
    badge: 'GlobalGAP'
  },
  {
    id: 'prod_4',
    name: 'Highland Specialty Roasted Arabica Beans',
    price: 240000,
    unit: '250g bag',
    category: 'Processed Agri',
    rating: 5.0,
    reviewsCount: 210,
    inStock: true,
    stockQuantity: 45,
    seller: 'Highland Organic Hub Beta',
    farmId: 'f3',
    imageUrl: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=600&q=80',
    description: 'Single origin 1500m elevation, notes of wild honey and jasmine.',
    badge: 'Rainforest Alliance'
  }
];

const MarketplaceScreen: React.FC<MarketplaceScreenProps> = ({
  onNavigate,
  onAddToCart,
  cartCount
}) => {
  const [items] = useState<MarketItem[]>(mockMarketItems);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  const categories = ['all', 'Fresh Fruits', 'Vegetables', 'Processed Agri'];

  const filtered = items.filter((item) => {
    if (selectedCategory !== 'all' && item.category !== selectedCategory) return false;
    if (searchQuery && !item.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const handleAdd = (item: MarketItem) => {
    onAddToCart(item);
    setAddedNotice(`Added "${item.name}" to cart!`);
    setTimeout(() => setAddedNotice(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            GOFAM Direct Agri-Market
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Farm-to-Table Marketplace with QR Traceability & Verified Organic Standards
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => onNavigate(AppView.CART)}
            className="relative py-2.5 px-4 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow flex items-center space-x-2"
          >
            <span className="material-symbols-outlined text-base">shopping_cart</span>
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="bg-black text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {addedNotice && (
        <div className="p-3 bg-primary/20 border border-primary/50 rounded-2xl text-xs font-bold text-emerald-900 dark:text-emerald-300 flex items-center space-x-2 animate-bounce">
          <span className="material-symbols-outlined text-base">check_circle</span>
          <span>{addedNotice}</span>
        </div>
      )}

      {/* Search and Category Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <span className="material-symbols-outlined absolute left-3 top-3 text-slate-400 text-lg">
            search
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search farm fresh produce, cultivars, fertilizers..."
            className="w-full pl-10 pr-4 py-2.5 bg-surface-light dark:bg-surface-dark border border-black/10 dark:border-white/10 rounded-2xl text-xs sm:text-sm focus:border-primary focus:outline-none shadow-sm"
          />
        </div>

        <div className="flex space-x-2 overflow-x-auto pb-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
                selectedCategory === cat
                  ? 'bg-primary text-black'
                  : 'bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-black/10'
              }`}
            >
              {cat === 'all' ? 'All Products' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((item) => (
          <div
            key={item.id}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm hover:border-primary/50 transition-all flex flex-col justify-between group"
          >
            <div className="relative h-44 overflow-hidden">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              {item.badge && (
                <div className="absolute top-2 left-2 bg-emerald-600 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full shadow-sm">
                  {item.badge}
                </div>
              )}
            </div>

            <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-1 text-amber-500 text-xs mb-1">
                  <span className="material-symbols-outlined text-sm fill-1">star</span>
                  <span className="font-bold">{item.rating}</span>
                  <span className="text-slate-400">({item.reviewsCount})</span>
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2">
                  {item.name}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">
                  {item.description}
                </p>
              </div>

              <div className="pt-3 border-t border-black/5 dark:border-white/10">
                <div className="flex items-baseline justify-between mb-2">
                  <div>
                    <span className="text-base font-extrabold font-display text-slate-900 dark:text-white">
                      {item.price.toLocaleString()} ₫
                    </span>
                    <span className="text-[10px] text-slate-400 block">/ {item.unit}</span>
                  </div>
                  <span className="text-[10px] text-emerald-500 font-semibold">
                    In Stock: {item.stockQuantity}
                  </span>
                </div>

                <button
                  onClick={() => handleAdd(item)}
                  className="w-full py-2 px-3 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow flex items-center justify-center space-x-1.5 transition-all"
                >
                  <span className="material-symbols-outlined text-base">add_shopping_cart</span>
                  <span>Add to Cart</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MarketplaceScreen;
