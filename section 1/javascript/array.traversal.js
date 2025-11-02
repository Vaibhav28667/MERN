const nums = [5, 8, 6, 9, 3, 1, 0, 7, 4, 2]
// for Loop
 for (let i = 0; i < nums.length; i++) {
    console.log(nums[i]);

 }
 console.log("-------------");


// For...of Loop)(disavantage is we can't strict the index value its means from where we have to start to end) )

 for (let i of nums) {
   console.log(i);

 }
console.log("--------");

// forEach Method

nums.forEach((e, i, a) => {
      console.log(e,i,a);

 })

// WAP to store the Square of each element of nums in a new array

 const sqr = []

 nums.forEach((element) => {
     sqr.push(element * element);

 })
 console.log(sqr);

// WAP to store all even numbers from array in a new array

const even = []
 nums.forEach((e) => {
     if (e % 2 == 0) {
          even.push(e)
      }
 })
 console.log(even);

const price = [100,500,650,451,300]

let sum=0
let ne = price.length
//console.log(ne);

price.forEach((p) =>{
  sum = sum+p;
});
let avg = sum / ne;
console.log(avg);
