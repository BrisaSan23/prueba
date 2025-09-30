import { create } from "zustand";

const useInvoiceStore = create((set) => ({
  invoices: [
    {
      id: 1,
      numero: "INV-001",
      cliente: "Juan Pérez",
      fecha: "2025-09-20",
      estado: "Pagada",
      monto: 250,
    },
    {
      id: 2,
      numero: "INV-002",
      cliente: "María López",
      fecha: "2025-09-21",
      estado: "Pendiente",
      monto: 450,
    },
  ],
  addInvoice: (invoice) =>
    set((state) => ({
      invoices: [
        ...state.invoices,
        { id: state.invoices.length + 1, ...invoice },
      ],
    })),
}));

export default useInvoiceStore;
