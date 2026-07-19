// TAB 2
// Application 1 Shopping Cart
let cartt = ["Laptop", "Mouse", "Keyboard"];
// 1.display all
console.log(cartt);
// 2.add monitor
cartt.push("Monitor");
console.log(cartt);
// 3.add usb drive
cartt.push("USB Drive");
console.log(cartt);
// 4.remove last product
cartt.pop();
console.log(cartt);
// 5.replace mouse->wireless mouse
cartt[1] = "Wireless Mouse";
console.log(cartt);
// 6.check if laptop 
console.log(cartt.includes("Laptop" ));
// 7.find the index of keyboard
let carrtt=cartt.indexOf("Keyboard");
console.log(carrtt);
// 8. Display the total number of products
console.log(cartt.length);
// 9.Join all product names using commas.
console.log(cart.join(", "));
// 10.Reverse the cart.
cart.reverse();
console.log(cart);


// Application 2 Netflix Movie List
let movies = [  "Avatar",  "Batman",  "Frozen",  "Inception", "Titanic"];
// 1. Display the first movie.
console.log(movies[0]);
// 2. Display the third movie
console.log(movies[2]);
// 3. Sort the movie names alphabetically.
movies.sort();
console.log(movies);
// 4. Reverse the movie list.
movies.reverse();
console.log(movies);
// 5. Find the first movie that starts with A
let movie= movies.find(name=>name.startsWith("A"));
console.log(movie);
// 6. Find the first movie that ends with n.
let moviess= movies.find(name=>name.endsWith("n"));
console.log(moviess);
// 7. Check whether Titanic exists
console.log(movies.includes("Titanic"));
// 8. Create a new array containing the first three movies.
let firstThree = movies.slice(0, 3);
console.log(firstThree);


// Application 3 Restaurant menu
let menu = [ "Burger",  "Pizza", "Pasta", "Sandwich"];
// 1. Add Fried Rice
menu.push("Fried Rice");
console.log(menu);
// 2. Remove Pizza
menu.splice(1, 1);
console.log(menu);
// 3. Replace Burger with Chicken Burger
menu.splice(0, 1, "Chicken Burger");
console.log(menu);
// 4. Sort the menu
menu.sort();
console.log(menu);
// 5. Reverse the menu
menu.reverse();
console.log(menu);
// 6. Display the total number of food items
console.log(menu.length);