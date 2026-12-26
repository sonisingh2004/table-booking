import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function RoomGallery({ images, roomName }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = images[activeIdx] || images[0];

  if (!images || images.length === 0) return null;

  return (
    <div className="space-y-3">
      <div className="relative aspect-[16/10] overflow-hidden bg-[#211B1B] border border-[#B99A62]/25">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt={current.alt || roomName}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.4 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((img, idx) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActiveIdx(idx)}
              aria-label={`View image ${idx + 1} of ${roomName}`}
              className={`relative aspect-[16/10] overflow-hidden border transition-all cursor-pointer ${
                idx === activeIdx
                  ? 'border-[#642B35] ring-2 ring-[#B99A62]'
                  : 'border-[#B99A62]/25 opacity-70 hover:opacity-100'
              }`}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
