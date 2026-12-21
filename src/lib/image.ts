/**
 * Reads an image chosen from the visitor's device, downscales it to a sensible
 * portrait size, and returns a JPEG data URL that fits comfortably inside
 * localStorage. Falls back to the original data URL if canvas processing fails.
 */
export function loadLocalImage(file: File, maxDimension = 1200, quality = 0.86): Promise<string> {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (JPG, PNG, WebP, or GIF).'));
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      reject(new Error('That image is larger than 20 MB. Please choose a smaller file.'));
      return;
    }

    const reader = new FileReader();

    reader.onerror = () => reject(new Error('The selected file could not be read.'));

    reader.onload = () => {
      const original = typeof reader.result === 'string' ? reader.result : '';
      if (!original) {
        reject(new Error('The selected file could not be read.'));
        return;
      }

      const image = new Image();

      image.onerror = () => reject(new Error('The selected file is not a valid image.'));

      image.onload = () => {
        try {
          const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
          const width = Math.max(1, Math.round(image.width * scale));
          const height = Math.max(1, Math.round(image.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const context = canvas.getContext('2d');

          if (!context) {
            resolve(original);
            return;
          }

          context.fillStyle = '#F8FAFC';
          context.fillRect(0, 0, width, height);
          context.drawImage(image, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        } catch {
          resolve(original);
        }
      };

      image.src = original;
    };

    reader.readAsDataURL(file);
  });
}
