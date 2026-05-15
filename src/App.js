import './App.css';
import Header from "./MyComponents/Header";
import {Todos} from "./MyComponents/Todos";
import {Footer} from "./MyComponents/Footer";
import {Addtodo} from "./MyComponents/Addtodo";
import { useState } from 'react';

function App() {
  let initTodo; 
  if(localStorage.getItem("todos") === null){
    initTodo = []
  }
  else{
    initTodo = JSON.parse(localStorage.getItem("todos"))
  }

  const [todos, setTodos] = useState(initTodo);

  const onDelete = (todo) => {
    const updatedTodos = todos.filter((e) => e !== todo);
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  const addTodo = (title, desc) => {
    let sno;
    if(todos.length === 0){
      sno = 0;      
    }
    else{
      sno = todos[todos.length-1].sno + 1;
    }
    const myTodo = {
      sno: sno,
      title: title,
      desc: desc,
    }
    const updatedTodos = [...todos, myTodo];
    setTodos(updatedTodos);
    localStorage.setItem("todos", JSON.stringify(updatedTodos));
  }

  return (
    <div style={{display: "flex", flexDirection: "column", minHeight: "100vh"}}>
      <Header title="My ToDos List" searchBar={false}/>
      <Todos todos={todos} onDelete={onDelete}/>
      <Addtodo addTodo={addTodo}/>
      <Footer/>
    </div>
  );
}

export default App;