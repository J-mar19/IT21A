const readline = require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

console.log("Factorial Application");

console.log("1. Say Hello");
console.log("2. Compute Factorial");
console.log("3. Exit");

rl.question("Enter your choice (1-3)", choice =>{
    if(choice==="1"){
        console.log("Hello World");
    } else if (choice ==="2"){
        console.log("Factorial");
        rl.question("Enter a numebr for a factorial:", (numStr) =>{
            let num = parseInt(numStr);

            if(isNaN(num)|| num<0){
                console.log("Please enter a non-negative interger");
            } else {

                let fact = 1;

                for (let i = 1; i <= num; i++){
                    fact *=i;
                }
                console.log("The factorial of "+ num + " is " + fact);
            }
        });

    } else if (choice==="3"){
        console.log("Exiting program...Goodbye");
        rl.close();
    } else{
        console.log("Invalid choise. Please Try Agian");
    }

})