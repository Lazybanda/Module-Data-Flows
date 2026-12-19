let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

function printReceipt(arr) {
  let receipt = `QTY     ITEM                TOTAL\n`;
  let total = 0;

  arr.forEach((element) => {
    const { itemName, quantity, unitPricePence } = element;

    receipt += ` ${quantity}       ${itemName}           ${((unitPricePence * quantity) / 100).toFixed(2)}\n`;

    total += (quantity * unitPricePence) / 100;
  });

  return `${receipt}\n Total: ${total.toFixed(2)}`;
}

console.log(printReceipt(order));
