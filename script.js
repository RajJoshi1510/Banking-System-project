// store
let userBalance = 85250; // Stores current balance
const userTransactions = 
[ // Stores all transactions
  { action: 'deposit', description: 'Salary', amount: 45000, date: '2025-8-1', completed: true },
  { action: 'withdraw', description: 'Rent', amount: 15000, date: '2025-8-1', completed: true },
  { action: 'deposit', description: 'Freelance', amount: 12500, date: '2025-8-2', completed: true },
  { action: 'withdraw', description: 'Shopping', amount: 8750, date: '2025-8-2', completed: true },
  { action: 'deposit', description: 'Investment', amount: 5250, date: '2025-8-2', completed: false }
];

// update balance display
function updateBalance() 
{
  const balanceElement = document.getElementById('currentBalance');
  balanceElement.textContent = '₹' + userBalance.toLocaleString('en-IN');//convert in indian number
  console.log('Current Balance:', userBalance); // console
}

// show transactions
function showTransactions() 
{
  const transactionsContainer = document.getElementById('transactionsList');
  transactionsContainer.textContent = ''; 

  // Show only last 5 transaction
  const recentTransactions = userTransactions.slice(0, 5);

  if (recentTransactions.length === 0) {
    const emptyRow = document.createElement('tr');
    const emptyCell = document.createElement('td');
    emptyCell.colSpan = 3;
    emptyCell.textContent = 'No transactions yet';
    emptyCell.style.textAlign = 'center';
    emptyRow.appendChild(emptyCell);
    transactionsContainer.appendChild(emptyRow);
    return;
  }

  recentTransactions.forEach(transaction => 
    {
    // Create table row
    const row = document.createElement('tr');

    // Create type cell
    const typeCell = document.createElement('td');
    const typeDiv = document.createElement('div');
    typeDiv.className = 'transaction-type';

    // Create icon
    const iconDiv = document.createElement('div');
    iconDiv.className = `type-icon ${transaction.action}`;
    const icon = document.createElement('i');
    icon.className = 'material-icons';
    icon.textContent = transaction.action === 'deposit' ? 'savings' : 'money_off';
    iconDiv.appendChild(icon);      //add after parent

    // Create details
    const detailsDiv = document.createElement('div');
    detailsDiv.className = 'transaction-details';
    const titleDiv = document.createElement('div');
    titleDiv.className = 'transaction-title';
    titleDiv.textContent = transaction.description;
    const dateDiv = document.createElement('div');
    dateDiv.className = 'transaction-date';
    dateDiv.textContent = new Date(transaction.date).toLocaleDateString('en-IN');
    
    // Build type cell
    detailsDiv.appendChild(titleDiv);
    detailsDiv.appendChild(dateDiv);
    typeDiv.appendChild(iconDiv);
    typeDiv.appendChild(detailsDiv);
    typeCell.appendChild(typeDiv);

    // Create amount cell
    const amountCell = document.createElement('td');
    amountCell.className = `transaction-amount ${transaction.action}`;
    amountCell.textContent = (transaction.action === 'deposit' ? '+' : '-') + 
     '₹' + transaction.amount.toLocaleString('en-IN');//1000  to 1,000 view

    // Create status cell      //complete and pending
    const statusCell = document.createElement('td');
    const statusDiv = document.createElement('div');
    statusDiv.className = `transaction-status status-${transaction.completed ? 'completed' : 'pending'}`;
    statusDiv.textContent = transaction.completed ? 'Completed' : 'Pending';
    statusCell.appendChild(statusDiv);

    // Build row
    row.appendChild(typeCell);
    row.appendChild(amountCell);
    row.appendChild(statusCell);
    transactionsContainer.appendChild(row);
  });

  console.log('Recent Transactions:', recentTransactions); // console
}

// for button
function setupButtons() 
{
  // Deposit button
  document.getElementById('depositBtn').addEventListener('click', () => 
    {
    document.getElementById('depositModal').classList.add('active');
  });

  // Withdraw button
  document.getElementById('withdrawBtn').addEventListener('click', () => 
    {
    document.getElementById('withdrawModal').classList.add('active');
  });

  // Close buttons
  document.querySelectorAll('[id^="close"], [id^="cancel"]').forEach(button => 
    {
    button.addEventListener('click', function() {
      this.closest('.modal').classList.remove('active');
    });
  });

  // Confirm deposit
  document.getElementById('confirmDeposit').addEventListener('click', () => {
    processTransaction('deposit');
  });

  // Confirm withdraw
  document.getElementById('confirmWithdraw').addEventListener('click', () => {
    processTransaction('withdraw');
  });
}

// transaction
function processTransaction(type) {
  const amountInput = type === 'deposit' 
    ? document.getElementById('depositAmount') 
    : document.getElementById('withdrawAmount');
  
  const methodSelect = type === 'deposit' 
    ? document.getElementById('depositMethod') 
    : document.getElementById('withdrawAccount');
  
  const amount = parseFloat(amountInput.value);
  const method = methodSelect.value;

  // input
  if (!amount || amount <= 0) {
    alert("Please enter valid amount");
    return;
  }

  if (!method) {
    alert(`Please select ${type === 'deposit' ? 'payment method' : 'bank account'}`);
    return;
  }

  if (type === 'withdraw' && amount > userBalance) {
    alert("Not enough balance");
    return;
  }

  // Update balance
  userBalance = type === 'deposit' ? userBalance + amount : userBalance - amount;

  // Add new transaction
  userTransactions.unshift({
    action: type,
    description: `${type === 'deposit' ? 'Deposit via' : 'Withdraw to'} ${method}`,
    amount: amount,
    date: new Date().toISOString().split('T')[0],
    completed: type === 'deposit'
  });

  // Update display
  updateBalance();
  showTransactions();

  // Close modal and clear inputs
  document.getElementById(`${type}Modal`).classList.remove('active');
  amountInput.value = '';
  methodSelect.value = '';

  console.log(`${type} processed:`, { amount, method, newBalance: userBalance });
}

// initialize
function initApp() 
{
  updateBalance();
  showTransactions();
  setupButtons();
  console.log('Banking app initialized');//console
}

//when html dom is ready then initApp func run
window.addEventListener('DOMContentLoaded', initApp);