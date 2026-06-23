import PageHeader from "../components/PageHeader";
import orders from "../data/orders";
import { useState } from "react";

export default function Orders() {

    // 🔥 STATE
    const [orderList, setOrderList] = useState(orders);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        id: "",
        customerName: "",
        status: "Pending",
        totalPrice: "",
        orderDate: ""
    });

    // 🔧 HANDLE INPUT
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // 🔧 HANDLE SUBMIT
    const handleSubmit = () => {
        // validasi sederhana
        if (!formData.id || !formData.customerName) {
            alert("ID dan Customer wajib diisi!");
            return;
        }

        setOrderList([...orderList, formData]);

        // reset form
        setFormData({
            id: "",
            customerName: "",
            status: "Pending",
            totalPrice: "",
            orderDate: ""
        });

        setShowForm(false);
    };

    return (
        <div>

            {/* HEADER */}
            <PageHeader
                title="Order List"
                breadcrumb={["Home", "Orders"]}
            >
                <button
                    onClick={() => setShowForm(true)}
                    className="bg-hijau text-white px-4 py-2 rounded-lg"
                >
                    Add Order
                </button>
            </PageHeader>

            {/* 🔥 FORM (modal biar rapi) */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">

                        <h2 className="text-xl font-bold mb-4">Add Order</h2>

                        <input
                            name="id"
                            value={formData.id}
                            onChange={handleChange}
                            placeholder="Order ID"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            name="customerName"
                            value={formData.customerName}
                            onChange={handleChange}
                            placeholder="Customer Name"
                            className="border p-2 w-full mb-2"
                        />

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                            className="border p-2 w-full mb-2"
                        >
                            <option>Pending</option>
                            <option>Completed</option>
                            <option>Cancelled</option>
                        </select>

                        <input
                            name="totalPrice"
                            value={formData.totalPrice}
                            onChange={handleChange}
                            placeholder="Total Price"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            type="date"
                            name="orderDate"
                            value={formData.orderDate}
                            onChange={handleChange}
                            className="border p-2 w-full mb-3"
                        />

                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => setShowForm(false)}
                                className="bg-gray-400 text-white px-4 py-2 rounded"
                            >
                                Cancel
                            </button>

                            <button
                                onClick={handleSubmit}
                                className="bg-hijau text-white px-4 py-2 rounded"
                            >
                                Save
                            </button>
                        </div>

                    </div>
                </div>
            )}

            {/* TABLE */}
            <div className="p-5">
                <table className="w-full bg-white shadow rounded-lg">
                    <thead>
                        <tr className="text-left border-b">
                            <th className="p-3">Order ID</th>
                            <th className="p-3">Customer</th>
                            <th className="p-3">Status</th>
                            <th className="p-3">Price</th>
                            <th className="p-3">Date</th>
                        </tr>
                    </thead>

                    <tbody>
                        {orderList.map((order) => (
                            <tr key={order.id} className="border-b hover:bg-gray-100">
                                <td className="p-3">{order.id}</td>
                                <td className="p-3">{order.customerName}</td>
                                <td className="p-3">{order.status}</td>
                                <td className="p-3">Rp {order.totalPrice}</td>
                                <td className="p-3">{order.orderDate}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}