// 1)
// var input = { food: [10, 20, 30], travel: [5, 15], bills: [40, 60] }
// function sum(arr){

// let len  = 0
// for(var i=0;i<arr.length;i++){
//     len = len + arr[i]
// }

// return len}

// food = sum(input.food)
// travel = sum(input.travel)
// bills = sum(input.bills)

// input.food = food
// input.travel = travel
// input.bills = bills

// console.log(input)



// // 2)
// input  =  ["apple", "banana", "apple", "orange", "banana", "apple"]

// function count(input){

//     let out = {}
//     for(let i=0;i<input.length;i++){
//         let index = input[i]
//     if(out[index] >= 1){
//         out[index] = out[index] + 1
//     }
//     else{
//         out[index] = 1
//     }
//     }
//     return out
// }

// console.log(count(input))


// 3)
// let input = { a: "x", b: "y", c: "z" }


// function swap(input){
// let out = {}
// console.log("input is : ",input)
// for(let value in input){
//     key = input[value]
//     console.log(key,value)
//     out[key] = value

// }
// return out
// }

// console.log("output is : ",swap(input))

// 4)

// let obj = { a: 10, b: 50, c: 20 }
// function largest(obj)
// {let lar =[0]

//     console.log("input : ",obj)
// for (let key in obj){
//     let value = obj[key]

//     if (value>lar.at(-1)){

//         lar.push(value)

//     }
// }
// lar = (lar.at(-1))

// for (let key in obj){
//     value = obj[key]

//     if (value === lar){
//         console.log(key)
//     }
// }}



// largest(obj)


// 5)

// obj = { fruits: ["apple", "banana"], veggies: ["carrot", "pea"] }


// function flatten(obj) {
//     let arr = []
//     console.log("input:", obj)
//     for (let key in obj) {
//         values = obj[key]
//         for (let i = 0; i < values.length; i++) {
//             arr.push(values[i])
//         }
//     }

//     console.log("Output : ",arr)
// }


// flatten(obj)



// 6)
//     let obj = [
//       { name: "A", city: "Delhi" },
//       { name: "B", city: "Mumbai" },
//       { name: "C", city: "Delhi" }
//     ]
// out = {}
// names = []

//     for(let key in obj){
//         if(obj[key].city == 'Delhi'){
//             names.push(obj[key].name)
//             out['Delhi'] = names
//         }

//         else{
//                 out['Mumbai'] = [obj[key].name]
//             }


// }



//     console.log(out)

// --------------------------------------------------------OR-----------------------------------------

// let obj = [
//       { name: "A", city: "Delhi" },
//       { name: "B", city: "Mumbai" },
//       { name: "C", city: "Delhi" }
//     ]

// let out={}

// for(let key in obj){
//     let names = obj[key].name
//     let city = obj[key].city

//     if(out[city]){
//         out[city].push(names)

//     }

//     else{
//         out[city] = [names]
//     }
// }

// console.log(out)


// 7)

// let obj = { a: 20, b: 60, c: 40, d: 90 }
// out ={}
// for (let key in obj){
//     values = obj[key]

//     if(values>50){
//         out[key] = values
//     }
// }

// console.log(out)

// 8)
// let obj = { A: [80, 90], B: [70, 75, 85] }
//     let avg = []



//     for(let key in obj){
//         marks = obj[key]
//         sum = 0
//         for(let i=0;i<marks.length;i++){
//             sum = sum + marks[i]

//         }
//         avg.push(sum/marks.length)
//     }

//     if(avg[0]>avg[1]){
//         console.log("A")
//     }
//     else{
//         console.log("B")
//     }




// 9)

// let obj = { x: [1,2,3], y: [2,3,4], z: [4,5] }

// arr =[]
// for (let key in obj){
//     let value=obj[key]
//     for(i in value){
//         if( arr.includes(value[i])){
//             console.log("skip",value[i])

//         }
//         else{
//             console.log("added",value[i])
//             arr.push(value[i])
//         }
//     }

// }

// console.log(arr)



// 10)


// let obj = { name: "Rahul", age: 23, city: "Noida" }
// arr = ["name","city"]

// function get_value(obj,arr){
//     out = {}
//     for(let key in obj){
//         value = obj[key]

//         if(arr.includes(key)){
//             out[key] = value
//         }



//     }
//     console.log(out)
// }

// get_value(obj,["name","city"])


// 11)


// let obj = { a: 3, b: 1, c: 2 }
// arr =[]
// for (let key in obj){
//     value = obj[key]
//     var arr_temp = [key,value]
//     arr[value-1] = arr_temp

// }
// console.log(arr)


// 12)

// let obj = { a: 1, b: 2, c: 3 }
// count =0
// for(let key in obj){
//     count = count +1
// }

// console.log(count)

// 13)

// let obj = { name: "alice", city: "delhi" }
// out = {}
// for(let key in obj){
//     value = obj[key]
//     value = value[0].toUpperCase() + value.slice(1)
//     out[key] = value

// }

// console.log(out)


// 14)

// "name=Alice&age=25"


// let  obj = { name: "Alice", age: 25 }
//    let result =[]


// for (let key in obj){
//     result.push(key+"="+obj[key])
// }
// console.log(result.join("&"))



// 15)

// arr = [1,2,3,4,5,6]
// count_even=0
// count_odd = 0
// for(let i=0;i<arr.length;i++){
//     element = arr[i]
//     if(element % 2  === 0){
//         count_even=count_even +1
//     }
//     else{
//         count_odd = count_odd+1
//     }

// }

// result = {}
// result.odd = count_odd
// result.even = count_even

// console.log(result)


// 16)
// obj_1 = { a: 1, b: 2, c: 3 }
// obj_2 =  { b: 4, c: 5, d: 6 }
// result=[]
// for(let key_1 in obj_1){


//     for(let key_2 in obj_2){
//         if (key_1 === key_2){
//             result.push(key_1)
//         }

//     }
// }

// console.log(result)


// 17)

// input = [{ id: 1, name: "A" }, { id: 2, name: "B" }]

// let output = {}

// for(var i=0;i<input.length;i++){
//     output[Number(input[i].id)] = input[i]
// }

// console.log(output)

// 18)

// input = { a: 1, b: "hello", c: 3 }

// for(let key in input){
//     value = input[key]
//     if(value == Number(value)){

//     }

//     else{
//         console.log(false)
//     }
// }

// --------------------------------------INTERMEDIATE-----------------------


// 1)

// let arr = [
//   { user: "A", amount: 100 },
//   { user: "B", amount: 200 },
//   { user: "A", amount: 50 }
// ]
// result = {}
// for(let i=0;i<arr.length;i++){

//     for(let key in arr[i]){
//         value = arr[i][key]

//         if(key != 'amount'){
//             if(result[value]>0){
//         result[value] = result[value] + arr[i].amount
//             }
//         else{result[value] = arr[i].amount}

//         }

//     }
// }

// console.log(result)

// 2)


// result = {}
// let obj_1 = { a: 10, b: 20 }
// let obj_2 = { a: 5, c: 15 }



// for(let key_1 in obj_1){
//     value_1 = obj_1[key_1]
//     for(let key_2 in obj_2){
//     value_2 = obj_2[key_2]
//     if(key_1 === key_2){
//         result[key_2] = value_1+value_1
//     }
//     else{
//         result[key_2] = value_2
//         result[key_1] = value_1
//     }
//     }

// }
// console.log(result)



// 3)


// - Input:

//     ```jsx
//     expected:["a","b","c"]
//     actual:["b","c","d"]
//     ```

// - Output:   ```
// { missing:["a"], extra:["d"] }
// ```

// let expected = ["a","b","c"]
// let actual  = ["b","c","d"]

// out = {}

// for(let i = 0 ; i<expected.length;i++){
//     element_exp = expected[i]
//     for(let j=0;j<actual.length;j++){
//         element_act = actual[j]

//         if(actual.includes(element_exp)){

//         }
//         else{
//             out['missing'] = element_exp
//         } }

//         if(expected.includes(element_act)){
//         }
//         else{
//             out['extra'] = element_act

//         }
// }
// console.log(out)




// 4) sort
// let input = [
//     { name: "Alice", age: 30 },
//     { name: "Bob", age: 25 },
//     { name: "Alice", age: 22 }
// ]

// for (let j = 0; j < 2; j++) {
//     for (let i = 0; i < input.length; i++) {
//         if (i < 2) {

//             if (input[i]['name'] < input[i + 1]['name']) {
//                 console.log(input[i])
//                 console.log('in if')

//             }
//             else if (input[i]['name'] === input[i + 1]['name']) {
//                 console.log('in ===')
//                 if (input[i]['age'] > input[i + 1]['age']) {
//                     temp = input[i]
//                     input[i] = input[i + 1]
//                     input[i + 1] = temp

//                 }

//             }
//             else {
//                 temp = input[i]
//                 input[i] = input[i + 1]
//                 input[i + 1] = temp
//             }
//         }
//     }
// }
// console.log(input)


// 5)


