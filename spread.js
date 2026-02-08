// array to linear conversion with 3 dots
// get max

const arr1=[1,92,3,4,32];
const max=Math.max(...arr1);
// console.log(...arr1)
// console.log(max)
/*
To solve the reference change for  copy of array one new arry will be declear
 */


 
// const arr2=[...arr1]
const arr2=arr1
arr2.push(5);
// console.log(arr1)
const arr3=[...arr1,23,...arr2]
// console.log(arr3)

// object
const first={name:"Farzana",
    age:22,
 uni:"MIST"
}
const last={
    level:3,
    term:2
}
const all={...first,occu:"Student",...last}
// console.log(all)



//function
const result=(a,b,c)=>a+b+c;
const total=result(2,4,5);
// console.log(total)
const jog=[1,2,3]
console.log(result(...jog))

