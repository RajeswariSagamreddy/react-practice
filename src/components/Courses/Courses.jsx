// Module 1:
// * render list of components using 'CourseCard' component for each course
// * render 'ADD NEW COURSE' button (reuse Button component)
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#courses-component
// * render EmptyCourseList component when no courses
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#emptycourselist-component
// * DO NOT map authors to the course inside Courses.jsx component (DO it inside CourseCard)

// Module 2:
// * render this component by route '/courses'
// * navigate to this component if 'localStorage' contains user's token
// * navigate to the route courses/add by clicking 'Add New Course' button, use 'Link' component from 'react-router-dom'
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#courses

// Module 3:
// * stop using mocked courses and authors data
// * delete props 'coursesList' and 'authorsList'
// * use useSelector to get courses and authors from the store
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#courses-component

// Module 4:
// navigate to '/courses/add' route by clicking 'ADD NEW COURSE' button in the 'EmptyCourseList'.
// show message 'You don't have permissions to create a course. Please log in as ADMIN' by clicking ADD NEW COURSE button in the 'EmptyCourseList'.
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#emptycourselist-component

// Module 5:
// * proposed cases for unit tests:
//   ** Courses should display amount of CourseCard equal length of courses array.
//   ** CourseForm should be shown after a click on the "Add new course" button.

import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

import styles from "./Courses.module.css";
import { getCoursesSelector, getUserRoleSelector } from "../../store/selectors";
import { Button } from "../../common/Button/Button";
import { CourseCard } from "./components/CourseCard/CourseCard";

export const Courses = () => {
  const coursesList = useSelector(getCoursesSelector);
  const userRole = useSelector(getUserRoleSelector); // Get user role

  return (
    <>
      {coursesList && coursesList.length > 0 ? (
        <>
          {/* Add Course Button (only for admin users) */}
          {userRole === "admin" && (
            <div className={styles.panel}>
              <Link to="/courses/add" data-testid="addCourse">
                <Button buttonText="ADD NEW COURSE" />
              </Link>
            </div>
          )}

          {/* Render List of Courses */}
          <div className={styles.coursesContainer}>
            {coursesList.map((course) => (
              <CourseCard
                course={course}
                key={course.id}
                data-testid="courseCard"
              />
            ))}
          </div>
        </>
      ) : (
        // Empty Courses List
        <div data-testid="emptyContainer" className={styles.emptyContainer}>
          <h2>Your List Is Empty</h2>
          {/* Show permissions info if user is not an admin */}
          {userRole !== "admin" && (
            <p>You do not have permissions to add a course.</p>
          )}

          {/* Add Course Button (visible only for admin users) */}
          {userRole === "admin" && (
            <Link to="/courses/add" data-testid="addCourse">
              <Button buttonText="ADD NEW COURSE" />
            </Link>
          )}
        </div>
      )}
    </>
  );
};
