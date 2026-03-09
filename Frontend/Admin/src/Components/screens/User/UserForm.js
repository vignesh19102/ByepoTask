import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { Form, Button, InputGroup, Row } from "react-bootstrap";
import { createUser } from "../../../client/api/UserApi";
import { fetchOrganization } from "../../../client/api/OrganizationApi";

export default function UserForm() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  // const [setOpenSection] = useState({});
  const [orgData, setOrgData] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: { status: true },
  });
  const passwordVal = watch("password");
  // const userRole = localStorage.getItem("userRole");
  const resourceOptions = ["movies", "song"];

  const loadOrganization = async () => {
    try {
      const data = await fetchOrganization();
      setOrgData(data?.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadOrganization();
  }, []);

  const [roleAccess, setRoleAccess] = useState(
    resourceOptions.reduce((acc, r) => {
      acc[r] = {
        menu: r,
        read: false,
        write: false,
        delete: false,
      };
      return acc;
    }, {}),
  );

  console.log("roleAccess", roleAccess);

  // const toggleSection = (section) => {
  //   setOpenSection((prev) => ({ ...prev, [section]: !prev[section] }));
  // };

  const onSubmit = async (data) => {
    setSaving(true);
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
        organizationId: data.organizationId,
        access: roleAccess,
        status: data.status,
      };

      const res = await createUser(payload);
      if (res?.statusCode === 201 || res?.statusCode === 200) {
        navigate("/user");
      }
    } catch (err) {
      console.error(err);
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
            form="userForm"
            variant="primary"
            disabled={saving}
          >
            {saving ? "Saving..." : "Save"}
          </Button>
          <Button
            variant="secondary"
            className="ms-2"
            onClick={() => navigate("/user")}
            disabled={saving}
          >
            Cancel
          </Button>
        </div>
      </Row>
      <Form
        id="userForm"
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
            <Form.Label>Password</Form.Label>
            <InputGroup>
              <Form.Control
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                isInvalid={!!errors.password}
                disabled={saving}
              />
              <Button
                variant="outline-secondary"
                onClick={() => setShowPassword((s) => !s)}
                tabIndex={-1}
              >
                <i
                  className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`}
                ></i>
              </Button>
            </InputGroup>
            <Form.Control.Feedback type="invalid">
              {errors.password?.message}
            </Form.Control.Feedback>
          </div>

          <div className="col-md-4">
            <Form.Label>Confirm Password</Form.Label>
            <InputGroup>
              <Form.Control
                type={showConfirm ? "text" : "password"}
                {...register("confirmPassword", {
                  required: "Please confirm your password",
                  validate: (value) =>
                    value === passwordVal || "Passwords do not match",
                })}
                isInvalid={!!errors.confirmPassword}
                disabled={saving}
              />
              <Button
                variant="outline-secondary"
                onClick={() => setShowConfirm((s) => !s)}
                tabIndex={-1}
              >
                <i
                  className={`bi ${showConfirm ? "bi-eye-slash" : "bi-eye"}`}
                ></i>
              </Button>
            </InputGroup>
            <Form.Control.Feedback type="invalid">
              {errors.confirmPassword?.message}
            </Form.Control.Feedback>
          </div>

          <div className="col-md-4">
            <Form.Label>Role</Form.Label>
            <Form.Select
              {...register("role", { required: "Please select a role" })}
              isInvalid={!!errors.role}
              disabled={saving}
            >
              <option value="">Select role</option>
              <option value="admin">admin</option>
              <option value="user">user</option>
            </Form.Select>
            <Form.Control.Feedback type="invalid">
              {errors.role?.message}
            </Form.Control.Feedback>
          </div>

          <div className="col-md-4">
            <Form.Label>Organization</Form.Label>
            <Form.Select
              {...register("organizationId", {
                required: "Please select a role",
              })}
              disabled={saving}
              isInvalid={!!errors.role}
            >
              <option value="">Select Organization</option>

              <option key={orgData?.[0]?.id} value={orgData?.[0]?.id}>
                {orgData?.[0]?.name}
              </option>
            </Form.Select>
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

          <div className="col-6">
            <h5>Access permissions</h5>

            {Object.values(roleAccess).map((item) => {
              const section = item.menu;

              return (
                <div key={section} className="mb-2">
                  <strong className="me-3">{section}</strong>

                  <div className="d-flex gap-3">
                    <label className="d-flex align-items-center gap-2">
                      <span>Read</span>
                      <Form.Check
                        type="switch"
                        checked={item.read}
                        onChange={(e) => {
                          const value = e.target.checked;

                          setRoleAccess((prev) => ({
                            ...prev,
                            [section]: {
                              ...prev[section],
                              read: value,
                              write: value ? prev[section].write : false,
                            },
                          }));
                        }}
                      />
                    </label>

                    <label className="d-flex align-items-center gap-2">
                      <span>Write</span>
                      <Form.Check
                        type="switch"
                        checked={item.write}
                        onChange={(e) => {
                          const value = e.target.checked;

                          setRoleAccess((prev) => ({
                            ...prev,
                            [section]: {
                              ...prev[section],
                              write: value,
                              read: value ? true : prev[section].read,
                            },
                          }));
                        }}
                      />
                    </label>

                    <label className="d-flex align-items-center gap-2">
                      <span>Delete</span>
                      <Form.Check
                        type="switch"
                        checked={item.delete}
                        onChange={(e) => {
                          const value = e.target.checked;

                          setRoleAccess((prev) => ({
                            ...prev,
                            [section]: {
                              ...prev[section],
                              delete: value,
                            },
                          }));
                        }}
                      />
                    </label>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Form>
    </div>
  );
}
