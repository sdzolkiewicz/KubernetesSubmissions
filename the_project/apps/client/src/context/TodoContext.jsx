import { createContext, useReducer, useCallback, useMemo } from 'react';
import { todoReducer } from '../reducers/todoReducer';

export const TodoContext = createContext();
const initialTodos = [
  { id: 0, text: 'Migrate to TypeScript', completed: false },
  { id: 1, text: 'Learn Kubernetes', completed: false },
  { id: 2, text: 'Relax', completed: false },
];
export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, {
    todos: initialTodos,
    error: null,
  });

  const addTodo = useCallback(
    (text) => {
      dispatch({ type: 'ADD_TODO', payload: text });
    },
    [dispatch],
  );

  const deleteTodo = useCallback(
    (id) => {
      dispatch({ type: 'DELETE_TODO', payload: id });
    },
    [dispatch],
  );

  const toggleComplete = useCallback(
    (id) => {
      dispatch({ type: 'TOGGLE_COMPLETE', payload: id });
    },
    [dispatch],
  );

  const editTodo = useCallback(
    (id, text) => {
      dispatch({ type: 'EDIT_TODO', payload: { id, text } });
    },
    [dispatch],
  );

  const clearCompletedTodos = useCallback(() => {
    dispatch({ type: 'CLEAR_COMPLETED' });
  }, [dispatch]);

  const clearError = useCallback(() => {
    dispatch({ type: 'CLEAR_ERROR' });
  }, [dispatch]);

  const contextValue = useMemo(
    () => ({
      todos: state.todos,
      error: state.error,
      addTodo,
      deleteTodo,
      toggleComplete,
      editTodo,
      clearCompletedTodos,
      clearError,
    }),
    [
      state.todos,
      state.error,
      addTodo,
      deleteTodo,
      toggleComplete,
      editTodo,
      clearCompletedTodos,
      clearError,
    ],
  );

  return (
    <TodoContext.Provider value={contextValue}>{children}</TodoContext.Provider>
  );
};
