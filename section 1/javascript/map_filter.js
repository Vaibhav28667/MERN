const nums = [35, 56, 67, 78, 99, 58]
// const sqr = []
// nums.forEach((element) => {
//     sqr.push(element * element);
// })
// console.log(sqr);


//Map Method
// const sqr = nums.map ((n)=> n * n);
// console.log(sqr);

 const price = [351, 561, 673, 789, 980, 556]
 const prices = price.filter((n)=> n > 700)
 console.log(prices);
 
// //apply gst 18% on price nd stoe in new array
// const gst = price.map((p)=> p +(p * 0.18));
// console.log(gst);
// // apply discount of 17% price nd stoe in new array
// const discount = price.map((p)=> p * 0.17);
// console.log(discount);

// const prices2 = ['₹351.78', '₹561.66', '₹673.89', '₹789.99', '₹980.68','₹556.88'];
// //apply to remove ₹ nd covert it into integer form
// const cleanprices2 = prices2.map((p)=> {
//     return parseInt(p.slice(1));
// })
// console.log(cleanprices2);

//Filter Method

const even = nums.filter((n) => n % 2 === 0);//condition withoutb {} bracets
console.log(even);

const names = ['Vaibhav', 'Soumya', 'Anmol', 'Prince', 'Vivek', 'Ayushman', 'Arpita', 'Ankita'];

const upper = names.map((n) => n.toUpperCase());
console.log(upper);

const endWithA = names.filter((n) => {
    // return n[(n.length)-1]=== 'a';// check last character
    return n[0] === 'a' || n[0] === 'A'
})

console.log(endWithA);

const fullNames = ['Vaibhav Singh', 'Soumya Sharma', 'Anmol Kumar', 'Prince Dubey', 'Vivek Raj', 'Ayushman Gupta', 'Arpit Kumar', 'Ankita Pandey'];

console.log(fullNames.includes('Anmol Kumar'));

const firstNames = fullNames.map((n)=>{
    return n.split(' ')[0];// to get first name
   // return n.split(' ')[1];//to get last name
})
console.log(firstNames);

const less = names.filter((n)=>{
return n.length <= 5
})
console.log(less);

const Decimal = [2.3, 3.14, 5.3, 8.9, 6.4, 9.1, 4.5];
//first convert it into integer and then check even value nd print
console.log(Decimal.map((d) => parseInt(d)).filter((d) => d%2 == 0));

