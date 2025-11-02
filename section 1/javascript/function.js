function addnums(num1,num2){
    sum = num1 + num2
    console.log(sum);
}

addnums(45,56)
addnums(67,78)

// 2nd type function

const gtavg = function(m1,m2,m3){
    avg = (m1 +m2 +m3)/3;
    return avg;
}

// const result = getavg(67,45,78);

// console.log(result);

// WAP to create a function which calculates the percentage of marks of a student . take 5 marks

let getPer= function (M,H,E,S,C){
   getPerc = ((M+H+E+S+C) * 100) /500;
    return getPerc;
}

let result1 = getPer(45,55,65,54,95)
// console.log(result1 + "%");

function getpercentage  (m1,m2,m3,m4,m5){
    let total = m1 + m2+ m3+ m4+ m5;
    let percentage = (total / 500 )*100;
    return percentage;
}

let percentage = getpercentage(95, 85 ,75,64,55);
console.log("percentage:" + percentage + "%");

// Arrow function - 3rd type function

//Factorial of a number = 5! = 5*4*3*2*1 = 120

const factorial = (num) => {
    let f = 1;

    for (let i = 1; i<=num; i++){
        f = f * i;
    }
    return f ;
}

let fact = factorial (5);
//console.log("factorial:" + fact);

// WAP to create a function which calculates the simple interest . Take principal , rate and time as input . prt 

const SimInt = (p,r,t)=>{
    
     let si = (p * r * t) /100
    return si ;
}

let simpleinterest = SimInt (5000,50,20);
console.log("SIMPLE INTEREST: Rs." + simpleinterest);

//WAP to create a function which calculates the area of a rectangle . Take length and breadth as input.

const Area = (length,breadth)=>{

    let AOR = (length*breadth)
    return AOR;
}

let areaofrectangle = Area (45,55);
console.log("areaofrectangle:" + areaofrectangle);

//WAP to create a function which finds the numbers divisible by 5 and 11 from 65 to 265.

const divisibleby5and11 = ()=>{
    for (let i = 65 ; i <= 265 ; i++ ){
        if (i % 5 === 0 && i%11 === 0 ){
            console.log(i);
            
        }
    } 
}

divisibleby5and11();