// Subtitle Downloader Helper Script

/**
 * Handles downloading subtitle files from the API
 * @param {string} url - The URL to download the subtitle from
 * @param {string} fileName - The name to save the file as
 * @param {string} format - The format of the subtitle file (srt, ass, etc.)
 * @returns {Promise<boolean>} - Whether the download was successful
 */
export async function downloadSubtitle(url, fileName, format) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      console.error('Failed to download subtitle:', response.statusText);
      return false;
    }

    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);

    // Create a temporary link element and click it to start the download
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.download = `${fileName}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    // Clean up the object URL
    URL.revokeObjectURL(downloadUrl);
    return true;
  } catch (error) {
    console.error('Error downloading subtitle:', error);
    return false;
  }
}

// Initialize any download buttons when the document is ready
document.addEventListener('DOMContentLoaded', () => {
  const subtitleDownloadButtons = document.querySelectorAll('[data-subtitle-download]');

  subtitleDownloadButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      e.preventDefault();

      const url = button.getAttribute('href');
      const fileName = button.getAttribute('data-file-name') || 'subtitle';
      const format = button.getAttribute('data-format') || 'srt';

      downloadSubtitle(url, fileName, format);
    });
  });
});
