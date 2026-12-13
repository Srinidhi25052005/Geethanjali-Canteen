
async function generateBill() {
    const billOutput = document.getElementById("bill");
    const name = document.getElementById("studentName").value.trim();
    const biryani = Number(document.getElementById("biryani").value);
    const friedRice = Number(document.getElementById("friedRice").value);
    const tea = Number(document.getElementById("tea").value);

    if (name === "") {
        billOutput.textContent = "Please enter student name.";
        return;
    }

    if (![biryani, friedRice, tea].every(quantity => Number.isInteger(quantity) && quantity >= 0)) {
        billOutput.textContent = "Quantities must be whole, non-negative numbers.";
        return;
    }

    try {
        const response = await fetch("/api/bills", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                studentName: name,
                biryani,
                friedRice,
                tea
            })
        });

        const bill = await response.json();
        if (!response.ok) {
            throw new Error(bill.error || "The bill could not be generated.");
        }

        billOutput.innerHTML =
            "<h3>Final Bill</h3>" +
            '<p>Student Name: <span id="bill-student-name"></span></p>' +
            "<p>Subtotal: ₹" + bill.subtotal.toFixed(2) + "</p>" +
            "<p>GST (5%): ₹" + bill.gst.toFixed(2) + "</p>" +
            "<h3>Total Amount: ₹" + bill.total.toFixed(2) + "</h3>";
        billOutput.querySelector("#bill-student-name").textContent = bill.studentName;
    } catch (error) {
        billOutput.textContent = `Unable to generate bill: ${error.message}`;
    }
}
