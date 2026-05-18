// ====1===

function currentDateTime() {
    var now = new Date();
    document.write("Current Date & Time: " + now);
}
currentDateTime();
// ====2====
function greetUser(firstName, lastName) {
    var fullName = firstName + " " + lastName;
    document.write("Hello " + fullName + "!<br><br>");
}

greetUser("Saba", "Tariq");

// =====3=====
function addNumbers(num1, num2) {
    return num1 + num2;
}
var sum = addNumbers(10, 20);
document.write("Sum: " + sum );

// ======4====
function calculator(num1, num2, operator) {
    var result;

    if (operator === "+") {
        result = num1 + num2;
    } else if (operator === "-") {
        result = num1 - num2;
    } else if (operator === "*") {
        result = num1 * num2;
    } else if (operator === "/") {
        result = num1 / num2;
    } else {
        result = "Invalid Operator";
    }

    return result;
}

document.write("Calculator Result: " + calculator(10, 5, "*") );

// =====5=====

function square(num) {
    return num * num;
}
document.write("Square: " + square(6) );

// ======6=====

function factorial(n) {
    var result = 1;

    for (var i = 1; i <= n; i++) {
        result = result * i;
    }

    return result;
}

document.write("Factorial: " + factorial(5) );

// ======7=====
function counting(start, end) {
    for (var i = start; i <= end; i++) {
        console.log(i);
    
    }
}
counting(1, 100);

// =====8=====

function calculateHypotenuse(base, perpendicular) {
    
    function calculateSquare(num) {
        return num * num;
    }

    var hypotenuse = calculateSquare(base) + calculateSquare(perpendicular);

    document.write("Base: " + base + "<br>");
    document.write("Perpendicular: " + perpendicular + "<br>");
    document.write("Hypotenuse²: " + hypotenuse + "<br>");
    document.write("Hypotenuse: " + Math.sqrt(hypotenuse));
}

calculateHypotenuse(3, 4);

// ====9=====
function calculateArea(width, height) {
    return width * height;
}

// i. Arguments as values
document.write("Area (values): " + calculateArea(5, 10) + "<br><br>");

// ii. Arguments as variables
var w = 7;
var h = 4;
document.write("Area (variables): " + calculateArea(w, h) + "<br><br>");

// =====10====
function isPalindrome(str) {
    var reversed = str.split("").reverse().join("");

    if (str === reversed) {
        return str + " is a Palindrome";
    } else {
        return str + " is NOT a Palindrome";
    }
}

document.write(isPalindrome("madam") + "<br>");
document.write(isPalindrome("hello") + "<br><br>");

// ======11=====
function capitalizeWords(str) {
    var words = str.split(" ");

    for (var i = 0; i < words.length; i++) {
        words[i] = words[i][0].toUpperCase() + words[i].slice(1);
    }

    return words.join(" ");
}

var text = "the quick brown fox";
document.write("Original String: " + text + "<br>");
document.write("Converted String: " + capitalizeWords(text));

// =====12====

// Function to count occurrences of a specific letter in a string
function countLetter(str, letter) {
    var count = 0;

    // Convert both to lowercase for case-insensitive matching
    str = str.toLowerCase();
    letter = letter.toLowerCase();

    for (var i = 0; i < str.length; i++) {
        if (str[i] === letter) {
            count++;
        }
    }

    return count;
}
// ==========13=====

var result = countLetter("JSResourceS.com", "o");

document.write("String: JSResourceS.com<br>");
document.write("Letter: o<br>");
document.write("Occurrences: " + result);

// =====14====


// Function to calculate circumference of a circle
function calcCircumference(radius) {
    var circumference = 2 * Math.PI * radius;
    document.write("The circumference is " + circumference + "<br>");
}

// Function to calculate area of a circle
function calcArea(radius) {
    var area = Math.PI * radius * radius;
    document.write("The area is " + area + "<br>");
}

var radius = 5;

document.write("Radius: " + radius + "<br><br>");

calcCircumference(radius);
calcArea(radius);