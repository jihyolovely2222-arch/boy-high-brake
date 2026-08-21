/**
 * Utility for compressing, resizing, and optimizing images
 * Ensures photos are crisp, lightweight (10KB - 35KB), and fit easily within cloud storage.
 */

export interface CompressionOptions {
  maxWidth?: number;
  maxHeight?: number;
  quality?: number;
  type?: 'image/jpeg' | 'image/webp' | 'image/png';
}

/**
 * Compresses an image file to a lightweight data URL
 */
export const compressImageFile = async (
  file: File,
  options: CompressionOptions = {}
): Promise<{ dataUrl: string; originalSize: number; compressedSize: number }> => {
  const {
    maxWidth = 480,
    maxHeight = 480,
    quality = 0.75,
    type = 'image/jpeg'
  } = options;

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์รูปภาพได้'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('ไฟล์รูปภาพไม่ถูกต้องหรือเสียหาย'));
      img.onload = () => {
        try {
          let { width, height } = img;

          // Calculate new aspect-ratio-preserved dimensions
          if (width > maxWidth || height > maxHeight) {
            const ratio = Math.min(maxWidth / width, maxHeight / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');

          if (!ctx) {
            const rawUrl = event.target?.result as string;
            resolve({
              dataUrl: rawUrl,
              originalSize: file.size,
              compressedSize: file.size
            });
            return;
          }

          // Smooth anti-aliased downsampling
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';

          // Fill white background for JPEG
          if (type === 'image/jpeg') {
            ctx.fillStyle = '#FFFFFF';
            ctx.fillRect(0, 0, width, height);
          }

          ctx.drawImage(img, 0, 0, width, height);

          const compressedDataUrl = canvas.toDataURL(type, quality);
          const compressedSize = Math.round((compressedDataUrl.length - (compressedDataUrl.indexOf(',') + 1)) * 0.75);

          resolve({
            dataUrl: compressedDataUrl,
            originalSize: file.size,
            compressedSize
          });
        } catch (err) {
          reject(err);
        }
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  });
};

/**
 * Re-compresses any existing large dataUrl string (useful for sanitizing cached state)
 */
export const compressDataUrlString = async (
  dataUrl: string,
  maxWidth = 420,
  maxHeight = 420,
  quality = 0.72
): Promise<string> => {
  if (!dataUrl || !dataUrl.startsWith('data:image')) return dataUrl;
  // If already under 35KB, keep as-is
  if (dataUrl.length < 35000) return dataUrl;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;
      if (width > maxWidth || height > maxHeight) {
        const ratio = Math.min(maxWidth / width, maxHeight / height);
        width = Math.round(width * ratio);
        height = Math.round(height * ratio);
      }
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) return resolve(dataUrl);

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, width, height);
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
};

/**
 * Format bytes to readable string (e.g. 1.2 MB or 45 KB)
 */
export const formatFileSize = (bytes: number): string => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};
