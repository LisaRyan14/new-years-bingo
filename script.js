// State management
let resolutions = [];
let currentUser = null;
const STORAGE_KEY_PREFIX = 'newYearsBingoResolutions_';
const CURRENT_USER_KEY = 'newYearsBingoCurrentUser';
const ACCOUNTS_LIST_KEY = 'newYearsBingoAccounts';
const REQUIRED_RESOLUTIONS = 24;

// DOM Elements
const accountSection = document.getElementById('accountSection');
const accountNameInput = document.getElementById('accountName');
const loginBtn = document.getElementById('loginBtn');
const accountList = document.getElementById('accountList');
const accountsList = document.getElementById('accountsList');
const userNameDisplay = document.getElementById('userNameDisplay');
const switchAccountBtn = document.getElementById('switchAccountBtn');
const resolutionInput = document.getElementById('resolutionInput');
const addBtn = document.getElementById('addBtn');
const resolutionsList = document.getElementById('resolutionsList');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const remainingCounter = document.getElementById('remainingCounter');
const inputSection = document.getElementById('inputSection');
const bingoSection = document.getElementById('bingoSection');
const bingoCard = document.getElementById('bingoCard');
const editBtn = document.getElementById('editBtn');
const printBtn = document.getElementById('printBtn');

// Initialize app
function init() {
    // Migrate old data to Lisa account if it exists
    migrateOldData();
    
    // Check if user is already logged in
    const savedUser = localStorage.getItem(CURRENT_USER_KEY);
    if (savedUser) {
        currentUser = savedUser;
        loadUserResolutions();
        showMainApp();
    } else {
        showAccountScreen();
    }
    
    // Event listeners
    loginBtn.addEventListener('click', handleLogin);
    accountNameInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleLogin();
        }
    });
    switchAccountBtn.addEventListener('click', showAccountScreen);
    addBtn.addEventListener('click', addResolution);
    resolutionInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addResolution();
        }
    });
    generateBtn.addEventListener('click', generateBingoCard);
    clearBtn.addEventListener('click', clearAllResolutions);
    editBtn.addEventListener('click', showEditMode);
    printBtn.addEventListener('click', printCard);
}

// Migrate old data to Lisa account
function migrateOldData() {
    const oldKey = 'newYearsBingoResolutions';
    const oldData = localStorage.getItem(oldKey);
    
    if (oldData) {
        try {
            const oldResolutions = JSON.parse(oldData);
            if (oldResolutions.length > 0) {
                // Save to Lisa account
                const lisaKey = STORAGE_KEY_PREFIX + 'Lisa';
                localStorage.setItem(lisaKey, JSON.stringify(oldResolutions));
                
                // Add Lisa to accounts list
                addAccountToList('Lisa');
                
                // Remove old data
                localStorage.removeItem(oldKey);
            }
        } catch (e) {
            console.error('Error migrating old data:', e);
        }
    }
}

// Add account to accounts list
function addAccountToList(name) {
    let accounts = getAccountsList();
    if (!accounts.includes(name)) {
        accounts.push(name);
        localStorage.setItem(ACCOUNTS_LIST_KEY, JSON.stringify(accounts));
    }
}

// Get accounts list
function getAccountsList() {
    const saved = localStorage.getItem(ACCOUNTS_LIST_KEY);
    return saved ? JSON.parse(saved) : [];
}

// Handle login/create account
function handleLogin() {
    const name = accountNameInput.value.trim();
    
    if (!name) {
        alert('Please enter your name');
        return;
    }
    
    if (name.length > 50) {
        alert('Name must be 50 characters or less');
        return;
    }
    
    // Set as current user
    currentUser = name;
    localStorage.setItem(CURRENT_USER_KEY, name);
    
    // Add to accounts list
    addAccountToList(name);
    
    // Load user's resolutions
    loadUserResolutions();
    
    // Show main app
    showMainApp();
}

// Show account screen
function showAccountScreen() {
    accountSection.style.display = 'block';
    inputSection.style.display = 'none';
    bingoSection.style.display = 'none';
    
    // Load and display accounts list
    renderAccountsList();
    
    // Focus on input
    accountNameInput.focus();
}

// Render accounts list
function renderAccountsList() {
    const accounts = getAccountsList();
    
    if (accounts.length > 0) {
        accountList.style.display = 'block';
        accountsList.innerHTML = '';
        
        accounts.forEach(name => {
            const accountItem = document.createElement('div');
            accountItem.className = 'account-item';
            accountItem.innerHTML = `
                <span class="account-name">${escapeHtml(name)}</span>
                <button class="btn btn-primary btn-small" onclick="switchToAccount('${escapeHtml(name)}')">Sign In</button>
            `;
            accountsList.appendChild(accountItem);
        });
    } else {
        accountList.style.display = 'none';
    }
}

// Switch to account
function switchToAccount(name) {
    currentUser = name;
    localStorage.setItem(CURRENT_USER_KEY, name);
    accountNameInput.value = name;
    loadUserResolutions();
    showMainApp();
}

// Show main app
function showMainApp() {
    accountSection.style.display = 'none';
    inputSection.style.display = 'block';
    userNameDisplay.textContent = currentUser || 'Guest';
    renderResolutions();
    updateProgress();
}

// Load resolutions for current user
function loadUserResolutions() {
    if (!currentUser) {
        resolutions = [];
        return;
    }
    
    const userKey = STORAGE_KEY_PREFIX + currentUser;
    const saved = localStorage.getItem(userKey);
    if (saved) {
        try {
            resolutions = JSON.parse(saved);
        } catch (e) {
            console.error('Error loading resolutions:', e);
            resolutions = [];
        }
    } else {
        resolutions = [];
    }
}

// Save resolutions for current user
function saveResolutions() {
    if (!currentUser) {
        return;
    }
    
    const userKey = STORAGE_KEY_PREFIX + currentUser;
    localStorage.setItem(userKey, JSON.stringify(resolutions));
}

// Add a new resolution
function addResolution() {
    const text = resolutionInput.value.trim();
    
    if (!text) {
        alert('Please enter a resolution');
        return;
    }
    
    if (resolutions.length >= REQUIRED_RESOLUTIONS) {
        alert(`You can only add ${REQUIRED_RESOLUTIONS} resolutions`);
        return;
    }
    
    if (resolutions.includes(text)) {
        alert('This resolution already exists');
        return;
    }
    
    resolutions.push(text);
    resolutionInput.value = '';
    saveResolutions();
    renderResolutions();
    updateProgress();
    resolutionInput.focus();
}

// Edit a resolution
function editResolution(index) {
    const currentText = resolutions[index];
    const newText = prompt('Edit resolution:', currentText);
    
    if (newText === null) return; // User cancelled
    
    const trimmedText = newText.trim();
    
    if (!trimmedText) {
        alert('Resolution cannot be empty');
        return;
    }
    
    if (trimmedText === currentText) return; // No change
    
    if (resolutions.includes(trimmedText) && resolutions.indexOf(trimmedText) !== index) {
        alert('This resolution already exists');
        return;
    }
    
    resolutions[index] = trimmedText;
    saveResolutions();
    renderResolutions();
    updateProgress();
    
    // Regenerate card if it exists
    if (bingoSection.style.display !== 'none') {
        generateBingoCard();
    }
}

// Delete a resolution
function deleteResolution(index) {
    if (confirm('Are you sure you want to delete this resolution?')) {
        resolutions.splice(index, 1);
        saveResolutions();
        renderResolutions();
        updateProgress();
        
        // Regenerate card if it exists
        if (bingoSection.style.display !== 'none') {
            generateBingoCard();
        }
    }
}

// Render resolutions list
function renderResolutions() {
    resolutionsList.innerHTML = '';
    
    if (resolutions.length === 0) {
        resolutionsList.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #999;">No resolutions added yet. Start adding your resolutions above!</p>';
        return;
    }
    
    resolutions.forEach((resolution, index) => {
        const item = document.createElement('div');
        item.className = 'resolution-item';
        
        item.innerHTML = `
            <span class="resolution-text">
                <span class="resolution-number">${index + 1}</span>
                ${escapeHtml(resolution)}
            </span>
            <div class="resolution-actions">
                <button class="btn-icon btn-edit" onclick="editResolution(${index})" title="Edit">✏️</button>
                <button class="btn-icon btn-delete" onclick="deleteResolution(${index})" title="Delete">🗑️</button>
            </div>
        `;
        
        resolutionsList.appendChild(item);
    });
}

// Update progress bar
function updateProgress() {
    const count = resolutions.length;
    const remaining = REQUIRED_RESOLUTIONS - count;
    const percentage = (count / REQUIRED_RESOLUTIONS) * 100;
    
    progressFill.style.width = `${percentage}%`;
    progressText.textContent = `${count} / ${REQUIRED_RESOLUTIONS} resolutions added`;
    
    // Update remaining counter
    if (remaining === 0) {
        remainingCounter.textContent = '✓ All resolutions added! Ready to generate your bingo card.';
        remainingCounter.style.color = '#11998e';
        remainingCounter.style.background = '#e8f8f5';
    } else if (remaining === 1) {
        remainingCounter.textContent = `${remaining} more resolution needed`;
        remainingCounter.style.color = '#667eea';
        remainingCounter.style.background = '#f0f0ff';
    } else {
        remainingCounter.textContent = `${remaining} more resolutions needed`;
        remainingCounter.style.color = '#667eea';
        remainingCounter.style.background = '#f0f0ff';
    }
    
    // Enable/disable buttons
    generateBtn.disabled = count !== REQUIRED_RESOLUTIONS;
    addBtn.disabled = count >= REQUIRED_RESOLUTIONS;
    
    // Disable input field when limit is reached
    if (count >= REQUIRED_RESOLUTIONS) {
        resolutionInput.disabled = true;
        resolutionInput.placeholder = 'Maximum resolutions reached';
    } else {
        resolutionInput.disabled = false;
        resolutionInput.placeholder = 'Enter a resolution (e.g., \'Exercise 3 times a week\')';
    }
    
    if (count === REQUIRED_RESOLUTIONS) {
        progressFill.style.background = 'linear-gradient(90deg, #11998e 0%, #38ef7d 100%)';
    } else {
        progressFill.style.background = 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)';
    }
}

// Generate bingo card
function generateBingoCard() {
    // Strict validation: must have exactly 24 resolutions
    if (resolutions.length !== REQUIRED_RESOLUTIONS) {
        alert(`You need exactly ${REQUIRED_RESOLUTIONS} resolutions to generate a bingo card. You currently have ${resolutions.length}.`);
        return;
    }
    
    // Double-check button state
    if (generateBtn.disabled) {
        return;
    }
    
    // Create a shuffled copy of resolutions
    const shuffled = [...resolutions].sort(() => Math.random() - 0.5);
    
    // Clear bingo card
    bingoCard.innerHTML = '';
    
    // Create 5x5 grid (25 squares)
    // Middle square (position 12, index 12) is FREE
    let resolutionIndex = 0;
    
    for (let i = 0; i < 25; i++) {
        const square = document.createElement('div');
        square.className = 'bingo-square';
        
        if (i === 12) {
            // Middle square is FREE
            square.classList.add('free');
            square.textContent = 'FREE';
        } else {
            // Fill with resolutions
            square.textContent = shuffled[resolutionIndex];
            resolutionIndex++;
        }
        
        bingoCard.appendChild(square);
    }
    
    // Show bingo section, hide input section
    bingoSection.style.display = 'block';
    inputSection.style.display = 'none';
    
    // Scroll to bingo card
    bingoSection.scrollIntoView({ behavior: 'smooth' });
}

// Show edit mode (go back to input section)
function showEditMode() {
    inputSection.style.display = 'block';
    bingoSection.style.display = 'none';
    inputSection.scrollIntoView({ behavior: 'smooth' });
}

// Clear all resolutions
function clearAllResolutions() {
    if (confirm('Are you sure you want to clear all resolutions? This cannot be undone.')) {
        resolutions = [];
        saveResolutions();
        renderResolutions();
        updateProgress();
        bingoSection.style.display = 'none';
        inputSection.style.display = 'block';
    }
}

// Print card
function printCard() {
    window.print();
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Initialize app when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
