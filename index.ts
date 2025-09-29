// Defining the Vehicle interface
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void; // method signature
}

// Implementing the Car class
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

// Creating an instance of Car
const myCar = new Car("Toyota", "Corolla", 2022);

// Calling the start method 
console.log(`Car: ${myCar.make} ${myCar.model} (${myCar.year})`);
myCar.start();
