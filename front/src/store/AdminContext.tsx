import React, {
  createContext,
  useState,
  useContext,
  ReactNode,
} from "react";

/* ===================== TYPES ===================== */

export interface Branch {
  id: number;
  name: string;
  address: string;
  manager: string;
  inventoryCount: number;
}

export interface Employee {
  name: string;
  role: string;
  id:string;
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

  /* ✅ CRUD LOCAL (OPTION) */
 
}

/* ===================== CONTEXT ===================== */

const AdminContext = createContext<AdminContextType | undefined>(undefined);

/* ===================== PROVIDER ===================== */

export const AdminProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  /* ✅ STATE – CHỈ LƯU, KHÔNG FETCH */
  const [branches, setBranches] = useState<Branch[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [transactions, setTransactions] = useState<InventoryTransaction[]>([]);

  /* ✅ CRUD  */
  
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
