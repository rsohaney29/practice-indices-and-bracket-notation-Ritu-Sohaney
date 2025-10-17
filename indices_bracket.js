// Task 1: Create a multi-dimensional array with nine books and/or movies
let library = [
    ["The Great Gatsby", "Inception", "To Kill a Mockingbird"],
    ["1984", "The Matrix", "Pride and Prejudice"],
    ["The Lord of the Rings", "Interstellar", "The Catcher in the Rye"]
];

// Task 2: Access and log all the elements in the array using bracket notation with numbers
console.log("Item at [0][0]:", library[0][0]); // The Great Gatsby
console.log("Item at [0][1]:", library[0][1]); // Inception
console.log("Item at [0][2]:", library[0][2]); // To Kill a Mockingbird
console.log("Item at [1][0]:", library[1][0]); // 1984
console.log("Item at [1][1]:", library[1][1]); // The Matrix
console.log("Item at [1][2]:", library[1][2]); // Pride and Prejudice
console.log("Item at [2][0]:", library[2][0]); // The Lord of the Rings
console.log("Item at [2][1]:", library[2][1]); // Interstellar
console.log("Item at [2][2]:", library[2][2]); // The Catcher in the Rye

// Task 3: Access and log all the elements in the array using bracket notation with variables as indices
let row, item;
for (row = 0; row < library.length; row++) {
    for (item = 0; item < library[row].length; item++) {
        console.log(`Item at [${row}][${item}]:`, library[row][item]);
    }
}

// Task 4: Write a loop that prints all the items on the second shelf
console.log("Items on the second shelf:");
for (item = 0; item < library[1].length; item++) {
    console.log(library[1][item]);
}
