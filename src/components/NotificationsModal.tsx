import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, X, Trash2, CheckCircle2 } from 'lucide-react';
import { Language, translations } from '../translations';

export interface Notification {
  id: string;
  message: string;
  type: "welcome" | "welcome_back";
  isRead: boolean;
  isDeleted: boolean;
  timestamp: number;
}

interface NotificationsModalProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onDelete: (id: string) => void;
  language: Language;
}

export const NotificationsModal = ({
  isOpen,
  onClose,
  notifications,
  onMarkAsRead,
  onDelete,
  language
}: NotificationsModalProps) => {
  const activeNotifications = notifications.filter(n => !n.isDeleted);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-zinc-900 rounded-3xl p-6 sm:p-8 flex flex-col gap-6 shadow-2xl border border-white/10 overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-600" />
            
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-500">
                  <Bell size={20} />
                </div>
                <h2 className="text-xl font-black tracking-tight text-white font-display uppercase">
                  {translations[language].notifications || "Notifications"}
                </h2>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={onClose}
                className="p-2 rounded-xl bg-white/5 text-zinc-500 hover:text-white transition-all"
              >
                <X size={20} />
              </motion.button>
            </div>

            <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto pr-2 custom-scrollbar">
              {activeNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-zinc-600">
                    <Bell size={32} />
                  </div>
                  <p className="text-zinc-500 font-medium text-sm">
                    {translations[language].noNotifications || "No notifications yet"}
                  </p>
                </div>
              ) : (
                activeNotifications.sort((a, b) => b.timestamp - a.timestamp).map((notification) => (
                  <motion.div
                    key={notification.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className={`relative p-4 rounded-2xl border transition-all ${
                      notification.isRead 
                        ? 'bg-white/5 border-white/5 opacity-60' 
                        : 'bg-amber-500/5 border-amber-500/20'
                    }`}
                  >
                    <div className="flex gap-4">
                      <div className={`mt-1 p-2 rounded-lg ${
                        notification.isRead ? 'bg-zinc-800 text-zinc-500' : 'bg-amber-500/20 text-amber-500'
                      }`}>
                        <Bell size={16} />
                      </div>
                      <div className="flex-1 flex flex-col gap-1">
                        <p className={`text-sm font-medium leading-relaxed ${
                          notification.isRead ? 'text-zinc-400' : 'text-white'
                        }`}>
                          {notification.message}
                        </p>
                        <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">
                          {new Date(notification.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div className="absolute top-2 right-2 flex gap-1">
                      {!notification.isRead && (
                        <motion.button
                          whileTap={{ scale: 0.9 }}
                          onClick={() => onMarkAsRead(notification.id)}
                          className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20 transition-all"
                          title="Mark as read"
                        >
                          <CheckCircle2 size={14} />
                        </motion.button>
                      )}
                      <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onDelete(notification.id)}
                        className="p-1.5 rounded-lg bg-rose-500/10 text-rose-500 hover:bg-rose-500/20 transition-all"
                        title="Delete"
                      >
                        <Trash2 size={14} />
                      </motion.button>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
