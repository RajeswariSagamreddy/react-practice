import React from "react";

import styles from "./styles.module.css";
import { Button } from "../../../../common/Button/Button";

export const AuthorItem = ({ author, handleClick }) => {
  return (
    <div className={styles.authorItem} data-testid="authorItem">
      <span>{author.name}</span>
      <Button
        buttonText="Add author"
        handleClick={() => handleClick(author)}
        data-testid="addAuthor"
      />
    </div>
  );
};
