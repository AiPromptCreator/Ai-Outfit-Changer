
function getMimeType(dataUrl: string): string {
  const matches = dataUrl.match(/^data:(.+);base64,/);
  if (matches && matches[1]) {
    return matches[1];
  }
  return 'image/png'; // Default
}

function urlToB64(url: string): Promise<{ data: string; mimeType: string }> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        return reject(new Error('Failed to get 2D context from canvas'));
      }
      ctx.drawImage(img, 0, 0);

      // Infer mime type from URL, default to image/png
      let mimeType = 'image/png';
      const extensionMatch = url.match(/\.(png|jpe?g|webp)$/i);
      if (extensionMatch && extensionMatch[1]) {
        const ext = extensionMatch[1].toLowerCase();
        mimeType = `image/${ext === 'jpg' ? 'jpeg' : ext}`;
      }

      const dataUrl = canvas.toDataURL(mimeType);
      const base64String = dataUrl.split(',')[1];
      
      resolve({ data: base64String, mimeType });
    };
    img.onerror = () => {
        // Error event doesn't have much info on CORS failure, so provide a helpful message.
        reject(new Error(`Failed to load image from ${url}. This may be a CORS issue.`));
    };
    img.src = url;
  });
}

export async function imageToB64(src: string): Promise<{ data: string; mimeType: string }> {
  if (src.startsWith('data:')) {
    const data = src.split(',')[1];
    const mimeType = getMimeType(src);
    return { data, mimeType };
  } else {
    return urlToB64(src);
  }
}