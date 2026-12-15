export function triggerBlobDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Delay revocation so older Chrome versions (Windows 7) have time to
  // start the download before the object URL is freed.
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

interface DownloadableFile {
  blob: Blob;
  filename: string;
}

/** Downloads multiple files, staggered so the browser doesn't block them. */
export function triggerStaggeredDownloads(downloads: DownloadableFile[], staggerMs = 300) {
  downloads.forEach((file, index) => {
    setTimeout(() => {
      triggerBlobDownload(file.blob, file.filename);
    }, index * staggerMs);
  });
}
