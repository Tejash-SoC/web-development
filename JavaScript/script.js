// console.log('Hello');
// console.log(2+3);


// var num=33;
// let num=20;
// const num2=10;

// var a = 10;
// var a = 20;
// console.log(typeof a);
// console.log(a);

// let a = 10;
// a = 20;
// console.log(a);

// const a = 10;
// console.log(a);


// ES6 = ECMA script 2015 -->developed


// let a = 10;
// var b = 20;
// const c = 30;
// console.log(typeof(a))
// console.log(typeof(b))
// console.log(typeof(c))


//                      -----if else-----

// let a = 10;
// let b = 30;
// if (a > b) {
//     console.log("a is big");
// }
// else {
//     console.log("b is big");
// }


//                      -----else if-----

// if (false) {
//     console.log('1');
// } else if (false) {
//     console.log('2');
// } else {
//     console.log('3');
// }

//                      -----Loops-----

// for ( let i = 0; i < 10; i++ ){
//     console.log(i)
// }

// c=0
// for ( let i = 0; i < 10; i++ ){
//     c+=i
// }
// console.log(c)

// s='';
// k=['T','e','j','a','s','h'];
// for ( let i = 0; i < 10; i++ ){
//     s=s+k[i];
// }
// console.log(s)


//                      -----Functions-----

// function fun(a,b) {              //Function decleration
//     console.log(a+b)
// }
// fun(1,2)

// const f= function (a,b) {        //Function Expression
//     console.log(a+b)
// }
// f(2,3)

// const f1 = (a,b) => {            //Arrow  Function
//     return a+b
// }
// console.log(f1(2,5))

// const f2 = (a,b) => a-b          //Arrow Function 
// console.log(f2(3,1))

//                         -----Arrays-----

// let data1 = [10,20,'hii',2,342,'bye']       //Decleration
// let data2 = [10,20,30,40]                   
// let newData = [10,...data1,20,...data2]
// console.log(newData)

// data1.push(201)               //Adds element at ending
// console.log(data1)
// data1.pop()                   //Removes element at ending
// console.log(data1)

// data1.unshift(100)             //Adds element at starting
// console.log(data1)
// data1.shift()                  //Removes element at starting
// console.log(data1)

// let data = [10,20,'hii',2,342,'bye']        //Array - access elements using loop
// for (let i = 0; i < data.length; i++) {
//     console.log(data[i])


//                          -----Objects-----

// let data = {                     //Decleration
//     id : 101,
//     name : 'Kethan',
//     age : 22,
//     techstack : ["Python","Django","React"]
// }

// let data = [                        //To create multiple objects with same name
//     {
//     id : 101,
//     name : 'Kethan',
//     age : 22,
//     techstack : ["Python","Django","React"]
// },
// {                     
//     id : 102,
//     name : 'jethan',
//     age : 22,
// },
// {                     
//     id : 103,
//     name : 'bethan',
//     age : 22,
// }
// ]
// console.log(data[0].techstack[1])