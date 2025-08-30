export const addTodo = (data) => {
  return {
    type: "ADD_TODO",
    payload: {
      id: new Date().getTime().toString(),
      data: data
    }
  };
};

export const deleteTodo = (id) => {
  return {
    type: "DELETE_TODO",
    id
  };
};
export const clearAllTodo = () => {
  return {
    type: "CLEAR_ALL"
  };
};
export const editTodo = (id, newData) => {
  return {
    type: "EDIT_TODO",
    payload: { id, newData }
  };
};

