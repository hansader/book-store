// ── Delete Confirmation ──────────────────────────────────────
function confirmDelete(title) {
  return confirm(`Are you sure you want to delete "${title}"?\n\nThis action cannot be undone.`);
}

// ── Image Upload Preview ─────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const fileInput = document.getElementById('image');
  const uploadPreview = document.getElementById('uploadPreview');
  const uploadZone = document.getElementById('uploadZone');

  if (fileInput && uploadPreview) {
    fileInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;

      // Validate size client-side
      if (file.size > 5 * 1024 * 1024) {
        alert('File is too large. Maximum size is 5MB.');
        fileInput.value = '';
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        uploadPreview.innerHTML = `
          <img src="${ev.target.result}" alt="Preview" class="upload-img-preview" />
          <p style="font-size:.8rem;color:var(--ink-soft)">${file.name}</p>
        `;
      };
      reader.readAsDataURL(file);
    });

    // Drag and drop
    uploadZone.addEventListener('dragover', (e) => {
      e.preventDefault();
      uploadZone.classList.add('drag-over');
    });
    uploadZone.addEventListener('dragleave', () => uploadZone.classList.remove('drag-over'));
    uploadZone.addEventListener('drop', (e) => {
      e.preventDefault();
      uploadZone.classList.remove('drag-over');
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith('image/')) {
        const dt = new DataTransfer();
        dt.items.add(file);
        fileInput.files = dt.files;
        fileInput.dispatchEvent(new Event('change'));
      }
    });
  }

  // ── Auto-dismiss Toast ──────────────────────────────────────
  const toast = document.getElementById('successToast');
  if (toast) {
    setTimeout(() => toast.remove(), 4000);
  }
});
