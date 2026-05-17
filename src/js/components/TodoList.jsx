import React, { useEffect, useState } from "react";

// Usuario usado para guardar las tareas en la API
const username = "joalexispinto";

// URL base de la API
const apiUrl = "https://playground.4geeks.com/todo";

// Componente principal de la lista de tareas
const TodoList = () => {
    // Estado que almacena el texto escrito en el input
    const [task, setTask] = useState("");

    // Estado que almacena todas las tareas traídas desde la API
    const [tasks, setTasks] = useState([]);

    // Crea el usuario en la API si no existe
    const createUser = async () => {
        try {
            await fetch(`${apiUrl}/users/${username}`, {
                method: "POST"
            });
        } catch (error) {
            console.log("Error al crear el usuario:", error);
        }
    };

    // Obtiene las tareas desde la API
    const getTasks = async () => {
        try {
            const response = await fetch(`${apiUrl}/users/${username}`);
            const data = await response.json();

            setTasks(data.todos || []);
        } catch (error) {
            console.log("Error al obtener las tareas:", error);
        }
    };

    // Agrega una nueva tarea al servidor
    const addTask = async () => {
        if (task.trim() === "") return;

        const newTask = {
            label: task.trim(),
            is_done: false
        };

        try {
            await fetch(`${apiUrl}/todos/${username}`, {
                method: "POST",
                body: JSON.stringify(newTask),
                headers: {
                    "Content-Type": "application/json"
                }
            });

            setTask("");
            getTasks();
        } catch (error) {
            console.log("Error al agregar la tarea:", error);
        }
    };

    // Agrega una tarea al presionar Enter
    const handleKeyDown = (event) => {
        if (event.key === "Enter") {
            addTask();
        }
    };

    // Elimina una tarea usando su ID de la API
    const deleteTask = async (taskId) => {
        try {
            await fetch(`${apiUrl}/todos/${taskId}`, {
                method: "DELETE"
            });

            getTasks();
        } catch (error) {
            console.log("Error al eliminar la tarea:", error);
        }
    };

    // Elimina todas las tareas una por una
    const clearTasks = async () => {
        try {
            for (const item of tasks) {
                await fetch(`${apiUrl}/todos/${item.id}`, {
                    method: "DELETE"
                });
            }

            getTasks();
        } catch (error) {
            console.log("Error al limpiar las tareas:", error);
        }
    };

    // Al cargar el componente, crea el usuario y obtiene las tareas
    useEffect(() => {
        const startApp = async () => {
            await createUser();
            await getTasks();
        };

        startApp();
    }, []);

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
                        tasks.map((item) => (
                            <li className="todo-item" key={item.id}>
                                <span>{item.label}</span>

                                {/* Botón para eliminar una tarea */}
                                <button
                                    className="delete-btn"
                                    type="button"
                                    onClick={() => deleteTask(item.id)}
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

                {/* Botón para limpiar todas las tareas */}
                {tasks.length > 0 && (
                    <button
                        className="clear-btn"
                        type="button"
                        onClick={clearTasks}
                    >
                        Limpiar todas las tareas
                    </button>
                )}
            </section>
        </main>
    );
};

export default TodoList;