 // const arr = ["abc",45,true,undefined,null];
 // console.log(arr);

 // console.log(typeof arr);

 // console.log(arr.length);
 // console.log(arr.length-1);

 // console.log(Array.isArray(arr));

  const movies = ["Inception","Conjuring","The Dark Knight","Baaghi 4","Thunderbolt"];
 // console.log(movies.length);
// console.log(movies[0]);// first index
 // console.log(movies[4]);// last index
 // console.log(movies[movies.length-1]); // last elememt
// console.log(movies.indexOf('Conjuring'));// -1 = NOT FOUND
// console.log(movies.at(-2));// works on negative index
// console.log(movies[2]);
// console.log(movies);
// replacing an element
// movies [4] = 'John Wick 4'
// console.log(movies);

// // adding an element
// movies.push("Pathan");// it add in the last
// console.log(movies);

// movies.unshift("Avtaar 3");// it add in the beginning
// console.log(movies);//

// // Removing an element
// movies.pop("Pathan");//remove from the end
// console.log(movies);
// movies.shift()// remove from the beginning
// console.log(movies);

// //Slicing in an array
console.log(movies.slice(1,3));
// console.log(movies.slice(2));
// console.log(movies.slice(2,100));//it will not give error it will print no. of elements left.
// console.log(movies.slice(-1));//last element
// console.log(movies.slice(-4))
// console.log(movies.slice(-4,0))

// //Splicing in a array
// console.log(movies);

// // movies.splice(2,2);// (starting index,number of element to be removed)
// // console.log(movies);
// movies.splice(1,2,"Dune","Demon Slayer")//(starting index, number of element to be removed,elements to be added)
// console.log(movies);
// //movies.splice(2, 0, "The Dark Knight", "Conjuring")// (starting index, number of element to be removed , elements to be added)
// //console.log(movies);
// movies.splice(1, 2, "Dune", "Demon Slayer","Barbie")//(starting index, number of element to be removed,elements to be added)
// console.log(movies);

 const fruits= ['Apple','Banana','Cherry','Date','Berry','Mango','Oranges']
// console.log(fruits);
// 1 - Add 'Grapes' to the end of the array.
//  fruits.push("Grapes")
// console.log(fruits);
// 2 - Remove 'Banana' from the array.
// fruits.slice(1,1)
// console.log(fruits);

// 3 - Replace 'Cherry' with 'Pineapple' using splice.
 // fruits.splice(2,2,"PineApple")
 // console.log(fruits);

// 4 - Add 'Fig' and 'Kiwi' after 'Date' using splice.
// fruits.splice(4, 0, "Fig", "Kiwi")
// console.log(fruits);

// 5 - Slice the array to get the three fruits after 'Banana'.
// console.log(fruits.slice(2, 5));

// 6 - Remove elements from the array starting from index 2 to 5.
// fruits.splice(2,4)
// console.log(fruits);

// 7 - Add 'Watermelon' at index 0.
// fruits.unshift("Watermelon")
// console.log(fruits);

// 8 - Slice the array to only contain the fruit at index 3 and fruit at position 5.
//  console.log(fruits.slice(3,5))

// 9 - Log the element at index -5.
// console.log(fruits.at(-5))
// 10 - Log the index of 'Mango' in the array.
// console.log(fruits.indexOf("Mango"));

// 11 - Log the fruit at the last index. (W/O using at() method or indexOf() method).
// console.log(fruits.length);

// 12 - Remove the 2nd,3rd, and 4th elements from the array using splice.
// fruits.splice(1,3)
//  console.log(fruits);

// 13 - Log the length of the array.
// console.log(fruits.length);

// 14 - Log index and position of 'Date', 'Banana', 'Orange' in the array.

// console.log(fruits.indexOf('Date'),(fruits.indexOf('Date')+1));
// console.log(fruits.indexOf('Banana'), (fruits.indexOf('Banana') + 1));
// console.log(fruits.indexOf('Oranges'), (fruits.indexOf('Oranges') + 1));









