// Module 1, 2, 3. You don't need to do anything with this component (we had to comment this component for tests)

// Module 4.
// * uncomment this component (ctrl + a => ctrl + /)
// * find example https://ebook.learn.epam.com/react-fundamentals/docs/module-4/private-routes
// * use 'PrivateRoute' to navigate to the routes:
//   ** '/courses/add';
//   ** '/courses/update/:courseId'.
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#private-route-new-component

import React from "react";
import { Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import {
  getUserTokenSelector,
  getUserRoleSelector,
} from "../../store/selectors";

export const PrivateRoute = ({
  children,
  requiredRole,
  redirectTo = "/login",
}) => {
  const token = useSelector(getUserTokenSelector);
  const userRole = useSelector(getUserRoleSelector); // add logic to determine the value for the condition
  if (!token) {
    return <Navigate to="/login" />;
  }

  if (requiredRole && userRole !== requiredRole) {
    return <Navigate to={redirectTo} />;
  }

  return children;
};
