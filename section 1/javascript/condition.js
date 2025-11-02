let a = 55
if (a%2==0){
    let msg = "even hi hai..!!";
    const b = 20;
    var c = "This is var";
   console.log("even");
 } else{
        console.log("odd");
        
    }

//console.log(msg);//ReferenceError: msg is not defined
//console.log(b);
//console.log(c);//var is function scoped or globally scoped

//WAP to check if a user is able to vote or not.
let age = 54
if (age >18){
    console.log("he is eligible");
    
}else{
    console.log("not eligible");
    
}

// WAP to print whether a number is divisible by 3 and 12.

num1=33

//if (num1 % 3 == 0 && num1 % 12 == 0){
  //  console.log("divisible");
    
//}else{
    //console.log("not");
    
//}

if (num1 % 3 == 0 && num1 % 11 == 0){
    console.log("divisible by both");
}  else if (num1  % 3 == 0)  {
    console.log("divisible by 3");
} else if (num1  %11 == 0){
    console.log("divisible by 11");
    
}else {
    console.log("not divisible by both");
    
}
    
// WAP to check if a number is a perfect sqr

let num2 = 81

const root = num2 ** 0.5
console.log(root);

if (Number.isInteger(root)){
    console.log("perfect square - " + root );
    
}else{
    console.log("not perfect square");
    
}

//