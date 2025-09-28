// // import React, { useState } from "react";
// // import { TodoForm } from './TodoForm';
// // import { v4 as uuidv4 } from "uuid";
// // import { Todo } from './Todo';


// import React, { useState } from "react";
// import { Todo } from "./todo";
// import { TodoForm } from "./TodoForm";
// import { v4 as uuidv4 } from "uuid";



// uuidv4();

// export const TodoWrapper = () => {
//     const [todos, setTodos] = useState([]);

//     const addToDO = todo => {
//         setTodos([...todos, {
//             id: uuidv4(),
//             task: todo,
//             completed: false,
//             isEditing: false
//         }]);
//         console.log(todos);
//     }

//     const toggleComplete = id => {
//         setTodos(todos.map(todo => todo.id === id ?
//             {...todo, completed: !todo.completed} : todo));
//     }

//     const deleteToDo = id => {
//         setTodos(todos.filter(todo => todo.id !== id));
//     }

//     const editToDo = (task, id) => {
//         setTodos(todos.map(todo => todo.id === id ? {...todo, task, isEditing: !todo.isEditing} : todo));
//     }

//     const editTask = (task, id) => {
//         setTodos(todos.map(todo => todo.id === id ? {...todo, task, isEditing: !todo.isEditing} : todo));
//     }

//     return (
//         <div className="TodoWrapper">
//             <h1>Get things done!</h1>
//             <TodoForm addToDo={addToDO} />
//             {todos.map((todo, index) => (
//                 isEditting ?(
//                     <EditToDoForm editToDo={editTask} task=
//                     {todo}/>

                  
//                 ) : (
//                     <Todo task={todo} key = {index}
//                     toggleComplete={toggleComplete}
//                     deleteTodo={deleteTodo} editToDo={editToDo}/>
//                 )
               

//             ))}
//         </div>
//     );
// };




import React, { useState } from "react";
import { Todo } from "./todo";
import { TodoForm } from "./TodoForm";
import { v4 as uuidv4 } from "uuid";
import { EditTodoForm } from "./edittodoform";

uuidv4();


export const TodoWrapper = () => {
  const [todos, setTodos] = useState([]);

  const addTodo = (todo) => {
    setTodos([
      ...todos,
      { id: uuidv4(), task: todo, completed: false, isEditing: false },
    ]);
  }

  const deleteTodo = (id) => setTodos(todos.filter((todo) => todo.id !== id));

  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  }

  const editTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, isEditing: !todo.isEditing } : todo
      )
    );
  }

  const editTask = (task, id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, task, isEditing: !todo.isEditing } : todo
      )
    );
  };

  return (
    <div className="TodoWrapper">
      <h1>Get Things Done !</h1>
      <TodoForm addTodo={addTodo} />
      {/* display todos */}
      {todos.map((todo) =>
        todo.isEditing ? (
          <EditTodoForm editTodo={editTask} task={todo} />
        ) : (
          <Todo
            key={todo.id}
            task={todo}
            deleteTodo={deleteTodo}
            editTodo={editTodo}
            toggleComplete={toggleComplete}
          />
        )
      )}
    </div>
  );
};