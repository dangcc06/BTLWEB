import React, { useEffect, useState } from "react";
import { useAdmin } from "../../store/AdminContext";

export const EmployeeList: React.FC = () => {
  const {
    employees,
    setEmployees,
    
    branches,
  } = useAdmin();

  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: "",
    role: "",
    branchId: 0,
  });

  /* ✅ FETCH EMPLOYEE */
  const fetchEmployees = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/employee/all");
      const data = await res.json();
      setEmployees(data);
    } catch (err) {
      console.error("❌ Lỗi load employee:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  
   
  return (
    <div className="admin-card">
      

      {/* ✅ TABLE */}
      {loading ? (
        <p>Đang tải...</p>
      ) : (
        <div className="table-responsive">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Tên</th>
                <th>Chức vụ</th>
                <th>Mã NV</th>
                <th>Ngày sinh</th>
                <th>Địa chỉ</th>
                <th>SDT</th>
                <th>Email</th>
                <th>Lương</th>
              </tr>
            </thead>
            <tbody>
              {employees.map((emp) => (
                <tr key={emp.id}>
                  <td>{emp.name}</td>
                  <td>{emp.role}</td>
                  <td>{emp.id}</td>
                  <td>{emp.birthDate}</td>
                  <td>{emp.address}</td>
                  <td>{emp.phone}</td>
                  <td>{emp.email}</td>
                  <td>{emp.salary}</td>
                  
                  
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
