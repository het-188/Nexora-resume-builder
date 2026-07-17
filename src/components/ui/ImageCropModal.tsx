import React, { useState, useRef, useEffect } from 'react';
import { ZoomIn, ZoomOut, Check, X, Move } from 'lucide-react';
import { Button } from './Button';

interface ImageCropModalProps {
  open: boolean;
  onClose: () => void;
  imageSrc: string;
  onCrop: (croppedBase64: string) => void;
}

export function ImageCropModal({ open, onClose, imageSrc, onCrop }: ImageCropModalProps) {
  const [zoom, setZoom] = useState(1);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0 });
  const viewportRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) {
      setZoom(1);
      setOffset({ x: 0, y: 0 });
    }
  }, [open, imageSrc]);


  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    dragStart.current = { x: e.clientX - offset.x, y: e.clientY - offset.y };
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - dragStart.current.x,
      y: e.clientY - dragStart.current.y
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch support for mobile users
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    setIsDragging(true);
    const touch = e.touches[0];
    dragStart.current = { x: touch.clientX - offset.x, y: touch.clientY - offset.y };
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touch = e.touches[0];
    setOffset({
      x: touch.clientX - dragStart.current.x,
      y: touch.clientY - dragStart.current.y
    });
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchmove', handleTouchMove, { passive: false });
      window.addEventListener('touchend', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDragging]);

  const handleSave = () => {
    const img = new Image();
    img.src = imageSrc;
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 200;
      canvas.height = 200;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const scaleFactor = 200 / 240; // Viewport width/height is 240

      // Fill canvas background with white for transparent images
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 200, 200);

      // Compute natural display size of image in 240x240 viewport
      let displayWidth = 240;
      let displayHeight = 240;
      const imgAspect = img.width / img.height;
      if (imgAspect > 1) {
        displayHeight = 240;
        displayWidth = 240 * imgAspect;
      } else {
        displayWidth = 240;
        displayHeight = 240 / imgAspect;
      }

      ctx.save();
      // Translate to canvas center
      ctx.translate(100, 100);
      // Translate by user-controlled offsets
      ctx.translate(offset.x * scaleFactor, offset.y * scaleFactor);
      // Scale by user zoom factor
      ctx.scale(zoom, zoom);
      
      // Draw centered image
      ctx.drawImage(
        img,
        -displayWidth * scaleFactor / 2,
        -displayHeight * scaleFactor / 2,
        displayWidth * scaleFactor,
        displayHeight * scaleFactor
      );
      ctx.restore();

      const croppedBase64 = canvas.toDataURL('image/jpeg', 0.92);
      onCrop(croppedBase64);
      onClose();
    };
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4">
      <div className="w-full max-w-sm bg-[#0F172A] border border-[#1E293B] rounded-2xl overflow-hidden shadow-2xl animate-fade-in flex flex-col">
        {/* Header */}
        <div className="px-4 py-3 border-b border-[#1E293B] flex items-center justify-between">
          <span className="text-xs font-bold text-white uppercase tracking-wider">Crop Profile Photo</span>
          <button onClick={onClose} className="p-1 text-[#64748B] hover:text-white transition-colors cursor-pointer">
            <X size={15} />
          </button>
        </div>

        {/* Viewport Area */}
        <div className="p-6 flex flex-col items-center justify-center bg-[#0B1120]">
          <div 
            ref={viewportRef}
            onMouseDown={handleMouseDown}
            onTouchStart={handleTouchStart}
            className="relative w-[240px] h-[240px] bg-black/40 border border-[#334155] rounded-xl overflow-hidden cursor-move select-none flex items-center justify-center group"
          >
            {/* The Image */}
            <img
              src={imageSrc}
              alt="To crop"
              draggable={false}
              style={{
                transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})`,
                maxHeight: '100%',
                maxWidth: 'none',
                transition: isDragging ? 'none' : 'transform 0.1s ease-out',
              }}
              className="pointer-events-none select-none"
            />

            {/* Circular Safe Area Overlay */}
            <div className="absolute inset-0 pointer-events-none border border-dashed border-[#6366F1]/40 rounded-full" style={{ boxShadow: '0 0 0 9999px rgba(11, 17, 32, 0.75)' }} />
            
            {/* Guide hint */}
            <div className="absolute top-2 left-2 px-1.5 py-0.5 rounded bg-black/50 text-[9px] text-[#94A3B8] flex items-center gap-1">
              <Move size={8} /> Drag to Center
            </div>
            
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 px-2 py-0.5 rounded-full bg-[#6366F1]/90 text-white text-[9px] font-semibold tracking-wider uppercase">
              Profile Safe Area
            </div>
          </div>
          
          <p className="text-[10px] text-[#475569] mt-3 text-center">Only content inside the circle will show in round layouts.</p>
        </div>

        {/* Slider Controls */}
        <div className="px-5 py-4 border-t border-[#1E293B] space-y-4 bg-[#0F172A]">
          <div className="flex items-center gap-3">
            <ZoomOut size={13} className="text-[#64748B]" />
            <input
              type="range"
              min="1"
              max="3"
              step="0.05"
              value={zoom}
              onChange={e => setZoom(parseFloat(e.target.value))}
              className="flex-1 h-1 bg-[#1E293B] rounded-lg appearance-none cursor-pointer accent-[#6366F1]"
            />
            <ZoomIn size={13} className="text-[#6366F1]" />
            <span className="text-[10px] font-mono text-[#94A3B8] w-7 text-right">{zoom.toFixed(2)}x</span>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-2.5">
            <Button variant="secondary" size="sm" onClick={onClose} className="flex-1">
              Cancel
            </Button>
            <Button variant="primary" size="sm" onClick={handleSave} icon={<Check size={14} />} className="flex-1 bg-[#6366F1] hover:bg-[#4F46E5] text-white">
              Crop & Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
