const orders = [
    { id: 1001, customer: "Ali", total: 5000, status: "delivered" },
    { id: 1002, customer: "Ahmed", total: 3000, status: "pending" },
    { id: 1003, customer: "Sara", total: 8500, status: "delivered" },
    { id: 1004, customer: "Usman", total: 2000, status: "cancelled" },
    { id: 1005, customer: "Hassan", total: 12000, status: "delivered" },
    { id: 1006, customer: "Zain", total: 4500, status: "pending" },
    { id: 1007, customer: "Ayesha", total: 7000, status: "delivered" },
    { id: 1008, customer: "Bilal", total: 1500, status: "cancelled" },
    { id: 1009, customer: "Fatima", total: 9500, status: "delivered" },
    { id: 1010, customer: "Hamza", total: 6000, status: "pending" }
];



function calculateDeliveredRevenue(orders) {

    const users = orders.filter((order) => order.status === "delivered") ;
    console.log(users)

    const totalRevenue = users.reduce((total , order)=> total + order.total , 0)


    return totalRevenue ;

    
}
console.log(calculateDeliveredRevenue(orders))