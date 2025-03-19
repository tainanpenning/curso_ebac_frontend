function ComputerComponent(brand, type, model, price){
    this.brand = brand;
    this.type = type;
    this.model = model;
    let _price = price;
    
    this.getPrice = function(){
        return _price;
    }
    
    this.setPrice = function(val){
        if (typeof val === "number"){
            _price = val;
        }
    }
}

function NewComputerComponent(brand, type, model, price){
    ComputerComponent.call(this, brand, type, model, price);

    this.showInfo = function(){
        console.log("Marca: " + this.brand);
        console.log("Tipo: " + this.type);
        console.log("Modelo: " + this.model);
        console.log("Preço: R$" + this.getPrice() + ",00");
        console.log("===============================");
    }
}

function UsedComputerComponent(brand, type, model, price){
    ComputerComponent.call(this, brand, type, model, price);
    
    this.adjustedPrice = function(){
        const usedPrice = this.getPrice() * 0.85;
        this.setPrice(usedPrice);

        return Math.round(usedPrice);
    }

    this.showInfo = function(){
        console.log("Marca: " + this.brand);
        console.log("Tipo: " + this.type);
        console.log("Modelo: " + this.model);
        console.log("Preço: R$" + this.adjustedPrice() + ",00");
        console.log("===============================");
    }
}

const product1 = new NewComputerComponent("ASUS", "Placa-Mãe", "A520m PLUS II", 630);
const product2 = new NewComputerComponent("ASUS", "GPU", "RX 6600 Dual v3", 1949);
const product3 = new UsedComputerComponent("ASUS", "Placa-Mãe", "A520m PLUS II", 630);
const product4 = new UsedComputerComponent("ASUS", "GPU", "RX 6600 Dual v3", 1949);

product1.showInfo();
product2.showInfo();
product3.showInfo();
product4.showInfo();