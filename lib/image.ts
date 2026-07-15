import imageCompression from 'browser-image-compression';

const TARGET_BYTES = 200 * 1024;

export async function compressImageToUnder200KB(file: File) {
  let quality = 0.82;
  let maxWidthOrHeight = 1600;
  let compressedFile: File = file;

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const compressed = (await imageCompression(file, {
      maxSizeMB: 0.2,
      maxWidthOrHeight,
      useWebWorker: true,
      initialQuality: quality,
    })) as File;

    compressedFile = compressed;

    if (compressedFile.size <= TARGET_BYTES) {
      return compressedFile;
    }

    quality = Math.max(0.4, quality - 0.12);
    maxWidthOrHeight = Math.max(900, Math.floor(maxWidthOrHeight * 0.82));
  }

  return compressedFile;
}

export async function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
        return;
      }

      reject(new Error('Unable to read image file.'));
    };
    reader.onerror = () => reject(new Error('Unable to read image file.'));
    reader.readAsDataURL(file);
  });
}
