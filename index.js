const products = [
    new MilkProduct("Молоко", 90, true, 3.2),
    new MilkProduct("Сливки", 150, true, 20)
];

console.log("--- 1. Демонстрация метода show() ---");
products.forEach(p => p.show());

console.log("\n--- 2. Демонстрация copy() ---");
const p1 = products[0];
const p1Copy = p1.copy();
console.log("Это одна и та же ссылка?", p1 === p1Copy); // true

console.log("\n--- 3. Демонстрация static clone() ---");
const p2 = products[1];
const p2Clone = MilkProduct.clone(p2);
console.log("Это разные объекты?", p2 !== p2Clone); // true
console.log("Клон:");
p2Clone.show();

console.log("\n--- 4. Демонстрация delete() ---");
p2Clone.delete();
p2Clone.show(); // Выведет null