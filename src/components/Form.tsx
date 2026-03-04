import React, { useState, useMemo, useCallback, useEffect } from "react";
import { Container, Typography, Button, Box } from "@mui/material";
import type { FormType } from "../typescript/interface/form.interface";
import DynamicInput from "./DynamicInput";
import * as yup from "yup";

const defaultForm: FormType = {
  name: "",
  email: "",
  product1Qty: "",
  product1Price: "",
  product2Qty: "",
  product2Price: "",
  tax: "",
  discount: "",
};



const formSchema = yup.object({
  name: yup
    .string()
    .trim()
    .required("Name is required"),

  email: yup
    .string()
    .trim()
    .email("Invalid email format")
    .required("Email is required"),

  product1Qty: yup
    .number()
    .transform((_, originalValue) =>
      originalValue === "" ? undefined : Number(originalValue)
    )
    .typeError("Must be a number")
    .positive("Must be greater than 0")
    .required("Product 1 Quantity is required"),

  product1Price: yup
    .number()
    .transform((_, originalValue) =>
      originalValue === "" ? undefined : Number(originalValue)
    )
    .typeError("Must be a number")
    .positive("Must be greater than 0")
    .required("Product 1 Price is required"),

  product2Qty: yup
    .number()
    .transform((_, originalValue) =>
      originalValue === "" ? undefined : Number(originalValue)
    )
    .typeError("Must be a number")
    .positive("Must be greater than 0")
    .required("Product 2 Quantity is required"),

  product2Price: yup
    .number()
    .transform((_, originalValue) =>
      originalValue === "" ? undefined : Number(originalValue)
    )
    .typeError("Must be a number")
    .positive("Must be greater than 0")
    .required("Product 2 Price is required"),

  tax: yup
    .number()
    .transform((_, originalValue) =>
      originalValue === "" ? undefined : Number(originalValue)
    )
    .typeError("Must be a number")
    .min(0, "Tax cannot be negative")
    .required("Tax is required"),

  discount: yup
    .number()
    .transform((_, originalValue) =>
      originalValue === "" ? undefined : Number(originalValue)
    )
    .typeError("Must be a number")
    .min(0, "Discount cannot be negative")
    .required("Discount is required"),
});

function Form() {
  const [form, setForm] = useState<FormType>(() => {
    const saved = localStorage.getItem("optimizedForm");
    return saved ? JSON.parse(saved) : defaultForm;
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
    localStorage.setItem("optimizedForm", JSON.stringify(form));
  }, [form]);

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }, []);

  const handleBlur = useCallback(
    async (e: React.FocusEvent<HTMLInputElement>) => {
      const { name } = e.target;

      try {
        await formSchema.validateAt(name, form);
        setErrors((prev) => ({ ...prev, [name]: "" }));
      } catch (err: any) {
        setErrors((prev) => ({
          ...prev,
          [name]: err.message,
        }));
      }
    },
    [form],
  );


  const subtotal = useMemo(() => {
    const p1Qty = Number(form.product1Qty) || 0;
    const p1Price = Number(form.product1Price) || 0;
    const p2Qty = Number(form.product2Qty) || 0;
    const p2Price = Number(form.product2Price) || 0;

    return p1Qty * p1Price + p2Qty * p2Price;
  }, [
    form.product1Qty,
    form.product1Price,
    form.product2Qty,
    form.product2Price,
  ]);

  const taxAmount = useMemo(() => {
    const tax = Number(form.tax) || 0;
    return (subtotal * tax) / 100;
  }, [subtotal, form.tax]);

  const finalTotal = useMemo(() => {
    const discount = Number(form.discount) || 0;
    return subtotal + taxAmount - discount;
  }, [subtotal, taxAmount, form.discount]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();

      try {
        setErrors({});
        await formSchema.validate(form, { abortEarly: false });

        alert(`Final Total: ₹${finalTotal}`);
        console.log("Form Submitted:", form);
      } catch (err: any) {
        const validationErrors: Record<string, string> = {};

        err.inner.forEach((error: any) => {
          validationErrors[error.path] = error.message;
        });

        setErrors(validationErrors);
      }
    },
    [form, finalTotal],
  );

  return (
    <Container
      maxWidth="sm"
      
      sx={{
        backgroundColor: "#eedbf8",
        maxHeight: '100vh',
        padding: 2,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        border: "1px solid #ccc",
        borderRadius: "20px",
        boxShadow: 4,
        marginTop: 6
      }}
    >
      <Typography variant="h4" gutterBottom>
        Large Optimized Form
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box>
          <Typography variant="h6" >
            User Details
          </Typography>
          <Box sx={{ gap: 2, display: "flex", flexDirection: "row" }}>
            <DynamicInput
              label="Name"
              name="name"
              onChange={handleChange}
              placeholder="Enter name"
              onBlur={handleBlur}
              error={errors?.name}
            />
            <DynamicInput
              label="Email"
              name="email"
              onChange={handleChange}
              placeholder="Enter email"
              onBlur={handleBlur}
              error={errors?.email}
            />
          </Box>
        </Box>

        <Box>
          <Typography variant="h6" mt={1} >
            Product 1
          </Typography>
          <Box sx={{ gap: 2, display: "flex", flexDirection: "row" }}>
            <DynamicInput
              label="Product 1 Quantity"
              name="product1Qty"
              placeholder="Enter Product Quantity"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.product1Qty}
            />
            <DynamicInput
              label="Product 1 Price"
              name="product1Price"
              placeholder="Enter Product Price"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.product1Price}
            />
          </Box>
        </Box>

        <Box>
          <Typography variant="h6" mt={1} >
            Product 2
          </Typography>
          <Box sx={{ gap: 2, display: "flex", flexDirection: "row" }}>
            <DynamicInput
              label="Product 2 Quantity"
              name="product2Qty"
              placeholder="Enter Product Quantity"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.product2Qty}
            />
            <DynamicInput
              label="Product 2 Price"
              name="product2Price"
              placeholder="Enter Product Price"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.product2Price}
            />
          </Box>
        </Box>

        <Box>
          <Typography variant="h6" mt={1} >
            Other Charges
          </Typography>
          <Box sx={{ gap: 2, display: "flex", flexDirection: "row" }}>
            <DynamicInput
              label="Tax (%)"
              name="tax"
              placeholder="Enter tax percentage"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.tax}
            />

            <DynamicInput
              label="Discount"
              name="discount"
              placeholder="Enter discount"
              onChange={handleChange}
              onBlur={handleBlur}
              error={errors.discount}
            />
          </Box>
        </Box>

        <Box mt={3} sx={{ width: "100%" }}>
          <Typography>Subtotal: ₹{subtotal}</Typography>
          <Typography>Tax: ₹{taxAmount}</Typography>
          <Typography variant="h6">Final Total: ₹{finalTotal}</Typography>
        </Box>

        <Button type="submit" variant="contained" sx={{ mt: 3 }}>
          Submit
        </Button>
      </Box>
    </Container>
  );
}

export default Form;
