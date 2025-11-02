const user = {
    name : "Vaibhav",
    age : 20,
    password :"123456"
}

console.log(user);

console.log(user.password);
console.log(user.age);

user.age = 25;
console.log(user);
//for adding an element
user.location = "Lko";
console.log(user);
// to display all keys and values.
console.log(Object.keys(user));
console.log(Object.values(user));

const smartphone = {
    brand : "Samsung",
    model : "Galaxy S25 Ultra",
    price : 125000,
    colors : ["Space black", "Cosmic Gray", "Cloud White"]
}

console.log(smartphone);
console.log(smartphone.colors);
console.log(smartphone.colors[0]);
//to add color in an array
smartphone.colors.push("red")
console.log(smartphone);
//to replace an element in an array
smartphone.colors[2] = "Mystic Silver"
console.log(smartphone.colors);

const laptop = [
    {
        brand: "Samsung",
        model: "Galaxy S25 Ultra",
        price: 125000,
        colors: ["Space black", "Cosmic Gray", "Cloud White"]
    },
    {
        brand: "One Plus",
        model: "OnePlus 12",
        price: 105000,
        colors: ["SeeGreen", "ocean blue", "pink"]
    },  
 
    {
        brand: "Apple",
        model: "iphone 17 promax",
        price: 150000,
        colors: ["Mint", " Gray", "violet"]
    }   

];

console.log(laptop);

// Print the third color of the second smartphone

console.log(laptop[1].colors[2]);

//replace first two colors of 3rd object with "red" and "green"
// laptop[3].colors[1,2]=("red" and "green")
// console.log(laptop[3].colors[1,2]);


// add new color "yellow" to 2nd object

// change price of 1st object to 89999
laptop.price = 89999

