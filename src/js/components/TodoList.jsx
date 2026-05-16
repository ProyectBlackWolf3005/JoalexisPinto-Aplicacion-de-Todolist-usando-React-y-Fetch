import React, { useState } from "react";

// Componente principal de la lista de tareas
const TodoList = () => {
    // Estado que almacena el texto escrito en el input
    const [task, setTask] = useState("");

    // Estado que almacena todas las tareas creadas
    const [tasks, setTasks] = useState([]);

    // Agrega una nueva tarea al presionar la tecla Enter
    const handleKeyDown = (event) => {
        if (event.key === "Enter" && task.trim() !== "") {
            setTasks([...tasks, task.trim()]);
            setTask("");
        }
    };

    // Elimina una tarea según su posición dentro del array
    const deleteTask = (indexToDelete) => {
        const filteredTasks = tasks.filter((_, index) => index !== indexToDelete);
        setTasks(filteredTasks);
    };

    return (
        <main className="todo-app">
            <h1>Lista de Tareas</h1>

            <section className="todo-container">
                {/* Campo para escribir nuevas tareas */}
                <input
                    className="todo-input"
                    type="text"
                    placeholder="Escribe una nueva tarea..."
                    value={task}
                    onChange={(event) => setTask(event.target.value)}
                    onKeyDown={handleKeyDown}
                />

                {/* Lista de tareas */}
                <ul className="todo-list">
                    {tasks.length === 0 ? (
                        <li className="empty-task">No hay tareas, añadir tareas</li>
                    ) : (
                        tasks.map((item, index) => (
                            <li className="todo-item" key={index}>
                                <span>{item}</span>

                                {/* Botón para eliminar una tarea */}
                                <button
                                    className="delete-btn"
                                    type="button"
                                    onClick={() => deleteTask(index)}
                                >
                                    ×
                                </button>
                            </li>
                        ))
                    )}
                </ul>

                {/* Contador de tareas pendientes */}
                <p className="task-counter">
                    {tasks.length} tarea{tasks.length !== 1 ? "s" : ""} pendiente{tasks.length !== 1 ? "s" : ""}
                </p>
            </section>
        </main>
    );
};

export default TodoList;