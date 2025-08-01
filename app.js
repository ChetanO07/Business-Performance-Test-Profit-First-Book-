// Application data
const appData = {
  masterTAPs: [
    {"range": "$0-$250K", "profit": 5, "ownersComp": 50, "tax": 15, "opex": 30},
    {"range": "$250K-$500K", "profit": 10, "ownersComp": 35, "tax": 15, "opex": 40},
    {"range": "$500K-$1M", "profit": 15, "ownersComp": 25, "tax": 15, "opex": 45},
    {"range": "$1M-$5M", "profit": 20, "ownersComp": 15, "tax": 15, "opex": 50},
    {"range": "$5M-$10M", "profit": 25, "ownersComp": 10, "tax": 15, "opex": 50},
    {"range": "$10M+", "profit": 30, "ownersComp": 5, "tax": 15, "opex": 50}
  ],
  industryVariations: {
    "contractors": {
      "name": "Contractors/Construction",
      "materialsSubs": 65,
      "note": "Real Revenue = Total Revenue - Materials & Subs",
      "taps": {"profit": 15, "ownersComp": 20, "tax": 15, "opex": 50}
    },
    "realEstate": {
      "name": "Real Estate Agents",
      "note": "Based on gross commission after brokerage split",
      "taps": {"profit": 5, "ownersComp": 50, "tax": 15, "opex": 30}
    },
    "restaurants": {
      "name": "Restaurants",
      "foodCosts": 30,
      "note": "Current Revenue = Total Revenue - Food Costs",
      "taps": {"profit": 15, "ownersComp": 20, "tax": 15, "opex": 50}
    },
    "ecommerce": {
      "name": "E-commerce",
      "inventoryCosts": 40,
      "note": "Real Revenue = Total Revenue - Inventory Costs",
      "taps": {"profit": 10, "ownersComp": 30, "tax": 15, "opex": 45}
    }
  },
  accounts: [
    {"name": "Profit", "description": "Set aside for business owner's reward and rainy day fund"},
    {"name": "Owner's Compensation", "description": "Fair salary for the business owner's work"},
    {"name": "Tax", "description": "Money set aside for tax obligations"},
    {"name": "Operating Expenses", "description": "All business operating costs"},
    {"name": "Materials & Subs", "description": "Direct costs for contractors (COGS)"}
  ],
  implementationSteps: [
    "Start with 1% profit allocation to build the habit",
    "Set up separate bank accounts for each category",
    "Allocate funds every 10th and 25th of the month",
    "Gradually increase percentages quarterly toward TAPs",
    "Take quarterly profit distributions",
    "Review and adjust percentages quarterly"
  ]
};

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
  console.log('DOM Content Loaded - Initializing app...');
  initializeApp();
});

function initializeApp() {
  populateStaticContent();
  setupNavigation();
  setupCalculators();
  loadSavedData();
  console.log('App initialization complete');
}

function setupNavigation() {
  console.log('Setting up navigation...');
  
  // Handle nav button clicks
  document.addEventListener('click', function(e) {
    // Navigation buttons
    if (e.target.classList.contains('nav-btn')) {
      e.preventDefault();
      const section = e.target.dataset.section;
      if (section) {
        console.log('Nav button clicked:', section);
        showSection(section);
      }
    }
    
    // Goto buttons  
    if (e.target.hasAttribute('data-goto')) {
      e.preventDefault();
      const section = e.target.dataset.goto;
      if (section) {
        console.log('Goto button clicked:', section);
        showSection(section);
      }
    }
  });
}

function setupCalculators() {
  console.log('Setting up calculators...');
  
  // Make calculator functions globally available
  window.calculateAssessment = calculateAssessment;
  window.calculateAllocation = calculateAllocation;
  window.calculateDistribution = calculateDistribution;
  window.updateProgress = updateProgress;
}

function showSection(sectionId) {
  console.log('Showing section:', sectionId);
  
  // Hide all sections
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    section.classList.remove('active');
  });
  
  // Remove active class from all nav buttons
  const navBtns = document.querySelectorAll('.nav-btn');
  navBtns.forEach(btn => {
    btn.classList.remove('active');
  });
  
  // Show target section
  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.add('active');
    console.log('Section shown:', sectionId);
  } else {
    console.error('Section not found:', sectionId);
    return;
  }
  
  // Activate nav button
  const activeBtn = document.querySelector(`[data-section="${sectionId}"]`);
  if (activeBtn) {
    activeBtn.classList.add('active');
  }
}

function populateStaticContent() {
  console.log('Populating static content...');
  
  // Populate TAPs table
  const tapsBody = document.getElementById('tapsTableBody');
  if (tapsBody) {
    tapsBody.innerHTML = '';
    appData.masterTAPs.forEach(tap => {
      const row = document.createElement('tr');
      row.innerHTML = `
        <td>${tap.range}</td>
        <td>${tap.profit}%</td>
        <td>${tap.ownersComp}%</td>
        <td>${tap.tax}%</td>
        <td>${tap.opex}%</td>
      `;
      tapsBody.appendChild(row);
    });
  }
  
  // Populate accounts list
  const accountsList = document.getElementById('accountsList');
  if (accountsList) {
    accountsList.innerHTML = '';
    appData.accounts.forEach(account => {
      const div = document.createElement('div');
      div.className = 'account-item';
      div.innerHTML = `
        <h4>${account.name}</h4>
        <p>${account.description}</p>
      `;
      accountsList.appendChild(div);
    });
  }
  
  // Populate implementation steps
  const stepsList = document.getElementById('implementationSteps');
  if (stepsList) {
    stepsList.innerHTML = '';
    appData.implementationSteps.forEach((step, index) => {
      const div = document.createElement('div');
      div.className = 'step-item';
      div.innerHTML = `
        <div class="step-number">${index + 1}</div>
        <div class="step-text">${step}</div>
      `;
      stepsList.appendChild(div);
    });
  }
  
  // Populate industry variations
  const variationsContainer = document.getElementById('industryVariations');
  if (variationsContainer) {
    variationsContainer.innerHTML = '';
    Object.values(appData.industryVariations).forEach(industry => {
      const div = document.createElement('div');
      div.className = 'industry-item';
      div.innerHTML = `
        <h4>${industry.name}</h4>
        <p>${industry.note}</p>
      `;
      variationsContainer.appendChild(div);
    });
  }
}

// Utility functions
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
}

function getTAPsForRevenue(revenue) {
  if (revenue <= 250000) return appData.masterTAPs[0];
  if (revenue <= 500000) return appData.masterTAPs[1];
  if (revenue <= 1000000) return appData.masterTAPs[2];
  if (revenue <= 5000000) return appData.masterTAPs[3];
  if (revenue <= 10000000) return appData.masterTAPs[4];
  return appData.masterTAPs[5];
}

function getIndustryTAPs(industry, revenue) {
  if (industry === 'general') {
    return getTAPsForRevenue(revenue);
  }
  
  const industryData = appData.industryVariations[industry];
  if (industryData && industryData.taps) {
    return industryData.taps;
  }
  
  return getTAPsForRevenue(revenue);
}

// Assessment Calculator
function calculateAssessment() {
  console.log('Calculating assessment...');
  
  const industry = document.getElementById('industry').value;
  const annualRevenue = parseFloat(document.getElementById('annualRevenue').value) || 0;
  const currentProfit = parseFloat(document.getElementById('currentProfit').value) || 0;
  const currentOwnersComp = parseFloat(document.getElementById('currentOwnersComp').value) || 0;
  const currentTax = parseFloat(document.getElementById('currentTax').value) || 0;
  const currentOpEx = parseFloat(document.getElementById('currentOpEx').value) || 0;

  if (annualRevenue === 0) {
    alert('Please enter your annual revenue');
    return;
  }

  // Calculate real revenue
  let realRevenue = annualRevenue;
  if (industry === 'contractors') {
    realRevenue = annualRevenue * (1 - appData.industryVariations.contractors.materialsSubs / 100);
  } else if (industry === 'restaurants') {
    realRevenue = annualRevenue * (1 - appData.industryVariations.restaurants.foodCosts / 100);
  } else if (industry === 'ecommerce') {
    realRevenue = annualRevenue * (1 - appData.industryVariations.ecommerce.inventoryCosts / 100);
  }

  const taps = getIndustryTAPs(industry, realRevenue);
  
  // Calculate percentages and targets
  const currentProfitPercent = (currentProfit / realRevenue) * 100;
  const currentOwnersCompPercent = (currentOwnersComp / realRevenue) * 100;
  const currentTaxPercent = (currentTax / realRevenue) * 100;
  const currentOpExPercent = (currentOpEx / realRevenue) * 100;

  const targetProfit = realRevenue * (taps.profit / 100);
  const targetOwnersComp = realRevenue * (taps.ownersComp / 100);
  const targetTax = realRevenue * (taps.tax / 100);
  const targetOpEx = realRevenue * (taps.opex / 100);

  const profitDelta = currentProfit - targetProfit;
  const ownersCompDelta = currentOwnersComp - targetOwnersComp;
  const taxDelta = currentTax - targetTax;
  const opExDelta = currentOpEx - targetOpEx;

  const results = [
    {
      account: 'Profit',
      actual: `${currentProfitPercent.toFixed(1)}%`,
      tap: `${taps.profit}%`,
      pf: formatCurrency(targetProfit),
      delta: formatCurrency(profitDelta),
      fix: profitDelta < 0 ? 'Increase' : 'Reduce',
      deltaClass: profitDelta < 0 ? 'negative' : 'positive'
    },
    {
      account: "Owner's Comp",
      actual: `${currentOwnersCompPercent.toFixed(1)}%`,
      tap: `${taps.ownersComp}%`,
      pf: formatCurrency(targetOwnersComp),
      delta: formatCurrency(ownersCompDelta),
      fix: ownersCompDelta < 0 ? 'Increase' : 'Reduce',
      deltaClass: ownersCompDelta < 0 ? 'negative' : 'positive'
    },
    {
      account: 'Tax',
      actual: `${currentTaxPercent.toFixed(1)}%`,
      tap: `${taps.tax}%`,
      pf: formatCurrency(targetTax),
      delta: formatCurrency(taxDelta),
      fix: taxDelta < 0 ? 'Increase' : 'Reduce',
      deltaClass: taxDelta < 0 ? 'negative' : 'positive'
    },
    {
      account: 'OpEx',
      actual: `${currentOpExPercent.toFixed(1)}%`,
      tap: `${taps.opex}%`,
      pf: formatCurrency(targetOpEx),
      delta: formatCurrency(opExDelta),
      fix: opExDelta < 0 ? 'Increase' : 'Reduce',
      deltaClass: opExDelta < 0 ? 'negative' : 'positive'
    }
  ];

  displayAssessmentResults(results);
  saveData('assessment', {industry, annualRevenue, currentProfit, currentOwnersComp, currentTax, currentOpEx});
}

function displayAssessmentResults(results) {
  const resultsDiv = document.getElementById('assessmentResults');
  const tableBody = document.getElementById('assessmentTableBody');
  
  if (!resultsDiv || !tableBody) return;
  
  tableBody.innerHTML = '';
  results.forEach(result => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td><strong>${result.account}</strong></td>
      <td>${result.actual}</td>
      <td>${result.tap}</td>
      <td>${result.pf}</td>
      <td class="${result.deltaClass}">${result.delta}</td>
      <td class="${result.deltaClass}">${result.fix}</td>
    `;
    tableBody.appendChild(row);
  });
  
  resultsDiv.classList.remove('hidden');
}

// Allocation Calculator
function calculateAllocation() {
  console.log('Calculating allocation...');
  
  const industry = document.getElementById('allocationIndustry').value;
  const totalDeposit = parseFloat(document.getElementById('totalDeposit').value) || 0;
  const revenueRangeIndex = parseInt(document.getElementById('revenueRange').value);

  if (totalDeposit === 0) {
    alert('Please enter the total deposit amount');
    return;
  }

  let taps = appData.masterTAPs[revenueRangeIndex];
  if (industry !== 'general') {
    const industryData = appData.industryVariations[industry];
    if (industryData && industryData.taps) {
      taps = industryData.taps;
    }
  }

  let realDeposit = totalDeposit;
  if (industry === 'contractors') {
    realDeposit = totalDeposit * (1 - appData.industryVariations.contractors.materialsSubs / 100);
  } else if (industry === 'restaurants') {
    realDeposit = totalDeposit * (1 - appData.industryVariations.restaurants.foodCosts / 100);
  } else if (industry === 'ecommerce') {
    realDeposit = totalDeposit * (1 - appData.industryVariations.ecommerce.inventoryCosts / 100);
  }

  const allocations = [
    { account: 'Profit Account', amount: realDeposit * (taps.profit / 100), percentage: taps.profit },
    { account: "Owner's Compensation Account", amount: realDeposit * (taps.ownersComp / 100), percentage: taps.ownersComp },
    { account: 'Tax Account', amount: realDeposit * (taps.tax / 100), percentage: taps.tax },
    { account: 'Operating Expenses Account', amount: realDeposit * (taps.opex / 100), percentage: taps.opex }
  ];

  displayAllocationResults(allocations, industry, totalDeposit, realDeposit);
}

function displayAllocationResults(allocations, industry, totalDeposit, realDeposit) {
  const instructionsDiv = document.getElementById('allocationInstructions');
  const resultsDiv = document.getElementById('allocationResults');
  
  if (!instructionsDiv || !resultsDiv) return;
  
  instructionsDiv.innerHTML = '';

  if (industry !== 'general' && totalDeposit !== realDeposit) {
    const noteDiv = document.createElement('div');
    noteDiv.className = 'transfer-item';
    noteDiv.style.backgroundColor = 'var(--color-bg-2)';
    noteDiv.style.borderLeftColor = 'var(--color-warning)';
    noteDiv.innerHTML = `
      <div class="account-name">Industry Adjustment</div>
      <div class="amount">${formatCurrency(totalDeposit)} → ${formatCurrency(realDeposit)}</div>
      <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: var(--space-4);">
        ${appData.industryVariations[industry]?.note || ''}
      </div>
    `;
    instructionsDiv.appendChild(noteDiv);
  }

  allocations.forEach(allocation => {
    const transferDiv = document.createElement('div');
    transferDiv.className = 'transfer-item';
    transferDiv.innerHTML = `
      <div class="account-name">Transfer to ${allocation.account}</div>
      <div class="amount">${formatCurrency(allocation.amount)}</div>
      <div style="font-size: var(--font-size-sm); color: var(--color-text-secondary); margin-top: var(--space-4);">
        ${allocation.percentage}% of ${formatCurrency(realDeposit)}
      </div>
    `;
    instructionsDiv.appendChild(transferDiv);
  });

  resultsDiv.classList.remove('hidden');
}

// Distribution Calculator
function calculateDistribution() {
  console.log('Calculating distribution...');
  
  const profitBalance = parseFloat(document.getElementById('profitBalance').value) || 0;
  const distributionMode = document.getElementById('distributionMode').value;

  if (profitBalance === 0) {
    alert('Please enter your current profit account balance');
    return;
  }

  let distributions;
  if (distributionMode === 'normal') {
    distributions = [
      { title: 'Owner Distribution', amount: profitBalance * 0.5, description: '50% of profit balance - Take this as your reward' },
      { title: 'Retain in Profit Account', amount: profitBalance * 0.5, description: '50% stays in profit account for growth and emergencies' }
    ];
  } else {
    distributions = [
      { title: 'Debt Reduction', amount: profitBalance * 0.99, description: '99% goes toward debt reduction' },
      { title: 'Owner Distribution', amount: profitBalance * 0.01, description: '1% reward to maintain motivation' }
    ];
  }

  displayDistributionResults(distributions);
}

function displayDistributionResults(distributions) {
  const breakdownDiv = document.getElementById('distributionBreakdown');
  const resultsDiv = document.getElementById('distributionResults');
  
  if (!breakdownDiv || !resultsDiv) return;
  
  breakdownDiv.innerHTML = '';

  distributions.forEach(distribution => {
    const itemDiv = document.createElement('div');
    itemDiv.className = 'distribution-item';
    itemDiv.innerHTML = `
      <h4>${distribution.title}</h4>
      <div class="amount">${formatCurrency(distribution.amount)}</div>
      <div class="description">${distribution.description}</div>
    `;
    breakdownDiv.appendChild(itemDiv);
  });

  resultsDiv.classList.remove('hidden');
}

// Progress Tracker
function updateProgress() {
  console.log('Updating progress...');
  
  const revenue = parseFloat(document.getElementById('progressRevenue').value) || 0;
  const currentProfit = parseFloat(document.getElementById('currentProfitPercent').value) || 0;
  const currentOwner = parseFloat(document.getElementById('currentOwnerPercent').value) || 0;
  const currentTax = parseFloat(document.getElementById('currentTaxPercent').value) || 0;
  const currentOpEx = parseFloat(document.getElementById('currentOpExPercent').value) || 0;

  if (revenue === 0) {
    alert('Please enter your current annual revenue');
    return;
  }

  const taps = getTAPsForRevenue(revenue);
  
  const progressData = [
    { label: 'Profit', current: currentProfit, target: taps.profit, unit: '%' },
    { label: "Owner's Compensation", current: currentOwner, target: taps.ownersComp, unit: '%' },
    { label: 'Tax', current: currentTax, target: taps.tax, unit: '%' },
    { label: 'Operating Expenses', current: currentOpEx, target: taps.opex, unit: '%' }
  ];

  displayProgressResults(progressData);
  saveData('progress', {revenue, currentProfit, currentOwner, currentTax, currentOpEx});
}

function displayProgressResults(progressData) {
  const progressBars = document.getElementById('progressBars');
  const progressDisplay = document.getElementById('progressDisplay');
  
  if (!progressBars || !progressDisplay) return;
  
  progressBars.innerHTML = '';

  progressData.forEach(item => {
    const progressPercent = Math.min((item.current / item.target) * 100, 100);
    let fillClass = 'progress-fill';
    
    if (progressPercent >= 100) fillClass += ' complete';
    else if (item.current > item.target) fillClass += ' over';

    const progressDiv = document.createElement('div');
    progressDiv.className = 'progress-item';
    progressDiv.innerHTML = `
      <div class="progress-header">
        <div class="progress-label">${item.label}</div>
        <div class="progress-values">${item.current}${item.unit} / ${item.target}${item.unit}</div>
      </div>
      <div class="progress-bar">
        <div class="${fillClass}" style="width: ${progressPercent}%"></div>
      </div>
    `;
    progressBars.appendChild(progressDiv);
  });

  progressDisplay.classList.remove('hidden');
}

// Data persistence
function saveData(type, data) {
  try {
    localStorage.setItem(`profitFirst${type.charAt(0).toUpperCase() + type.slice(1)}`, JSON.stringify(data));
  } catch (e) {
    console.warn('Could not save data:', e);
  }
}

function loadSavedData() {
  try {
    // Load assessment data
    const savedAssessment = localStorage.getItem('profitFirstAssessment');
    if (savedAssessment) {
      const data = JSON.parse(savedAssessment);
      const fields = ['industry', 'annualRevenue', 'currentProfit', 'currentOwnersComp', 'currentTax', 'currentOpEx'];
      fields.forEach(field => {
        const element = document.getElementById(field);
        if (element && data[field] !== undefined) {
          element.value = data[field];
        }
      });
    }

    // Load progress data
    const savedProgress = localStorage.getItem('profitFirstProgress');
    if (savedProgress) {
      const data = JSON.parse(savedProgress);
      const fieldMap = {
        revenue: 'progressRevenue',
        currentProfit: 'currentProfitPercent',
        currentOwner: 'currentOwnerPercent',
        currentTax: 'currentTaxPercent',
        currentOpEx: 'currentOpExPercent'
      };
      Object.keys(fieldMap).forEach(key => {
        const element = document.getElementById(fieldMap[key]);
        if (element && data[key] !== undefined) {
          element.value = data[key];
        }
      });
    }
  } catch (e) {
    console.warn('Could not load saved data:', e);
  }
}