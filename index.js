// Implementing the Car class
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Creating an instance of Car
var myCar = new Car("Toyota", "Corolla", 2022);
// Calling the start method 
console.log("Car: ".concat(myCar.make, " ").concat(myCar.model, " (").concat(myCar.year, ")"));
myCar.start();
