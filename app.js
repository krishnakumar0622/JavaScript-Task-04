








//-----------------------JavaScript Task -04---------------------------//

// Task 1 — Smart Attendance Checker
// Concept:
// if else
// logical operator
// function
// Scenario:
// A student can enter exam hall only if:
// attendance >= 75
// fees paid = true
// Expected:
// Allowed for Exam
// Otherwise:
// Not Allowed



let ExamEligibility=(attendance,fees)=>{

    if(attendance>=75 && fees === true){
        console.log("Allowed for Exam")

    }
    else{
        console.log("Not Allowed")
    }
       
}

ExamEligibility(80,true);
ExamEligibility(75,true);



// Task 2 — Mobile Password Strength Checker
// Concept:
// string
// conditions
// Requirement:
// Check password:
// minimum 8 characters
// should contain number
// should contain uppercase
// Example:
// Abc12345
// Output:
// Strong Password


let PasswordChecker=(password)=>{
    let number=false;
    let character=false;

    for(char of password){
        if(char>='0' && char<='9'){
            number=true;
        }

        if(char >='A' && char<='Z'){
            character=true;
        }
    }

    if(password.length>=8&& number && character){
        console.log(" Strong Password");
    }


}

PasswordChecker("Abc12345");


// Task 3 — Find Second Largest Number
// Concept:
// loop
// conditions
// variables
// Input:
// [10,50,80,20,90,70]
// Output:
// 80



let numbers = [10, 50, 80, 20, 90, 70];

let largest = 0;
let secondLargest = 0;

for (let num of numbers) {

    if (num > largest) {
        secondLargest = largest;
        largest = num;
    }

    else if (num > secondLargest && num < largest) {
        secondLargest = num;
    }
}

console.log(secondLargest);


// Task 4 — Bus Seat Booking System
// Concept:
// array
// loop
// conditions
// Requirement:
// Create 10 seats.
// If seat booked:
// Seat Already Booked
// Else:
// Seat Booked Successfully


let seats=[false,false,false,false,false,false,false,false,false,false]

let seatbooking=(seatnumber)=>{
    if(seats[seatnumber-1]=== true){
        console.log("Seat Already Booked")
    }
    else{
        seats[seatnumber-1]=true;
        console.log("Seat Booked Successfully")
    }

}

seatbooking(2);

// Task 5 — ATM Cash Withdraw Logic
// Concept:
// function
// return
// conditions
// Rules:
// balance = 10000
// user cannot withdraw more than balance
// minimum balance should maintain 1000
// Example:
// Withdraw:
// 9500
// Output:
// Insufficient Balance


let balance=10000;

let withdraw=(amount)=>{
    if(amount >balance){
        return "Insufficient balance"
    }
    else if(balance-amount<1000){
        return "minimum balance should maintain 1000"

    }
    else{
        balance=balance-amount
        return "withdraw succesfully"
    }

}
console.log(withdraw(9500))


// Task 6 — Product Search Engine
// Concept:
// array
// for of
// string methods
// Requirement:
// Search product from array.
// Example:
// ["iphone","samsung","realme","oppo"]
// Search:
// realme
// Output:
// Product Found

let mobile=["iphone","samsung","realme","oppo"]

let productsearch=(brand)=>{

    let search=false;

    for(a of mobile){
        if(brand === a){
            search=true;
            console.log(" Product Found")
        }
       
    }
    if(search === false){
        console.log("Product not found");
    }

}

productsearch("realme")


// Task 7 — Voting Eligibility System
// Concept:
// nested if
// logical operators
// Rules:
// Person can vote only if:
// age >= 18
// has voter id
// citizenship = Indian


let voteElibility=(age,voterid,nationality)=>{
     if(age>=18){
        

        if( nationality.toLowerCase() == 'indian' ){
            if(voterid){
                console.log("eligible for vote")
            }
            else{
                console.log("voter Id is Mantatory")
            }
        }
        else{
            console.log("sholud be indian")
        }
     }
     else{
        console.log("age should be above 18")
     }
}

voteElibility(22,true,'indian')

// Task 8 — Online Food Order Bill
// Concept:
// function
// parameters
// arithmetic operators
// Requirement:
// Calculate:
// food price
// GST
// delivery charge
// discount
// Final Output:
// Total Bill : ₹450

let foodBill = (foodPrice, gst, deliveryCharge, discount) => {

    let totalBill = foodPrice + gst + deliveryCharge - discount;

    console.log("Total Bill : ₹" + totalBill);
}


foodBill(400, 40, 30, 20);


// Task 9 — Reverse Word Without reverse()
// Concept:
// loop
// string
// Input:
// javascript
// Output:
// tpircsavaj

let reverse=(word)=>{

    let reverse="";

    for(let a=word.length-1;a>=0;a--){
       reverse=reverse+word[a];
    }

return reverse;

}
console.log(reverse("javascript"));



// Task 10 — Mini Instagram Like System
// Concept:
// variable
// function
// ternary operator
// Requirement:
// When user clicks like:
// Liked ❤️
// Else:
// Like 🤍
// Also maintain total likes count.


let liked = false;
let totalLikes = 0;

function likeSystem() {

    liked = !liked;

    liked ? totalLikes++ : totalLikes--;

    console.log(liked ? "Liked ❤️" : "Like 🤍");
    console.log("Total Likes:", totalLikes);
}


likeSystem();
likeSystem();