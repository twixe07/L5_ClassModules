class Product {
    #name;
    #price;
    #isAvailable;

    constructor(name, price, isAvailable) {
        this.#name = name;
        this.#price = price;
        this.#isAvailable = isAvailable;
    }
    get name() { return this.#name; }
    set name(val) { this.#name = val; }

    get price() { return this.#price; }
    set price(val) { this.#price = val; }

    get isAvailable() { return this.#isAvailable; }
    set isAvailable(val) { this.#isAvailable = val; }

    #sellItem() {
        this.#isAvailable = false;
        console.log(`[LOG]: Товар ${this.#name} продан.`);
    }


    show() {
        console.log(`[Product] Название: ${this.#name}, Цена: ${this.#price}, Доступно: ${this.#isAvailable}`);
    }

    delete() {
        this.#name = null;
        this.#price = null;
        this.#isAvailable = null;
        console.log("Объект очищен.");
    }

    copy() {
        return this;
    }

    static clone(obj) {
        return new Product(obj.name, obj.price, obj.isAvailable);
    }
}