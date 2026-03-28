let demo = document.getElementById("demo");

// var, let, const
var name = "Rajan";
let age = 20;
const country = "Nepal";

demo.innerHTML += "Name: " + name + "<br>";
demo.innerHTML += "Age: " + age + "<br>";
demo.innerHTML += "Country: " + country + "<br><br>";

// function
function greet(n) {
    return "Hello " + n;
}
demo.innerHTML += greet(name) + "<br>";

// arrow function
const add = (a, b) => a + b;
demo.innerHTML += "Sum: " + add(2, 3) + "<br><br>";

// object
let student = {
    name: "Rajan",
    age: 20
};
demo.innerHTML += "Student Name: " + student.name + "<br><br>";

// map
let nums = [1, 2, 3];
let square = nums.map(n => n * n);
demo.innerHTML += "Squares: " + square + "<br>";

// filter
let even = nums.filter(n => n % 2 == 0);
demo.innerHTML += "Even: " + even + "<br><br>";

// spread
let arr1 = [1, 2];
let arr2 = [...arr1, 3, 4];
demo.innerHTML += "Array: " + arr2;