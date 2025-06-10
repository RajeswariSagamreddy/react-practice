// Module 1. You don't need to do anything with this component (we had to comment this component for 1st module tests)

// Module 2.
// * uncomment this component (ctrl + a => ctrl + /)
// * finish markup according to the figma https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2927-216&mode=design&t=0FIG0iRzKcD0s16M-0
// * add validation for fields: all fields are required. Show validation message. https://www.figma.com/file/m0N0SGLclqUEGR6TUNvyn9/Fundamentals-Courses?type=design&node-id=2932-191&mode=design&t=0FIG0iRzKcD0s16M-0
// * render this component by route '/login'
// * use login service to submit form data and make POST API request '/login'.
// * component should have a link to the Registration page (see design)
// * save token from API after success login to localStorage.
// ** PAY ATTENTION ** token should be saved to localStorage inside login handler function after login service response
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#login-new-component

// Module 3.
// * use 'setUserData' from 'userSlice.js' to save user's name, token and email to the store after success login.
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#login-component

// Module 4.
// * use 'setUserData' from 'userSlice.js' to add user's data to store. (DO NOT use 'user/me' [GET] request)

import React, { useState } from "react";
// import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import styles from "./styles.module.css";
import { login } from "../../services";
import { Input } from "../../common/Input/Input";
import { Button } from "../../common/Button/Button";
// import { setUserData } from "../../store/slices/userSlice";

export const Login = () => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  //    const dispatch = useDispatch();
  const handleChange = (fieldName, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value,
    }));
  };

  const validate = () => {
    const newErrors = {};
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

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      console.log("Form submitted successfully:", formData);
      const data = await login(formData);
      //         dispatch(
      //             setUserData({
      //               name: data.user.name, // Assuming API returns user name
      //               email: data.user.email, // Assuming API returns user email
      //               token: data.token, // Assuming API returns token
      //             })
      //         );
      localStorage.setItem("token", data.token);
      navigate("/courses");
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className={styles.container}>
      <h1>Login</h1>
      <div className={styles.formContainer}>
        <form onSubmit={handleSubmit}>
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
          If you don't have an account you may&nbsp;{" "}
          <Link to="/registration">Registration</Link>
        </p>
      </div>
    </div>
  );
};
