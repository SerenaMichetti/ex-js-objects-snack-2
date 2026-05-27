// 🏆 Code Question 1
// const hamburger = { name: "Cheese Burger", weight: 250 };
// const secondBurger = hamburger;
// secondBurger.name = 'Double Cheese Burger';
// secondBurger.weight = 500;
// ​
// console.log(hamburger.name); // ?
// console.log(secondBurger.name ); // ?
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

in entrambi i console.log verrà stampata la stringa 'double cheese burger'

// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

è stato creato un solo oggetto in memoria 



// 🏆 Code Question 2
// const hamburger = { 
//     name: "Cheese Burger", 
//     weight: 250,
//     ingredients: ["Cheese", "Meat", "Bread", "Tomato"]
// };
// ​
// const secondBurger = {...hamburger};
// secondBurger.ingredients[0] = "Salad";
// ​
// console.log(hamburger.ingredients[0]); // ?
// console.log(secondBurger.ingredients[0]); // ?
// P.S.: Ricordati che gli Array, come gli oggetti, sono dei Reference Type (Tipi di Riferimento)!
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?

in entrambri i console.log verrà stampato 'salad' poichè l'array non riceve una copia indipendente

// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?
sono stati creati due oggetti grazie allo spread operator



// 🏆 Code Question 3
// const hamburger = { 
//     name: "Cheese Burger", 
//     weight: 250,
//     maker: {
//         name: "Anonymous Chef",
//         restaurant: {
//             name: "Hyur's Burgers",
//             address: "Main Street, 123",
//             isOpen: true,
//         },
//         age: 29
//     }
// };
// ​
// const secondBurger = structuredClone(hamburger);
// const thirdBurger = structuredClone(hamburger);
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

in memoria avremo 3 oggetti totali, due copiati