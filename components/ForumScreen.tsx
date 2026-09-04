import React, { useState } from 'react';

interface ForumScreenProps {
  onBack: () => void;
}

const mockPosts = [
  {
    id: 'p1',
    author: 'Dr. Le Van Khoa',
    title: 'Biological management of powdery mildew using Bacillus subtilis in greenhouse strawberries',
    category: 'Crop Pathology',
    replies: 14,
    likes: 38,
    date: 'Yesterday'
  },
  {
    id: 'p2',
    author: 'Tran Huu Thuan',
    title: 'Solar-powered LoRaWAN sensor nodes battery optimization in high humidity greenhouses',
    category: 'IoT Hardware',
    replies: 22,
    likes: 54,
    date: '3 days ago'
  }
];

const ForumScreen: React.FC<ForumScreenProps> = ({ onBack }) => {
  const [posts] = useState(mockPosts);

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center space-x-3">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-xl bg-black/5 dark:bg-white/10 flex items-center justify-center hover:bg-black/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="text-2xl font-bold font-display text-slate-900 dark:text-white">
            Farmer &amp; Agronomist Community Forum
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Knowledge exchange on high-tech organic cultivation and greenhouse engineering
          </p>
        </div>
      </div>

      <div className="space-y-3">
        {posts.map((post) => (
          <div
            key={post.id}
            className="bg-surface-light dark:bg-surface-dark border border-black/5 dark:border-white/10 rounded-2xl p-5 shadow-sm space-y-2 hover:border-primary/50 transition-colors cursor-pointer"
          >
            <div className="flex justify-between items-center text-xs">
              <span className="text-primary font-bold">{post.category}</span>
              <span className="text-slate-400">{post.date}</span>
            </div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">{post.title}</h3>
            <div className="flex justify-between items-center text-xs text-slate-500 pt-2 border-t border-black/5 dark:border-white/10">
              <span>By {post.author}</span>
              <div className="flex items-center space-x-3">
                <span className="flex items-center space-x-1">
                  <span className="material-symbols-outlined text-sm">chat_bubble</span>
                  <span>{post.replies}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <span className="material-symbols-outlined text-sm">thumb_up</span>
                  <span>{post.likes}</span>
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForumScreen;
