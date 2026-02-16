const readline = require("readline");

const rl = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

function mainMune(){
console.log("Factorial Application");

console.log("1. Say Hello");
console.log("2. Compute Factorial");
console.log("3. Exit");

rl.question("Enter your choice (1-3)", choice =>{
    if(choice==="1"){
        console.log("Hello There!");
        backtoMenu();
    } else if (choice ==="2"){
        computeFactorial();
    } else if (choice==="3"){
        console.log("Exiting program...Goodbye");
        rl.close();
    } else{
        console.log("Invalid choise. Please Try Agian");
        mainMune();

    }

})
}
function computeFactorial(){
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

}
 function backtoMenu(){
    console.log("-----------");
    console.log("1. Back to Menu");
    console.log("2. Exit ");

    rl.question("What would you like to do next? (1-2) :", (backtoMenuChoice) =>{
        if(backtoMenuChoice === "1"){
            console.clear();
            mainMune();
        } else if (backtoMenuChoice === "2"){
            console.log("Exiting program...Goodbye");
            rl.close();
        } else {
            console.log("Invalid Choice. Please try Again");
            backtoMenu();
        }
    });
}
mainMune();