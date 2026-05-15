import React from 'react'

export const TodoItems = (props) => {
  return (
    <div className="todo-card">
      <div>
        <h5>{props.todo.title}</h5>
        <p>{props.todo.desc}</p>
      </div>
      <button className="delete-btn" onClick={() => props.onDelete(props.todo)}>
        Delete
      </button>
    </div>
  )
}