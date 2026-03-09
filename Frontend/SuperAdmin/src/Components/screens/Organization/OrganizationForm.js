import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Form, Button, Row } from "react-bootstrap";
import { toast } from "react-toastify";
import { createOrganization } from "../../../client/api/OrganizationApi";

export default function OrganizationForm() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: { status: true },
  });
  // const userRole = localStorage.getItem("userRole");

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const payload = {
        name: data.name,
        email: data.email,
        status: data.status,
      };

      const res = await createOrganization(payload);
      if (res?.statusCode === 201 || res?.statusCode === 200) {
        toast.success(res.message || "Organization created", {
          position: "top-right",
          autoClose: 2000,
        });
        navigate("/organization");
      } else {
        toast.error(res.message || "Failed to create organization", {
          position: "top-right",
          autoClose: 3000,
        });
      }
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || "Something went wrong", {
        position: "top-right",
        autoClose: 3000,
      });
    }
    setSaving(false);
  };

  return (
    <div>
      <Row className="d-flex justify-content-between">
        <h3 className="col-3">Create Organization</h3>
        <div className="col-9 d-flex justify-content-end">
          <Button
            type="submit"
            form="orgForm"
            variant="primary"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </Button>
          <Button
            variant="secondary"
            className="ms-2"
            onClick={() => navigate("/organization")}
            disabled={saving}
          >
            Cancel
          </Button>
        </div>
      </Row>
      <Form
        id="orgForm"
        onSubmit={handleSubmit(onSubmit)}
        className="d-flex flex-column justify-content-between"
      >
        <div className="row g-3">
          <div className="col-md-4">
            <Form.Label>Name</Form.Label>
            <Form.Control
              {...register("name", { required: "Name is required" })}
              isInvalid={!!errors.name}
              disabled={saving}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name?.message}
            </Form.Control.Feedback>
          </div>

          <div className="col-md-4">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
              isInvalid={!!errors.email}
              disabled={saving}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
          </div>

          <div className="col-md-4">
            <Form.Label>Status</Form.Label>
            <Form.Select
              {...register("status", { required: true })}
              disabled={saving}
            >
              <option value={true}>Active</option>
              <option value={false}>Inactive</option>
            </Form.Select>
          </div>
        </div>
      </Form>
    </div>
  );
}
