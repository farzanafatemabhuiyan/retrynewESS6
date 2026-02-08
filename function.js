// function expression
// function sum(num1, num2){
//     return num1+num2
// }
// console.log(sum(1,2))

// // function declearation
// const nam=function (first , last){
//     return `${first} ${last}`
// }
// const name=nam("Farzana","Begum")
// console.log(name)

// arrow function//***
// single line
//  */
// const arrow =(a,b,c,d)=>a+b+(c*d);
// console.log(arrow(2,3,4,6))




//**
// multiline arrow funtion
//  */


const mult=(x,y)=>{
    if (x>y){
        console.log(`${x} is greater than ${y}`)
    }else if (y>x) {
          console.log(`${y} is greater than ${x}`)
        
    } else {
        return `both are equal`
    }{
      
    }

}
mult(2,3)