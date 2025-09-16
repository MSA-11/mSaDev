/** @format */

//1Define the constructor for the income object.
function Income(name, amount, recurring) {
  this.name = name;
  this.amount = amount;
  this.recurring = recurring;
}

//2Define a constructor for the expense objects.
function Expense(name, amount, recurring) {
  this.name = name;
  this.amount = amount;
  this.recurring = recurring;
}

//3Create 5 income objects using the constructor.
let incomeArray = [
  new Income('Salary', 5000, true),
  new Income('Freelance', 1000, false),
  new Income('Investment', 250, true),
  new Income('Bonus', 2000, false),
  new Income('Side Hustle', 500, false),
];

//4creating 5 expense objects using the constructor.
let expenseArray = [
  new Expense('Rent', 2000, true),
  new Expense('Groceries', 500, true),
  new Expense('Car', 500, true),
  new Expense('contracts', 500, true),
  new Expense('Junk Food', 500, false),
];

//5Save both arrays to sessionStorage.
sessionStorage.setItem('income', JSON.stringify(incomeArray));
sessionStorage.setItem('expense', JSON.stringify(incomeArray));

//6Show the income data to the user and ask to add a new income.
let incomeList = 'Current incomes:\n';
for (let i = 0; i < incomeArray.length; i++) {
  //add the income name, amount and if its recurring to the message.
  incomeList += `${i + 1}. ${incomeArray[i].name}: R${
    incomeArray[i].amount
  } (Recurring: ${incomeArray[i].recurring})\n`;
}
alert(incomeList);

//Prompt user to add new income.
let addIncome = prompt('Would you like to add a new income? (yes or no)');
if (addIncome.toLocaleLowerCase() === 'yes') {
  let name = prompt('Enter income name:');
  let amount = parseFloat(prompt('enter income amount:'));
  let recurring =
    prompt('Is it recurring? (yes or no)').toLocaleLowerCase() === 'yes';

  let newIncome = new Income(name, amount, recurring);
  incomeArray.push(newIncome);
  sessionStorage.setItem('income', JSON.stringify(incomeArray));
}

//7show the user expense and ask to add new expense.
let expenseList = 'Current Expenses:\n';
for (let i = 0; i < expenseArray.length; i++) {
  //add the income name, amount and if its recurring to the message.
  expenseList += `${i + 1}. ${expenseArray[i].name}: R${
    expenseArray[i].amount
  } (Recurring: ${expenseArray[i].recurring})\n`;
}
alert(expenseList);

//Prompt user to add new expense.
let addExpense = prompt('Would you like to add a new expense? (yes or no)');
if (addExpense.toLocaleLowerCase() === 'yes') {
  let name = prompt('Enter expense name:');
  let amount = parseFloat(prompt('enter expense amount:'));
  let recurring =
    prompt('Is it recurring? (yes or no)').toLocaleLowerCase() === 'yes';

  let newExpense = new Expense(name, amount, recurring);
  expenseArray.push(newExpense);
  sessionStorage.setItem('expenses', JSON.stringify(expenseArray));
}

//8Calculate totals.
let totalIncome = 0;
for (let i = 0; i < incomeArray.length; i++) {
  totalIncome += incomeArray[i].amount;
}

let totalExpenses = 0;
for (let i = 0; i < expenseArray.length; i++) {
  totalExpenses += expenseArray[i].amount;
}

let disposableIncome = totalIncome - totalExpenses;

//9Ask the user how much they want to save.
let savings = parseFloat(
  prompt(
    'The total amount of disposable income left is R' +
      disposableIncome +
      'How much would you like to save?'
  )
);

//10at this point the final balance is calculated.
let finalBalance = disposableIncome - savings;

//11Final Result.
alert(
  'Summary:\n' +
    'Total Income: R' +
    totalIncome +
    '\n' +
    'Total Expenses: R' +
    totalExpenses +
    '\n' +
    'Disposable Income: R' +
    disposableIncome +
    '\n' +
    'Savings: R' +
    savings +
    '\n' +
    'Remaining Balance: R' +
    finalBalance
);

//Reference: https://www.google.com/search?q=converting+user+data+into+an+amount+in+java+scrip
