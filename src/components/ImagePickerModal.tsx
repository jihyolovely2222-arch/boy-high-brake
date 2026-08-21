import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Upload, 
  Image as ImageIcon, 
  Sparkles, 
  Check, 
  Clipboard, 
  Loader2, 
  Zap, 
  Crop, 
  RefreshCw,
  Sliders
} from 'lucide-react';
import { IDOL_PHOTO_PRESETS } from '../utils/imagePresets';
import { compressImageFile, formatFileSize } from '../utils/imageOptimizer';

interface ImagePickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentImageUrl: string;
  onSelectImage: (newUrl: string) => void;
  title?: string;
  isBanner?: boolean;
}

export const ImagePickerModal: React.FC<ImagePickerModalProps> = ({
  isOpen,
  onClose,
  currentImageUrl,
  onSelectImage,
  title = "เปลี่ยนรูปภาพ / อัปโหลดรูป",
  isBanner = false
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'preset' | 'url'>('upload');
  const [customUrl, setCustomUrl] = useState(currentImageUrl || '');
  const [previewUrl, setPreviewUrl] = useState(currentImageUrl || '');
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [compressionStats, setCompressionStats] = useState<{
    originalSize: number;
    compressedSize: number;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Sync state when modal opens
  useEffect(() => {
    if (isOpen) {
      setPreviewUrl(currentImageUrl || '');
      setCustomUrl(currentImageUrl || '');
      setCompressionStats(null);
      setIsProcessing(false);
    }
  }, [isOpen, currentImageUrl]);

  // Support Ctrl+V / Cmd+V paste image from clipboard anywhere when modal is open
  useEffect(() => {
    if (!isOpen) return;

    const handlePaste = async (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;

      for (let i = 0; i < items.length; i++) {
        if (items[i].type.startsWith('image/')) {
          const file = items[i].getAsFile();
          if (file) {
            e.preventDefault();
            handleProcessFile(file);
            break;
          }
        }
      }
    };

    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [isOpen, isBanner]);

  if (!isOpen) return null;

  const handleProcessFile = async (file: File) => {
    try {
      if (!file.type.startsWith('image/')) {
        alert('กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG, PNG, WEBP, GIF, AVIF)');
        return;
      }

      setIsProcessing(true);
      
      // Compress to optimal dimensions and lightweight payload
      const maxDimension = isBanner ? 1200 : 500;
      const res = await compressImageFile(file, {
        maxWidth: maxDimension,
        maxHeight: maxDimension,
        quality: isBanner ? 0.82 : 0.84,
        type: 'image/jpeg'
      });

      setPreviewUrl(res.dataUrl);
      setCustomUrl(res.dataUrl);
      setCompressionStats({
        originalSize: res.originalSize,
        compressedSize: res.compressedSize
      });
    } catch (e) {
      console.error('Error processing image:', e);
      alert('เกิดข้อผิดพลาดในการประมวลผลรูปภาพ กรุณาลองใหม่อีกครั้ง');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleSave = () => {
    if (previewUrl) {
      onSelectImage(previewUrl);
      onClose();
    }
  };

  const calculateSavedPercent = () => {
    if (!compressionStats || compressionStats.originalSize === 0) return 0;
    const diff = compressionStats.originalSize - compressionStats.compressedSize;
    return Math.max(0, Math.round((diff / compressionStats.originalSize) * 100));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white border border-pink-200 rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl text-slate-800 flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-pink-500 via-fuchsia-600 to-violet-600 text-white flex-shrink-0">
          <div className="flex items-center gap-2.5 font-bold text-lg">
            <ImageIcon className="w-5 h-5" />
            <span>{title}</span>
          </div>
          <button
            onClick={onClose}
            className="text-white/80 hover:text-white p-1.5 rounded-xl hover:bg-white/20 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-pink-100 bg-pink-50/60 px-6 pt-3 gap-2 flex-shrink-0">
          <button
            onClick={() => setActiveTab('upload')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition flex items-center gap-2 border-b-2 cursor-pointer ${
              activeTab === 'upload'
                ? 'border-pink-600 text-pink-700 bg-white shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>อัปโหลดจากเครื่อง / วางรูป (Ctrl+V)</span>
          </button>
          <button
            onClick={() => setActiveTab('preset')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition flex items-center gap-2 border-b-2 cursor-pointer ${
              activeTab === 'preset'
                ? 'border-pink-600 text-pink-700 bg-white shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>รูปตัวอย่างไอดอล</span>
          </button>
          <button
            onClick={() => setActiveTab('url')}
            className={`px-4 py-2.5 text-xs sm:text-sm font-bold rounded-t-xl transition flex items-center gap-2 border-b-2 cursor-pointer ${
              activeTab === 'url'
                ? 'border-pink-600 text-pink-700 bg-white shadow-xs'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <ImageIcon className="w-4 h-4" />
            <span>ใส่ลิงก์รูป (URL)</span>
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto flex-1 space-y-4">
          {activeTab === 'upload' && (
            <div className="space-y-4">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-3xl p-8 text-center transition flex flex-col items-center justify-center gap-3 cursor-pointer ${
                  isDragging
                    ? 'border-pink-500 bg-pink-100/60 scale-[1.01]'
                    : 'border-pink-200 hover:border-pink-400 bg-pink-50/30 hover:bg-pink-50/60'
                }`}
              >
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-pink-500 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-pink-500/25">
                  {isProcessing ? (
                    <Loader2 className="w-8 h-8 animate-spin" />
                  ) : (
                    <Upload className="w-8 h-8" />
                  )}
                </div>

                <div>
                  <p className="text-slate-900 font-bold text-base sm:text-lg">
                    คลิกเพื่อเลือกรูปภาพ หรือ ลากไฟล์มาวางที่นี่
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    รองรับ JPG, PNG, WEBP, GIF (บีบอัดและปรับขนาดความคมชัดอัตโนมัติ ไม่เด้งกลับ)
                  </p>
                </div>

                {/* Quick Hint */}
                <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-pink-200 text-xs font-semibold text-pink-700 shadow-2xs">
                    <Clipboard className="w-3.5 h-3.5" />
                    <span>สามารถกด <strong>Ctrl+V</strong> เพื่อวางรูปภาพได้ทันที</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-700">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Auto-Optimized สำหรับ Cloud & Mobile</span>
                  </span>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleProcessFile(e.target.files[0]);
                    }
                  }}
                />
              </div>

              {/* Compression stats banner */}
              {compressionStats && (
                <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center justify-between gap-3 text-xs text-emerald-900">
                  <div className="flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500 text-white flex items-center justify-center flex-shrink-0 font-bold">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="font-bold block text-emerald-800">
                        บีบอัดรูปภาพให้เบาและคมชัดสำเร็จ (บันทึก Cloud ได้ 100% ไม่หลุด)
                      </span>
                      <span className="text-emerald-700">
                        จาก {formatFileSize(compressionStats.originalSize)} ➜ เหลือเพียง{' '}
                        <strong>{formatFileSize(compressionStats.compressedSize)}</strong> (ลดลง{' '}
                        {calculateSavedPercent()}%)
                      </span>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-black text-[11px]">
                    OPTIMIZED
                  </span>
                </div>
              )}
            </div>
          )}

          {activeTab === 'preset' && (
            <div>
              <p className="text-xs text-slate-500 mb-3 font-medium">
                คลิกเลือกรูปภาพสไตล์ไอดอลและสเตจเซอร์ไววัลความคมชัดสูง:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 max-h-[340px] overflow-y-auto pr-1">
                {IDOL_PHOTO_PRESETS.map((preset, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => {
                      setPreviewUrl(preset.url);
                      setCustomUrl(preset.url);
                      setCompressionStats(null);
                    }}
                    className={`group relative rounded-2xl overflow-hidden border text-left transition aspect-square shadow-xs cursor-pointer ${
                      previewUrl === preset.url
                        ? 'border-pink-500 ring-2 ring-pink-500/50 scale-[1.02]'
                        : 'border-pink-100 hover:border-pink-300'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-2.5">
                      <span className="text-[11px] font-bold text-white leading-tight">{preset.name}</span>
                      <span className="text-[9px] text-pink-300 font-medium">{preset.tag}</span>
                    </div>
                    {previewUrl === preset.url && (
                      <div className="absolute top-2 right-2 bg-pink-600 text-white p-1 rounded-full shadow-md">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'url' && (
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-700">
                URL รูปภาพโดยตรง (Direct Image URL)
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={customUrl}
                  onChange={(e) => {
                    setCustomUrl(e.target.value);
                    setPreviewUrl(e.target.value);
                    setCompressionStats(null);
                  }}
                  placeholder="https://images.unsplash.com/..."
                  className="w-full bg-white border border-pink-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 focus:outline-none focus:border-pink-500 focus:ring-1 focus:ring-pink-300 shadow-2xs"
                />
              </div>
              <p className="text-xs text-slate-400">
                ใส่ลิงก์รูปภาพโดยตรงจากเว็บไซต์ต่างๆ เช่น Unsplash, Imgur, X หรือ Pinterest
              </p>
            </div>
          )}

          {/* Current preview area */}
          {previewUrl && (
            <div className="mt-4 pt-4 border-t border-pink-100 flex items-center gap-4 bg-pink-50/40 p-3.5 rounded-2xl">
              <div className={`overflow-hidden border-2 border-pink-500 flex-shrink-0 bg-slate-900 shadow-md ${
                isBanner ? 'w-28 h-16 rounded-xl' : 'w-16 h-16 rounded-2xl'
              }`}>
                <img
                  src={previewUrl}
                  alt="Preview"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-pink-600 font-bold uppercase tracking-wider">
                    รูปภาพที่จะนำไปใช้
                  </span>
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-pink-100 text-pink-700 font-semibold">
                    {previewUrl.startsWith('data:') ? 'อัปโหลดจากเครื่อง' : 'เว็บลิงก์ URL'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 truncate mt-0.5">
                  {previewUrl.startsWith('data:') ? 'พร้อมบันทึกลง Firebase Firestore ถาวร' : previewUrl}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-pink-100 bg-pink-50/40 flex items-center justify-between gap-3 flex-shrink-0">
          <button
            onClick={() => {
              setPreviewUrl('');
              setCustomUrl('');
              setCompressionStats(null);
            }}
            className="text-xs text-slate-400 hover:text-slate-600 transition"
          >
            ล้างรูปภาพ
          </button>
          
          <div className="flex items-center gap-2.5">
            <button
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-slate-500 hover:text-slate-800 hover:bg-slate-200/60 transition cursor-pointer"
            >
              ยกเลิก
            </button>
            <button
              onClick={handleSave}
              disabled={!previewUrl || isProcessing}
              className="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-pink-500 via-fuchsia-600 to-violet-600 hover:from-pink-600 hover:to-violet-700 text-white shadow-lg shadow-pink-500/20 disabled:opacity-50 transition flex items-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>ยืนยันและบันทึกรูปภาพ</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
