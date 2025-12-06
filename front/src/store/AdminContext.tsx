import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
  useEffect,
} from "react";

/* ===================== TYPES ===================== */

export interface Branch {
  id: number;
  name: string;
  address: string;
  manager: string;
  stock: number;          // thêm trường mới lấy từ API tonkho_chinhanh
}


export interface Employee {
  name: string;
  role: string;
  id: string;
  birthDate: string;
  address: string;
  phone: string;
  email: string;
  salary: number;
}

export interface InventoryTransaction {
  id: number;
  productName: string;
  quantity: number;
  branchId: number;
  date: string;
}

export interface Customer {
  id: number;
  username: string;
  name: string;
  email: string;
}


/* ===================== CONTEXT TYPE ===================== */

interface AdminContextType {
  /* ✅ BRANCH */
  branches: Branch[];
  setBranches: React.Dispatch<React.SetStateAction<Branch[]>>;

  /* ✅ EMPLOYEE */
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;

  /* ✅ CUSTOMER */
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;

  /* ✅ TRANSACTION */
  transactions: InventoryTransaction[];
  setTransactions: React.Dispatch<
    React.SetStateAction<InventoryTransaction[]>
  >;

  /* ✅ UTILS */
  refreshData: () => Promise<void>;
}

/* ===================== CONTEXT ===================== */

const AdminContext = createContext<AdminContextType | undefined>(undefined);

/* ===================== PROVIDER ===================== */

export const AdminProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [branches, setBranches] = useState<Branch[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [transactions, setTransactions] = useState<InventoryTransaction[]>([]);
  const [loading, setLoading] = useState(true);

  const refreshData = async () => {
    setLoading(true);
    try {
      const [empRes, branchRes, custRes, orderRes] = await Promise.all([
        fetch("http://localhost:3000/api/employee/all"),
        fetch("http://localhost:3000/api/branch/all"),
        fetch("http://localhost:3000/api/customer/all"),
        fetch("http://localhost:3000/api/order/all"), // Use order history as transactions/orders
      ]);

      if (empRes.ok) setEmployees(await empRes.json());
      if (branchRes.ok) setBranches(await branchRes.json());
      if (custRes.ok) setCustomers(await custRes.json());
      if (orderRes.ok) {
        // Map orders to transactions format if needed, or just store them separately
        // For now, let's keep transactions as is but maybe we should add 'orders' to context
        const orders = await orderRes.json();
        // Quick adaptation for Overview: map orders to "transactions" for visual compatibility if needed
        // But better to expose orders directly. Let's update the Context Interface first.
        setTransactions(orders);
      }

    } catch (error) {
      console.error("Failed to fetch admin data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, []);

  return (
    <AdminContext.Provider
      value={{
        /* ✅ BRANCH */
        branches,
        setBranches,

        /* ✅ EMPLOYEE */
        employees,
        setEmployees,

        /* ✅ CUSTOMER */
        customers,
        setCustomers,

        /* ✅ TRANSACTION */
        transactions,
        setTransactions,

        /* ✅ UTILS */
        refreshData,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

/* ===================== HOOK ===================== */

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error("useAdmin must be used within an AdminProvider");
  }
  return context;
};
