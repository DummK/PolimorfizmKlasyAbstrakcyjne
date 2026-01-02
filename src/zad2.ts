interface Vehicle {
    calculateCost(hours: number): number;
}

abstract class AbstractVehicle implements Vehicle {
    protected constructor(
        protected brand: string,
        protected model: string,
        protected hourlyRate: number
    ) {}

    abstract calculateCost(hours: number): number;
}

class Car extends AbstractVehicle {
    constructor(
        brand: string,
        model: string,
        hourlyRate: number,
        private doors: number,
        private airConditioningFee: number
    ) {
        super(brand, model, hourlyRate);
    }

    calculateCost(hours: number): number {
        return this.hourlyRate * hours + this.airConditioningFee;
    }
}

class Motorcycle extends AbstractVehicle {
    constructor(
        brand: string,
        model: string,
        hourlyRate: number,
        private licenseFee: number
    ) {
        super(brand, model, hourlyRate);
    }

    calculateCost(hours: number): number {
        return this.hourlyRate * hours + this.licenseFee;
    }
}

class Bicycle extends AbstractVehicle {
    constructor(
        brand: string,
        model: string,
        hourlyRate: number,
        private discountRate: number
    ) {
        super(brand, model, hourlyRate);
    }

    calculateCost(hours: number): number {
        let cost = this.hourlyRate * hours;
        if (hours > 4) cost *= 1 - this.discountRate;
        return cost;
    }
}

class RentalCalculator {
    calculate(vehicle: Vehicle, hours: number): number {
        return vehicle.calculateCost(hours);
    }
}

const vehicles: Vehicle[] = [
    new Car("Toyota", "Corolla", 50, 4, 20),
    new Motorcycle("Yamaha", "MT-07", 40, 15),
    new Bicycle("Kross", "Hexagon", 15, 0.2)
];

const calculator = new RentalCalculator();
vehicles.forEach(v => console.log(calculator.calculate(v, 5)));

