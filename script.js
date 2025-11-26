// =======================================
// Fonction classique
// =======================================
function somme(a, b) {
    return a + b;
}

console.log("Fonction classique somme(3,4) :", somme(3, 4));


// =======================================
// Fonction fléchée (arrow function)
// =======================================
const mySomme = (a, b) => a + b;

console.log("Arrow function mySomme(3,4) :", mySomme(3, 4));


// =======================================
// Exemples supplémentaires avec arrow functions
// =======================================

// Arrow function 1 paramètre, retour implicite
const double = n => n * 2;
console.log("double(5) =", double(5));

// Arrow function pour calculer le carré
const carre = n => n ** 2;
console.log("carre(6) =", carre(6));

// Arrow function avec plusieurs lignes
const puissance = (a, b) => {
    const result = a ** b;
    return result;
};
console.log("puissance(2,3) =", puissance(2, 3));


// =======================================
// Factorielle avec arrow function récursive
// =======================================
const fact3 = n => (n === 0 ? 1 : n * fact3(n - 1));
console.log("fact3(4) =", fact3(4));


// =======================================
// Spread operator avec fonction
// =======================================
function produit(a, b, c) {
    return a * b * c;
}

let numbers = [2, 3, 4];
console.log("produit(...numbers) =", produit(...numbers));
