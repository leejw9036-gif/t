const memoInput = document.getElementById('memo-input');
const saveStatus = document.getElementById('save-status');

// Load saved memo
window.addEventListener('DOMContentLoaded', () => {
    const savedMemo = localStorage.getItem('ultra-simple-memo');
    if (savedMemo) {
        memoInput.value = savedMemo;
    }
});

// Auto-save logic
let saveTimeout;
memoInput.addEventListener('input', () => {
    // Show saving status immediately (optional UX improvement)
    saveStatus.textContent = 'Saving...';
    saveStatus.classList.add('visible');

    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        localStorage.setItem('ultra-simple-memo', memoInput.value);
        saveStatus.textContent = 'Saved';

        // Hide after a brief delay
        setTimeout(() => {
            saveStatus.classList.remove('visible');
        }, 1500);
    }, 500);
});

