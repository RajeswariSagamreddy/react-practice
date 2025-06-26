import React from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import styles from "./styles.module.css";
import { Button } from "../../common/Button/Button";
import { Logo } from "./components/Logo/Logo";
import { logoutThunk } from "../../store/thunks/userThunk";
import {
  getUserTokenSelector,
  getUserNameSelector,
} from "../../store/selectors";

// Module 1:
// * add Logo and Button components
// * add Header component to the App component
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#header

// Module 2:
// * show user's name if he is logged in (use selector from store/selectors.js to get user token from store)
// * navigate to the /login route after 'LOGOUT' button click
// * hide 'LOGOUT' button and user's name for Login and Registration pages
// * remove token from localStorage by LOGOUT button click.
// ** PAY ATTATION ** token should be removed from localStorage immediately inside logout handler function
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#header

// Module 3:
// * use selector from store/selectors.js to get user's name from the store
// * remove user's data from the store. Use action 'removeUserData' from the 'src/store/slices/userSlice by LOGOUT button click
// * remove token from localStorage by LOGOUT button click.
// ** PAY ATTATION ** token should be removed from localStorage immediately inside logout handler function
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#header

// Module 4:
// make a request to lod out on 'LOGOUT' button click
// use thunk 'logoutThunk' from 'src/store/thunks/userThunk.js' and service 'logout' from 'src/services.js'
// ** PAY ATTATION ** token should be removed from localStorage immediately inside logout handler function

// Module 5:
// *proposed cases for unit tests:
//   ** Header should have logo and user's name.

export const Header = () => {
  const authToken = useSelector(getUserTokenSelector);
  const loggedInUserName = useSelector(getUserNameSelector);
  const navigate = useNavigate();
  const logoutClick = () => {
    console.log("logout button clicked");
    logoutThunk(authToken);
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className={styles.headerContainer}>
      <Logo />
      {authToken && (
        <div className={styles.userContainer}>
          <p className={styles.userName}>{loggedInUserName}</p>
          <Button
            buttonText="LOGOUT"
            handleClick={logoutClick}
            data-testid="logout-button"
          />
        </div>
      )}
    </div>
  );
};
