// Module 1.
// You don't need this component for Module 1.

// Module 2.
// * Uncomment component code with imports
// * Use this component for author creation functionality
// * Pass callback 'onCreateAuthor' from CourseForm.jsx to return author's info {id: string, name: string}

// Module 3.
// Remove 'onCreateAuthor' from props => use 'dispatch' and 'saveAuthor' from 'authorsSlice.js' to save new author to the store

import React, { useState } from "react";

import styles from "./styles.module.css";
import { Input } from "../../../../common/Input/Input";
import { Button } from "../../../../common/Button/Button";

export const CreateAuthor = ({ onCreateAuthor }) => {
  const [authorName, setAuthorName] = useState("");

  const handleCreateAuthor = () => {
    if (!authorName.trim()) {
      alert("Please enter an author name.");
      return;
    }
    const newAuthor = onCreateAuthor({ name: authorName });
    setAuthorName("");
    console.log("Returned author info:", newAuthor);
  };

  return (
    <div className={styles.newAuthorContainer}>
      <h2>Author Name</h2>
      <Input
        data-testid="createAuthorInput"
        placeholderText="Input Text"
        labelText="Author Name"
        onChange={(e) => setAuthorName(e.target.value)}
      />
      <Button
        buttonText="CREATE AUTHOR"
        handleClick={handleCreateAuthor}
        data-testid="createAuthorButton"
      />
    </div>
  );
};
