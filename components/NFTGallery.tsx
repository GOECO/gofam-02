import React, { useState } from 'react';
import { NFTItem } from '../types';

interface NFTGalleryProps {
  onBack: () => void;
}

const mockNFTs: NFTItem[] = [
  {
    id: 'nft_1',
    tokenId: '#GOFAM-0891',
    title: 'Da Lat Sachinoka Strawberry Batch 2026',
    cropType: 'Japanese Strawberry',
    farmName: 'Green Valley Smart Farm Alpha',
    harvestYear: 2026,
    estimatedYieldKg: 4500,
    priceTokens: 1250,
    currentRoi: 16.4,
    expectedRoi: 22.0,
    rarity: 'Legendary',
    imageUrl: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?auto=format&fit=crop&w=600&q=80',
    ownerAddress: '0x892a...eF49',
    mintedDate: '2026-06-15',
    certificateId: 'VIETGAP-DL-99412'
  },
  {
    id: 'nft_2',
    tokenId: '#GOFAM-0442',
    title: 'Mekong Organic Red Pitahaya Harvest Cycle',
    cropType: 'Dragon Fruit',
    farmName: 'Mekong Eco Agro Park',
    harvestYear: 2026,
    estimatedYieldKg: 8200,
    priceTokens: 850,
    currentRoi: 14.2,
    expectedRoi: 18.5,
    rarity: 'Epic',
    imageUrl: 'https://images.unsplash.com/photo-1527325678964-54921661f888?auto=format&fit=crop&w=600&q=80',
    ownerAddress: '0x711c...382a',
    mintedDate: '2026-07-02',
    certificateId: 'GLOBALGAP-VN-2026-88'
  },
  {
    id: 'nft_3',
    tokenId: '#GOFAM-0119',
    title: 'Highland Specialty Arabica Micro-lot',
    cropType: 'Specialty Coffee',
    farmName: 'Highland Organic Hub Beta',
    harvestYear: 2026,
    estimatedYieldKg: 2000,
    priceTokens: 2100,
    currentRoi: 18.8,
    expectedRoi: 25.0,
    rarity: 'Legendary',
    imageUrl: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=600&q=80',
    ownerAddress: '0x321a...99aa',
    mintedDate: '2026-05-18',
    certificateId: 'RAINFOREST-ALLIANCE-712'
  },
  {
    id: 'nft_4',
    tokenId: '#GOFAM-0312',
    title: 'Hydroponic Sweet Cherry Tomato RWA Unit',
    cropType: 'Cherry Tomato',
    farmName: 'Green Valley Smart Farm Alpha',
    harvestYear: 2026,
    estimatedYieldKg: 3500,
    priceTokens: 620,
    currentRoi: 12.5,
    expectedRoi: 16.0,
    rarity: 'Rare',
    imageUrl: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    ownerAddress: '0x999c...44ff',
    mintedDate: '2026-08-01',
    certificateId: 'VIETGAP-DL-88219'
  }
];

const NFTGallery: React.FC<NFTGalleryProps> = ({ onBack }) => {
  const [items, setItems] = useState<NFTItem[]>(mockNFTs);
  const [selectedNFT, setSelectedNFT] = useState<NFTItem | null>(null);
  const [filterRarity, setFilterRarity] = useState<string>('all');
  const [roiThreshold, setRoiThreshold] = useState<number>(0);

  const filtered = items.filter((item) => {
    if (filterRarity !== 'all' && item.rarity !== filterRarity) return false;
    if (roiThreshold > 0 && item.expectedRoi < roiThreshold) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div className="flex items-center space-x-3">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
          >
            <span className="material-symbols-outlined text-xl">arrow_back</span>
          </button>
          <div>
            <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
              Agri-RWA Crop NFTs
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Verified Real-World Agricultural Asset Tokens & Harvest Revenue Shares
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <div className="bg-primary/10 text-emerald-800 dark:text-primary border border-primary/30 rounded-xl px-3 py-1.5 text-xs font-bold flex items-center space-x-1.5">
            <span className="material-symbols-outlined text-base">token</span>
            <span>Total Value Locked: $1,420,000</span>
          </div>
        </div>
      </div>

      {/* Filter Tabs & ROI Sliders */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 p-4 rounded-2xl">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-1">Rarity:</span>
          {['all', 'Legendary', 'Epic', 'Rare'].map((r) => (
            <button
              key={r}
              onClick={() => setFilterRarity(r)}
              className={`px-3 py-1 rounded-full text-xs font-semibold transition-all ${
                filterRarity === r
                  ? 'bg-primary text-black'
                  : 'bg-black/5 dark:bg-white/5 text-slate-600 dark:text-slate-300 hover:bg-black/10'
              }`}
            >
              {r === 'all' ? 'All Tokens' : r}
            </button>
          ))}
        </div>

        <div className="flex items-center space-x-3 text-xs">
          <span className="text-slate-500">Filter Expected ROI:</span>
          <button
            onClick={() => setRoiThreshold(0)}
            className={`px-2.5 py-1 rounded-lg ${roiThreshold === 0 ? 'bg-primary text-black font-bold' : 'bg-black/5 dark:bg-white/5'}`}
          >
            Any
          </button>
          <button
            onClick={() => setRoiThreshold(15)}
            className={`px-2.5 py-1 rounded-lg ${roiThreshold === 15 ? 'bg-primary text-black font-bold' : 'bg-black/5 dark:bg-white/5'}`}
          >
            ROI &gt; 15%
          </button>
          <button
            onClick={() => setRoiThreshold(20)}
            className={`px-2.5 py-1 rounded-lg ${roiThreshold === 20 ? 'bg-primary text-black font-bold' : 'bg-black/5 dark:bg-white/5'}`}
          >
            ROI &gt; 20%
          </button>
        </div>
      </div>

      {/* NFT Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {filtered.map((nft) => (
          <div
            key={nft.id}
            onClick={() => setSelectedNFT(nft)}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl overflow-hidden shadow-sm hover:border-primary/50 transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={nft.imageUrl}
                alt={nft.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-md rounded-lg px-2 py-0.5 text-[10px] font-mono text-white">
                {nft.tokenId}
              </div>
              <div className="absolute top-2 right-2">
                <span
                  className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase ${
                    nft.rarity === 'Legendary'
                      ? 'bg-amber-400 text-black shadow-glow'
                      : nft.rarity === 'Epic'
                      ? 'bg-purple-500 text-white'
                      : 'bg-blue-500 text-white'
                  }`}
                >
                  {nft.rarity}
                </span>
              </div>
              <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-md rounded-xl p-2 text-white">
                <span className="text-[10px] text-emerald-400 font-bold block">
                  Yield: {nft.estimatedYieldKg.toLocaleString()} kg
                </span>
                <span className="text-xs font-bold truncate block">{nft.cropType}</span>
              </div>
            </div>

            <div className="p-4 space-y-3">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-1">
                  {nft.title}
                </h3>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">{nft.farmName}</p>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-black/5 dark:bg-white/5 rounded-xl p-2 text-center text-xs">
                <div>
                  <span className="text-[10px] text-slate-500 block">Expected ROI</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">
                    +{nft.expectedRoi}%
                  </span>
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 block">Price</span>
                  <span className="font-bold text-slate-900 dark:text-white">
                    {nft.priceTokens} GFM
                  </span>
                </div>
              </div>

              <button className="w-full py-2 px-3 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow transition-all">
                View Contract &amp; Invest
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal Detail */}
      {selectedNFT && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedNFT(null)}
        >
          <div
            className="bg-surface-light dark:bg-surface-dark border border-black/10 dark:border-white/10 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-mono text-primary font-bold">{selectedNFT.tokenId}</span>
                <h2 className="text-lg font-bold font-display text-slate-900 dark:text-white">
                  {selectedNFT.title}
                </h2>
              </div>
              <button
                onClick={() => setSelectedNFT(null)}
                className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center"
              >
                <span className="material-symbols-outlined text-base">close</span>
              </button>
            </div>

            <img
              src={selectedNFT.imageUrl}
              alt={selectedNFT.title}
              className="w-full h-48 object-cover rounded-2xl"
            />

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-2.5 bg-black/5 dark:bg-white/5 rounded-xl">
                <span className="text-slate-500 block">Smart Contract</span>
                <span className="font-mono font-bold truncate block">{selectedNFT.ownerAddress}</span>
              </div>
              <div className="p-2.5 bg-black/5 dark:bg-white/5 rounded-xl">
                <span className="text-slate-500 block">Standard Certificate</span>
                <span className="font-bold text-emerald-500 truncate block">
                  {selectedNFT.certificateId}
                </span>
              </div>
              <div className="p-2.5 bg-black/5 dark:bg-white/5 rounded-xl">
                <span className="text-slate-500 block">Expected Harvest</span>
                <span className="font-bold">{selectedNFT.estimatedYieldKg} Kilograms</span>
              </div>
              <div className="p-2.5 bg-black/5 dark:bg-white/5 rounded-xl">
                <span className="text-slate-500 block">Expected Return</span>
                <span className="font-bold text-emerald-500">+{selectedNFT.expectedRoi}% Annualized</span>
              </div>
            </div>

            {/* Note: escaped comparison characters cleanly here */}
            <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-xs text-emerald-800 dark:text-emerald-300">
              Harvest yield guarantee: If actual output is &lt; 90% of target, smart contract pays compensation from reserve pool.
            </div>

            <div className="pt-2 flex justify-end space-x-3">
              <button
                onClick={() => setSelectedNFT(null)}
                className="px-4 py-2 rounded-xl border border-black/10 dark:border-white/10 text-xs font-semibold"
              >
                Close
              </button>
              <button
                onClick={() => {
                  alert(`Successfully placed pledge for ${selectedNFT.title} with ${selectedNFT.priceTokens} GFM tokens!`);
                  setSelectedNFT(null);
                }}
                className="px-5 py-2 rounded-xl bg-primary hover:bg-primary-dark text-black font-bold text-xs shadow-glow"
              >
                Stake {selectedNFT.priceTokens} GFM
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NFTGallery;
