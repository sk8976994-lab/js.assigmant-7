//STEP 2 FOR LOOP
//Print roll numbers from 1 to 5
//===================================

for (let i = 1 ; i <= 5 ; i++){
    console.log("Roll Numbers:", + i);
    
}
//============================================

// STEP #3 WHILE LOOP
// Print item numbers from 1 to 3

let item = 1;

while(item <= 3){
    console.log("item Number:" , + item);
    item++;
}

//=========================================

//STEP 4 DO-WHILE LOOP
//Ask user for pin until correct


let pin;

do{
    pin = prompt("Enter Your Pin:");
}while(pin !=="1234");

alert("pin is correct ! Access Granted.");

//===============================================
// STEP 5 USER INPUT LOOP
// Ask how many times to pint "hello" 

let times= prompt("How Many Times do You want to print hello");
for(let i = 1 ; i <= times ; i++){
    console.log("Hello");
    
}

//================================================================

// BONUS PART
//Print numbers from 10 to 1

for(let i = 10 ; i>=1 ; i--){
    console.log(i);
    
}


// print even numbers from 1 to 10

for(let i = 1; i<= 10; i++){
    if( i % 2 === 0);
    console.log("Even Numbers:", + i);
    
}

//===================================================================
