let income = Number(prompt("Enter your income"));
let rent = Number(prompt("Enter your rent"));
let groceries = Number(prompt("Enter your food expense"));
let transport = Number(prompt("Enter your transport expense"));
let expense = rent + food + transport;
if (income < expense) {
    alert("Total Expenses: " + expense); 
    alert("Remaining: " + (income - expense)); 
    alert("Percentage spent: " + (expense / income) * 100);
    alert("You are overspending");
}
else{
    alert("Total Expenses: " + expense); 
    alert("Remaining: " + (income - expense)); 
    alert("Percentage spent: " + (expense / income) * 100);
    alert("You are within budget");
}