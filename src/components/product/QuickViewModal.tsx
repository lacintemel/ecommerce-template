import { motion } from 'framer-motion';
import { X, ShoppingBag } from 'lucide-react';
import Image from 'next/image';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import { useEffect } from 'react';

interface QuickViewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function QuickViewModal({ product, isOpen, onClose }: QuickViewModalProps) {
  const { addItem } = useCart();
  const defaultImage = product.images.find((img) => img.isDefault) || product.images[0];

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6" onClick={onClose}>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 30 }}
        className="relative w-full max-w-4xl bg-white text-black shadow-2xl rounded-lg overflow-hidden z-10 flex flex-col md:flex-row"
        onClick={e => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-black/5 hover:bg-black/10 rounded-full transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-full md:w-1/2 relative aspect-square md:aspect-auto">
          <Image 
            src={defaultImage.url} 
            alt={defaultImage.alt} 
            fill 
            className="object-cover"
          />
        </div>

        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
          {product.brand && (
            <p className="text-xs text-black/50 uppercase tracking-widest mb-2 font-semibold">
              {product.brand}
            </p>
          )}
          <h2 className="text-3xl font-bold mb-4">{product.name}</h2>
          
          <p className="text-lg text-black/70 mb-6">
            {new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: product.currency,
              minimumFractionDigits: 0,
            }).format(product.price)}
          </p>
          
          <p className="text-black/60 mb-8 leading-relaxed">
            {product.description || "A pristine selection for your collection. Enhance your style with this premium product."}
          </p>

          <button
            onClick={() => {
              addItem(product, 1);
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 py-4 bg-black text-white font-medium hover:bg-neutral-800 transition-colors rounded-sm shadow-lg shadow-black/10"
          >
            <ShoppingBag className="w-5 h-5" />
            Add to Cart
          </button>
        </div>
      </motion.div>
    </div>
  );
}
