// TAB 1
// Creating Array
// Task 1
let fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits);


// Task 2
// a) Store five student names
let students = ["Jasi", "Pavi", "Shanthu", "Satha", "Anat"];
console.log(students);

// b) Store five marks
let marks = [75, 80, 65, 90, 85];
console.log(marks);

// c) Store five cities
let cities = ["Jaffna", "Colombo", "Kandy", "Galle", "Vavuniya"];
console.log(cities);


// Accessing Elements
// Task 3
let animals=["Dog", "Cat", "Rabbit", "Lion", "Tiger" ];
// First animal
console.log(animals[0]);
// Third animal
console.log(animals[2]);
// Last Animal
console.log(animals[animals.length-1]);


// Updating Elements
// Task 4
let colors=["Red","Blue","Green","Yellow"];
// Update
colors[1] = "Purple";
console.log(colors);
colors[3]="Black";
console.log(colors);


// Array Length
// Task 5
let stu = ["Dustin","Max","Will","Nancy","Hopper","Henry"]
// Total number of students
console.log(stu.length);
// First student
console.log(stu[0]);
// Last student
console.log(stu[stu.length-1]);


// Adding Elements
// Task 6
let cart=["Laptop", "Mouse"];
// Add
cart.push("Keyboard");
cart.push("Monitor");
cart.push("USB");
console.log(cart);


// Removing Elements
// Task 7
let foods=["Rice","Pizza","Burger","Pasta","Ice cream"];
// Last item
foods.pop();
console.log(foods);
// Last item again
foods.pop();
console.log(foods);


//  push() and pop()
// Task 8
let playlist=[];
// Add five songs using push()
playlist.push("Song=1");
playlist.push("Song=2");
playlist.push("Song=3");
playlist.push("Song=4");
playlist.push("Song=5");
console.log(playlist);
// Remove the last song using pop()
playlist.pop();
console.log(playlist);
console.log(playlist[playlist.length-1]);


// shift() and unshift()
// Task 9
let queue = ["John", "Sara", "David"];
// Add "Alex" to the beginning , Remove the first person.
queue.unshift("Alex");
queue.shift();
console.log(queue);


// includes()
// Task 10
let subjects = ["Maths","Science","ICT","English"];
console.log(subjects.includes("ICT"));
console.log(subjects.includes("History"));
console.log(subjects.includes("English"));


// indexOf()
// Task 11
let countries = ["Sri Lanka","India","Japan","Australia"];
console.log(countries.indexOf("Japan"));
console.log(countries.indexOf("India"));
console.log(countries.indexOf("Australia"));


// join()
// Task 12
let words = ["Welcome", "to", "JavaScript"];
// Space
console.log(words.join(" "));
// Hyphen
console.log(words.join("-"));
// Comma
console.log(words.join(","));


// reverse()
// Task 13
// Original array
let numbers = [10, 20, 30, 40, 50];
console.log("Original array:", numbers);
// Reversed array
numbers.reverse();
console.log("Reversed array:", numbers);


// sort()
// Task 14
let names = ["John","Alex","Mary","Sara"];
names.sort();
console.log(names);

  let mark = [75,90,65,100,45];
  mark.sort();
  console.log(mark);


//   slice()
// Task 15
 let months = ["January","February","March","April","May","June"];
let month = months.slice(0,3);
console.log(month);

let monthss = months.slice(3);
console.log(monthss);

let monthsss =months.slice(2,4);
console.log(monthsss);


// splice
// Task 16
let fruit = ["Apple","Banana","Orange","Mango"];
fruit.splice(1,1 , "Grapes");
console.log(fruit);

fruit.unshift("Pineapple");
console.log(fruit);


// concat()
// Task 17
let frontend = ["HTML","CSS","JavaScript"];
let backend = ["Node.js","Express"];
console.log(frontend.concat(backend)); 

