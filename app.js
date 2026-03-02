// ტრანზაქციების მასივი

// let trasactions = [
//   {
//     id: 1,
//     type: "income",
//     amount: 100,
//   },
//   { id: 2, type: "income", amount: 50 },
//   {
//     id: 3,
//     type: "expense",
//     amount: 30,
//   },
// ];
// let income = trasactions.filter((el) => el.type == "income").reduce((a, b)=>a=b, 0);
// let expense = trasactions,filter((el) => el.type == "expense").reduce  (( a,b ) =>a=b,0)

// let balance = income - balance

// console.log(income,expense);

//2

// let arr = [
//     {
//         name:"laptop",
//         price:1500
//     },
//      {
//         name:"tv",
//         price:500
//     }, {
//         name:"phone",
//         price:3500
//     }
// ]

// let newArr =arr.map(
//     el =>{
//         return el.price*0.8
//     }
// )

// newArr.forEach(el => console.log(el)

// );

//3

// let games = [
//   {
//     name: "gta5",
//     rating: 10,
//   },
//   {
//     mame: "cs2",
//     rating: 9,
//   },
//   {
//     mame: "Minecraft",
//     rating: 8,
//   },
// ];

// let max = games.sort((a, b) => b.rating - a.rating);
// [0];
// console.log(max);

//domm

// let names = ["jon doe", "jane doe", "gia suramelashvili","gia jajanidze"]

// names.forEach(el =>{
//     console.log(el);

//     list.innerHTML += `<li>${el} </li>`
// })

let btns = document.querySelector("#btns");

for(let i=1; i<6; i++){
    btns.innerHTML += `<button> button${i}</button>`
}

let dark = document.querySelector("#dark")

dark.addEventListener("click", ()=>(

    
))