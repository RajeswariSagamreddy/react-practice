import {
  getCourses,
  createCourse,
  updateCourseService,
  deleteCourseService,
} from "../../services";
import {
  setCourses,
  saveCourse,
  deleteCourse,
  updateCourse,
} from "../slices/coursesSlice";

// Create a new course
export const createCourseThunk = (courseData, token) => {
  return async function (dispatch) {
    try {
      const response = await createCourse(courseData, token); // Call the service to create a course
      if (response.success) {
        // Optionally: Fetch updated courses list after creating a new course
        const updatedCourses = await getCourses();
        dispatch(saveCourse(updatedCourses.result));
        dispatch(setCourses(updatedCourses.result));
      } else {
        console.error("Failed to create course:", response.message);
      }
    } catch (error) {
      console.error("Error in createCourseThunk:", error);
    }
  };
};

// Update an existing course
export const updateCourseThunk = (courseId, courseData, token) => {
  return async function (dispatch) {
    try {
      const response = await updateCourseService(courseId, courseData, token); // Call the service to update a course
      if (response.success) {
        // Optionally: Fetch updated courses list after updating the course
        const updatedCourses = await getCourses();
        dispatch(updateCourse(updatedCourses.result));
        dispatch(setCourses(updatedCourses.result));
      } else {
        console.error("Failed to update course:", response.message);
      }
    } catch (error) {
      console.error("Error in updateCourseThunk:", error);
    }
  };
};

// Delete a course
export const deleteCourseThunk = (courseId, token) => {
  return async function (dispatch) {
    try {
      const response = await deleteCourseService(courseId, token); // Call the service to delete a course
      if (response.success) {
        // Optionally: Fetch updated courses list after deleting the course
        dispatch(deleteCourse(courseId));
        const updatedCourses = await getCourses();
        dispatch(setCourses(updatedCourses.result));
      } else {
        console.error("Failed to delete course:", response.message);
      }
    } catch (error) {
      console.error("Error in deleteCourseThunk:", error);
    }
  };
};

// Get courses
export const getCoursesThunk = () => {
  return async function (dispatch) {
    try {
      const response = await getCourses(); // Call the service to fetch courses
      if (response.successful) {
        dispatch(setCourses(response.result)); // Update Redux state with fetched courses
      } else {
        console.error("Failed to fetch courses:", response.message);
      }
    } catch (error) {
      console.error("Error in getCoursesThunk:", error);
    }
  };
};
