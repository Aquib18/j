function sayMyName () {
    console.log("A");
    console.log("Q");
    console.log("U");
    console.log("I");
    console.log("B");
}

 sayMyName ()

 function addTwoNumbers(number1, number2){
    console.log(number1 + number2);
 }

 addTwoNumbers(3,4)

 function loginUserMessage(username = "sam"){
    if(!username){
        console.log("Please enter a username");
        return
    }
    return `${username} just logged in`
 }

 console.log(loginUserMessage())
 
//  console.log(loginUserMessage("hitesh"))   


//--------- (...num)= dot dot is also known as rest operator and spread operator according to use

function calculateCartPrice(...num1){  
    return num1
}

console.log(calculateCartPrice(200, 400, 500))

const user = {
    username: "aquib",
    price: 199
}

function handleObject(anyobject){
    console.log(`Username is ${anyobject.username} and price is ${anyobject.price}`);
}

handleObject({
    username: "sam",
    price: 399
})

const myNewArray = [200, 300,500,100]

function returnSecondValue(getArray){
    return getArray[1 ]
}

console.log(returnSecondValue(myNewArray));
console.log(returnSecondValue([200, 500,400,1000]));