import React, { useState, useEffect } from "react";
import { useAdmin, Branch } from "../../store/AdminContext";
import { Edit, Trash2, Plus, X, Search, Store, Boxes } from "lucide-react";

export const BranchList: React.FC = () => {
  const { branches, refreshData } = useAdmin();
  const [inventory, setInventory] = useState([]);   
  const [searchTerm, setSearchTerm] = useState("");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);

  // ⭐ MODAL UPDATE STOCK
  const [stockModalOpen, setStockModalOpen] = useState(false);
  const [stockBranchId, setStockBranchId] = useState<number | null>(null);
  const [stockBranchName, setStockBranchName] = useState<string>("");
  const [stockAction, setStockAction] = useState<"increase" | "decrease">("increase");
  const [stockAmount, setStockAmount] = useState<number>(0);

  const [formData, setFormData] = useState({
    name: "",
    address: "",
    manager: "",
  });

  // 📌 LOAD INVENTORY
  const loadInventory = async () => {
    try {
      const res = await fetch("http://localhost:3000/api/branch/inventory");
      const data = await res.json();
      setInventory(data);
    } catch (err) {
      console.error("Load inventory failed:", err);
    }
  };

  useEffect(() => {
    loadInventory();
  }, []);

  const filteredBranches = branches.filter(branch =>
    branch.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    branch.address.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (branch?: Branch) => {
    if (branch) {
      setEditingId(branch.id);
      setFormData({
        name: branch.name,
        address: branch.address,
        manager: branch.manager || "",
      });
    } else {
      setEditingId(null);
      setFormData({
        name: "",
        address: "",
        manager: "",
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const url = editingId
        ? `http://localhost:3000/api/branch/${editingId}`
        : "http://localhost:3000/api/branch";

      const method = editingId ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setIsModalOpen(false);
        refreshData();
        loadInventory();
        alert(editingId ? "Cập nhật thành công!" : "Thêm mới thành công!");
      } else {
        alert("Có lỗi xảy ra!");
      }
    } catch (error) {
      console.error(error);
      alert("Lỗi kết nối server");
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc muốn xóa chi nhánh này?")) return;

    try {
      const res = await fetch(`http://localhost:3000/api/branch/${id}`, {
        method: "DELETE",
      });

      if (res.ok) {
        refreshData();
        loadInventory();
      } else {
        alert("Xóa thất bại!");
      }
    } catch (error) {
      console.error(error);
    }
  };

  // ⭐⭐⭐ OPEN MODAL UPDATE STOCK ⭐⭐⭐
  const openStockModal = (row: any) => {
    if (row.chinhanh_id === 1) {
      alert("Không được chỉnh tồn kho trực tiếp cho trụ sở (chi nhánh 1).");
      return;
    }

    setStockBranchId(row.chinhanh_id);
    setStockBranchName(row.ten_chi_nhanh || `Chi nhánh ${row.chinhanh_id}`);
    setStockAction("increase");
    setStockAmount(0);
    setStockModalOpen(true);
  };

  // ⭐⭐⭐ SUBMIT UPDATE STOCK ⭐⭐⭐
  const submitUpdateStock = async () => {
    if (!stockBranchId) return;

    if (!stockAmount || stockAmount <= 0) {
      alert("Nhập số lượng hợp lệ (> 0)");
      return;
    }

    const amount =
      stockAction === "increase" ? stockAmount : -stockAmount;

    try {
      const res = await fetch("http://localhost:3000/api/branch/inventory/update", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ branch_id: stockBranchId, amount }),
      });

      if (res.ok) {
        alert("Cập nhật tồn kho thành công");
        setStockModalOpen(false);
        loadInventory();
        refreshData();
      } else {
        const err = await res.json();
        alert("Cập nhật thất bại: " + (err?.msg || res.statusText));
      }
    } catch (e) {
      console.error(e);
      alert("Lỗi kết nối tới server");
    }
  };

  return (
    <div className="space-y-10">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Chi nhánh hệ thống</h2>
          <p className="text-gray-500">Quản lý chi nhánh & lượng tồn kho</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
        >
          <Plus size={20} />
          <span>Thêm chi nhánh</span>
        </button>
      </div>

      {/* SEARCH */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm chi nhánh..."
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* GRID CHI NHÁNH */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBranches.map((branch) => (
          <div key={branch.id} className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 hover:shadow-md transition-shadow group">

            <div className="flex items-start justify-between mb-4">
              <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                <Store size={24} />
              </div>
              <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button onClick={() => handleOpenModal(branch)} className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                  <Edit size={18} />
                </button>
                <button onClick={() => handleDelete(branch.id)} className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  <Trash2 size={18} />
                </button>
              </div>
            </div>

            <h3 className="text-lg font-bold text-gray-900 mb-2">{branch.name}</h3>

            <div className="space-y-2 text-sm text-gray-500">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-700">Địa chỉ:</span>
                {branch.address}
              </div>

              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-700">Quản lý:</span>
                {branch.manager}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ⭐ BẢNG TỒN KHO */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Boxes size={22} className="text-green-600" />
          Tồn kho chi nhánh
        </h3>

        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b bg-gray-50">
              <th className="p-3">ID</th>
              <th className="p-3">Chi nhánh</th>
              <th className="p-3">Tổng tồn</th>
              <th className="p-3">Hành động</th>
            </tr>
          </thead>

          <tbody>
            {inventory.map((row: any) => (
              <tr key={row.id} className="border-b hover:bg-gray-50">
                <td className="p-3">{row.chinhanh_id}</td>
                <td className="p-3">{row.ten_chi_nhanh}</td>
                <td className="p-3 font-semibold text-gray-900">{row.tong_ton}</td>

                <td className="p-3">
                  <button
                    onClick={() => openStockModal(row)}
                    className="px-3 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Chỉnh sửa tồn kho
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ⭐ MODAL UPDATE STOCK ⭐ */}
      {stockModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">

            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold">Chỉnh tồn kho - {stockBranchName}</h3>
              <button onClick={() => setStockModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Hành động</label>
                <div className="flex gap-2">
                  <label className={`px-3 py-2 border rounded ${stockAction === "increase" ? "bg-green-50 border-green-300" : ""}`}>
                    <input
                      type="radio"
                      checked={stockAction === "increase"}
                      onChange={() => setStockAction("increase")}
                      className="mr-2"
                    />
                    Tăng
                  </label>

                  <label className={`px-3 py-2 border rounded ${stockAction === "decrease" ? "bg-red-50 border-red-300" : ""}`}>
                    <input
                      type="radio"
                      checked={stockAction === "decrease"}
                      onChange={() => setStockAction("decrease")}
                      className="mr-2"
                    />
                    Giảm
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm text-gray-600 mb-1">Số lượng</label>
                <input
                  type="number"
                  min={1}
                  value={stockAmount || ""}
                  onChange={(e) => setStockAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded"
                />
              </div>

              <div className="flex justify-end gap-3">
                <button onClick={() => setStockModalOpen(false)} className="px-4 py-2 bg-gray-100 rounded">Hủy</button>
                <button onClick={submitUpdateStock} className="px-4 py-2 bg-blue-600 text-white rounded">
                  Xác nhận
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ⭐ MODAL ADD/EDIT BRANCH ⭐ */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-gray-900">
                {editingId ? "Cập nhật chi nhánh" : "Thêm chi nhánh mới"}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Tên chi nhánh</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Địa chỉ</label>
                <input
                  type="text"
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Người quản lý</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                  value={formData.manager}
                  onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
                />
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                >
                  Hủy
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700"
                >
                  {editingId ? "Cập nhật" : "Thêm mới"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
