/*const arrowSum=(a,b)=>{
    console.log(a+b);
};*/

// function sum(a,b){
//     console.log(a+b);
// }   

// 
let num=[1,2,3,4];
let double=num.map(function(num){
    return num*2;
});
console.log(double);

let double2=num.map(num=>num*2);
console.log(double2);