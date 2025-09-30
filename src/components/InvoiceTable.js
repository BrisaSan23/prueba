// src/components/InvoiceTable.js
// src/components/InvoiceTable.js
import React, { useMemo } from "react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

import "./agGridSetup"; // Configuración de AG Grid

import { AgGridReact } from "ag-grid-react";
import useInvoiceStore from "../store/invoiceStore";

export default function InvoiceTable() {
  const invoices = useInvoiceStore((state) => state.invoices);

  const columnDefs = useMemo(
    () => [
      { headerName: "# Factura", field: "numero", sortable: true, filter: true },
      { headerName: "Cliente", field: "cliente", sortable: true, filter: true },
      { headerName: "Fecha", field: "fecha", filter: "agDateColumnFilter" },
      { headerName: "Estado", field: "estado", filter: true },
      {
        headerName: "Monto (USD)",
        field: "monto",
        sortable: true,
        filter: "agNumberColumnFilter",
      },
    ],
    []
  );

  const defaultColDef = useMemo(
    () => ({
      flex: 1,
      minWidth: 120,
      resizable: true,
      floatingFilter: true,
    }),
    []
  );

  return (
    <div className="mt-4">
      <div className="bg-white shadow-lg rounded-lg p-4">
        {/* Encabezado de la tarjeta */}
        <div className="flex justify-between items-center border-b pb-2 mb-3">
          <h3 className="text-lg font-bold text-gray-700 flex items-center">
            📋 Lista de Facturas
          </h3>
        </div>

        {/* Contenedor de la tabla */}
        <div
          className="ag-theme-alpine rounded-lg overflow-hidden"
          style={{ height: "500px", width: "100%" }}
        >
          <AgGridReact
            rowData={invoices}
            columnDefs={columnDefs}
            defaultColDef={defaultColDef}
          />
        </div>
      </div>
    </div>
  );
}
