import { useForm } from "react-hook-form";
import loginCss from "../../../assets/css/Login.module.css";
import commonCss from "../../../assets/css/Common.module.css";
import { userLogin } from "../../../client/api/LoginApi";
import { Form, Button, InputGroup } from "react-bootstrap";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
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
    localStorage.clear();
    try {
      const payload = {
        email: data.email,
        password: data.password,
        role: "user",
      };

      let response = await userLogin(payload);

      console.log("response", response);

      if (response.statusCode === 200) {
        localStorage.setItem("login", true);
        localStorage.setItem("authToken", response.data.token);
        localStorage.setItem("userRole", response.data.role);
        localStorage.setItem(
          "userAccess",
          JSON.stringify(response.data.access),
        );

        toast.success(response.data?.message || "Login successful!", {
          position: "top-right",
          autoClose: 2000,
        });

        window.dispatchEvent(new Event("login"));
        setTimeout(() => navigate("/"), 500);
      } else {
        toast.error(
          response.message || response.data?.message || "Login failed",
          {
            position: "top-right",
            autoClose: 3000,
          },
        );
      }
    } catch (error) {
      console.log("Login Data:", error);
      toast.error(
        error.response?.data?.message ||
          "Something went wrong. Please try again.",
        {
          position: "top-right",
          autoClose: 3000,
        },
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={loginCss.loginContainer}>
      <Form className={loginCss.loginBox} onSubmit={handleSubmit(onSubmit)}>
        <h3 className={loginCss.loginTitle}>User Login</h3>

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
              Logging in...
            </>
          ) : (
            "Login"
          )}
        </Button>

        {/* <div className="mb-3 text-center">
          <span>Don't have an account? </span>
          <Button variant="link" onClick={() => navigate("/signup")}>
            Sign Up
          </Button>
        </div> */}
      </Form>
    </div>
  );
}
