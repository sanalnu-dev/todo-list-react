import React from 'react'
import {TodoItems} from "../MyComponents/TodoItems";

export const Todos = (props) => {
  return (
    <div className="todos-container">
      <h3 className="todos-heading">ToDos List</h3>
      {props.todos.length === 0 ?
        <div className="empty-box">
          <p>EMPTY!!!</p>
        </div>
        :
        props.todos.map((todo) => {
          return <TodoItems todo={todo} key={todo.sno} onDelete={props.onDelete}/>
        })
      }
    </div>
  )
}