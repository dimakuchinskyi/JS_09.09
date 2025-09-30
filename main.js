class Animal {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    makeSound() {
        return "...";
    }
}

class Dog extends Animal {
    makeSound() {
        return "Гав!";
    }
}

class Cat extends Animal {
    makeSound() {
        return "Мяу!";
    }
}

class Parrot extends Animal {
    makeSound() {
        return "Привіт!";
    }
}

class Zoo {
    constructor() {
        this.animals = [];
    }

    addAnimal(animal) {
        if (!(animal instanceof Animal)) {
            throw new Error("Можна додавати лише тварин-нащадків Animal");
        }
        this.animals.push(animal);
    }

    makeAllSounds() {
        this.animals.forEach(animal => {
            console.log(`${animal.name}: ${animal.makeSound()}`);
        });
    }

    feedAnimals() {
        this.animals.forEach(animal => {
            if (animal instanceof Dog) {
                console.log(`${animal.name}: Собака їсть м'ясо`);
            } else if (animal instanceof Cat) {
                console.log(`${animal.name}: Кіт їсть рибу`);
            } else if (animal instanceof Parrot) {
                console.log(`${animal.name}: Папуга їсть зерно`);
            } else {
                console.log(`${animal.name}: Тварина їсть їжу`);
            }
        });
    }

    transferAnimal(animal, otherZoo) {
        const idx = this.animals.indexOf(animal);
        if (idx !== -1) {
            this.animals.splice(idx, 1);
            otherZoo.addAnimal(animal);
        }
    }

    toJSON() {
        return JSON.stringify(this.animals.map(animal => ({
            type: animal.constructor.name,
            name: animal.name,
            age: animal.age
        })));
    }

    static fromJSON(json) {
        const arr = JSON.parse(json);
        const zoo = new Zoo();
        arr.forEach(obj => {
            let animal;
            if (obj.type === "Dog") animal = new Dog(obj.name, obj.age);
            else if (obj.type === "Cat") animal = new Cat(obj.name, obj.age);
            else if (obj.type === "Parrot") animal = new Parrot(obj.name, obj.age);
            else animal = new Animal(obj.name, obj.age);
            zoo.addAnimal(animal);
        });
        return zoo;
    }
}

class ZooKeeper {
    constructor(name) {
        this.name = name;
    }
    feed(animal) {
        if (animal instanceof Dog) {
            console.log(`${this.name} годує собаку: ${animal.name}`);
        } else if (animal instanceof Cat) {
            console.log(`${this.name} годує кота: ${animal.name}`);
        } else {
            console.log(`${this.name} не може годувати цю тварину`);
        }
    }
}

const zoo1 = new Zoo();
const zoo2 = new Zoo();

const dog = new Dog("Барбос", 3);
const cat = new Cat("Мурчик", 2);
const parrot = new Parrot("Кеша", 1);

zoo1.addAnimal(dog);
zoo1.addAnimal(cat);
zoo1.addAnimal(parrot);

zoo1.makeAllSounds();
zoo1.feedAnimals();

const keeper = new ZooKeeper("Олег");
keeper.feed(dog);
keeper.feed(cat);
keeper.feed(parrot);

zoo1.transferAnimal(cat, zoo2);
console.log("Зоопарк 1:", zoo1.animals.map(a => a.name));
console.log("Зоопарк 2:", zoo2.animals.map(a => a.name));

const json = zoo1.toJSON();
const restoredZoo = Zoo.fromJSON(json);
console.log("Відновлений зоопарк:", restoredZoo.animals.map(a => a.name));