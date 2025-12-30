class MilkProduct extends Product {
    #fatPercentage;

    constructor(name, price, isAvailable, fatPercentage) {
        super(name, price, isAvailable);
        this.#fatPercentage = fatPercentage;
    }

    get fatPercentage() { return this.#fatPercentage; }
    set fatPercentage(val) { this.#fatPercentage = val; }

    // Перезапись метода show
    show() {
        console.log(`[MilkProduct] Название: ${this.name}, Жирность: ${this.#fatPercentage}%, Цена: ${this.price}`);
    }

    // Перезапись метода clone
    static clone(obj) {
        return new MilkProduct(obj.name, obj.price, obj.isAvailable, obj.fatPercentage);
    }
}