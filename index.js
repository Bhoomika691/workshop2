// //variables--> let,const and var
// let full_name;//declaration
// full_name="Bhoomika";//initialization
// console.log(full_name);
// //let full_name; can not redeclare a variable with let

// var last_name;
// last_name="Kurva";
// var last_name;//redeclaration is possible with var
// console.log(last_name);

// const profession="Web Developer";
// //profession="software Engineer";
// console.log(profession);

// //Data types:1.primitive data types->string,boolean,number,null and undefined
// // 2.non primitive data types->objects

// let person;
// console.log(person);

// //operators:1.Arithmetic operators-->+,-,*,/,%
// //2.Assignment operators-->=,<=,==,===,!=,!==
// //3.Logical operators-->&&,||
// //4.comparision operators-->>,<,>=,<=
// //5.bitwise operators-->&,|,^,~,<<,>>
// //6.ternary operators-->condition?true:false

// let a=10;
// let b="10";
// console.log(typeof b);
// console.log(a==b);
// console.log(a===b);

// let n=10;
// if(n>3){
//     console.log("True");
// }
// else{
//     console.log("False");
// }
// condition?statement1:statement2;
// n>3?console.log("True"):console.log("False");

// //functions
// function greet(){
//     confirm.log("hello good morning");
// }
// greet();

// let callFirstName=function(){
//     console.log("Bhoomika");
// };
// callFirstName();
// //arrow function
// let arrowFn=()=>{
//     console.log("this is an arrow function");
// };
// arrowFn();

// //parameters and arguments
// function sum(a,b){
//     console.log(a,b);
// }
// sum(2,3)

//arrays
// let arr1=[1,true,"hello"];
// console.log(arr1);
// console.log(arr1[0]);
// arr1[0]="2";
// console.log(arr1[0]);

//methods->it is a function which is executed on objects
//push(),pop(),shift(),unshift(),indexof(),length,concat,join(),reverse(),startswith()
//let arr2=[1,2,3,4,5,6];
// console.log(typeof arr2);
//  arr2.push(7);
//  arr2.pop();
// let newarr2=arr2.slice(1,4);
// console.log(newarr2);
//functionName()
//map method-->for looping we use this method
//let newarr2=[2,4,6,8,10,12];
// let newarr2=arr2.map((ele,index)=>{
//    // console.log(ele,index);
//    return ele*2;
// });
// let newarr2=arr2.map((ele,index)=>ele/2);
// console.log(newarr2);
//filter method-->it is used to filter the elements based on the condition
// let newArrarr=arr2.filter((ele,index)=>{
//     return ele<5;
    
//});
//[1,2,3,4]
//console.log(arr2);
//console.log(newArr);
// let newArr2=arr2.find((ele,index)=>{
//     return ele==3;
// });
// console.log(newArr2);
// let laptopObj={
//     name:"Lenovo",
//     core:"i7",
//     cost:10000,
//     executeFn:()=>{
//         console.log("Obj is executed");
//     },
// };
// laptopObj.name="Dell";
// laptopObj.cost=20000;
// console.log(laptopObj);
// console.log(laptopObj.name);
// console.log(laptopObj.core);
// console.log(laptopObj.executeFn);
// laptopObj.executeFn()
// arr2.push()
// let arr2=[1,2,3,4,5,6];
// console.log(arr2.length);
//for in is used for iterative object
// for each is used for iterative array
//  
// let arr2=[1,2,3,4,5,6];
// arr2.forEach((eachEle)=>{
//     console.log(eachEle);
// });
//es6 concepts
//let,arrow functions
//destructuring
// let arr2=[1,2,3,4,,5,6];
// let [firstValue,secondValue]=arr2;
// console.log(firstValue,secondValue);
//  let laptopObj={
//     name:"Lenovo",
//     core:"i7",
//     cost:10000,
//     executeFn:()=>{
//         console.log("Obj is executed");
//     },
// };
// let {core}=laptopObj;
// let num1=1;
// let num2=4;
// console.log(`the sum of num1 and num2 is ${num1+num2}`);
// //rest operator ...
// let arr1=[1,2,3];
// let arr2=[4,5,6];
// let newArr=[...arr1,...arr2];
//spraed operator ...
function sum(...nums){
    console.log(nums);
}
sum(1,2);