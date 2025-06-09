// Module 1. You don't need to do anything with this component (we had to comment this component for 1st module tests)

// Module 2.
// * uncomment this component (ctrl + a => ctrl + /)
// * finish markup according to the figma https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2932-219&mode=design&t=0FIG0iRzKcD0s16M-0
// * add validation for fields: all fields are required. Show validation message. https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2932-257&mode=design&t=0FIG0iRzKcD0s16M-0
// * render this component by route '/registration'
// * submit form data and make POST API request '/registration'.
// * after successful registration navigates to '/login' route.
// * component should have a link to the Login page (see design)
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#registration-new-component

import React, { useState } from "react";
import styles from "./styles.module.css";
import { useNavigate, Link } from "react-router-dom";
import { createUser } from "../../services";
import { Input } from "../../common/Input/Input";
import { Button } from "../../common/Button/Button";

export const Registration = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const handleChange = (fieldName, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name) {
      newErrors.name = "Name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      console.log("Form submitted successfully:", formData);
      const data = await createUser(formData);
      localStorage.setItem("token", data.token);
      navigate("/login");
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Registration</h1>
      <div className={styles.formContainer}>
        <form onSubmit={handleSubmit}>
          <Input
            placeholderText="Input Text"
            labelText="Name"
            onChange={(value) => handleChange("name", value)}
            data-testid="name"
          />
          {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
          <Input
            placeholderText="Input Text"
            labelText="Email"
            onChange={(value) => handleChange("email", value)}
            data-testid="email"
          />
          {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
          <Input
            placeholderText="Input Text"
            labelText="Password"
            onChange={(value) => handleChange("password", value)}
            data-testid="password"
          />
          {errors.password && <p style={{ color: "red" }}>{errors.password}</p>}
          <Button
            buttonText="Login"
            handleClick={handleSubmit}
            data-testid="login"
          />
        </form>
        <p>
          If you have an account you may&nbsp; <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
};
