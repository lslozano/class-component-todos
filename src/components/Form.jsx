import React, { Component } from "react";

class Form extends Component {
  constructor(props) {
    super(props);

    this.state = {
      inputVal: "",
    };

    this.handleInputChange = this.handleInputChange.bind(this);
    this.handleSubmitInternal = this.handleSubmitInternal.bind(this);
  }

  handleInputChange(e) {
    this.setState(() => ({
      inputVal: e.target.value,
    }));
  }

  handleSubmitInternal(e) {
    e.preventDefault();
    const { inputVal } = this.state;
    this.props.handleSubmit(inputVal);
    this.setState({ inputVal: "" });
  }

  render() {
    const { isEditing } = this.props;

    const labelText = isEditing ? "Edit task:" : "Enter a task:";
    const buttonText = isEditing ? "Resubmit " : "Submit";

    return (
      <form onSubmit={this.handleSubmitInternal}>
        <label htmlFor="task-entry">{labelText}</label>
        <input
          type="text"
          name="task-entry"
          value={this.state.inputVal}
          onChange={this.handleInputChange}
        />
        <button type="submit">{buttonText}</button>
      </form>
    );
  }
}

Form.defaultProps = {
  isEditing: false,
};

export default Form;
