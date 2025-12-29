import React, { Component } from "react";

class Todo extends Component {
  render() {
    const { todoIndex, todo, isEditing, handleDelete, handleEditOn } =
      this.props;

    return (
      <li key={todoIndex}>
        {todo}
        <div>
          <button onClick={() => handleDelete(todoIndex)}>Delete</button>
          {!isEditing && (
            <button onClick={() => handleEditOn(todoIndex)}>Edit</button>
          )}
        </div>
      </li>
    );
  }
}

export default Todo;
