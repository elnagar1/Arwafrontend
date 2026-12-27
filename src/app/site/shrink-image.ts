/** Scales a picture down in the browser, so photos straight from a phone upload quickly. */
export async function shrinkImage(file: File, maxSize: number, type: 'image/png' | 'image/jpeg'): Promise<Blob> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();

    const scale = Math.min(1, maxSize / Math.max(image.naturalWidth, image.naturalHeight));
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(image.naturalWidth * scale);
    canvas.height = Math.round(image.naturalHeight * scale);

    const context = canvas.getContext('2d')!;
    if (type === 'image/jpeg') {
      // JPEG has no transparency; without this, clear areas would turn black.
      context.fillStyle = 'white';
      context.fillRect(0, 0, canvas.width, canvas.height);
    }
    context.drawImage(image, 0, 0, canvas.width, canvas.height);

    return await new Promise((resolve, reject) =>
      canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('Could not convert the image'))), type, 0.88)
    );
  } finally {
    URL.revokeObjectURL(url);
  }
}
