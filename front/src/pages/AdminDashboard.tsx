import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../components/admin/AdminLayout';
import { BranchList } from '../components/admin/BranchList';
import { InventoryOverview } from '../components/admin/InventoryOverview';
import { EmployeeList } from '../components/admin/EmployeeList';
import { CustomerList } from '../components/admin/CustomerList';
import { AdminOrders } from '../components/admin/AdminOrders';
import { useAdmin } from '../store/AdminContext';
import { Store, Users, UserCog, Activity, TrendingUp } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { branches, employees, customers, transactions } = useAdmin();
  const [activePage, setActivePage] = useState("dashboard");

  // ⭐ Thêm biến này
  const [topProducts, setTopProducts] = useState<any[]>([]);

  // Theo dõi thay đổi hashtag
  useEffect(() => {
    const updatePage = () => {
      const hash = window.location.hash.replace("#", "");
      setActivePage(hash || "dashboard");
    };

    updatePage();
    window.addEventListener("hashchange", updatePage);

    return () => window.removeEventListener("hashchange", updatePage);
  }, []);

  // ⭐ FETCH TOP PRODUCTS
  useEffect(() => {
    fetch("http://localhost:3000/api/admin/top-products")
      .then(res => res.json())
      .then(data => setTopProducts(data.data || []))
      .catch(err => console.error("Lỗi load top sản phẩm:", err));
  }, []);

  // Render theo trang
  const renderPage = () => {
    switch (activePage) {
      case "orders":
        return <AdminOrders />;
      case "branches":
        return <BranchList />;
      case "inventory":
        return <InventoryOverview />;
      case "customers":
        return <CustomerList />;
      case "employees":
        return <EmployeeList />;

      default:
        // DASHBOARD
        return (
          <div className="space-y-6">

            {/* SUMMARY CARDS */}
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-800">Tổng quan hệ thống</h2>
              <span className="text-sm text-gray-500">
                Cập nhật lần cuối: {new Date().toLocaleTimeString()}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-4">
                <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                  <Store size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tổng chi nhánh</p>
                  <p className="text-2xl font-bold">{branches.length}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-4">
                <div className="p-3 bg-green-50 text-green-600 rounded-xl">
                  <UserCog size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Tổng nhân viên</p>
                  <p className="text-2xl font-bold">{employees.length}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-4">
                <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                  <Users size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Khách hàng</p>
                  <p className="text-2xl font-bold">{customers.length}</p>
                </div>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border flex items-center gap-4">
                <div className="p-3 bg-orange-50 text-orange-600 rounded-xl">
                  <Activity size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Giao dịch gần đây</p>
                  <p className="text-2xl font-bold">{transactions.length}</p>
                </div>
              </div>
            </div>

            {/* ⭐ TOP SẢN PHẨM BÁN CHẠY */}
            <div className="bg-white rounded-2xl shadow-sm border p-6">
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="text-red-600" size={20} />
                <h3 className="text-lg font-bold">Top sản phẩm bán chạy</h3>
              </div>

              {topProducts.length === 0 ? (
                <p className="text-gray-500 text-sm">Chưa có dữ liệu.</p>
              ) : (
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b">
                      <th className="py-2">Sản phẩm</th>
                      <th className="py-2">Số lượng</th>
                      <th className="py-2">Doanh thu</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topProducts.map(item => (
                      <tr key={item.id} className="border-b hover:bg-gray-50">
                        <td className="py-3 flex items-center gap-3">
                          <img
                            src={item.image_url?.startsWith('http') ? item.image_url : `/images/${item.image_url}`}
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.onerror = null;
                              target.src = "https://placehold.co/100?text=Error";
                            }}
                            className="w-10 h-10 rounded border object-cover"
                          />
                          <span>{item.tenMatHang}</span>
                        </td>
                        <td className="py-3">{item.total_sold}</td>
                        <td className="py-3 font-semibold">
                          {new Intl.NumberFormat("vi-VN").format(item.total_revenue)} đ
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

          </div>
        );
    }
  };

  return <AdminLayout>{renderPage()}</AdminLayout>;
};