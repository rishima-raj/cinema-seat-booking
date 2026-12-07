
const container = document.getElementById("seat-container");

const rows = ["A", "B", "C", "D", "E", "F"];

const occupiedSeats = [
    "A2", "A5", "B3", "C4", "D2", "E5", "F3"
];

let count = 0;
let total = 0;

for (let i = 0; i < rows.length; i++) {

    const row = document.createElement("div");
    row.classList.add("row");

    for (let j = 1; j <= 6; j++) {

        const seat = document.createElement("button");

        const seatNumber = rows[i] + j;

        seat.innerText = seatNumber;
        seat.classList.add("seat");

        let price;

        if (i < 2) {
            seat.classList.add("premium");
            price = 300;
        }
        else if (i < 4) {
            seat.classList.add("executive");
            price = 200;
        }
        else {
            seat.classList.add("regular");
            price = 100;
        }

        if (occupiedSeats.includes(seatNumber)) {
            seat.classList.add("occupied");
            seat.disabled = true;
        }

        seat.addEventListener("click", function () {

            if (seat.classList.contains("selected")) {
                seat.classList.remove("selected");
                count--;
                total -= price;
            }
            else {
                seat.classList.add("selected");
                count++;
                total += price;
            }

            updateSummary();
        });

        row.appendChild(seat);
    }

    container.appendChild(row);
}

function updateSummary() {
    document.getElementById("count").innerText = count;
    document.getElementById("total").innerText = total;
}

function bookSeats() {

    if (count === 0) {
        alert("Please select a seat first!");
        return;
    }

    alert("Booking Successful! Total Amount: ₹" + total);

    const selectedSeats =
        document.querySelectorAll(".seat.selected");

    selectedSeats.forEach(function (seat) {
        seat.classList.remove("selected");
        seat.classList.add("occupied");
        seat.disabled = true;
        occupiedSeats.push(seat.innerText);
    });

    count = 0;
    total = 0;

    updateSummary();
}
