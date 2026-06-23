import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WalletConnectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const WalletConnectionModal = ({ isOpen, onClose }: WalletConnectionModalProps) => {
  const [step, setStep] = useState<'select' | 'connect' | 'confirm'>('select');

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={step}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        {step === 'select' && <WalletList onSelect={handleSelect} />}
        {/* Add QR code, error states with retry, etc. */}
      </motion.div>
    </AnimatePresence>
  );
};

export default WalletConnectionModal;
