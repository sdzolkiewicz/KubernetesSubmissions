import { useState, useRef, useCallback } from 'react';
import TodoInput from './components/TodoInput';
import {
  useAddTodoMutation,
  useDeleteTodoMutation,
  useGetTodosQuery,
} from './store/todosApi';
import { useValidation } from './hooks/useValidation';
import { useHasCompletedTodos } from './hooks/useHasCompletedTodos';
import TodoList from './components/TodoList';
import styles from './styles/App.module.css';
import CachedImage from './components/CachedImage';

const NO_TODOS = [];

function App() {
  const { data: todos = NO_TODOS, isLoading, isError } = useGetTodosQuery();
  const [addTodo, { isLoading: isAdding }] = useAddTodoMutation();
  const [deleteTodo] = useDeleteTodoMutation();
  const inputRef = useRef(null);
  const [newTodoText, setNewTodoText] = useState('');
  const { error: inputError, isValid: isValidInput } = useValidation(
    newTodoText,
    todos,
    null,
  );
  const [isInputFocused, setIsInputFocused] = useState(false);
  const hasCompleted = useHasCompletedTodos(todos);

  const handleAddTodo = useCallback(async () => {
    if (!isValidInput || isAdding) {
      return;
    }

    inputRef.current?.focus();
    try {
      await addTodo(newTodoText).unwrap();
      setNewTodoText('');
    } catch {
      alert('Error: the to-do could not be added.');
    }
  }, [newTodoText, addTodo, isValidInput, isAdding]);

  const handleClearCompleted = useCallback(async () => {
    try {
      await Promise.all(
        todos
          .filter((todo) => todo.completed)
          .map((todo) => deleteTodo(todo.id).unwrap()),
      );
    } catch {
      alert('Error: some completed to-dos could not be deleted.');
    }
  }, [todos, deleteTodo]);

  const handleFocus = useCallback(() => {
    setIsInputFocused(true);
  }, []);

  const handleBlur = useCallback(() => {
    setIsInputFocused(false);
  }, []);

  return (
    <div className={styles[`todo-app`]}>
      <h1 className={styles[`todo-app__title`]}>Todo App</h1>
      <CachedImage />
      <div className={styles.todo}>
        <TodoInput
          value={newTodoText}
          onChange={(e) => setNewTodoText(e.target.value)}
          onAddTodo={handleAddTodo}
          onFocus={handleFocus}
          onBlur={handleBlur}
          isValid={isValidInput}
          inputRef={inputRef}
        />
        {inputError && isInputFocused && (
          <p className={styles.error}>{inputError}</p>
        )}
        {isLoading && <p className={styles.status}>Loading to-dos...</p>}
        {isError && (
          <p className={styles.status}>To-dos could not be loaded.</p>
        )}
        <TodoList todos={todos} />
        {hasCompleted && (
          <button
            className={styles.todo__button}
            onClick={handleClearCompleted}
          >
            Clear Completed
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
