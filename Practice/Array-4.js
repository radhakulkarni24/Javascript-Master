// some( )- atleast one element matches
function hasHighValueTransaction(arr) {
    const result = arr.some(function (greaterNumber) {
        return greaterNumber > 100;
    })
    console.log(result);
}
hasHighValueTransaction([20, 45, 80, 90, 60]);


// every() - all elemenets matches the condition.
function checkAllStudentsPassed(arr) {
    const mark = arr.every(function (marks) {
        return marks > 35;
    })
    console.log(mark);
}
checkAllStudentsPassed([39, 67, 55, 89, 72])


// unshift()- it add the element at the begining of an array and modifies original array
//push() - it adds element at the last position in an array
function addPriorityCustomer(customer) {

    const name = "first customer";
    customer.unshift(name);

    console.log(customer);
}

addPriorityCustomer(["Customer 1", "Customer 2", "Customer 3"]);


//shift
// it removes the first element of an array anmd modify original array.
function serveCustomer(names) {
    const result = names.shift();
    console.log(result);
    console.log(names)
}

serveCustomer(["Customer 1", "Customer 2", "Customer 3"])


//map
// transforming every element in an existing array
function transformElement(arr) {
    console.log("Orginal array", arr);
    const updatedArray = arr.map((item) => {
        console.log("arr of items", item);
        const discount = item * 10 / 100;
        return item + discount;
    })
    console.log("updatedArray", updatedArray);
}
transformElement([100, 200, 300, 400, 500]);

//map 
function extractNames() {

    const employees = [
        { id: 1, name: "Amit", department: "IT", salary: 45000 },
        { id: 2, name: "Priya", department: "HR", salary: 50000 },
        { id: 3, name: "Rahul", department: "Finance", salary: 55000 },
        { id: 4, name: "Sneha", department: "IT", salary: 60000 }
    ];

    const names = employees.map((item) => {
        return item.name;
    })
    console.log("Names", names);
}

extractNames();


//greet employee
function greetEmployee() {

    const employees = ["Amit", "Priya", "Rahul", "Sneha"];
    employees.forEach((item) => {
        console.log("Welcome to the company", item);
    })
    console.log(employees);
}

greetEmployee()


//filter 

function filterEmployee() {
    const employees = [
        { name: "Amit", salary: 45000 },
        { name: "Priya", salary: 60000 },
        { name: "Rahul", salary: 35000 },
        { name: "Sneha", salary: 55000 },
        { name: "Karan", salary: 40000 }
    ];
    const filterEmp = employees.filter((item) => {
        return item.salary < 50000;
    })

    console.log("filterEmp", filterEmp);

}

filterEmployee();