import React from "react";
import { InputGroup, Form, Button } from "react-bootstrap";

export default function SearchBar() {
  return (
    <div className="p-3 bg-light border rounded mb-3">
      <h5>🔍 Buscar Facturas</h5>
      <InputGroup className="mb-3 mt-2">
        <Form.Control placeholder="Cliente o # de factura" />
        <Button variant="primary">Buscar</Button>
      </InputGroup>
      <Button variant="success">➕ Nueva Factura</Button>
    </div>
  );
}

