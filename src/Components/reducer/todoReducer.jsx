const initialState = {
  list: []
};

const todoReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return {
        ...state,
        list: [
          ...state.list,
          { id: action.payload.id, data: action.payload.data }
        ]
      };

    case "DELETE_TODO":
      const newList = state.list.filter((elem) => elem.id !== action.id);
      return {
        ...state,
        list: newList
      };

         case "CLEAR_ALL":
      return {
        ...state,
        list: []
      };
        case "EDIT_TODO":
      return {
        ...state,
        list: state.list.map((elem) =>
          elem.id === action.payload.id
            ? { ...elem, data: action.payload.newData }
            : elem
        )
      };

    default:
      return state;
  }

};

export default todoReducer;
