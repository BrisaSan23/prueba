import React from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import useInvoiceStore from "../store/invoiceStore";

export default function InvoiceForm({ show, handleClose }) {
  const addInvoice = useInvoiceStore((state) => state.addInvoice);

  const schema = Yup.object().shape({
    cliente: Yup.string().required("El cliente es obligatorio"),
    fecha: Yup.date().required("La fecha es obligatoria"),
    monto: Yup.number().positive("Debe ser mayor a 0").required("El monto es obligatorio"),
    estado: Yup.string().oneOf(["Pagada", "Pendiente"]).required("El estado es obligatorio"),
  });

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>Nueva Factura</Modal.Title>
      </Modal.Header>
      <Formik
        initialValues={{ cliente: "", fecha: "", monto: "", estado: "Pendiente" }}
        validationSchema={schema}
        onSubmit={(values, { resetForm }) => {
          addInvoice(values);
          resetForm();
          handleClose();
        }}
      >
        {({ handleSubmit, handleChange, values, errors, touched }) => (
          <Form onSubmit={handleSubmit} className="p-3">
            <Form.Group className="mb-3">
              <Form.Label>Cliente</Form.Label>
              <Form.Control name="cliente" value={values.cliente} onChange={handleChange} isInvalid={touched.cliente && !!errors.cliente} />
              <Form.Control.Feedback type="invalid">{errors.cliente}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Fecha</Form.Label>
              <Form.Control type="date" name="fecha" value={values.fecha} onChange={handleChange} isInvalid={touched.fecha && !!errors.fecha} />
              <Form.Control.Feedback type="invalid">{errors.fecha}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Monto (USD)</Form.Label>
              <Form.Control type="number" name="monto" value={values.monto} onChange={handleChange} isInvalid={touched.monto && !!errors.monto} />
              <Form.Control.Feedback type="invalid">{errors.monto}</Form.Control.Feedback>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Estado</Form.Label>
              <Form.Select name="estado" value={values.estado} onChange={handleChange}>
                <option value="Pagada">Pagada</option>
                <option value="Pendiente">Pendiente</option>
              </Form.Select>
            </Form.Group>

            <Button type="submit" variant="primary">Guardar</Button>
          </Form>
        )}
      </Formik>
    </Modal>
  );
}
