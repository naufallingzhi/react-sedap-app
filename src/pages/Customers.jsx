import PageHeader from "../components/PageHeader";
import customers from "../data/customers";
import { useState } from "react";

export default function Customers() {

    // 🔥 STATE
    const [customerList, setCustomerList] = useState(customers);
    const [showForm, setShowForm] = useState(false);

    const [formData, setFormData] = useState({
        id: "",
        name: "",
        email: "",
        phone: "",
        loyalty: "Bronze"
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
        // validasi simpel (biar keliatan niat)
        if (!formData.id || !formData.name) {
            alert("ID dan Name wajib diisi!");
            return;
        }

        setCustomerList([...customerList, formData]);

        // reset form
        setFormData({
            id: "",
            name: "",
            email: "",
            phone: "",
            loyalty: "Bronze"
        });

        setShowForm(false);
    };

    return (
        <div>

            {/* HEADER */}
            <PageHeader
                title="Customers"
                breadcrumb={["Home", "Customers"]}
            >
                <button
                    onClick={() => setShowForm(true)}
                    className="bg-hijau text-white px-4 py-2 rounded-lg"
                >
                    Add Customer
                </button>
            </PageHeader>

            {/* 🔥 FORM (modal versi simpel) */}
            {showForm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                    <div className="bg-white p-6 rounded-lg w-full max-w-md">

                        <h2 className="text-xl font-bold mb-4">Add Customer</h2>

                        <input
                            name="id"
                            value={formData.id}
                            onChange={handleChange}
                            placeholder="Customer ID"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Customer Name"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Email"
                            className="border p-2 w-full mb-2"
                        />

                        <input
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Phone"
                            className="border p-2 w-full mb-2"
                        />

                        <select
                            name="loyalty"
                            value={formData.loyalty}
                            onChange={handleChange}
                            className="border p-2 w-full mb-3"
                        >
                            <option>Bronze</option>
                            <option>Silver</option>
                            <option>Gold</option>
                        </select>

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
                            <th className="p-3">ID</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Email</th>
                            <th className="p-3">Phone</th>
                            <th className="p-3">Loyalty</th>
                        </tr>
                    </thead>

                    <tbody>
                        {customerList.map((cust) => (
                            <tr key={cust.id} className="border-b hover:bg-gray-100">
                                <td className="p-3">{cust.id}</td>
                                <td className="p-3">{cust.name}</td>
                                <td className="p-3">{cust.email}</td>
                                <td className="p-3">{cust.phone}</td>
                                <td className="p-3">{cust.loyalty}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}