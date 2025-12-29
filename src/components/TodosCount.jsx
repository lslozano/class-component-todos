import React, { Component } from "react";

class TodosCount extends Component {
  render() {
    const { count } = this.props;
    return <span>The number of todos is: {count}</span>;
  }
}

export default TodosCount;
