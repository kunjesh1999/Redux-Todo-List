import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { FaEdit, FaTrash } from "react-icons/fa";
import { addTodo, deleteTodo, clearAllTodo, editTodo } from "./Components/action/index";
import {
  Container,
  Row,
  Col,
  Button,
  Input,
  ListGroup,
  ListGroupItem
} from "reactstrap";

function App() {
  const [inputData, setInputData] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingValue, setEditingValue] = useState("");

  const list = useSelector((state) => state.todoReducer.list);
  const dispatch = useDispatch();

  // Add Todo
  const handleAdd = () => {
    if (inputData.trim() !== "") {
      dispatch(addTodo(inputData));
      setInputData("");
    }
  };

  // Save Edited Todo
  const handleSaveEdit = (id) => {
    if (editingValue.trim() !== "") {
      dispatch(editTodo(id, editingValue));
      setEditingId(null);
      setEditingValue("");
    }
  };

  return (
    <Container className="mt-5">
      <Row>
        <Col md={{ size: 6, offset: 3 }}>
          <h2 className="text-center mb-4">React Redux Todo List</h2>

          {/* Input Box */}
          <div className="d-flex mb-3">
            <Input
              type="text"
              placeholder="Add todo"
              value={inputData}
              onChange={(e) => setInputData(e.target.value)}
            />
            <Button color="primary" className="ms-2" onClick={handleAdd}>
              Add
            </Button>
          </div>

          {/* Todo List */}
          <ListGroup>
            {list.map((elem) => (
              <ListGroupItem
                key={elem.id}
                className="d-flex justify-content-between align-items-center"
              >
                {editingId === elem.id ? (
                  <div className="d-flex w-100">
                    <Input
                      value={editingValue}
                      onChange={(e) => setEditingValue(e.target.value)}
                    />
                    <Button
                      color="success"
                      size="sm"
                      className="ms-2"
                      onClick={() => handleSaveEdit(elem.id)}
                    >
                      Save
                    </Button>
                    <Button
                      color="secondary"
                      size="sm"
                      className="ms-2"
                      onClick={() => setEditingId(null)}
                    >
                      Cancel
                    </Button>
                  </div>
                ) : (
                  <>
                    <span>{elem.data}</span>
                    <div>
                      <Button
                        color="warning"
                        size="sm"
                        className="me-2"
                        onClick={() => {
                          setEditingId(elem.id);
                          setEditingValue(elem.data);
                        }}
                      >
                        <FaEdit />
                      </Button>
                      <Button
                        color="danger"
                        size="sm"
                        onClick={() => dispatch(deleteTodo(elem.id))}
                      >
                         <FaTrash />
                      </Button>
                    </div>
                  </>
                )}
              </ListGroupItem>
            ))}
          </ListGroup>

          {/* Clear All Button */}
          {list.length > 0 && (
            <div className="text-center mt-3">
              <Button color="danger" onClick={() => dispatch(clearAllTodo())}>
                Clear All
              </Button>
            </div>
          )}
        </Col>
      </Row>
    </Container>
  );
}

export default App;
