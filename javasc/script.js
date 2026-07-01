function yearlySalary() {
    let monthlySalary = 45000;
    return monthlySalary * 12;
}

console.log("Yearly Salary : ₹" + yearlySalary());
function checkResult() {
    let marks = 72;

    if (marks >= 35) {
        return "Pass";
    } else {
        return "Fail";
    }
}

console.log("Result: " + checkResult());
function totalBill() {
    let burgerPrice = 180;
    let quantity = 3;

    return burgerPrice * quantity;
}

console.log("Total Bill : ₹" + totalBill());
function welcomeEmployee(name, department) {
    console.log("Welcome " + name);
    console.log("Department : " + department);
}

welcomeEmployee("Ayesha", "Development");
function finalAmount(price, discount) {
    return price - discount;
}

console.log("Final Amount : ₹" + finalAmount(5000, 500));
function login(callback) {
    console.log("Login Successful");
    callback();
}

function dashboard() {
    console.log("Loading Dashboard...");
}

login(dashboard);
function processOrder(callback) {
    console.log("Order Received");
    callback();
}

function deliverySteps() {
    console.log("Preparing Food");
    console.log("Out for Delivery");
    console.log("Delivered");
}

processOrder(deliverySteps);
function* luckyDraw() {
    yield "10%";
    yield "20%";
    yield "50%";
    yield "Better Luck Next Time";
}

let coupon = luckyDraw();

console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
console.log(coupon.next().value);
function bonus(salary) {
    return function(bonusAmount) {
        console.log("Total Salary : " + (salary + bonusAmount));
    };
}

bonus(50000)(5000);
let employeePersonal = {
    name: "syed",
    age: 24
};

let employeeOffice = {
    department: "Development",
    salary: 50000
};

let employeeDetails = {
    ...employeePersonal,
    ...employeeOffice
};

console.log(employeeDetails);
let cart1 = ["Shirt", "Shoes"];
let cart2 = ["Watch", "Bag"];

let cart = [...cart1, ...cart2];

console.log(cart);
function student(name, ...marks) {
    let total = 0;

    for (let mark of marks) {
        total += mark;
    }

    let average = total / marks.length;

    console.log("Student : " + name);
    console.log("Total Marks : " + total);
    console.log("Average : " + average);
}

student("syed", 90, 85, 88, 95);
let product = {
    name: "Laptop",
    price: 65000,
    brand: "Dell",
    stock: 20
};

let { name, price } = product;

console.log("Name : " + name);
console.log("Price : " + price);
let customer = [101, "aisha", "ap", 9876543210];

let [id, name1, city] = "customer1";

console.log("ID : " + id);
console.log("Name1 : " + name1);
console.log("City : " + city);
let cart5 = ["Mobile1", "Laptop1"];

cart.push("Headphone");

console.log(cart);
let cart6 = ["Mobile", "Laptop", "Headphone"];

cart.pop();

console.log(cart);
let employees = ["Rahul", "Arun", "John", "David"];

employees.splice(2, 1, "aysha");

console.log(employees);
let products = ["Mouse", "Keyboard", "Monitor", "Laptop"];

console.log(products.includes("Laptop"));
let salaries = [25000, 45000, 30000, 70000];

salaries.sort(function(a, b) {
    return a - b;
});

console.log(salaries);
let messages = ["Hi", "Hello", "How are you?", "Good Morning"];

messages.reverse();

console.log(messages);
let employees1 = [
    { id: 1, name: "Naveen", salary: 50000 },
    { id: 2, name: "Arun", salary: 45000 },
    { id: 3, name: "John", salary: 60000 }
];

function addEmployee(id, name, salary) {
    employees.push({ id, name, salary });
}

function viewEmployees() {
    console.log(employees);
}

function searchById(id) {
    console.log(employees.find(emp => emp.id === id));
}

function calculateBonus() {
    employees.forEach(emp => {
        console.log(emp.name + " : " + (emp.salary + emp.salary * 0.1));
    });
}

function removeEmployee(id) {
    employees = employees.filter(emp => emp.id !== id);
}

function sortBySalary() {
    employees.sort((a, b) => a.salary - b.salary);
    console.log(employees);
}

function findByName(name) {
    console.log(employees.find(emp => emp.name === name));
}

function displayEmployee(id) {
    let { name, salary } = employees.find(emp => emp.id === id);
    console.log(name, salary);
}
