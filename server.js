
const express = require('express');
const fs = require('fs');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static('public'));

// POST API
app.post('/api/bills', (req, res) => {

    console.log("API HIT:", req.body);

    const { studentName, biryani, friedRice, tea } = req.body;

    // Check student name
    if (typeof studentName !== 'string' || studentName.trim() === '') {
        return res.status(400).json({
            error: "Student name is required"
        });
    }

    // Check quantities
    if (
        !Number.isInteger(biryani) || biryani < 0 ||
        !Number.isInteger(friedRice) || friedRice < 0 ||
        !Number.isInteger(tea) || tea < 0
    ) {
        return res.status(400).json({
            error: "Invalid food quantities"
        });
    }

    // Calculate bill
    const subtotal =
        biryani * 120 +
        friedRice * 100 +
        tea * 15;

    const gst = subtotal * 0.05;
    const total = subtotal + gst;

// Read existing bills
const bills = JSON.parse(
    fs.readFileSync(__dirname + '/bills.json', 'utf8')
);

// Create new bill
const newBill = {
    billId: Date.now(),
    studentName,
    biryani,
    friedRice,
    tea,
    subtotal,
    gst,
    total
};

// Save bill
bills.push(newBill);

fs.writeFileSync(
    __dirname + '/bills.json',
    JSON.stringify(bills, null, 2)
);

console.log("Bill saved successfully!");
console.log("Saved file:", __dirname + '/bills.json');
    return res.status(201).json({
    message: "Bill generated successfully",
    ...newBill
});
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
