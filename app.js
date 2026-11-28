//console.log("hello world");


//localStorage.setItem("name", "Sunera Thejana");
//localStorage.setItem("age", "22");
//localStorage.setItem("city", "Colombo");





//localStorage.getItem("name");
//localStorage.getItem("age");
//localStorage.getItem("city");

//console.log(localStorage.getItem("name"));
//console.log(localStorage.getItem("age"));
//console.log(localStorage.getItem("city"));


//localStorage.removeItem("city");



//let customer = {
  //  name: "Sunera Thejana",
  //  age: 22,
   
//}
//console.log(typeof customer);

//let stringCustomer = JSON.stringify(customer);
//console.log(typeof stringCustomer);
//localStorage.setItem("customer", stringCustomer)


//;

//console.log(localStorage.getItem("customer"));

//console.log(JSON.parse(localStorage.getItem("customer")));


let customerList = [
    {
        name : "Sunera Thejana",
        age : 22,   
    }

    {
        name : "John Doe",
        age : 30
    }
    {
        name : "Jane Smith",
        age : 25
    }
]

//localStorage.setItem("customerList", JSON.stringify(customerList));

// -- CRUD operation using local storage --

let customerList = JSON.parse(localStorage.getItem("customerList")) || [];

function addCustomerOnAction() {
    // alert("Add Customer");

    let customer = {
        id: document.getElementById("txtId").ariaValueMax,
        name: document.getElementById("txtName").value,
        age: document.getElementById("txtAge").value    
        address: document.getElementById("txtAddress").value
    }
    customerList.push(customer);
    localStorage.setItem("customerList", JSON.stringify(customerList));
    alert("Add customer");
}

function searchCustomerOnAction() {
    alert("Search customer");
}

function updateCustomerOnAction() {
    alert("Update customer");
}

function deleteCustomerOnAction() {
    alert("Delete customer");
}

function updateCustomerOnAction() {
    alert("Update customer");
}

function clearStorageOnAction() {
    localStorage.clear();

function loadTableOnAction() {
    alert("Local storage cleared");
}



