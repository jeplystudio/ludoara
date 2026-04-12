import React from 'react';
import { Edit2 } from 'lucide-react';
import { ModalWrapper } from './CommonModals';

interface ConfirmSaveModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export const ConfirmSaveModal: React.FC<ConfirmSaveModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  return (
    <ModalWrapper isOpen={isOpen} onClose={onClose}>
      <div className="flex flex-col items-center gap-6">
        <div className="flex flex-col items-center gap-1">
          <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-500 mb-2">
            <Edit2 size={32} />
          </div>
          <h2 className="text-2xl font-black tracking-tight text-white font-display uppercase">Save Changes?</h2>
          <p className="text-sm font-medium text-zinc-500">Are you sure you want to update your profile?</p>
        </div>

        <div className="flex gap-4 w-full">
          <button
            onClick={onConfirm}
            className="flex-1 py-4 bg-amber-500 text-black font-black uppercase tracking-widest rounded-2xl hover:bg-amber-400 transition-all"
          >
            Yes, Save
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-widest rounded-2xl hover:bg-white/10 transition-all"
          >
            No, Cancel
          </button>
        </div>
      </div>
    </ModalWrapper>
  );
};
