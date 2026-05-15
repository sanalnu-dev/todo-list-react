import React, { useState } from 'react'

export const Addtodo = (props) => {
  const [title, settitle] = useState("");
  const [desc, setdesc] = useState("");

  const submit = (e) => {
    e.preventDefault()
    if (!title || !desc) {
      alert("Title or description cannot be blank")
    } else {
      props.addTodo(title, desc);
      settitle("");
      setdesc("");
    }
  }

  return (
    <div className="add-todo-section">
      <div className="add-todo-inner">
        <label htmlFor="title">ToDo Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => settitle(e.target.value)}
          id="title"
          placeholder="ToDo Title"
        />
        <label htmlFor="desc">ToDo description</label>
        <input
          type="text"
          value={desc}
          onChange={(e) => setdesc(e.target.value)}
          id="desc"
          placeholder="ToDo description"
        />
        <button className="add-btn" onClick={submit}>Add Todo</button>
      </div>
    </div>
  )
}
