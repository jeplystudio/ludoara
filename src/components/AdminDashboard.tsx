import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Search, Coins, Gem, Users, Activity, Shield, Image as ImageIcon, FileText, Save, Plus, Trash2, ArrowLeft } from 'lucide-react';
import { db, collection, query, where, getDocs, updateDoc, doc, getCountFromServer, setDoc, getDoc } from '../firebase';

import { AdminDashboardUI } from './AdminDashboardUI';

interface AdminDashboardProps {
  user: any;
  onClose: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ user, onClose }) => {
  const [adminSearchEmail, setAdminSearchEmail] = useState('');
  const [adminSearchResult, setAdminSearchResult] = useState<any>(null);
  const [adminActionLoading, setAdminActionLoading] = useState(false);
  const [totalUsers, setTotalUsers] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'users' | 'store'>('users');

  // Store Assets State
  const [storeAssets, setStoreAssets] = useState({
    description: '',
    logoUrl: '',
    screenshots: [] as string[]
  });
  const [newScreenshotUrl, setNewScreenshotUrl] = useState('');

  useEffect(() => {
    fetchStats();
    fetchStoreAssets();
  }, []);

  const fetchStats = async () => {
    try {
      const coll = collection(db, 'users');
      const snapshot = await getCountFromServer(coll);
      setTotalUsers(snapshot.data().count);
    } catch (e) {
      console.error(e);
    }
  };

  const fetchStoreAssets = async () => {
    try {
      const docRef = doc(db, 'metadata', 'store_assets');
      const snap = await getDoc(docRef);
      if (snap.exists()) {
        setStoreAssets(snap.data() as any);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const saveStoreAssets = async () => {
    setAdminActionLoading(true);
    try {
      await setDoc(doc(db, 'metadata', 'store_assets'), storeAssets);
      alert('Store assets saved successfully!');
    } catch (e) {
      console.error(e);
      alert('Failed to save assets');
    } finally {
      setAdminActionLoading(false);
    }
  };

  const searchUser = async () => {
    if (!adminSearchEmail) return;
    setAdminActionLoading(true);
    try {
      const q = query(collection(db, 'users'), where('email', '==', adminSearchEmail));
      const snap = await getDocs(q);
      if (!snap.empty) {
        setAdminSearchResult({ id: snap.docs[0].id, ...snap.docs[0].data() });
      } else {
        setAdminSearchResult(null);
        alert('User not found');
      }
    } catch (e) {
      console.error(e);
    } finally {
      setAdminActionLoading(false);
    }
  };

  const resetUserCurrency = async (userId: string) => {
    if (!confirm('Are you sure you want to reset this user\'s currency to 2500 coins and 200 diamonds?')) return;
    setAdminActionLoading(true);
    try {
      await updateDoc(doc(db, 'users', userId), {
        coins: 2500,
        diamonds: 200
      });
      alert('User currency reset successfully');
      searchUser(); // Refresh result
    } catch (e) {
      console.error(e);
    } finally {
      setAdminActionLoading(false);
    }
  };

  const addScreenshot = () => {
    if (!newScreenshotUrl) return;
    setStoreAssets(prev => ({
      ...prev,
      screenshots: [...prev.screenshots, newScreenshotUrl]
    }));
    setNewScreenshotUrl('');
  };

  const removeScreenshot = (index: number) => {
    setStoreAssets(prev => ({
      ...prev,
      screenshots: prev.screenshots.filter((_, i) => i !== index)
    }));
  };

  return (
    <AdminDashboardUI 
      {...{
        user, onClose, adminSearchEmail, setAdminSearchEmail, adminSearchResult,
        adminActionLoading, totalUsers, activeTab, setActiveTab, storeAssets,
        setStoreAssets, newScreenshotUrl, setNewScreenshotUrl, searchUser,
        resetUserCurrency, addScreenshot, removeScreenshot, saveStoreAssets
      }}
    />
  );
};

export default AdminDashboard;
