// src/App.js
import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import AppNavbar from "./components/Navbar";
import InvoiceTable from "./components/InvoiceTable";
import InvoiceForm from "./components/InvoiceForm";

function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <>
      <AppNavbar onNuevaFactura={() => setShowForm(true)} />
      <div className="container mt-4">
        <h2 className="mb-4"/>
        <InvoiceTable />
      </div>
      <InvoiceForm show={showForm} handleClose={() => setShowForm(false)} />
    </>
  );
}

export default App;




