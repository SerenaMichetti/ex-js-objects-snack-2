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



// 🏆 Code Question 4
// const chef = {
//     name: "Chef Hyur",
//     age: 29,
//     makeBurger: (num = 1) => {
//         console.log(`Ecco ${num} hamburger per te!`);
//     },
// }
// ​
// const restaurant = {
//     name: "Hyur's Burgers",
//     address: {
//         street: 'Main Street',
//         number: 123,
//     },
//     openingDate: new Date(2025, 3, 11),
//     isOpen: false,
// };
// Qual è il metodo migliore per clonare l’oggetto chef, e perché?

il metodo igliore è lo spread operator perchè  crea una copia dell'oggetto ed è l'unico metodo che ti permette di copiare anche le funzioni al suo interno

// Qual è il metodo migliore per clonare l’oggetto restaurant, e perché?

il metodo migliore è lo structuredClone() perchè crea una copia dell'oggetto e ti permette di copiare anche gli ggetti complessi al suo interno



// 🎯 Code Question 5 (Bonus)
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
// const newRestaurant = {...hamburger.maker.restaurant};
// newRestaurant.name = "Hyur's II";
// newRestaurant.address = "Second Street, 12";
// const secondBurger = {...hamburger};
// secondBurger.maker.restaurant = newRestaurant;
// secondBurger.maker.name = "Chef Hyur";
// ​
// console.log(hamburger.maker.name);   "Chef Hyur"
// console.log(secondBurger.maker.name);   "Chef Hyur"
// console.log(hamburger.maker.restaurant.name);  "Hyur's II"
// console.log(secondBurger.maker.restaurant.name); "Hyur's II"
// Senza lanciare il codice, riesci a prevedere cosa viene stampato in console?
// Quanti oggetti sono stati creati in memoria durante l'esecuzione di questo codice?

sono stati creati cinque oggetti in totale