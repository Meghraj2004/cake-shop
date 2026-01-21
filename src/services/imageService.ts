/**
 * Image Service
 * Handles image compression, conversion to WebP, and base64 encoding
 * Optimized for Firebase free tier storage
 */

const MAX_IMAGE_SIZE = 500 * 1024; // 500KB
const MAX_WIDTH = 800;
const MAX_HEIGHT = 800;
const WEBP_QUALITY = 0.8;

/**
 * Validates image file size
 */
export const validateImageSize = (file: File): boolean => {
  return file.size <= MAX_IMAGE_SIZE * 2; // Allow 1MB before compression
};

/**
 * Converts image to WebP format
 */
export const convertToWebP = (file: File): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      const img = new Image();
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let { width, height } = img;
        
        // Calculate new dimensions while maintaining aspect ratio
        if (width > MAX_WIDTH || height > MAX_HEIGHT) {
          const ratio = Math.min(MAX_WIDTH / width, MAX_HEIGHT / height);
          width *= ratio;
          height *= ratio;
        }
        
        canvas.width = width;
        canvas.height = height;
        
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('Failed to get canvas context'));
          return;
        }
        
        ctx.drawImage(img, 0, 0, width, height);
        
        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Failed to convert image'));
            }
          },
          'image/webp',
          WEBP_QUALITY
        );
      };
      
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = e.target?.result as string;
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsDataURL(file);
  });
};

/**
 * Compresses image and converts to base64 string
 */
export const compressImage = async (file: File): Promise<string> => {
  try {
    const webpBlob = await convertToWebP(file);
    
    // Check if compressed size is acceptable
    if (webpBlob.size > MAX_IMAGE_SIZE) {
      console.warn(`Compressed image size (${webpBlob.size}) exceeds recommended size (${MAX_IMAGE_SIZE})`);
    }
    
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        resolve(base64String);
      };
      reader.onerror = () => reject(new Error('Failed to convert to base64'));
      reader.readAsDataURL(webpBlob);
    });
  } catch (error) {
    throw new Error(`Image compression failed: ${error}`);
  }
};

/**
 * Gets image dimensions from base64 string
 */
export const getImageDimensions = (base64: string): Promise<{ width: number; height: number }> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      resolve({ width: img.width, height: img.height });
    };
    img.onerror = () => reject(new Error('Failed to load image'));
    img.src = base64;
  });
};
