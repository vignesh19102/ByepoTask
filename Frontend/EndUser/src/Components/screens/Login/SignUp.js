import { useForm } from "react-hook-form";
import loginCss from "../../../assets/css/Login.module.css";
import commonCss from "../../../assets/css/Common.module.css";
import { createUser } from "../../../client/api/UserApi";
import { Form, Button, InputGroup } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { userSignUp } from "../../../client/api/LoginApi";

export default function SignUp() {
  const navigate = useNavigate();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    try {
      const payload = {
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
        organizationId: "rPzE8jxkRPpI9qAnewBa",
        access: [
          { menuId: "movies", read: true, write: false, delete: false },
          { menuId: "Song", read: true, write: false, delete: false },
        ],
        status: true,
      };

      const res = await userSignUp(payload);
      if (res?.statusCode === 201 || res?.statusCode === 200) {
        toast.success(res.message || "User registered", {
          position: "top-right",
          autoClose: 2000,
        });
        navigate("/");
      } else {
        toast.error(res.message || "Registration failed", {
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
    setIsSubmitting(false);
  };

  return (
    <div className={loginCss.loginContainer}>
      <Form className={loginCss.loginBox} onSubmit={handleSubmit(onSubmit)}>
        <h3 className={loginCss.loginTitle}>Sign Up</h3>

        <div className="mb-3">
          <Form.Label className="fw-semibold">
            Name <span className={commonCss.mandatoryStar}>*</span>
          </Form.Label>
          <div className="">
            <Form.Control
              type="text"
              placeholder="Enter your name"
              {...register("name", { required: "Name is required" })}
              isInvalid={!!errors.name}
              disabled={isSubmitting}
            />
            <Form.Control.Feedback type="invalid">
              {errors.name?.message}
            </Form.Control.Feedback>
          </div>
        </div>

        <div className="mb-3">
          <Form.Label className="fw-semibold">
            Email Address <span className={commonCss.mandatoryStar}>*</span>
          </Form.Label>
          <div className="">
            <Form.Control
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Please enter a valid email address",
                },
              })}
              isInvalid={!!errors.email}
              disabled={isSubmitting}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
          </div>
        </div>

        <div className="mb-3">
          <Form.Label className="fw-semibold">
            Password <span className={commonCss.mandatoryStar}>*</span>
          </Form.Label>
          <div className="">
            <InputGroup>
              <Form.Control
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Password must be at least 6 characters",
                  },
                })}
                isInvalid={!!errors.password}
                disabled={isSubmitting}
              />

              <Button
                variant="outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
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
        </div>

        <div className="mb-3">
          <Form.Label className="fw-semibold">
            Role <span className={commonCss.mandatoryStar}>*</span>
          </Form.Label>
          <Form.Select
            {...register("role", { required: "Role is required" })}
            isInvalid={!!errors.role}
            disabled={isSubmitting}
          >
            <option value="">Select role</option>
            <option value="admin">Admin</option>
            <option value="user">User</option>
          </Form.Select>
          <Form.Control.Feedback type="invalid">
            {errors.role?.message}
          </Form.Control.Feedback>
        </div>

        <Button
          type="submit"
          variant="primary"
          className="w-100 py-2 fw-semibold login-button"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <span
                className="spinner-border spinner-border-sm me-2"
                role="status"
                aria-hidden="true"
              ></span>
              Signing up...
            </>
          ) : (
            "Sign Up"
          )}
        </Button>
        <div className="mb-3 text-center">
          <span>Already have an account </span>
          <Button variant="link" onClick={() => navigate("/")}>
            login
          </Button>
        </div>
      </Form>
    </div>
  );
}
