
let orders = [
    {
        id: "ORD-101",
        type: "Export",
        company: "EuroFashion GmbH",
        country: "Germany",
        incoterm: "CIF",
        payment: "Letter of Credit",
        amount: 22500,
        status: "Shipped"
    },
    {
        id: "ORD-102",
        type: "Import",
        company: "Shenzhen Electronics Co",
        country: "China",
        incoterm: "FOB",
        payment: "Wire Transfer",
        amount: 12000,
        status: "Processing"
    }
];


function renderOrders() {
    const tableBody = document.getElementById("orders-table-body");
    tableBody.innerHTML = "";

    let exportCount = 0;
    let importCount = 0;
    let totalValue = 0;

    orders.forEach((order, index) => {
        if (order.type === "Export") exportCount++;
        if (order.type === "Import") importCount++;
        totalValue += Number(order.amount);

        const badgeClass = order.type === "Export" ? "badge-export" : "badge-import";

        const row = `
            <tr>
                <td><strong>${order.id}</strong></td>
                <td><span class="badge ${badgeClass}">${order.type}</span></td>
                <td>${order.company}</td>
                <td>${order.country}</td>
                <td>${order.incoterm}</td>
                <td>${order.payment}</td>
                <td>$${Number(order.amount).toLocaleString()}</td>
                <td><strong>${order.status}</strong></td>
                <td>
                    <button class="btn-status" onclick="changeStatus(${index})">Next Stage</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });

  
    document.getElementById("total-orders").innerText = orders.length;
    document.getElementById("total-exports").innerText = exportCount;
    document.getElementById("total-imports").innerText = importCount;
    document.getElementById("total-value").innerText = "$" + totalValue.toLocaleString();
}


document.getElementById("order-form").addEventListener("submit", function(e) {
    e.preventDefault();

    const newOrder = {
        id: "ORD-" + (101 + orders.length),
        type: document.getElementById("orderType").value,
        company: document.getElementById("partyName").value,
        country: document.getElementById("country").value,
        incoterm: document.getElementById("incoterm").value,
        payment: document.getElementById("paymentMethod").value,
        amount: document.getElementById("amount").value,
        status: "Pending"
    };

    orders.push(newOrder);
    renderOrders();
    this.reset(); // Clear form fields
});


function changeStatus(index) {
    const statuses = ["Pending", "Processing", "Customs Cleared", "Shipped", "Completed"];
    let currentIndex = statuses.indexOf(orders[index].status);
    let nextIndex = (currentIndex + 1) % statuses.length;
    orders[index].status = statuses[nextIndex];
    renderOrders();
}


renderOrders();
