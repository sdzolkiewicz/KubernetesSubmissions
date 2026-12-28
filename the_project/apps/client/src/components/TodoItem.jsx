import React, { useState, useCallback, useRef, useEffect } from 'react';
import {
  useDeleteTodoMutation,
  useUpdateTodoMutation,
} from '../store/todosApi';
import { useValidation } from '../hooks/useValidation';
import deleteIcon from '../assets/delete.svg';
import writeIcon from '../assets/write.svg';
import cancelIcon from '../assets/close.svg';
import saveIcon from '../assets/check.svg';
import styles from '../styles/TodoItem.module.css';

const TodoItem = ({ todo, allTodos }) => {
  const [updateTodo] = useUpdateTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);
  const inputRef = useRef(null);
  const { error: editError } = useValidation(editedText, allTodos, todo.id);

  useEffect(() => {
    if (inputRef.current) inputRef.current.focus();
  }, [isEditing]);

  const handleDelete = useCallback(async () => {
    try {
      await deleteTodo(todo.id).unwrap();
    } catch {
      alert('Error: the to-do could not be deleted.');
    }
  }, [deleteTodo, todo.id]);

  const handleToggleComplete = useCallback(async () => {
    try {
      await updateTodo({ id: todo.id, completed: !todo.completed }).unwrap();
    } catch {
      alert('Error: the to-do could not be updated.');
    }
  }, [updateTodo, todo.id, todo.completed]);

  const handleEdit = useCallback(() => {
    setEditedText(todo.text);
    setIsEditing(true);
  }, [todo.text]);

  const handleSaveEdit = useCallback(async () => {
    if (editError) {
      if (inputRef.current) inputRef.current.focus();
      alert(`Error: ${editError}`);
      return;
    }
    try {
      await updateTodo({ id: todo.id, text: editedText }).unwrap();
      setIsEditing(false);
    } catch {
      alert('Error: the to-do could not be saved.');
    }
  }, [updateTodo, todo.id, editedText, editError]);

  const handleCancelEdit = useCallback(() => {
    setIsEditing(false);
  }, []);

  return (
    <li key={todo.text} className={styles.todo__task}>
      <div
        className={
          todo.completed
            ? `${styles.todo__textarea} ${styles['todo__textarea--completed']}`
            : styles.todo__textarea
        }
      >
        <label className={styles.container}>
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={handleToggleComplete}
          />
          <span className={styles.checkmark}></span>
        </label>
        {isEditing ? (
          <textarea
            rows={0}
            ref={inputRef}
            className={styles.todo__input}
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
          />
        ) : (
          <p>{todo.text}</p>
        )}
      </div>
      <div className={styles.todo__buttons}>
        {isEditing ? (
          <>
            <div className={styles.todo__button} onClick={handleSaveEdit}>
              <img src={saveIcon} alt="save edit button" />
            </div>
            <div className={styles.todo__button} onClick={handleCancelEdit}>
              <img src={cancelIcon} alt="cancel edit button" />
            </div>
          </>
        ) : (
          <>
            <div className={styles.todo__button} onClick={handleEdit}>
              <img src={writeIcon} alt="write button" />
            </div>
            <div className={styles.todo__button} onClick={handleDelete}>
              <img src={deleteIcon} alt="delete button" />
            </div>
          </>
        )}
      </div>
    </li>
  );
};

export default React.memo(TodoItem);
