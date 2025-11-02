for (let i = 0; i <= 5; i++) {
    //  console.log(i);

}

for (let i = 1; i <= 50; i++) {
    if (i % 2 == 0) {
        // console.log(i);
    }
}

//WAP to print numbers which are divisible by 12 and not by 3 between 1 to 100

for (a = 1; a <= 100; a++) {
    if (a % 11 == 0 && a % 3 != 0) {
        // console.log(a);

    }
}

//WAP to print numbers which are divisible by 3 and 5  and are also odd between 186 to 1523

for (let b = 186; b <= 1523; b++) {
    if (b % 3 == 0 && b % 5 == 0 && b % 2 != 0) {
        // console.log(b);

    }
}


//while loop

let z = 10
while (z <= 20) {
    console.log(z);
    z++;
    console.log(z);
    console.log("-----");
}

correct_pass = "admin123"

pass = "admin123"

while (pass == correct_pass) {
    console.log("correct password");
    break;
}

let v = 0
while (v <= 5) {
    v++
    if (v == 3) {
        continue;
    }
}
    console.log(v);


    //Do While Loop

    let c = 15
    do {
        c++;
        //console.log(c);

    }  while (c <= 15)
        
   // WAP to print all the numbers which are divisible by 7 and 11 between 1 to 1000.
   
for (let n = 1; n <= 1000; n++) {
    if (n % 7== 0 && n % 11 == 0 ) {
        //console.log(n);

    }
}

let s = 1
while( s <= 1000){
 if(s % 7 == 0 && s % 11 == 0){

 console.log(s);
 }
    s++;
}