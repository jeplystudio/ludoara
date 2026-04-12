import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Coins, Gem, Users, Activity, Shield, Image as ImageIcon, FileText, Save, Plus, Trash2, ArrowLeft } from 'lucide-react';

interface AdminDashboardUIProps {
  user: any;
  onClose: () => void;
  adminSearchEmail: string;
  setAdminSearchEmail: (val: string) => void;
  adminSearchResult: any;
  adminActionLoading: boolean;
  totalUsers: number | null;
  activeTab: 'users' | 'store';
  setActiveTab: (tab: 'users' | 'store') => void;
  storeAssets: {
    description: string;
    logoUrl: string;
    screenshots: string[];
  };
  setStoreAssets: React.Dispatch<React.SetStateAction<{
    description: string;
    logoUrl: string;
    screenshots: string[];
  }>>;
  newScreenshotUrl: string;
  setNewScreenshotUrl: (val: string) => void;
  searchUser: () => void;
  resetUserCurrency: (userId: string) => void;
  addScreenshot: () => void;
  removeScreenshot: (index: number) => void;
  saveStoreAssets: () => void;
}

export const AdminDashboardUI: React.FC<AdminDashboardUIProps> = ({
  user, onClose, adminSearchEmail, setAdminSearchEmail, adminSearchResult,
  adminActionLoading, totalUsers, activeTab, setActiveTab, storeAssets,
  setStoreAssets, newScreenshotUrl, setNewScreenshotUrl, searchUser,
  resetUserCurrency, addScreenshot, removeScreenshot, saveStoreAssets
}) => {
  if (user?.email !== 'ajaysi8445@gmail.com') {
    return (
      <div className="fixed inset-0 bg-black flex items-center justify-center p-6 text-center">
        <div className="flex flex-col gap-4 items-center">
          <Shield size={48} className="text-rose-500" />
          <h1 className="text-2xl font-black text-white uppercase">Access Denied</h1>
          <p className="text-zinc-500 max-w-xs">This area is restricted to administrators only.</p>
          <button onClick={onClose} className="mt-4 px-6 py-3 bg-white text-black font-black rounded-xl uppercase text-xs">Go Back</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-[100] bg-zinc-950 overflow-y-auto scrollbar-hide">
      {/* Header */}
      <div className="sticky top-0 z-10 bg-zinc-950/80 backdrop-blur-xl border-bottom border-white/5 p-4 sm:p-6 flex justify-between items-center">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 rounded-xl bg-white/5 text-zinc-400 hover:text-white transition-all">
            <ArrowLeft size={20} />
          </button>
          <div className="flex flex-col">
            <h1 className="text-xl font-black text-white uppercase tracking-tighter font-display">Admin Dashboard</h1>
            <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Ludoara Management System</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-black text-emerald-500 uppercase">System Online</span>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-4 sm:p-8 flex flex-col gap-8">
        {/* Tabs */}
        <div className="flex gap-2 p-1 bg-white/5 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveTab('users')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'users' ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
          >
            Users & Stats
          </button>
          <button 
            onClick={() => setActiveTab('store')}
            className={`px-6 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeTab === 'store' ? 'bg-white text-black shadow-lg' : 'text-zinc-500 hover:text-white'}`}
          >
            Play Store Assets
          </button>
        </div>

        {activeTab === 'users' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Stats Cards */}
            <div className="md:col-span-1 flex flex-col gap-4">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-4">
                <div className="p-3 rounded-2xl bg-blue-500/20 text-blue-500 w-fit">
                  <Users size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Total Registered Users</span>
                  <span className="text-4xl font-black text-white font-display">{totalUsers !== null ? totalUsers : '--'}</span>
                </div>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-4">
                <div className="p-3 rounded-2xl bg-emerald-500/20 text-emerald-500 w-fit">
                  <Activity size={24} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest">Active Sessions</span>
                  <span className="text-4xl font-black text-white font-display">--</span>
                </div>
              </div>
            </div>

            {/* User Management */}
            <div className="md:col-span-2 p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-500">
                  <Search size={20} />
                </div>
                <h2 className="text-lg font-black text-white uppercase tracking-tight">User Management</h2>
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  placeholder="Enter user email address..." 
                  value={adminSearchEmail}
                  onChange={(e) => setAdminSearchEmail(e.target.value)}
                  className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-amber-500/50 transition-all placeholder:text-zinc-700"
                />
                <button 
                  onClick={searchUser}
                  disabled={adminActionLoading}
                  className="px-8 rounded-2xl bg-amber-500 text-black font-black uppercase tracking-widest hover:bg-amber-400 transition-all disabled:opacity-50"
                >
                  Search
                </button>
              </div>

              <AnimatePresence mode="wait">
                {adminSearchResult ? (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="p-6 rounded-2xl bg-white/5 border border-white/5 flex flex-col gap-6"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-zinc-800 flex items-center justify-center text-xl font-black text-white uppercase">
                          {adminSearchResult.displayName?.[0] || 'A'}
                        </div>
                        <div className="flex flex-col">
                          <span className="text-lg font-black text-white">{adminSearchResult.displayName || 'Anonymous'}</span>
                          <span className="text-xs text-zinc-500 font-medium">{adminSearchResult.email}</span>
                        </div>
                      </div>
                      <div className="flex gap-3">
                        <div className="flex flex-col items-end">
                          <div className="flex items-center gap-1.5 text-sm font-black text-amber-500">
                            <Coins size={14} />
                            {adminSearchResult.coins}
                          </div>
                          <div className="flex items-center gap-1.5 text-sm font-black text-cyan-500">
                            <Gem size={14} />
                            {adminSearchResult.diamonds}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button 
                        onClick={() => resetUserCurrency(adminSearchResult.id)}
                        disabled={adminActionLoading}
                        className="py-4 rounded-xl bg-rose-500/10 text-rose-500 text-xs font-black uppercase border border-rose-500/20 hover:bg-rose-500/20 transition-all"
                      >
                        Reset Currency
                      </button>
                      <button 
                        className="py-4 rounded-xl bg-white/5 text-white text-xs font-black uppercase border border-white/10 hover:bg-white/10 transition-all"
                      >
                        Ban User
                      </button>
                    </div>
                  </motion.div>
                ) : adminSearchEmail && !adminActionLoading && (
                  <div className="p-12 text-center flex flex-col items-center gap-3 opacity-20">
                    <Search size={48} />
                    <p className="text-sm font-bold uppercase tracking-widest">Search for a user to see details</p>
                  </div>
                )}
              </AnimatePresence>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Description & Logo */}
            <div className="flex flex-col gap-6">
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-purple-500/20 text-purple-500">
                    <FileText size={20} />
                  </div>
                  <h2 className="text-lg font-black text-white uppercase tracking-tight">App Description</h2>
                </div>
                <textarea 
                  value={storeAssets.description}
                  onChange={(e) => setStoreAssets(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Enter Play Store description..."
                  className="w-full h-48 bg-black/40 border border-white/10 rounded-2xl p-6 text-sm text-white outline-none focus:border-purple-500/50 transition-all resize-none scrollbar-hide"
                />
              </div>

              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-indigo-500/20 text-indigo-500">
                    <ImageIcon size={20} />
                  </div>
                  <h2 className="text-lg font-black text-white uppercase tracking-tight">App Logo URL</h2>
                </div>
                <div className="flex gap-4 items-center">
                  <div className="w-20 h-20 rounded-2xl bg-black/40 border border-white/10 flex items-center justify-center overflow-hidden">
                    {storeAssets.logoUrl ? (
                      <img src={storeAssets.logoUrl} alt="Logo" className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon size={24} className="text-zinc-700" />
                    )}
                  </div>
                  <input 
                    type="text" 
                    value={storeAssets.logoUrl}
                    onChange={(e) => setStoreAssets(prev => ({ ...prev, logoUrl: e.target.value }))}
                    placeholder="Enter logo image URL..."
                    className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-indigo-500/50 transition-all"
                  />
                </div>
              </div>
            </div>

            {/* Screenshots */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-cyan-500/20 text-cyan-500">
                    <ImageIcon size={20} />
                  </div>
                  <h2 className="text-lg font-black text-white uppercase tracking-tight">Screenshots</h2>
                </div>
                <span className="text-[10px] font-black text-zinc-500 uppercase">{storeAssets.screenshots.length} / 8</span>
              </div>

              <div className="flex gap-2">
                <input 
                  type="text" 
                  value={newScreenshotUrl}
                  onChange={(e) => setNewScreenshotUrl(e.target.value)}
                  placeholder="Enter screenshot URL..."
                  className="flex-1 bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-cyan-500/50 transition-all"
                />
                <button 
                  onClick={addScreenshot}
                  className="p-4 rounded-2xl bg-cyan-500 text-black hover:bg-cyan-400 transition-all"
                >
                  <Plus size={24} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-hide">
                {storeAssets.screenshots.map((url, index) => (
                  <div key={index} className="relative group aspect-video rounded-2xl bg-black/40 border border-white/10 overflow-hidden">
                    <img src={url} alt={`Screenshot ${index + 1}`} className="w-full h-full object-cover" />
                    <button 
                      onClick={() => removeScreenshot(index)}
                      className="absolute top-2 right-2 p-2 rounded-xl bg-rose-500 text-white opacity-0 group-hover:opacity-100 transition-all shadow-xl"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))}
                {storeAssets.screenshots.length === 0 && (
                  <div className="col-span-2 py-20 text-center flex flex-col items-center gap-3 opacity-20">
                    <ImageIcon size={48} />
                    <p className="text-sm font-bold uppercase tracking-widest">No screenshots added yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Save Button */}
        <div className="sticky bottom-8 mt-4">
          <button 
            onClick={saveStoreAssets}
            disabled={adminActionLoading}
            className="w-full py-5 bg-white text-black rounded-3xl font-black uppercase tracking-[0.2em] shadow-2xl shadow-white/10 hover:scale-[1.01] active:scale-[0.99] transition-all flex items-center justify-center gap-3 disabled:opacity-50"
          >
            <Save size={20} />
            Save All Changes
          </button>
        </div>
      </div>
    </div>
  );
};
