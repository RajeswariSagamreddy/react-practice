import { getUserInfo, logout } from "../../services";
import { setUserData, removeUserData } from "../slices/userSlice";

export const getUserThunk = () => {
  return async function (dispatch) {
    const response = await getUserInfo();
    if (response.successful) dispatch(setUserData(response.result));
  };
};

export const logoutThunk = () => {
  return async function (dispatch) {
    const response = await logout();
    if (response.successful) dispatch(removeUserData());
  };
};
