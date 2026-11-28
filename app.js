// console.log("hello World");

// //-- set local storage --
// localStorage.setItem("name", "Kamal Perara");
// localStorage.setItem("age", "25");
// localStorage.setItem("country", "Sri Lanka");


// //-- clear local storage --
// localStorage.clear();

// //-- get local storage --
// let name1 = localStorage.getItem("name");
// console.log(name1);


// console.log(localStorage.getItem("name"));
// console.log(typeof localStorage.getItem("age"));
// console.log(typeof localStorage.getItem("country"));


// // -- remove local storage --
// localStorage.removeItem("country");


// -set object in local storage --

// let customer = {
//     name : "Kamal Perara",
//     age : 25
// }
// console.log(typeof customer);


// let stringCustomer =JSON.stringify(customer);
// console.log(typeof stringCustomer);
// localStorage.setItem("customer", stringCustomer);

// // localStorage.setItem("custoemr", JSON.stringify(customer));

// console.log(localStorage.getItem("customer"));


// console.log(JSON.parse(localStorage.getItem("customer")));

// localStorage.clear();



// let customerList = [
//     {
//         name : "Kamal Perara",
//         age : 25
//     },
//     {
//         name : "Nimal Perara",
//         age : 30
//     },
//     {
//         name : "Sunil Perara",
//         age : 35
//     }
// ]

// localStorage.setItem("customerList", JSON.stringify(customerList));



// -- CRUD operations using local storage --

let customerList = JSON.parse(localStorage.getItem("customerList")) || [];

function addCustomerOnAction() {
    // alert("Add Customer");

    let customer = {
        id: document.getElementById("txtId").value,
        name : document.getElementById("txtname").value,
        age : document.getElementById("txtage").value,
        address : document.getElementById("txtaddress").value
    }
    customerList.push(customer);
    localStorage.setItem("customerList", JSON.stringify(customerList));
    loadTableOnAction();
    
    
}

function searchCustomerOnAction() {
    let id = document.getElementById("txtId").value;

    let custoemr = customerList.find(customer => customer.id === id);

    if(custoemr) {
        document.getElementById("txtname").value = custoemr.name;
        document.getElementById("txtage").value = custoemr.age;
        document.getElementById("txtaddress").value = custoemr.address;
    }else{
        alert("Customer Not Found");
    }
}

function deleteCustomerOnAction() {
    // alert("Delete Customer");
     
    let id = document.getElementById("txtId").value;

    let index = customerList.findIndex(c => c.id === id);

    if(index !== -1) {
        customerList.splice(index, 1);
        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadTableOnAction();
    }else{
        alert("Customer Not Found");    
    }
}

function updateCustomerOnAction() {
    let id = document.getElementById("txtId").value;

    let custoemr = customerList.find(customer => customer.id === id);

    if(custoemr) {
        custoemr.name = document.getElementById("txtname").value;
        custoemr.age = document.getElementById("txtage").value;
        custoemr.address = document.getElementById("txtaddress").value;

        localStorage.setItem("customerList", JSON.stringify(customerList));
        loadTableOnAction();
    }else{
        alert("Customer Not Found");
    }

}

function clearStorageOnAction() {
    customerList = [];
    localStorage.clear();
    loadTableOnAction()
}

function loadTableOnAction() {
    // alert("Load Table");
    let tblbody = "";

    customerList.forEach(customer => {
        tblbody += `
       <tr> 
        <td>${customer.id}</td>
        <td>${customer.name}</td>
        <td>${customer.age}</td>
        <td>${customer.address}</td>
       </tr>
        `
    });
    document.getElementById("tblCustomer").innerHTML = tblbody;
}