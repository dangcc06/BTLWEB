import React, { useEffect, useState } from "react";
import { useAdmin } from "../../store/AdminContext";

export const CustomerList: React.FC = () => {
  const { customers, setCustomers } = useAdmin();
  const [loading, setLoading] = useState(true);

  const fetchCustomers = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/customer/all");
      const data = await res.json();

      setCustomers(data); // ✅ đúng schema mới: id, username, full_name, email
    } catch (err) {
      console.error("❌ Lỗi tải danh sách khách hàng:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCustomers();
  }, []);

  return (
    <div className="admin-card">
      <h3>Danh sách khách hàng</h3>

      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <div className="table-responsive">
  <table className="admin-table">
    <thead>
      <tr>
        <th>ID</th>
        <th>Username</th>
        <th>Họ tên</th>
        <th>Email</th>
      </tr>
    </thead>
    <tbody>
      {customers.map((customer) => (
        <tr key={customer.id}>
          <td>#{customer.id}</td>
          <td>{customer.username}</td>
          <td>{customer.name}</td>
          <td>{customer.email}</td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      )}
    </div>
  );
};
