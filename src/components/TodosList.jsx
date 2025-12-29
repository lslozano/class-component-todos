import React, { Component } from "react";

import Todo from "./Todo";
import TodosCount from "./TodosCount";
import Form from "./Form";

class TodosList extends Component {
  constructor(props) {
    super(props);

    this.state = {
      todos: ["Just some demo tasks", "As an example"],
      isEditingOn: false,
      todoIndexBeingEdited: undefined,
    };

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleDelete = this.handleDelete.bind(this);
    this.handleEditOn = this.handleEditOn.bind(this);
    this.handleEditSubmit = this.handleEditSubmit.bind(this);
    this.handleCancelEdit = this.handleCancelEdit.bind(this);
  }

  handleEditOn(taskIndex) {
    this.setState((state) => ({
      ...state,
      isEditingOn: true,
      todoIndexBeingEdited: taskIndex,
    }));
  }

  handleCancelEdit() {
    this.setState((state) => ({
      ...state,
      isEditingOn: false,
      todoIndexBeingEdited: undefined,
    }));
  }

  handleSubmit(todoText) {
    this.setState((state) => ({
      ...state,
      todos: state.todos.concat(todoText),
    }));
  }

  handleEditSubmit(updatedTask) {
    const { todoIndexBeingEdited } = this.state;

    this.setState((state) => {
      const updateTodos = [...state.todos];

      if (updatedTask !== "") {
        updateTodos[todoIndexBeingEdited] = updatedTask;
      }

      return {
        ...state,
        todos: [...updateTodos],
        isEditingOn: false,
      };
    });
  }

  handleDelete(taskIndex) {
    this.setState((state) => {
      const tasks = [...state.todos];
      const remainingTasks = tasks.filter((_, index) => index !== taskIndex);

      return { ...state, todos: [...remainingTasks], inputVal: "" };
    });
  }

  render() {
    return (
      <section>
        <h3>{this.props.name}</h3>
        {/* The input field to enter To-Do's */}
        <Form handleSubmit={this.handleSubmit} />
        <h4>All the tasks!</h4>
        {/* The list of all the To-Do's, displayed */}
        <ul>
          {this.state.todos.map((todo, index) => {
            const { todoIndexBeingEdited, isEditingOn } = this.state;
            const isEditing = todoIndexBeingEdited === index && isEditingOn;

            return isEditing ? (
              <Form
                key={index}
                isEditing={isEditing}
                handleSubmit={this.handleEditSubmit}
              />
            ) : (
              <Todo
                key={index}
                todoIndex={index}
                todo={todo}
                isEditing={isEditing}
                handleDelete={this.handleDelete}
                handleEditOn={this.handleEditOn}
              />
            );
          })}
        </ul>
        <TodosCount count={this.state.todos.length} />
      </section>
    );
  }
}

export default TodosList;
