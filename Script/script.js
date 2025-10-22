// script.js

// Get DOM elements
const bookmarkNameInput = document.getElementById('bookmarkName');
const bookmarkURLInput = document.getElementById('bookmarkURL');
const submitBtn = document.getElementById('submitBtn');
const tableContent = document.getElementById('tableContent');
const boxInfo = document.querySelector('.box-info');
const closeBtn = document.getElementById('closeBtn');

// Initialize bookmarks array from localStorage or empty array
let bookmarks = JSON.parse(localStorage.getItem('bookmarks')) || [];

// Display existing bookmarks on page load
document.addEventListener('DOMContentLoaded', displayBookmarks);

// Submit button event listener
submitBtn.addEventListener('click', function(e) {
    e.preventDefault();
    addBookmark();
});

// Close button event listener for the error modal
closeBtn.addEventListener('click', function() {
    boxInfo.classList.add('d-none');
});

// Real-time validation listeners
bookmarkNameInput.addEventListener('input', function() {
    validateNameInput();
});

bookmarkURLInput.addEventListener('input', function() {
    validateURLInput();
});

// Function to validate name input in real-time
function validateNameInput() {
    const name = bookmarkNameInput.value.trim();
    const isValid = name.length >= 3;
    
    // Remove existing icons
    removeValidationIcons(bookmarkNameInput);
    
    if (name.length === 0) {
        // Reset to default state when empty
        resetInputStyle(bookmarkNameInput);
        return;
    }
    
    if (isValid) {
        setValidInputStyle(bookmarkNameInput);
    } else {
        setInvalidInputStyle(bookmarkNameInput);
    }
    
    return isValid;
}

// Function to validate URL input in real-time
function validateURLInput() {
    const url = bookmarkURLInput.value.trim();
    const isValid = isValidURL(url);
    
    // Remove existing icons
    removeValidationIcons(bookmarkURLInput);
    
    if (url.length === 0) {
        // Reset to default state when empty
        resetInputStyle(bookmarkURLInput);
        return;
    }
    
    if (isValid) {
        setValidInputStyle(bookmarkURLInput);
    } else {
        setInvalidInputStyle(bookmarkURLInput);
    }
    
    return isValid;
}

// Function to check if URL is valid
function isValidURL(string) {
    try {
        let testURL = string;
        if (!string.startsWith('http://') && !string.startsWith('https://')) {
            testURL = 'https://' + string;
        }
        
        new URL(testURL);
        
        // Additional regex check for domain pattern
        const domainPattern = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;
        return domainPattern.test(testURL);
    } catch (err) {
        return false;
    }
}

// Function to set valid input style
function setValidInputStyle(inputElement) {
    inputElement.classList.remove('is-invalid', 'border-danger');
    inputElement.classList.add('is-valid', 'border-success');
    
    
}

// Function to set invalid input style
function setInvalidInputStyle(inputElement) {
    inputElement.classList.remove('is-valid', 'border-success');
    inputElement.classList.add('is-invalid', 'border-danger');
    
    
}

// Function to reset input style
function resetInputStyle(inputElement) {
    inputElement.classList.remove('is-valid', 'is-invalid', 'border-success', 'border-danger');
    removeValidationIcons(inputElement);
}

// Function to remove validation icons
function removeValidationIcons(inputElement) {
    const parent = inputElement.parentElement;
    const existingIcons = parent.querySelectorAll('.fa-check, .fa-xmark');
    existingIcons.forEach(icon => icon.remove());
}

// Function to add a new bookmark
function addBookmark() {
    const siteName = bookmarkNameInput.value.trim();
    const siteURL = bookmarkURLInput.value.trim();
    
    // Validate inputs
    const isNameValid = validateNameInput();
    const isURLValid = validateURLInput();
    
    if (!isNameValid || !isURLValid) {
        boxInfo.classList.remove('d-none');
        return;
    }
    
    // Create bookmark object
    const bookmark = {
        name: siteName,
        url: formatURL(siteURL)
    };
    
    // Add to bookmarks array
    bookmarks.push(bookmark);
    
    // Save to localStorage
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    
    // Update display
    displayBookmarks();
    
    // Clear form inputs and reset styles
    bookmarkNameInput.value = '';
    bookmarkURLInput.value = '';
    resetInputStyle(bookmarkNameInput);
    resetInputStyle(bookmarkURLInput);
}

// Function to format URL (add https:// if missing)
function formatURL(url) {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
        return 'https://' + url;
    }
    return url;
}

// Function to display bookmarks in the table
function displayBookmarks() {
    // Clear table content
    tableContent.innerHTML = '';
    
    // If no bookmarks, show empty message
    if (bookmarks.length === 0) {
        const emptyRow = document.createElement('tr');
        emptyRow.innerHTML = `
            <td colspan="4" class="text-muted py-3">
                <i class="fa-regular fa-folder-open me-2"></i>
                No bookmarks yet. Add your first one above!
            </td>
        `;
        tableContent.appendChild(emptyRow);
        return;
    }
    
    // Add each bookmark to the table
    bookmarks.forEach((bookmark, index) => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td>${index + 1}</td>
            <td>${bookmark.name}</td>
            <td>
                <a href="${bookmark.url}" target="_blank" class="visit-btn btn btn-sm btn-primary">
                    <i class="fa-solid fa-eye me-1"></i> Visit
                </a>
            </td>
            <td>
                <button class="btn btn-sm btn-danger delete-btn" data-index="${index}">
                    <i class="fa-solid fa-trash me-1"></i> Delete
                </button>
            </td>
        `;
        
        tableContent.appendChild(row);
    });
    
    // Add event listeners to delete buttons
    document.querySelectorAll('.delete-btn').forEach(button => {
        button.addEventListener('click', function() {
            const index = parseInt(this.getAttribute('data-index'));
            deleteBookmark(index);
        });
    });
}

// Function to delete a bookmark
function deleteBookmark(index) {
    // Remove bookmark from array
    bookmarks.splice(index, 1);
    
    // Update localStorage
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
    
    // Update display
    displayBookmarks();
}

// Optional: Allow form submission with Enter key
document.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addBookmark();
    }
});