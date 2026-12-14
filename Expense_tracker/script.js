
const balanceEl = document.getElementById("balance");
const incomeAmountEl = document.getElementById("income-amount");
const expenseAmountEl = document.getElementById("expense-amount");
const transactionListEl = document.getElementById("transaction-list");
const transactionFormEl = document.getElementById("transaction-form");
const descriptionEl = document.getElementById("description");
const amountEl = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionFormEl.addEventListener("submit", addTransaction);

function addTransaction(e) {
  e.preventDefault();

  const description = descriptionEl.value.trim();
  const amount = parseFloat(amountEl.value);

  if (description === "" || !Number.isFinite(amount) || amount === 0) {
    alert("Please enter valid description and amount!");
    return;
  }

  transactions.push({
    id: Date.now(),
    description,
    amount,
  });

  saveTransactions();
  updateTransactionList();
  updateSummary();

  transactionFormEl.reset();
}

function saveTransactions() {
  localStorage.setItem("transactions", JSON.stringify(transactions));
}

function updateTransactionList() {
  transactionListEl.innerHTML = "";

  const sortedTransactions = [...transactions].reverse();

  sortedTransactions.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);
    transactionListEl.appendChild(transactionEl);
  });
}

function createTransactionElement(transaction) {
  const li = document.createElement("li");

  li.classList.add("transaction");
  li.classList.add(transaction.amount > 0 ? "income" : "expense");

  const description = document.createElement("span");
  description.textContent = transaction.description;

  const details = document.createElement("span");
  details.textContent = formatCurrency(transaction.amount);

  const deleteButton = document.createElement("button");
  deleteButton.textContent = "x";
  deleteButton.classList.add("delete-btn");

  deleteButton.addEventListener("click", () => {
    removeTransaction(transaction.id);
  });

  details.appendChild(deleteButton);

  li.appendChild(description);
  li.appendChild(details);

  return li;
}

function updateSummary() {
  const balance = transactions.reduce(
    (acc, transaction) => acc + transaction.amount, 0
  );

  const income = transactions
    .filter((t) => t.amount > 0)
    .reduce((acc, t) => acc + t.amount, 0);

  const expenses = transactions
    .filter((t) => t.amount < 0)
    .reduce((acc, t) => acc + Math.abs(t.amount), 0);

  balanceEl.textContent = formatCurrency(balance);
  incomeAmountEl.textContent = formatCurrency(income);
  expenseAmountEl.textContent = formatCurrency(expenses);
}

function formatCurrency(number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(number);
}

function removeTransaction(id) {
  transactions = transactions.filter(
    (transaction) => transaction.id !== id
  );

  saveTransactions();
  updateTransactionList();
  updateSummary();
}

// Initial render
updateTransactionList();
updateSummary();
