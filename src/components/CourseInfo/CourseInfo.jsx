// This component shows information about the current chosen course.

// Module 1.
// * Use template to show course's information:
// ** ID of course;
// ** Title;
// ** Description;
// ** Duration;
// ** List of authors;
// ** Creation date;
// * use <Button /> component to replace CourseInfo component with Courses component
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-1/home-task/components#course-info

// Module 2.
// * render component by route '/courses/:courseId'
// * use 'useParam' hook to get course id, remove prop 'showCourseId'
// * remove 'onBack' prop
// * use '<Link />' instead <Button /> component for 'BACK' button
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#course-info

// Module 3.
// * remove props 'coursesList', 'authorsList'
// * use selectors from store/selectors.js to get coursesList, authorsList from store

import React from "react";
import { Link, useParams } from "react-router-dom";
import { useSelector } from "react-redux";

import { formatCreationDate, getCourseDuration } from "../../helpers";
import styles from "./styles.module.css";
// import { Button } from "../../common/Button/Button";
import { getCoursesSelector, getAuthorsSelector } from "../../store/selectors";

// props description
// * 'coursesList' - list of all courses. You need it to get chosen course from the list
// * 'authorsList' - list of all authors. You need it to get authors' names for chosen course
// * 'showCourseId' - id of chosen course. Use it to find needed course on the 'coursesList'.
export const CourseInfo = () => {
  const { courseId } = useParams();
  const coursesList = useSelector(getCoursesSelector);
  const authorsList = useSelector(getAuthorsSelector);
  const courseInfo = coursesList.find((course) => course.id === courseId);
  const getAuthorNames = (authorIds) => {
    return authorIds.map(
      (id) => authorsList.find((author) => author.id === id)?.name || "Unknown"
    );
  };

  if (!courseInfo) {
    return (
      <div className={styles.container} data-testid="courseInfo">
        <h1>Course Not Found</h1>
        <Link to="/courses">
          BACK
          {/*           <Button */}
          {/*             buttonText="BACK" */}
          {/*             handleClick={handleClick} */}
          {/*             data-testid="onBack" */}
          {/*           /> */}
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.container} data-testid="courseInfo">
      <h1>{courseInfo.title}</h1>
      <div className={styles.courseInfo}>
        <p className={styles.description}>{courseInfo.description}</p>
        <div>
          <p>
            <b>ID: </b>
            <span>{courseInfo.id}</span>
          </p>
          <p>
            <b>Duration: </b>
            <span>{getCourseDuration(courseInfo.duration)}</span>
          </p>
          <p>
            <b>Created: </b>
            <span>{formatCreationDate(courseInfo.creationDate)}</span>
          </p>
          <div>
            <b>Authors</b>
            <ul className={styles.authorsList}>
              {getAuthorNames(courseInfo.authors).map((authorName, index) => (
                <li key={index}>{authorName}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <Link to="/courses">BACK</Link>
    </div>
  );
};
