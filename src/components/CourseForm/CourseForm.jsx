// Module 1. You don't need to do anything with this component (we had to comment this component for 1st module tests)

// Module 2.
// * uncomment this component (ctrl + a => ctrl + /)
// * add functionality to create new course with:
//   ** title
//   ** description
//   ** duration (user enters in minutes, you should map in format «hh:mm»)
//   ** existing authors (use 'authorsList' prop)
//   ** new created author (create field and button, update 'authorsList')
//   ** user should be able to remove author from the course
//   ** add validation to the fields
//   ** add new course to the 'coursesList' and navigate to the '/courses' page => new course should be in the courses list
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-2/home-task/components#add-new-course

// Module 3.
// * remove props - authorsList, createCourse, createAuthor
// * use selector from store/selectors.js to get authorsList from store
// * save new course to the store. Use action 'saveCourse' from 'src/store/slices/coursesSlice'
// * save new author to the store. Use action 'saveAuthor' from 'src/store/slices/authorsSlice'
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-3/home-task/components#add-new-course

// Module 4.
// * render this component only for ADMIN user
// * in this module you should separate functionality for this component:
//   ** create mode:
//     * form for the course creation should be opened by 'courses/add' route by 'ADD NEW COURSE' button click (as before)
//     * make a request to save new course
//     * use 'createCourse' service from 'src/services.js' and 'createCourseThunk' thunk from 'src/store/thinks/coursesThunk.js'
//     * use 'createAuthor ' service from 'src/services.js' and 'createAuthorThunk' thunk from 'src/store/thinks/authorsThunk.js'
//     * save new course to the store after success response
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#add-new-course
//   ** update mode:
//     * form should be opened by route '/courses/update/:courseId' route by 'update' button click
//     * appropriate forms field should be prefilled with course's info
//     * user should have ability to modify course information in the fields and change authors list
//     * make a request to save updated course
//     * use 'updateCourseService' from 'src/services.js' and 'updateCourseThunk' thunk from 'src/store/thinks/coursesThunk.js'
//     save updated course to the store after success response.
// ** TASK DESCRIPTION ** - https://ebook.learn.epam.com/react-fundamentals/docs/module-4/home-task/components#update-course

// Module 5:
// * proposed cases for unit tests:
//   ** CourseForm should show authors lists (all and course authors).
//   **  CourseForm 'Create author' button click should call dispatch.
//   **  CourseForm 'Add author' button click should add an author to the course authors list.
//   **  CourseForm 'Delete author' button click should delete an author from the course list.

import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import styles from "./styles.module.css";
import { Input } from "../../common/Input/Input";
import { Button } from "../../common/Button/Button";
import { CreateAuthor } from "./components/CreateAuthor/CreateAuthor";
import { AuthorItem } from "./components/AuthorItem/AuthorItem";
import {
  getAuthorsSelector,
  getCoursesSelector,
  getUserTokenSelector,
} from "../../store/selectors";
import {
  createCourseThunk,
  updateCourseThunk,
} from "../../store/thunks/coursesThunk";
import { createAuthorThunk } from "../../store/thunks/authorsThunk";

export const CourseForm = () => {
  const [formData, setFormData] = useState({
    titleInput: "",
    descriptionTextArea: "",
    durationInput: "",
  });
  const [errors, setErrors] = useState({});
  const [selectedAuthors, setSelectedAuthors] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authorsList = useSelector(getAuthorsSelector);
  const coursesList = useSelector(getCoursesSelector);
  const { courseId } = useParams();
  const token = useSelector(getUserTokenSelector);

  useEffect(() => {
    if (courseId) {
      // Update mode: Prefill the form with course data
      const courseToEdit = coursesList.find((course) => course.id === courseId);
      if (courseToEdit) {
        setFormData({
          titleInput: courseToEdit.title,
          descriptionTextArea: courseToEdit.description,
          durationInput: courseToEdit.duration.toString(),
        });
        setSelectedAuthors(courseToEdit.authors);
      }
    }
  }, [courseId, coursesList]);

  const handleChange = (fieldName, value) => {
    setFormData((prevData) => ({
      ...prevData,
      [fieldName]: value || "",
    }));
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.titleInput.trim()) {
      newErrors.titleInput = "Title is required";
    }
    if (!formData.descriptionTextArea.trim()) {
      newErrors.descriptionTextArea = "Description is required";
    }
    if (
      !formData.durationInput.trim() ||
      isNaN(formData.durationInput) ||
      parseInt(formData.durationInput) <= 0
    ) {
      newErrors.durationInput = "Duration must be a positive number";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const formatDuration = (minutes) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours.toString().padStart(2, "0")}:${mins
      .toString()
      .padStart(2, "0")}`;
  };

  const onCreateAuthor = async (author) => {
    const newAuthor = {
      name: author.name,
    };
    try {
      const savedAuthor = await dispatch(createAuthorThunk(newAuthor)).unwrap();
      setSelectedAuthors([...selectedAuthors, savedAuthor]);
    } catch (error) {
      console.error("Error creating author:", error);
    }
  };

  const handleAddAuthor = (author) => {
    if (!selectedAuthors.find((a) => a.id === author.id)) {
      setSelectedAuthors([...selectedAuthors, author]);
    }
  };

  const handleRemoveAuthor = (author) => {
    setSelectedAuthors(selectedAuthors.filter((a) => a.id !== author.id));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const courseData = {
      title: formData.titleInput,
      description: formData.descriptionTextArea,
      duration: parseInt(formData.durationInput),
      authors: selectedAuthors.map((author) => author.id),
    };

    try {
      if (courseId) {
        // Update mode
        await dispatch(
          updateCourseThunk({ courseId, courseData, token })
        ).unwrap();
      } else {
        // Create mode
        await dispatch(createCourseThunk(courseData)).unwrap();
      }
      navigate("/courses"); // Navigate back to courses list
    } catch (error) {
      console.error("Error saving course:", error);
    }
  };

  return (
    <div className={styles.container}>
      <h2>{courseId ? "Update Course" : "Create Course"}</h2>
      <form onSubmit={handleSubmit}>
        <Input
          placeholderText="Enter title"
          labelText="Title"
          value={formData.titleInput}
          onChange={(event) => handleChange("titleInput", event.target.value)}
          data-testid="titleInput"
        />
        {errors.titleInput && (
          <p style={{ color: "red" }}>{errors.titleInput}</p>
        )}

        <label>
          Description
          <textarea
            value={formData.descriptionTextArea}
            onChange={(e) =>
              handleChange("descriptionTextArea", e.target.value)
            }
            className={styles.description}
            data-testid="descriptionTextArea"
          />
        </label>
        {errors.descriptionTextArea && (
          <p style={{ color: "red" }}>{errors.descriptionTextArea}</p>
        )}

        <div className={styles.infoWrapper}>
          <div>
            <div className={styles.duration}>
              <Input
                placeholderText="Enter duration in minutes"
                labelText="Duration"
                value={formData.durationInput}
                onChange={(event) =>
                  handleChange("durationInput", event.target.value)
                }
                data-testid="durationInput"
              />
              {errors.durationInput && (
                <p style={{ color: "red" }}>{errors.durationInput}</p>
              )}
              <p>
                Duration:{" "}
                {formData.durationInput
                  ? formatDuration(parseInt(formData.durationInput))
                  : "00:00"}
              </p>
            </div>

            <h2>Authors</h2>
            <CreateAuthor onCreateAuthor={onCreateAuthor} />
            <div className={styles.authorsContainer}>
              <h3>Authors List</h3>
              {authorsList.map((author) => (
                <AuthorItem
                  key={author.id}
                  author={author}
                  handleClick={() => handleAddAuthor(author)}
                />
              ))}
            </div>
          </div>

          <div className={styles.courseAuthorsContainer}>
            <h2>Course Authors</h2>
            {selectedAuthors.length > 0 ? (
              selectedAuthors.map((author) => (
                <AuthorItem
                  key={author.id}
                  author={author}
                  handleClick={() => handleRemoveAuthor(author)}
                />
              ))
            ) : (
              <p className={styles.notification}>List is empty</p>
            )}
          </div>
        </div>

        <div className={styles.buttonsContainer}>
          <Button
            buttonText={courseId ? "Update Course" : "Create Course"}
            handleClick={handleSubmit}
            data-testid="createCourseButton"
          />
          <Button
            buttonText="Cancel"
            handleClick={() => navigate("/courses")}
          />
        </div>
      </form>
    </div>
  );
};
