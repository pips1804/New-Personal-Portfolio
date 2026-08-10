import { useState } from 'react';
import { FiAlertTriangle } from 'react-icons/fi';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'warning' | 'primary';
}

export const ConfirmModal = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Are you sure?',
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
}: ConfirmModalProps) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm();
      onClose();
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm" align="center">
      <div className="flex flex-col items-center text-center p-2 space-y-4">
        <div
          className={`h-12 w-12 rounded-full flex items-center justify-center border shrink-0 ${
            variant === 'danger'
              ? 'bg-red-500/10 border-red-500/30 text-red-400'
              : variant === 'warning'
              ? 'bg-yellow-500/10 border-yellow-500/30 text-yellow-400'
              : 'bg-white/10 border-white/20 text-text-primary'
          }`}
        >
          <FiAlertTriangle size={22} />
        </div>

        <div>
          <h3 className="text-base font-semibold text-text-primary mb-1">
            {title}
          </h3>
          <p className="text-xs text-text-muted leading-relaxed">
            {message}
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 w-full pt-2">
          <Button
            type="button"
            variant="ghost"
            onClick={onClose}
            disabled={loading}
            className="flex-1"
          >
            {cancelText}
          </Button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={loading}
            className={`flex-1 h-9 px-4 text-xs font-mono font-semibold rounded-xl transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 ${
              variant === 'danger'
                ? 'bg-red-500 hover:bg-red-600 text-white shadow-lg shadow-red-500/20'
                : variant === 'warning'
                ? 'bg-yellow-500 hover:bg-yellow-600 text-black font-bold'
                : 'bg-white text-black hover:bg-white/90 font-bold'
            }`}
          >
            {loading && (
              <span className="inline-block h-3 w-3 animate-spin rounded-full border-2 border-current border-r-transparent" />
            )}
            <span>{confirmText}</span>
          </button>
        </div>
      </div>
    </Modal>
  );
};
