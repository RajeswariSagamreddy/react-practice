import { getAuthors, createAuthor } from "../../services";
import { setAuthors } from "../slices/authorsSlice";

// Thunk to create a new author
export const createAuthorThunk = (authorData) => {
  return async function (dispatch) {
    try {
      const response = await createAuthor(authorData); // Call the service to create a new author
      if (response.success) {
        // Optionally fetch updated authors list after creating a new author
        const updatedAuthors = await getAuthors();
        dispatch(setAuthors(updatedAuthors.result)); // Update Redux state with the new list of authors
      } else {
        console.error("Failed to create author:", response.message);
      }
    } catch (error) {
      console.error("Error in createAuthorThunk:", error);
    }
  };
};

// Thunk to fetch authors
export const getAuthorsThunk = () => {
  return async function (dispatch) {
    try {
      const response = await getAuthors(); // Call the service to fetch authors
      if (response.success) {
        dispatch(setAuthors(response.result)); // Update Redux state with fetched authors
      } else {
        console.error("Failed to fetch authors:", response.message);
      }
    } catch (error) {
      console.error("Error in getAuthorsThunk:", error);
    }
  };
};
