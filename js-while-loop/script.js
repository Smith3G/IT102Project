let currentInventory = 3; //Represents the number of cartons currently available.
let targetInventory = 10; //Represents the desired number of cartons.
console.log("Restocking Milk...");

while (currentInventory < targetInventory) {
        currentInventory++; // Add one carton.
        console.log(currentInventory); // Display the updated inventory. 
}
console.log("Inventory restocking complete!");