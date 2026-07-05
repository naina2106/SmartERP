// SmartERP Application Logic
// A Tally-inspired client-side application

// State Store
const defaultState = {
    companies: [
        { id: 1, name: "Apna Wholesale Traders", state: "Maharashtra", gstNo: "27AAAAA1111A1Z1", currentPeriod: "01-Apr-2026 to 31-Mar-2027" },
        { id: 2, name: "Global Tech Retails", state: "Karnataka", gstNo: "29BBBBB2222B2Z2", currentPeriod: "01-Apr-2026 to 31-Mar-2027" },
        { id: 3, name: "Sai Pharma Distributors", state: "Delhi", gstNo: "07CCCCC3333C3Z3", currentPeriod: "01-Apr-2026 to 31-Mar-2027" }
    ],
    currentCompanyId: 1,
    currentDate: "24-Jun-2026",

    // Ledgers store grouped by company ID
    ledgers: {
        1: [
            { id: 101, name: "Supreme Distributors", group: "Sundry Creditors", address: "Mumbai Central, MH", gstNo: "27CRED1234S1Z0", balance: 45000, balanceType: "Cr" },
            { id: 102, name: "Metro Retail Stores", group: "Sundry Debtors", address: "Bandra, Mumbai, MH", gstNo: "27DEBT5678D1Z2", balance: 12000, balanceType: "Dr" },
            { id: 103, name: "Apex Enterprises", group: "Sundry Creditors", address: "Pune, MH", gstNo: "27APEX8901E1Z3", balance: 0, balanceType: "Cr" },
            { id: 104, name: "Local General Shop", group: "Sundry Debtors", address: "Thane, MH", gstNo: "27LOCA4321G1Z4", balance: 8000, balanceType: "Dr" },
            { id: 105, name: "Sales Account", group: "Sales Accounts", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 106, name: "Purchase Account", group: "Purchase Accounts", address: "", gstNo: "", balance: 0, balanceType: "Dr" },
            { id: 107, name: "CGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 108, name: "SGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 109, name: "IGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" }
        ],
        2: [
            { id: 201, name: "South Tech Supplies", group: "Sundry Creditors", address: "Indiranagar, Bangalore, KA", gstNo: "29SUPP9876A1Z5", balance: 98000, balanceType: "Cr" },
            { id: 202, name: "Karnataka Electronics", group: "Sundry Debtors", address: "Whitefield, Bangalore, KA", gstNo: "29ELEC5432B1Z6", balance: 34000, balanceType: "Dr" },
            { id: 203, name: "Sales Account", group: "Sales Accounts", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 204, name: "Purchase Account", group: "Purchase Accounts", address: "", gstNo: "", balance: 0, balanceType: "Dr" },
            { id: 205, name: "CGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 206, name: "SGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 207, name: "IGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" }
        ],
        3: [
            { id: 301, name: "North Biotech Ltd", group: "Sundry Creditors", address: "Connaught Place, Delhi, DL", gstNo: "07BIOT9876C1Z8", balance: 110000, balanceType: "Cr" },
            { id: 302, name: "Capital Medicare", group: "Sundry Debtors", address: "Karol Bagh, Delhi, DL", gstNo: "07MEDI5432D1Z9", balance: 50000, balanceType: "Dr" },
            { id: 303, name: "Sales Account", group: "Sales Accounts", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 304, name: "Purchase Account", group: "Purchase Accounts", address: "", gstNo: "", balance: 0, balanceType: "Dr" },
            { id: 305, name: "CGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 306, name: "SGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" },
            { id: 307, name: "IGST Account", group: "Duties & Taxes", address: "", gstNo: "", balance: 0, balanceType: "Cr" }
        ]
    },

    // Stock Items store grouped by company ID
    items: {
        1: [
            { id: 1001, name: "Wireless Keyboard K380", uom: "Nos", qty: 150, rate: 1200, gstRate: 18 },
            { id: 1002, name: "Ergonomic Optical Mouse", uom: "Nos", qty: 200, rate: 600, gstRate: 18 },
            { id: 1003, name: "USB-C Hub Multiport", uom: "Nos", qty: 80, rate: 2200, gstRate: 18 },
            { id: 1004, name: "Led Desk Lamp 10W", uom: "Nos", qty: 50, rate: 1500, gstRate: 12 }
        ],
        2: [
            { id: 2001, name: "UltraWide Monitor 34 Inch", uom: "Nos", qty: 25, rate: 28000, gstRate: 18 },
            { id: 2002, name: "Mechanical Gaming Keyboard", uom: "Nos", qty: 60, rate: 4500, gstRate: 18 }
        ],
        3: [
            { id: 3001, name: "Amoxicillin 500mg Table", uom: "Boxes", qty: 500, rate: 120, gstRate: 12 },
            { id: 3002, name: "Paracetamol 650mg Table", uom: "Boxes", qty: 1000, rate: 30, gstRate: 12 }
        ]
    },

    // Vouchers (Transactions) store grouped by company ID
    vouchers: {
        1: [
            {
                voucherNo: "PUR-1",
                date: "2026-06-01",
                type: "Purchase",
                partyLedgerName: "Supreme Distributors",
                items: [
                    { itemName: "Wireless Keyboard K380", qty: 50, rate: 1200, amount: 60000, gstRate: 18, taxAmount: 10800 }
                ],
                cgst: 5400,
                sgst: 5400,
                igst: 0,
                narration: "Initial Purchase from Supreme Distributors",
                total: 70800
            },
            {
                voucherNo: "SAL-1",
                date: "2026-06-15",
                type: "Sales",
                partyLedgerName: "Metro Retail Stores",
                items: [
                    { itemName: "Wireless Keyboard K380", qty: 10, rate: 1800, amount: 18000, gstRate: 18, taxAmount: 3240 },
                    { itemName: "Ergonomic Optical Mouse", qty: 15, rate: 900, amount: 13500, gstRate: 18, taxAmount: 2430 }
                ],
                cgst: 2835,
                sgst: 2835,
                igst: 0,
                narration: "Goods sold to Metro Retail Stores",
                total: 37170
            }
        ],
        2: [],
        3: []
    }
};

let state = {};

// Load state from LocalStorage or use default
function loadState() {
    const saved = localStorage.getItem("smarterp_state");
    if (saved) {
        try {
            state = JSON.parse(saved);
            // Re-apply UI-specific runtime state properties
            state.currentScreen = "gateway";
            state.activeMenuIndex = 0;
            state.selectedVoucherType = "Sales";
            state.showCmdPalette = false;
            state.cmdPaletteQuery = "";
            state.cmdPaletteSelectedIndex = 0;
        } catch (e) {
            console.error("Failed to parse local state, resetting to default.", e);
            resetStateToDefault();
        }
    } else {
        resetStateToDefault();
    }
}

function saveStateToLocal() {
    localStorage.setItem("smarterp_state", JSON.stringify({
        companies: state.companies,
        currentCompanyId: state.currentCompanyId,
        currentDate: state.currentDate,
        ledgers: state.ledgers,
        items: state.items,
        vouchers: state.vouchers
    }));
}

function resetStateToDefault() {
    state = JSON.parse(JSON.stringify(defaultState));
    state.currentScreen = "gateway";
    state.activeMenuIndex = 0;
    state.selectedVoucherType = "Sales";
    state.showCmdPalette = false;
    state.cmdPaletteQuery = "";
    state.cmdPaletteSelectedIndex = 0;
    saveStateToLocal();
}

// UI Configs
const menuStructures = {
    gateway: [
        { label: "Select Active Company", action: "screen:select-company", hotkey: "S", category: "Masters" },
        { label: "Create Ledger", action: "screen:create-ledger", hotkey: "L", category: "Masters" },
        { label: "Create Stock Item", action: "screen:create-item", hotkey: "I", category: "Masters" },
        { label: "Voucher Entry (Sales/Purchase)", action: "screen:voucher-entry", hotkey: "V", category: "Transactions" },
        { label: "Day Book (All Trans)", action: "screen:day-book", hotkey: "D", category: "Reports" },
        { label: "Stock Summary Ledger", action: "screen:stock-summary", hotkey: "U", category: "Reports" },
        { label: "Trial Balance Sheet", action: "screen:trial-balance", hotkey: "T", category: "Reports" },
        { label: "Visual Analytics Charts", action: "screen:charts-dashboard", hotkey: "G", category: "Reports" }
    ]
};

const shortcuts = {
    global: [
        { key: "Esc", label: "Back / Exit" },
        { key: "Ctrl+K", label: "Command Palette" },
        { key: "Alt+G", label: "Charts Dashboard" },
        { key: "F1", label: "Select Company" },
        { key: "F8", label: "Sales Voucher" },
        { key: "F9", label: "Purchase Voucher" }
    ]
};

// DOM References
const mainContent = document.getElementById("main-content");
const currentCompanyDisplay = document.getElementById("current-company-display");
const currentPeriodDisplay = document.getElementById("current-period-display");
const currentDateDisplay = document.getElementById("current-date-display");
const shortcutList = document.getElementById("shortcut-list");

// Helpers
function getActiveCompany() {
    return state.companies.find(c => c.id === state.currentCompanyId);
}

function getActiveLedgers() {
    return state.ledgers[state.currentCompanyId] || [];
}

function getActiveItems() {
    return state.items[state.currentCompanyId] || [];
}

function getActiveVouchers() {
    return state.vouchers[state.currentCompanyId] || [];
}

// Format Numbers to Indian Rupee Currency Format
function formatCurrency(num) {
    return Number(num).toLocaleString('en-IN', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });
}

// Initialize Application UI
function init() {
    loadState();
    updateHeader();
    renderScreen();
    updateShortcuts();
    setupGlobalEvents();
}

function updateHeader() {
    const comp = getActiveCompany();
    if (comp) {
        currentCompanyDisplay.innerText = comp.name;
        currentPeriodDisplay.innerText = `Period: ${comp.currentPeriod}`;
        currentDateDisplay.innerText = `Date: ${state.currentDate}`;
    } else {
        currentCompanyDisplay.innerText = "None Selected";
    }
}

function updateShortcuts() {
    shortcutList.innerHTML = "";
    shortcuts.global.forEach(s => {
        const li = document.createElement("li");
        li.className = "shortcut-item";
        li.innerHTML = `
            <span class="shortcut-key">${s.key}</span>
            <span class="shortcut-label">${s.label}</span>
        `;
        li.addEventListener("click", () => handleShortcutTrigger(s.key));
        shortcutList.appendChild(li);
    });
}

function handleShortcutTrigger(key) {
    if (key === "Esc") {
        goBack();
    } else if (key === "Ctrl+K") {
        toggleCommandPalette();
    } else if (key === "Alt+G") {
        navigateTo("charts-dashboard");
    } else if (key === "F1") {
        navigateTo("select-company");
    } else if (key === "F8") {
        state.selectedVoucherType = "Sales";
        navigateTo("voucher-entry");
    } else if (key === "F9") {
        state.selectedVoucherType = "Purchase";
        navigateTo("voucher-entry");
    }
}

function navigateTo(screen) {
    state.currentScreen = screen;
    state.activeMenuIndex = 0;
    renderScreen();
}

function goBack() {
    if (state.currentScreen !== "gateway") {
        navigateTo("gateway");
    }
}

// Router & Screen Rendering
function renderScreen() {
    mainContent.innerHTML = "";

    switch (state.currentScreen) {
        case "gateway":
            renderGateway();
            break;
        case "select-company":
            renderSelectCompany();
            break;
        case "create-ledger":
            renderCreateLedger();
            break;
        case "create-item":
            renderCreateItem();
            break;
        case "voucher-entry":
            renderVoucherEntry();
            break;
        case "day-book":
            renderDayBook();
            break;
        case "stock-summary":
            renderStockSummary();
            break;
        case "trial-balance":
            renderTrialBalance();
            break;
        case "charts-dashboard":
            renderChartsDashboard();
            break;
        case "view-invoice":
            renderInvoiceDetail();
            break;
    }
}

// Gateway Screen (Tally Main Menu)
function renderGateway() {
    const comp = getActiveCompany();

    const dashboardGrid = document.createElement("div");
    dashboardGrid.className = "dashboard-grid";

    // Left Company Info Panel
    const leftPanel = document.createElement("div");
    leftPanel.className = "company-panel";
    leftPanel.innerHTML = `
        <div class="panel-title">
            <span>CURRENT STATUS</span>
            <span style="font-size:0.75rem; color:var(--text-secondary)">ID: ${comp ? comp.id : 'N/A'}</span>
        </div>
        <div style="display:flex; flex-direction:column; gap:8px;">
            <div style="font-size:0.85rem; color:var(--text-muted)">Selected Company:</div>
            <div style="font-size:1.25rem; font-weight:700; color:var(--primary)">${comp ? comp.name : 'No Company Selected'}</div>
        </div>
        <div style="margin-top:10px; display:grid; grid-template-columns:1fr 1fr; gap:15px; font-size:0.85rem;">
            <div>
                <div style="color:var(--text-muted)">GSTIN:</div>
                <div style="font-weight:600; font-family:var(--font-mono)">${comp ? comp.gstNo : 'N/A'}</div>
            </div>
            <div>
                <div style="color:var(--text-muted)">State Jurisdiction:</div>
                <div style="font-weight:600">${comp ? comp.state : 'N/A'}</div>
            </div>
        </div>
        
        <div style="border-top:1px solid var(--border-color); padding-top:15px; margin-top:20px; font-size:0.8rem; color:var(--text-secondary)">
            <div>Total Vouchers recorded: <strong>${getActiveVouchers().length}</strong></div>
            <div style="margin-top:4px;">Total Ledger Accounts: <strong>${getActiveLedgers().length}</strong></div>
            <div style="margin-top:4px;">Total Stock Items: <strong>${getActiveItems().length}</strong></div>
        </div>

        <!-- Backup Restore Utilities -->
        <div style="border-top:1px solid var(--border-color); padding-top:15px; margin-top:auto;">
            <div style="font-size:0.75rem; text-transform:uppercase; letter-spacing:0.5px; color:var(--text-muted); margin-bottom:8px; font-weight:600;">Data Backup Utility</div>
            <div class="backup-restore-panel">
                <button class="btn btn-secondary" onclick="exportBackupData()" style="padding:6px 12px; font-size:0.75rem; flex:1;">Download JSON</button>
                <button class="btn btn-secondary" onclick="triggerRestoreUpload()" style="padding:6px 12px; font-size:0.75rem; flex:1;">Upload JSON</button>
                <input type="file" id="restore-file-input" style="display:none;" accept=".json" onchange="restoreBackupData(event)">
            </div>
            <button class="btn btn-secondary" onclick="resetDatabaseConfirm()" style="padding:6px 12px; font-size:0.75rem; width:100%; margin-top:8px; border-color:rgba(239, 68, 68, 0.4); color:var(--danger)">Reset Default Data</button>
        </div>
    `;

    // Right Gateway of Tally Menu Panel
    const rightPanel = document.createElement("div");
    rightPanel.className = "menu-panel";

    const menuHeader = document.createElement("div");
    menuHeader.className = "menu-header";
    menuHeader.innerText = "Gateway of SmartERP";
    rightPanel.appendChild(menuHeader);

    const menuItemsContainer = document.createElement("div");
    menuItemsContainer.className = "menu-items";

    let currentCategory = "";
    menuStructures.gateway.forEach((item, index) => {
        if (item.category !== currentCategory) {
            currentCategory = item.category;
            const catTitle = document.createElement("div");
            catTitle.className = "menu-section-title";
            catTitle.innerText = currentCategory;
            menuItemsContainer.appendChild(catTitle);
        }

        const mItem = document.createElement("div");
        mItem.className = `menu-item ${index === state.activeMenuIndex ? 'selected' : ''}`;

        // Highlight hotkey letter
        const label = item.label;
        const hotkeyIndex = label.toLowerCase().indexOf(item.hotkey.toLowerCase());
        let labelHtml = label;
        if (hotkeyIndex !== -1) {
            labelHtml = label.substring(0, hotkeyIndex) +
                `<span class="hotkey-letter">${label.substr(hotkeyIndex, 1)}</span>` +
                label.substring(hotkeyIndex + 1);
        }

        mItem.innerHTML = `
            <span>${labelHtml}</span>
            <span style="color:var(--text-muted); font-size:0.75rem;">${item.hotkey}</span>
        `;

        mItem.addEventListener("click", () => {
            state.activeMenuIndex = index;
            triggerMenuAction(item.action);
        });

        menuItemsContainer.appendChild(mItem);
    });

    rightPanel.appendChild(menuItemsContainer);

    dashboardGrid.appendChild(leftPanel);
    dashboardGrid.appendChild(rightPanel);

    mainContent.appendChild(dashboardGrid);
}

function triggerMenuAction(action) {
    if (action.startsWith("screen:")) {
        const targetScreen = action.split(":")[1];
        navigateTo(targetScreen);
    }
}

// Data Backup & Restore Logic
window.exportBackupData = function () {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(state));
    const dlAnchorElem = document.createElement('a');
    dlAnchorElem.setAttribute("href", dataStr);
    dlAnchorElem.setAttribute("download", `SmartERP_Backup_${new Date().toISOString().split('T')[0]}.json`);
    dlAnchorElem.click();
};

window.triggerRestoreUpload = function () {
    document.getElementById("restore-file-input").click();
};

window.restoreBackupData = function (event) {
    const fileReader = new FileReader();
    fileReader.onload = function (e) {
        try {
            const parsed = JSON.parse(e.target.result);
            if (parsed.companies && parsed.ledgers && parsed.items && parsed.vouchers) {
                state = parsed;
                // Re-apply basic state properties
                state.currentScreen = "gateway";
                state.activeMenuIndex = 0;
                saveStateToLocal();
                updateHeader();
                renderScreen();
                alert("Database successfully restored from JSON backup!");
            } else {
                alert("Invalid SmartERP Backup JSON file.");
            }
        } catch (err) {
            alert("Error parsing Backup JSON: " + err.message);
        }
    };
    fileReader.readAsText(event.target.files[0]);
};

window.resetDatabaseConfirm = function () {
    if (confirm("Are you sure you want to reset all ledgers, stock items, and vouchers back to standard default values?")) {
        resetStateToDefault();
        updateHeader();
        renderScreen();
    }
};

// Select Company Screen
function renderSelectCompany() {
    const container = document.createElement("div");
    container.className = "form-card";
    container.style.maxWidth = "550px";

    container.innerHTML = `
        <h2 class="panel-title" style="margin-bottom:15px;">Select Active Company</h2>
        <div class="company-list" id="company-selection-list"></div>
        <div class="form-actions" style="margin-top:20px;">
            <button class="btn btn-secondary" onclick="goBack()">Cancel (Esc)</button>
        </div>
    `;

    mainContent.appendChild(container);

    const listContainer = document.getElementById("company-selection-list");
    state.companies.forEach((company, index) => {
        const card = document.createElement("div");
        card.className = `company-card ${company.id === state.currentCompanyId ? 'active' : ''} ${index === state.activeMenuIndex ? 'selected' : ''}`;
        if (index === state.activeMenuIndex) {
            card.style.borderColor = "var(--primary)";
            card.style.backgroundColor = "var(--bg-surface-elevated)";
        }

        card.innerHTML = `
            <div>
                <div class="company-name">${company.name}</div>
                <div style="font-size:0.8rem; color:var(--text-muted); margin-top:2px;">GST: ${company.gstNo}</div>
            </div>
            <div class="company-meta">
                <div>${company.state}</div>
                <div style="color:var(--primary); font-weight:600; font-size:0.75rem; margin-top:2px;">${company.id === state.currentCompanyId ? 'ACTIVE' : ''}</div>
            </div>
        `;

        card.addEventListener("click", () => {
            state.currentCompanyId = company.id;
            saveStateToLocal();
            updateHeader();
            goBack();
        });

        listContainer.appendChild(card);
    });
}

// Create Ledger Master
function renderCreateLedger() {
    const container = document.createElement("div");
    container.className = "form-card";

    container.innerHTML = `
        <h2 class="panel-title" style="margin-bottom:20px; color:var(--secondary);">Create Ledger Master</h2>
        <form id="ledger-form" onsubmit="saveLedger(event)">
            <div class="form-group">
                <label for="ledger-name">Ledger Name *</label>
                <input type="text" id="ledger-name" class="form-control" required autofocus placeholder="Enter customer or supplier name">
            </div>
            <div class="form-group">
                <label for="ledger-group">Account Group *</label>
                <select id="ledger-group" class="form-control" required>
                    <option value="Sundry Debtors">Sundry Debtors (Customers)</option>
                    <option value="Sundry Creditors">Sundry Creditors (Suppliers)</option>
                </select>
            </div>
            <div class="form-group">
                <label for="ledger-address">Mailing Address</label>
                <textarea id="ledger-address" class="form-control" rows="2" placeholder="Street, City, Postal Code"></textarea>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="ledger-gstin">GSTIN (Tax Registration)</label>
                    <input type="text" id="ledger-gstin" class="form-control" placeholder="15-digit GSTIN" maxlength="15">
                </div>
                <div class="form-group">
                    <label for="ledger-opening">Opening Balance (INR)</label>
                    <div style="display:flex; gap:5px;">
                        <input type="number" id="ledger-opening" class="form-control" style="flex:1;" placeholder="0.00" min="0" step="0.01">
                        <select id="ledger-bal-type" class="form-control" style="width:70px;">
                            <option value="Dr">Dr</option>
                            <option value="Cr">Cr</option>
                        </select>
                    </div>
                </div>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="goBack()">Cancel (Esc)</button>
                <button type="submit" class="btn btn-primary">Save Ledger (Ctrl+A)</button>
            </div>
        </form>
    `;

    mainContent.appendChild(container);

    // Auto toggle Dr/Cr based on group selection
    const groupSelect = document.getElementById("ledger-group");
    const balTypeSelect = document.getElementById("ledger-bal-type");
    groupSelect.addEventListener("change", () => {
        if (groupSelect.value === "Sundry Debtors") {
            balTypeSelect.value = "Dr";
        } else {
            balTypeSelect.value = "Cr";
        }
    });
}

window.saveLedger = function (event) {
    if (event) event.preventDefault();

    const nameEl = document.getElementById("ledger-name");
    if (!nameEl) return;

    const name = nameEl.value.trim();
    const group = document.getElementById("ledger-group").value;
    const address = document.getElementById("ledger-address").value.trim();
    const gstNo = document.getElementById("ledger-gstin").value.trim().toUpperCase();
    const opening = parseFloat(document.getElementById("ledger-opening").value) || 0;
    const balanceType = document.getElementById("ledger-bal-type").value;

    if (!name) return;

    const newLedger = {
        id: Date.now(),
        name,
        group,
        address,
        gstNo,
        balance: opening,
        balanceType
    };

    if (!state.ledgers[state.currentCompanyId]) {
        state.ledgers[state.currentCompanyId] = [];
    }
    state.ledgers[state.currentCompanyId].push(newLedger);
    saveStateToLocal();

    alert(`Ledger "${name}" successfully created!`);
    navigateTo("gateway");
};

// Create Item Master
function renderCreateItem() {
    const container = document.createElement("div");
    container.className = "form-card";

    container.innerHTML = `
        <h2 class="panel-title" style="margin-bottom:20px; color:var(--secondary);">Create Stock Item Master</h2>
        <form id="item-form" onsubmit="saveItem(event)">
            <div class="form-group">
                <label for="item-name">Stock Item Name *</label>
                <input type="text" id="item-name" class="form-control" required autofocus placeholder="Enter inventory name">
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="item-uom">Unit of Measure (UOM) *</label>
                    <select id="item-uom" class="form-control" required>
                        <option value="Nos">Nos (Numbers)</option>
                        <option value="Boxes">Boxes</option>
                        <option value="Kgs">Kgs</option>
                        <option value="Ltrs">Ltrs</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="item-gst">GST Rate (%) *</label>
                    <select id="item-gst" class="form-control" required>
                        <option value="18">18% Standard</option>
                        <option value="12">12% Reduced</option>
                        <option value="5">5% Lower</option>
                        <option value="28">28% Luxury</option>
                        <option value="0">0% Exempt</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label for="item-opening-qty">Opening Quantity</label>
                    <input type="number" id="item-opening-qty" class="form-control" placeholder="0" min="0">
                </div>
                <div class="form-group">
                    <label for="item-opening-rate">Standard/Opening Valuation Rate (INR)</label>
                    <input type="number" id="item-opening-rate" class="form-control" placeholder="0.00" min="0" step="0.01">
                </div>
            </div>
            <div class="form-actions">
                <button type="button" class="btn btn-secondary" onclick="goBack()">Cancel (Esc)</button>
                <button type="submit" class="btn btn-primary">Save Item (Ctrl+A)</button>
            </div>
        </form>
    `;

    mainContent.appendChild(container);
}

window.saveItem = function (event) {
    if (event) event.preventDefault();

    const nameEl = document.getElementById("item-name");
    if (!nameEl) return;

    const name = nameEl.value.trim();
    const uom = document.getElementById("item-uom").value;
    const gstRate = parseInt(document.getElementById("item-gst").value) || 0;
    const qty = parseInt(document.getElementById("item-opening-qty").value) || 0;
    const rate = parseFloat(document.getElementById("item-opening-rate").value) || 0;

    if (!name) return;

    const newItem = {
        id: Date.now(),
        name,
        uom,
        gstRate,
        qty,
        rate
    };

    if (!state.items[state.currentCompanyId]) {
        state.items[state.currentCompanyId] = [];
    }
    state.items[state.currentCompanyId].push(newItem);
    saveStateToLocal();

    alert(`Stock Item "${name}" successfully created!`);
    navigateTo("gateway");
};

// Voucher Entry Screen (Sales & Purchase)
function renderVoucherEntry() {
    const isSales = state.selectedVoucherType === "Sales";
    const ledgers = getActiveLedgers().filter(l =>
        isSales ? l.group === "Sundry Debtors" : l.group === "Sundry Creditors"
    );
    const itemsList = getActiveItems();

    const container = document.createElement("div");
    container.className = "voucher-form-container";

    // Auto voucher index
    const count = getActiveVouchers().filter(v => v.type === state.selectedVoucherType).length + 1;
    const voucherPrefix = isSales ? "SAL" : "PUR";
    const voucherNo = `${voucherPrefix}-${count}`;

    container.innerHTML = `
        <div class="screen-header">
            <h2 class="screen-title" style="color:${isSales ? 'var(--primary)' : 'var(--secondary)'};">
                Accounting Voucher: ${state.selectedVoucherType} (No. ${voucherNo})
            </h2>
            <div class="action-row">
                <button class="btn btn-secondary" onclick="toggleVoucherType()" style="font-size:0.8rem; padding:6px 12px;">
                    Switch to ${isSales ? 'Purchase (F9)' : 'Sales (F8)'}
                </button>
            </div>
        </div>
        
        <div class="voucher-meta-row">
            <div class="form-group" style="margin-bottom:0;">
                <label>Party A/c Name (Select/Search) *</label>
                <div class="autocomplete-container">
                    <input type="text" id="voucher-party" class="form-control" placeholder="Type or Select Party..." required autocomplete="off">
                    <div class="autocomplete-dropdown" id="party-dropdown"></div>
                </div>
            </div>
            <div class="form-group" style="margin-bottom:0;">
                <label>Voucher Date</label>
                <input type="date" id="voucher-date" class="form-control" value="${new Date().toISOString().split('T')[0]}">
            </div>
        </div>
        
        <div class="voucher-table-container">
            <table class="voucher-table" id="voucher-items-table">
                <thead>
                    <tr>
                        <th style="width:40%;">Name of Item</th>
                        <th style="width:15%;">Quantity</th>
                        <th style="width:15%;">Rate (₹)</th>
                        <th style="width:10%;">GST %</th>
                        <th style="width:20%; text-align:right;">Amount (₹)</th>
                    </tr>
                </thead>
                <tbody id="voucher-item-rows">
                    <!-- Dynamic row entries -->
                </tbody>
            </table>
        </div>
        
        <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" class="btn btn-secondary" onclick="addVoucherItemRow()" style="font-size:0.8rem; padding:6px 12px;">
                + Add Item Line
            </button>
        </div>
        
        <div class="voucher-summary-section">
            <div class="voucher-narration">
                <label style="font-size:0.8rem; color:var(--text-secondary)">Narration</label>
                <textarea id="voucher-narration-input" class="form-control" rows="2" style="resize:none;" placeholder="Enter narration details..."></textarea>
            </div>
            
            <div class="voucher-totals">
                <div class="summary-row">
                    <span>Taxable Subtotal:</span>
                    <span id="taxable-subtotal">₹ 0.00</span>
                </div>
                <div class="summary-row">
                    <span id="cgst-label">CGST:</span>
                    <span id="cgst-value">₹ 0.00</span>
                </div>
                <div class="summary-row">
                    <span id="sgst-label">SGST:</span>
                    <span id="sgst-value">₹ 0.00</span>
                </div>
                <div class="summary-row">
                    <span id="igst-label">IGST:</span>
                    <span id="igst-value">₹ 0.00</span>
                </div>
                <div class="summary-row grand-total">
                    <span>Total Amount:</span>
                    <span id="grand-total-value">₹ 0.00</span>
                </div>
            </div>
        </div>
        
        <div class="form-actions" style="margin-top:0;">
            <button class="btn btn-secondary" onclick="goBack()">Cancel (Esc)</button>
            <button class="btn btn-primary" onclick="saveVoucherEntry('${voucherNo}')">Accept & Save (Ctrl+A)</button>
        </div>
    `;

    mainContent.appendChild(container);

    // Auto-complete setup for party ledger name
    const partyInput = document.getElementById("voucher-party");
    const partyDropdown = document.getElementById("party-dropdown");

    partyInput.addEventListener("focus", () => showDropdown(partyInput, partyDropdown, ledgers));
    partyInput.addEventListener("input", () => filterDropdown(partyInput, partyDropdown, ledgers));

    // Add first empty item row
    addVoucherItemRow();
}

window.toggleVoucherType = function () {
    state.selectedVoucherType = state.selectedVoucherType === "Sales" ? "Purchase" : "Sales";
    renderScreen();
};

function showDropdown(input, dropdown, list) {
    dropdown.innerHTML = "";
    if (list.length === 0) {
        dropdown.innerHTML = `<div class="autocomplete-item" style="color:var(--text-muted)">No matching ledgers found.</div>`;
    } else {
        list.forEach(item => {
            const row = document.createElement("div");
            row.className = "autocomplete-item";
            row.innerHTML = `<span>${item.name}</span><span style="font-size:0.75rem; color:var(--text-muted);">${item.gstNo ? 'GSTIN' : 'Regular'}</span>`;
            row.addEventListener("click", () => {
                input.value = item.name;
                dropdown.classList.remove("active");
                calculateVoucherTotals();
            });
            dropdown.appendChild(row);
        });
    }
    dropdown.classList.add("active");
}

function filterDropdown(input, dropdown, list) {
    const val = input.value.toLowerCase();
    const filtered = list.filter(item => item.name.toLowerCase().includes(val));
    showDropdown(input, dropdown, filtered);
}

let itemRowCounter = 0;
window.addVoucherItemRow = function () {
    const tbody = document.getElementById("voucher-item-rows");
    if (!tbody) return;
    const rowId = `item-row-${itemRowCounter++}`;

    const tr = document.createElement("tr");
    tr.id = rowId;

    const items = getActiveItems();

    tr.innerHTML = `
        <td>
            <div class="autocomplete-container">
                <input type="text" class="form-control item-select" placeholder="Select stock item..." autocomplete="off">
                <div class="autocomplete-dropdown item-drop"></div>
            </div>
        </td>
        <td>
            <input type="number" class="form-control row-qty" value="0" min="0" style="text-align:right;">
        </td>
        <td>
            <input type="number" class="form-control row-rate" value="0" min="0" step="0.01" style="text-align:right;">
        </td>
        <td>
            <input type="text" class="form-control row-gst" value="18%" readonly style="text-align:center; color:var(--text-secondary);">
        </td>
        <td class="row-amount" style="text-align:right; font-weight:600; padding-right:15px; padding-top:16px;">
            ₹ 0.00
        </td>
    `;

    tbody.appendChild(tr);

    const itemInput = tr.querySelector(".item-select");
    const itemDrop = tr.querySelector(".item-drop");
    const qtyInput = tr.querySelector(".row-qty");
    const rateInput = tr.querySelector(".row-rate");

    itemInput.addEventListener("focus", () => showItemDropdown(itemInput, itemDrop, items, tr));
    itemInput.addEventListener("input", () => filterItemDropdown(itemInput, itemDrop, items, tr));

    qtyInput.addEventListener("input", () => handleRowValueChange(tr));
    rateInput.addEventListener("input", () => handleRowValueChange(tr));
};

function showItemDropdown(input, dropdown, list, tr) {
    dropdown.innerHTML = "";
    if (list.length === 0) {
        dropdown.innerHTML = `<div class="autocomplete-item" style="color:var(--text-muted)">No stock items created yet.</div>`;
    } else {
        list.forEach(item => {
            const row = document.createElement("div");
            row.className = "autocomplete-item";
            row.innerHTML = `<span>${item.name}</span><span style="font-size:0.75rem; color:var(--text-muted);">Stock: ${item.qty} ${item.uom}</span>`;
            row.addEventListener("click", () => {
                input.value = item.name;
                tr.dataset.gstRate = item.gstRate;
                tr.querySelector(".row-gst").value = `${item.gstRate}%`;
                tr.querySelector(".row-rate").value = item.rate;
                dropdown.classList.remove("active");
                handleRowValueChange(tr);
            });
            dropdown.appendChild(row);
        });
    }
    dropdown.classList.add("active");
}

function filterItemDropdown(input, dropdown, list, tr) {
    const val = input.value.toLowerCase();
    const filtered = list.filter(item => item.name.toLowerCase().includes(val));
    showItemDropdown(input, dropdown, filtered, tr);
}

function handleRowValueChange(tr) {
    const qty = parseFloat(tr.querySelector(".row-qty").value) || 0;
    const rate = parseFloat(tr.querySelector(".row-rate").value) || 0;
    const amt = qty * rate;
    tr.querySelector(".row-amount").innerText = `₹ ${formatCurrency(amt)}`;
    calculateVoucherTotals();
}

function calculateVoucherTotals() {
    const rows = document.querySelectorAll("#voucher-item-rows tr");
    const activeCompany = getActiveCompany();
    const partyInput = document.getElementById("voucher-party");
    if (!partyInput) return;

    const partyName = partyInput.value;
    const partyObj = getActiveLedgers().find(l => l.name === partyName);

    let subtotal = 0;
    let cgstTotal = 0;
    let sgstTotal = 0;
    let igstTotal = 0;

    let isInterstate = false;
    if (partyObj && partyObj.gstNo && partyObj.gstNo.substring(0, 2) !== activeCompany.gstNo.substring(0, 2)) {
        isInterstate = true;
    }

    rows.forEach(row => {
        const qtyEl = row.querySelector(".row-qty");
        if (!qtyEl) return;
        const qty = parseFloat(qtyEl.value) || 0;
        const rate = parseFloat(row.querySelector(".row-rate").value) || 0;
        const amt = qty * rate;

        if (amt > 0) {
            subtotal += amt;
            const gstRate = parseFloat(row.dataset.gstRate) || 0;
            const tax = amt * (gstRate / 100);

            if (isInterstate) {
                igstTotal += tax;
            } else {
                cgstTotal += tax / 2;
                sgstTotal += tax / 2;
            }
        }
    });

    document.getElementById("taxable-subtotal").innerText = `₹ ${formatCurrency(subtotal)}`;
    document.getElementById("cgst-value").innerText = `₹ ${formatCurrency(cgstTotal)}`;
    document.getElementById("sgst-value").innerText = `₹ ${formatCurrency(sgstTotal)}`;
    document.getElementById("igst-value").innerText = `₹ ${formatCurrency(igstTotal)}`;

    const grandTotal = subtotal + cgstTotal + sgstTotal + igstTotal;
    document.getElementById("grand-total-value").innerText = `₹ ${formatCurrency(grandTotal)}`;
}

window.saveVoucherEntry = function (vNo) {
    const partyName = document.getElementById("voucher-party").value.trim();
    const vDate = document.getElementById("voucher-date").value;
    const narration = document.getElementById("voucher-narration-input").value.trim();

    if (!partyName) {
        alert("Please select a Party Ledger Name.");
        return;
    }

    const rows = document.querySelectorAll("#voucher-item-rows tr");
    const voucherItems = [];

    let subtotal = 0;
    let totalTax = 0;

    const activeLedgers = getActiveLedgers();
    const activeItems = getActiveItems();

    rows.forEach(row => {
        const itemInput = row.querySelector(".item-select");
        if (!itemInput) return;
        const itemName = itemInput.value.trim();
        const qty = parseFloat(row.querySelector(".row-qty").value) || 0;
        const rate = parseFloat(row.querySelector(".row-rate").value) || 0;
        const gstRate = parseFloat(row.dataset.gstRate) || 0;

        if (itemName && qty > 0 && rate > 0) {
            const amount = qty * rate;
            const taxAmount = amount * (gstRate / 100);

            subtotal += amount;
            totalTax += taxAmount;

            voucherItems.push({
                itemName,
                qty,
                rate,
                amount,
                gstRate,
                taxAmount
            });

            // Adjust stock
            const stockItem = activeItems.find(item => item.name === itemName);
            if (stockItem) {
                if (state.selectedVoucherType === "Sales") {
                    stockItem.qty -= qty;
                } else {
                    stockItem.qty += qty;
                    stockItem.rate = rate;
                }
            }
        }
    });

    if (voucherItems.length === 0) {
        alert("Please add at least one valid inventory item with quantity and rate.");
        return;
    }

    const partyObj = activeLedgers.find(l => l.name === partyName);
    let cgst = 0, sgst = 0, igst = 0;
    const activeCompany = getActiveCompany();

    let isInterstate = false;
    if (partyObj && partyObj.gstNo && partyObj.gstNo.substring(0, 2) !== activeCompany.gstNo.substring(0, 2)) {
        isInterstate = true;
    }

    if (isInterstate) {
        igst = totalTax;
    } else {
        cgst = totalTax / 2;
        sgst = totalTax / 2;
    }

    const grandTotal = subtotal + totalTax;

    if (partyObj) {
        partyObj.balance += grandTotal; // Update debtor/creditor balance
    }

    const newVoucher = {
        voucherNo: vNo,
        date: vDate,
        type: state.selectedVoucherType,
        partyLedgerName: partyName,
        items: voucherItems,
        cgst,
        sgst,
        igst,
        narration,
        total: grandTotal
    };

    if (!state.vouchers[state.currentCompanyId]) {
        state.vouchers[state.currentCompanyId] = [];
    }
    state.vouchers[state.currentCompanyId].push(newVoucher);
    saveStateToLocal();

    alert(`${state.selectedVoucherType} Voucher ${vNo} saved successfully!`);
    navigateTo("gateway");
};

// Day Book Report Screen
function renderDayBook() {
    const vouchers = getActiveVouchers();

    const container = document.createElement("div");
    container.className = "report-container";

    let rowsHtml = "";
    if (vouchers.length === 0) {
        rowsHtml = `<tr><td colspan="6" style="text-align:center; color:var(--text-muted)">No vouchers recorded yet.</td></tr>`;
    } else {
        vouchers.forEach((v, index) => {
            rowsHtml += `
                <tr onclick="viewInvoiceDetails(${index})">
                    <td>${v.date}</td>
                    <td style="font-weight:600; color:${v.type === 'Sales' ? 'var(--primary)' : 'var(--secondary)'}">${v.type}</td>
                    <td>${v.voucherNo}</td>
                    <td>${v.partyLedgerName}</td>
                    <td class="number-col" style="font-weight:600;">₹ ${formatCurrency(v.total)}</td>
                </tr>
            `;
        });
    }

    container.innerHTML = `
        <div class="screen-header">
            <h2 class="screen-title" style="color:var(--primary)">Day Book</h2>
            <div style="font-size:0.85rem; color:var(--text-secondary)">Period: ${getActiveCompany().currentPeriod}</div>
        </div>
        <div class="help-card" style="margin-bottom: 15px;">
            <div class="help-icon">ℹ</div>
            <div class="help-text">Click on any transaction row below to open the **Printable GST Invoice** layout view.</div>
        </div>
        <div class="report-table-wrapper">
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Date</th>
                        <th>Voucher Type</th>
                        <th>Voucher No</th>
                        <th>Particulars (Party)</th>
                        <th class="number-col">Grand Total Amount</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                </tbody>
            </table>
        </div>
        <div class="form-actions" style="margin-top:20px;">
            <button class="btn btn-secondary" onclick="goBack()">Back to Gateway (Esc)</button>
        </div>
    `;

    mainContent.appendChild(container);
}

// Open Invoice View
let activeViewingInvoiceIndex = null;
window.viewInvoiceDetails = function (index) {
    activeViewingInvoiceIndex = index;
    navigateTo("view-invoice");
};

function renderInvoiceDetail() {
    const vouchers = getActiveVouchers();
    const v = vouchers[activeViewingInvoiceIndex];
    if (!v) {
        goBack();
        return;
    }

    const company = getActiveCompany();
    const party = getActiveLedgers().find(l => l.name === v.partyLedgerName) || {};

    const container = document.createElement("div");
    container.className = "report-container";

    let tableRows = "";
    v.items.forEach((item, idx) => {
        tableRows += `
            <tr>
                <td>${idx + 1}</td>
                <td>${item.itemName}</td>
                <td>${item.qty}</td>
                <td>₹ ${formatCurrency(item.rate)}</td>
                <td>${item.gstRate}%</td>
                <td style="text-align:right;">₹ ${formatCurrency(item.amount)}</td>
            </tr>
        `;
    });

    container.innerHTML = `
        <div class="screen-header">
            <h2 class="screen-title" style="color:var(--primary)">Invoice Preview</h2>
            <div class="action-row">
                <button class="btn btn-primary" onclick="window.print()">Print Invoice (Ctrl+P)</button>
                <button class="btn btn-secondary" onclick="navigateTo('day-book')">Back to Day Book (Esc)</button>
            </div>
        </div>
        
        <div class="invoice-print-container">
            <div class="invoice-header">
                <div>
                    <h2 style="margin:0 0 5px 0;">${company.name}</h2>
                    <p style="margin:0; font-size:0.85rem; color:#4B5563;">State: ${company.state} | GSTIN: ${company.gstNo}</p>
                </div>
                <div style="text-align:right;">
                    <h3 style="margin:0 0 5px 0; color:#10B981;">TAX INVOICE</h3>
                    <p style="margin:0; font-size:0.85rem;">Invoice No: <strong>${v.voucherNo}</strong></p>
                    <p style="margin:0; font-size:0.85rem;">Date: ${v.date}</p>
                </div>
            </div>
            
            <div class="invoice-party-details">
                <div>
                    <strong style="font-size:0.85rem; text-transform:uppercase; color:#6B7280;">Billed To (Recipient):</strong>
                    <h4 style="margin:5px 0 2px 0;">${v.partyLedgerName}</h4>
                    <p style="margin:0; font-size:0.85rem;">Address: ${party.address || 'N/A'}</p>
                    <p style="margin:0; font-size:0.85rem;">GSTIN: ${party.gstNo || 'Unregistered'}</p>
                </div>
                <div style="text-align:right;">
                    <strong style="font-size:0.85rem; text-transform:uppercase; color:#6B7280;">Transportation details:</strong>
                    <p style="margin:5px 0 0 0; font-size:0.85rem;">Reverse Charge: No</p>
                    <p style="margin:0; font-size:0.85rem;">Supply State: ${party.address ? party.address.split(',').pop().trim() : company.state}</p>
                </div>
            </div>
            
            <table class="invoice-table">
                <thead>
                    <tr>
                        <th style="width:8%;">Sl No.</th>
                        <th>Description of Goods</th>
                        <th style="width:12%;">Qty</th>
                        <th style="width:18%;">Rate</th>
                        <th style="width:10%;">GST</th>
                        <th style="width:20%; text-align:right;">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    ${tableRows}
                </tbody>
            </table>
            
            <div class="invoice-totals-box">
                <div class="invoice-total-row">
                    <span>Taxable Value:</span>
                    <span>₹ ${formatCurrency(v.total - (v.cgst + v.sgst + v.igst))}</span>
                </div>
                ${v.cgst > 0 ? `
                <div class="invoice-total-row">
                    <span>CGST Amount:</span>
                    <span>₹ ${formatCurrency(v.cgst)}</span>
                </div>
                <div class="invoice-total-row">
                    <span>SGST Amount:</span>
                    <span>₹ ${formatCurrency(v.sgst)}</span>
                </div>
                ` : ''}
                ${v.igst > 0 ? `
                <div class="invoice-total-row">
                    <span>IGST Amount:</span>
                    <span>₹ ${formatCurrency(v.igst)}</span>
                </div>
                ` : ''}
                <div class="invoice-total-row" style="font-weight:700; border-top:1px solid #000000; padding-top:6px; margin-top:2px;">
                    <span>Total Invoice:</span>
                    <span>₹ ${formatCurrency(v.total)}</span>
                </div>
            </div>
            
            <div style="margin-top:40px; border-top:1px dashed #D1D5DB; padding-top:15px; font-size:0.75rem; color:#6B7280;">
                <p style="margin:0;">Declaration: We declare that this invoice shows the actual price of the goods described and that all particulars are true and correct.</p>
            </div>
        </div>
    `;

    mainContent.appendChild(container);
}

// Stock Summary Report Screen
function renderStockSummary() {
    const items = getActiveItems();
    const container = document.createElement("div");
    container.className = "report-container";

    let rowsHtml = "";
    let totalStockValue = 0;

    if (items.length === 0) {
        rowsHtml = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted)">No stock items in inventory.</td></tr>`;
    } else {
        items.forEach(item => {
            const value = item.qty * item.rate;
            totalStockValue += value;
            rowsHtml += `
                <tr>
                    <td style="font-weight:600;">${item.name}</td>
                    <td>${item.uom}</td>
                    <td class="number-col">${item.qty}</td>
                    <td class="number-col">₹ ${formatCurrency(item.rate)}</td>
                    <td class="number-col" style="font-weight:600;">₹ ${formatCurrency(value)}</td>
                </tr>
            `;
        });
    }

    container.innerHTML = `
        <div class="screen-header">
            <h2 class="screen-title" style="color:var(--primary)">Stock Summary (Inventory Status)</h2>
            <div style="font-size:0.85rem; color:var(--text-secondary)">Real-time Valuation</div>
        </div>
        <div class="report-table-wrapper">
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Item Description</th>
                        <th>Unit</th>
                        <th class="number-col">Available Qty</th>
                        <th class="number-col">Valuation Rate</th>
                        <th class="number-col">Closing Value</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                    <tr style="border-top:2px solid var(--border-color); font-weight:700;">
                        <td colspan="4" style="text-align:right;">Grand Valuation Total:</td>
                        <td class="number-col" style="color:var(--primary)">₹ ${formatCurrency(totalStockValue)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="form-actions" style="margin-top:20px;">
            <button class="btn btn-secondary" onclick="goBack()">Back to Gateway (Esc)</button>
        </div>
    `;

    mainContent.appendChild(container);
}

// Trial Balance Sheet Report Screen
function renderTrialBalance() {
    const ledgers = getActiveLedgers();
    const container = document.createElement("div");
    container.className = "report-container";

    let rowsHtml = "";
    let drTotal = 0;
    let crTotal = 0;

    ledgers.forEach(led => {
        if (led.balance > 0) {
            const isDr = led.balanceType === "Dr";
            if (isDr) drTotal += led.balance;
            else crTotal += led.balance;

            rowsHtml += `
                <tr>
                    <td style="font-weight:600;">${led.name}</td>
                    <td style="color:var(--text-muted); font-size:0.8rem;">${led.group}</td>
                    <td class="number-col text-debit">${isDr ? '₹ ' + formatCurrency(led.balance) : ''}</td>
                    <td class="number-col text-credit">${!isDr ? '₹ ' + formatCurrency(led.balance) : ''}</td>
                </tr>
            `;
        }
    });

    if (drTotal === 0 && crTotal === 0) {
        rowsHtml = `<tr><td colspan="4" style="text-align:center; color:var(--text-muted)">No ledger balances. Register vouchers first.</td></tr>`;
    }

    container.innerHTML = `
        <div class="screen-header">
            <h2 class="screen-title" style="color:var(--primary)">Trial Balance Statement</h2>
            <div style="font-size:0.85rem; color:var(--text-secondary)">Date: ${state.currentDate}</div>
        </div>
        <div class="report-table-wrapper">
            <table class="report-table">
                <thead>
                    <tr>
                        <th>Particulars (Ledger Account)</th>
                        <th>Account Group</th>
                        <th class="number-col">Debit Amount</th>
                        <th class="number-col">Credit Amount</th>
                    </tr>
                </thead>
                <tbody>
                    ${rowsHtml}
                    <tr style="border-top:2px solid var(--border-color); font-weight:700;">
                        <td colspan="2" style="text-align:right;">Grand Totals:</td>
                        <td class="number-col text-debit">₹ ${formatCurrency(drTotal)}</td>
                        <td class="number-col text-credit">₹ ${formatCurrency(crTotal)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div class="form-actions" style="margin-top:20px;">
            <button class="btn btn-secondary" onclick="goBack()">Back to Gateway (Esc)</button>
        </div>
    `;

    mainContent.appendChild(container);
}

// Graphics Analytics Dashboard (Alt + G)
function renderChartsDashboard() {
    const vouchers = getActiveVouchers();

    let totalSales = 0;
    let totalPurchases = 0;

    vouchers.forEach(v => {
        if (v.type === "Sales") totalSales += v.total;
        else totalPurchases += v.total;
    });

    const maxVal = Math.max(totalSales, totalPurchases, 10000);
    const salesHeight = Math.max((totalSales / maxVal) * 140, 15);
    const purchaseHeight = Math.max((totalPurchases / maxVal) * 140, 15);

    const items = getActiveItems();
    let stockListHtml = "";
    items.slice(0, 5).forEach(item => {
        stockListHtml += `
            <div style="margin-bottom:8px;">
                <div style="display:flex; justify-content:space-between; font-size:0.85rem;">
                    <span>${item.name}</span>
                    <strong>${item.qty} ${item.uom}</strong>
                </div>
                <div style="background:var(--border-color); height:6px; border-radius:3px; overflow:hidden; margin-top:4px;">
                    <div style="background:var(--secondary); height:100%; width:${Math.min((item.qty / 300) * 100, 100)}%;"></div>
                </div>
            </div>
        `;
    });

    const container = document.createElement("div");
    container.className = "report-container";

    container.innerHTML = `
        <div class="screen-header">
            <h2 class="screen-title" style="color:var(--primary)">Graphics Analytics Dashboard</h2>
            <div style="font-size:0.85rem; color:var(--text-secondary)">Press Esc to Close</div>
        </div>
        
        <div class="charts-grid">
            <!-- Sales vs Purchase Bar Chart -->
            <div class="chart-card">
                <div class="panel-title">Trade Volume comparison (INR)</div>
                <div class="chart-bar-container">
                    <div class="chart-bar-group">
                        <div style="font-size:0.7rem; color:var(--primary);">₹${Math.round(totalSales)}</div>
                        <div class="chart-bar sales" style="height: ${salesHeight}px;"></div>
                        <span class="chart-bar-label">Sales</span>
                    </div>
                    <div class="chart-bar-group">
                        <div style="font-size:0.7rem; color:var(--secondary);">₹${Math.round(totalPurchases)}</div>
                        <div class="chart-bar" style="height: ${purchaseHeight}px;"></div>
                        <span class="chart-bar-label">Purchases</span>
                    </div>
                </div>
                <div style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">
                    Net Profit/Loss indicator: 
                    <strong style="color:${totalSales >= totalPurchases ? 'var(--primary)' : 'var(--danger)'}">
                        ₹ ${formatCurrency(totalSales - totalPurchases)} ${totalSales >= totalPurchases ? '(Surplus)' : '(Deficit)'}
                    </strong>
                </div>
            </div>
            
            <!-- Stock Level Analytics -->
            <div class="chart-card">
                <div class="panel-title">Active Inventory levels</div>
                <div style="display:flex; flex-direction:column; gap:10px; margin-top:10px;">
                    ${stockListHtml || '<div style="color:var(--text-muted); font-size:0.85rem;">No stock items recorded.</div>'}
                </div>
            </div>
        </div>
        
        <div class="form-actions" style="margin-top:20px;">
            <button class="btn btn-secondary" onclick="goBack()">Close Analytics (Esc)</button>
        </div>
    `;

    mainContent.appendChild(container);
}

// Command Palette Overlay (Ctrl + K)
function toggleCommandPalette() {
    state.showCmdPalette = !state.showCmdPalette;

    let paletteEl = document.getElementById("command-palette-backdrop");
    if (!state.showCmdPalette) {
        if (paletteEl) paletteEl.remove();
        return;
    }

    if (paletteEl) paletteEl.remove();

    paletteEl = document.createElement("div");
    paletteEl.className = "cmd-palette-backdrop";
    paletteEl.id = "command-palette-backdrop";

    paletteEl.innerHTML = `
        <div class="cmd-palette-box">
            <div class="cmd-palette-input-wrapper">
                <input type="text" class="cmd-palette-input" id="cmd-input" placeholder="Type a command or ledger name... (e.g. Day Book, Trial Balance)" autofocus autocomplete="off">
                <span style="font-size:0.75rem; color:var(--text-muted); border:1px solid var(--border-color); padding:2px 6px; border-radius:4px;">ESC to Close</span>
            </div>
            <div class="cmd-palette-results" id="cmd-results">
                <!-- Search results -->
            </div>
        </div>
    `;

    document.body.appendChild(paletteEl);

    const input = document.getElementById("cmd-input");
    input.focus();

    input.addEventListener("input", (e) => {
        state.cmdPaletteQuery = e.target.value;
        state.cmdPaletteSelectedIndex = 0;
        renderCmdResults();
    });

    input.addEventListener("keydown", (e) => {
        const results = getCmdFilteredResults();
        if (e.key === "ArrowDown") {
            e.preventDefault();
            state.cmdPaletteSelectedIndex = (state.cmdPaletteSelectedIndex + 1) % results.length;
            renderCmdResults();
        } else if (e.key === "ArrowUp") {
            e.preventDefault();
            state.cmdPaletteSelectedIndex = (state.cmdPaletteSelectedIndex - 1 + results.length) % results.length;
            renderCmdResults();
        } else if (e.key === "Enter") {
            e.preventDefault();
            if (results[state.cmdPaletteSelectedIndex]) {
                triggerCmdAction(results[state.cmdPaletteSelectedIndex]);
            }
        }
    });

    renderCmdResults();
}

function getCmdFilteredResults() {
    const query = state.cmdPaletteQuery.toLowerCase();

    // Core routes
    const staticCommands = [
        { title: "Gateway Dashboard", action: "screen:gateway", category: "Navigation" },
        { title: "Select Company", action: "screen:select-company", category: "Company" },
        { title: "Create Ledger Master", action: "screen:create-ledger", category: "Masters" },
        { title: "Create Stock Item Master", action: "screen:create-item", category: "Masters" },
        { title: "Sales Voucher Entry", action: "voucher:sales", category: "Transactions" },
        { title: "Purchase Voucher Entry", action: "voucher:purchase", category: "Transactions" },
        { title: "Day Book Reports", action: "screen:day-book", category: "Reports" },
        { title: "Stock Summary Statements", action: "screen:stock-summary", category: "Reports" },
        { title: "Trial Balance sheet", action: "screen:trial-balance", category: "Reports" },
        { title: "Visual Analytics Charts Dashboard", action: "screen:charts-dashboard", category: "Analytics" }
    ];

    // Add custom ledgers to searchable commands
    const ledgers = getActiveLedgers();
    ledgers.forEach(l => {
        staticCommands.push({
            title: `Ledger: ${l.name}`,
            action: `ledger:${l.id}`,
            category: l.group
        });
    });

    // Add stock items
    const items = getActiveItems();
    items.forEach(i => {
        staticCommands.push({
            title: `Stock Item: ${i.name}`,
            action: `item:${i.id}`,
            category: "Inventory"
        });
    });

    if (!query) return staticCommands;
    return staticCommands.filter(c => c.title.toLowerCase().includes(query) || c.category.toLowerCase().includes(query));
}

function renderCmdResults() {
    const listEl = document.getElementById("cmd-results");
    if (!listEl) return;
    listEl.innerHTML = "";

    const results = getCmdFilteredResults();
    if (results.length === 0) {
        listEl.innerHTML = `<div style="padding:15px; text-align:center; color:var(--text-secondary)">No command matches found.</div>`;
        return;
    }

    results.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = `cmd-palette-result-item ${index === state.cmdPaletteSelectedIndex ? 'selected' : ''}`;
        row.innerHTML = `
            <span class="result-title">${item.title}</span>
            <span class="result-category">${item.category}</span>
        `;
        row.addEventListener("click", () => triggerCmdAction(item));
        listEl.appendChild(row);
    });
}

function triggerCmdAction(item) {
    toggleCommandPalette(); // Close palette

    if (item.action.startsWith("screen:")) {
        navigateTo(item.action.split(":")[1]);
    } else if (item.action.startsWith("voucher:")) {
        state.selectedVoucherType = item.action.split(":")[1] === "sales" ? "Sales" : "Purchase";
        navigateTo("voucher-entry");
    } else if (item.action.startsWith("ledger:")) {
        navigateTo("trial-balance"); // Go to report containing ledgers
    } else if (item.action.startsWith("item:")) {
        navigateTo("stock-summary"); // Go to inventory summary
    }
}

// Global Keyboard Handler (The core Tally feel)
function setupGlobalEvents() {
    document.addEventListener("keydown", (e) => {
        // Handle ESC
        if (e.key === "Escape") {
            if (state.showCmdPalette) {
                e.preventDefault();
                toggleCommandPalette();
                return;
            }
            e.preventDefault();
            goBack();
            return;
        }

        // Command Palette Ctrl + K
        if (e.ctrlKey && e.key.toLowerCase() === "k") {
            e.preventDefault();
            toggleCommandPalette();
            return;
        }

        // Do not handle hotkeys when typing in search / forms (unless Alt key is pressed)
        if (document.activeElement.tagName === "INPUT" || document.activeElement.tagName === "TEXTAREA") {
            if (!e.altKey && !e.ctrlKey) return;
        }

        // F-Keys
        if (e.key === "F1") {
            e.preventDefault();
            navigateTo("select-company");
            return;
        }
        if (e.key === "F8") {
            e.preventDefault();
            state.selectedVoucherType = "Sales";
            navigateTo("voucher-entry");
            return;
        }
        if (e.key === "F9") {
            e.preventDefault();
            state.selectedVoucherType = "Purchase";
            navigateTo("voucher-entry");
            return;
        }

        // Alt Shortcuts
        if (e.altKey && e.key.toLowerCase() === "g") {
            e.preventDefault();
            navigateTo("charts-dashboard");
            return;
        }
        if (e.altKey && e.key.toLowerCase() === "c") {
            e.preventDefault();
            navigateTo("create-ledger");
            return;
        }
        if (e.altKey && e.key.toLowerCase() === "i") {
            e.preventDefault();
            navigateTo("create-item");
            return;
        }

        // Save form with Ctrl + A
        if (e.ctrlKey && e.key.toLowerCase() === "a") {
            e.preventDefault();
            if (state.currentScreen === "create-ledger") {
                saveLedger();
            } else if (state.currentScreen === "create-item") {
                saveItem();
            } else if (state.currentScreen === "voucher-entry") {
                const saveBtn = document.querySelector('.voucher-form-container .btn-primary');
                if (saveBtn) saveBtn.click();
            }
            return;
        }

        // Handle screen specific keyboard actions
        if (state.currentScreen === "gateway") {
            handleGatewayKeys(e);
        } else if (state.currentScreen === "select-company") {
            handleSelectCompanyKeys(e);
        }
    });
}

function handleGatewayKeys(e) {
    const list = menuStructures.gateway;

    if (e.key === "ArrowDown") {
        e.preventDefault();
        state.activeMenuIndex = (state.activeMenuIndex + 1) % list.length;
        renderScreen();
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.activeMenuIndex = (state.activeMenuIndex - 1 + list.length) % list.length;
        renderScreen();
    } else if (e.key === "Enter") {
        e.preventDefault();
        triggerMenuAction(list[state.activeMenuIndex].action);
    } else {
        const key = e.key.toUpperCase();
        const matchIndex = list.findIndex(item => item.hotkey === key);
        if (matchIndex !== -1) {
            e.preventDefault();
            state.activeMenuIndex = matchIndex;
            triggerMenuAction(list[matchIndex].action);
        }
    }
}

function handleSelectCompanyKeys(e) {
    const list = state.companies;

    if (e.key === "ArrowDown") {
        e.preventDefault();
        state.activeMenuIndex = (state.activeMenuIndex + 1) % list.length;
        renderScreen();
    } else if (e.key === "ArrowUp") {
        e.preventDefault();
        state.activeMenuIndex = (state.activeMenuIndex - 1 + list.length) % list.length;
        renderScreen();
    } else if (e.key === "Enter") {
        e.preventDefault();
        state.currentCompanyId = list[state.activeMenuIndex].id;
        saveStateToLocal();
        updateHeader();
        goBack();
    }
}

// Start Application
window.onload = init;
