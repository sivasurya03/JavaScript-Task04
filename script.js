// ===============================
// Task 1 — Smart Attendance Checker
// ===============================

function checkExamEligibility(attendance, feesPaid) {
    if (attendance >= 75 && feesPaid === true) {
        console.log("Allowed for Exam");
    } else {
        console.log("Not Allowed");
    }
}

checkExamEligibility(80, true);
checkExamEligibility(60, true);


// ===============================
// Task 2 — Mobile Password Strength Checker
// ===============================

function checkPassword(password) {

    let hasUpperCase = false;
    let hasNumber = false;

    for (let char of password) {

        if (char >= 'A' && char <= 'Z') {
            hasUpperCase = true;
        }

        if (char >= '0' && char <= '9') {
            hasNumber = true;
        }
    }

    if (password.length >= 8 && hasUpperCase && hasNumber) {
        console.log("Strong Password");
    } else {
        console.log("Weak Password");
    }
}

checkPassword("Abc12345");
checkPassword("abc");


// ===============================
// Task 3 — Find Second Largest Number
// ===============================

let numbers = [10, 50, 80, 20, 90, 70];

let largest = 0;
let secondLargest = 0;

for (let num of numbers) {

    if (num > largest) {
        secondLargest = largest;
        largest = num;
    } 
    else if (num > secondLargest && num !== largest) {
        secondLargest = num;
    }
}

console.log("Second Largest Number:", secondLargest);


// ===============================
// Task 4 — Bus Seat Booking System
// ===============================

let seats = [1,2,3,4,5,6,7,8,9,10];
let bookedSeats = [];

function bookSeat(seatNumber) {

    if (bookedSeats.includes(seatNumber)) {
        console.log("Seat Already Booked");
    } else {
        bookedSeats.push(seatNumber);
        console.log("Seat Booked Successfully");
    }
}

bookSeat(3);
bookSeat(5);
bookSeat(3);


// ===============================
// Task 5 — ATM Cash Withdraw Logic
// ===============================

function withdraw(balance, amount) {

    if (amount > balance) {
        return "Insufficient Balance";
    }

    if (balance - amount < 1000) {
        return "Minimum Balance Should Maintain 1000";
    }

    return "Withdraw Successful";
}

console.log(withdraw(10000, 9500));
console.log(withdraw(10000, 5000));


// ===============================
// Task 6 — Product Search Engine
// ===============================

let products = ["iphone", "samsung", "realme", "oppo"];
let searchProduct = "realme";

let found = false;

for (let product of products) {

    if (product.toLowerCase() === searchProduct.toLowerCase()) {
        found = true;
        break;
    }
}

if (found) {
    console.log("Product Found");
} else {
    console.log("Product Not Found");
}


// ===============================
// Task 7 — Voting Eligibility System
// ===============================

function checkVotingEligibility(age, hasVoterId, citizenship) {

    if (age >= 18) {

        if (hasVoterId === true && citizenship === "Indian") {
            console.log("Eligible for Voting");
        } else {
            console.log("Not Eligible for Voting");
        }

    } else {
        console.log("Age Below 18");
    }
}

checkVotingEligibility(22, true, "Indian");
checkVotingEligibility(16, true, "Indian");


// ===============================
// Task 8 — Online Food Order Bill
// ===============================

function calculateBill(foodPrice, gst, deliveryCharge, discount) {

    let gstAmount = (foodPrice * gst) / 100;

    let totalBill = foodPrice + gstAmount + deliveryCharge - discount;

    console.log("Total Bill : ₹" + totalBill);
}

calculateBill(400, 5, 50, 20);


// ===============================
// Task 9 — Reverse Word Without reverse()
// ===============================

let word = "javascript";
let reversedWord = "";

for (let i = word.length - 1; i >= 0; i--) {
    reversedWord += word[i];
}

console.log("Reversed Word:", reversedWord);


// ===============================
// Task 10 — Mini Instagram Like System
// ===============================

let isLiked = false;
let totalLikes = 0;

function toggleLike() {

    isLiked = !isLiked;

    isLiked ? totalLikes++ : totalLikes--;

    console.log(isLiked ? "Liked ❤️" : "Like 🤍");

    console.log("Total Likes:", totalLikes);
}

toggleLike();
toggleLike();
toggleLike();