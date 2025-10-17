//Task 1: Using forEach()
let cities = ["New York City","Chicago","San Francisco","New Orleans","Miami"];
let upperCities = cities.map(city => city.toUpperCase());
console.log(upperCities);
// Prints [ 'NEW YORK CITY', 'CHICAGO', 'SAN FRANCISCO', 'NEW ORLEANS', 'MIAMI' ]

//Task 2: Transforming with map()
let numbers = [1,2,3,4,5];
let squares = numbers.map(num=>num**2);
console.log(squares);
// Prints [ 1, 4, 9, 16, 25 ]

//Task 3: Filtering with filter()
let scores = [85, 42, 90, 75, 30, 100];
let highScores = scores.filter(score => score >= 80 );
console.log(highScores);
// Prints [ 85, 90, 100 ]

//Task 4: Finding with find() and findIndex()
let favoriteFood = ["hamburgers", "hot dogs", "fried chicken", "macaroni and cheese", "BBQ ribs", "pizza"];
let charFood = favoriteFood.find(char => char.length>4);
console.log(charFood);
//Prints hamburgers
let searchFood = favoriteFood.findIndex(char => char.length>4);
console.log(searchFood);
//Prints 0
