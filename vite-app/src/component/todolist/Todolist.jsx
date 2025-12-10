import React from "react";
import { useState } from "react";

function ToDo() {
    const [input, setInput] = useState({
        task: "",
        qty: "",
        checkbox: false,
    });

    const [taskArr, setTaskArr] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    function handleChange(e) {
        setInput((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    }

    function handleSubmit(e) {
        e.preventDefault();

        if (input.task) {
            const newTask = {
                ...input,
                id: Date.now(),
            };
            setTaskArr((prev) => [...prev, newTask]);
        }

        if (editIndex) {
            const modifiedArr = taskArr.map((obj) =>
                obj.id == editIndex ? { ...input, id: Date.now() } : obj
            );

            setTaskArr(modifiedArr);
        }
        setInput({ task: "", qty: "" });
    }

    function handleDelete(id) {
        let newArr = taskArr.filter((obj) => obj.id !== id);
        setTaskArr(newArr);
    }
    function handleEdit(id) {
        let editObj = taskArr.find((obj) => obj.id == id);
        let { task, qty } = editObj;
        setInput({ task, qty });
        setEditIndex(id);
    }
    return (
        <>
            <section className="container mt-5 text-center">
                <div className="row ">
                    <div className="col-6 m-auto	">
                        <div className="card text-center">
                            <div className="card-header bg-primary">
                                <h2>To-Do List</h2>
                            </div>
                            <div className="card-body">
                                <form onSubmit={handleSubmit}>
                                    <input
                                        type="text"
                                        className="form-control mt-3"
                                        placeholder="Enter Task"
                                        name="task"
                                        value={input.task}
                                        onChange={handleChange}
                                    />
                                    <input
                                        type="number"
                                        className="form-control mt-3"
                                        placeholder="quantity"
                                        name="qty"
                                        value={input.qty}
                                        onChange={handleChange}
                                    />
                                    <input
                                        type="submit"
                                        className="btn btn-success mt-3"
                                    />
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="container mt-3">
                <table className="table">
                    <thead className="table-warning text-center">
                        <tr>
                            <th>checkbox</th>
                            <th>Task</th>
                            <th>quantity</th>
                            <th>actions</th>
                        </tr>
                    </thead>
                    <tbody className="text-center">
                        {taskArr.map((ele) => {
                            let { id, task, qty, checkbox} = ele;
                            return (
                                <tr key={id}>
                                    <input type="checkbox" className="form-checkbox mt-3" value={checkbox}/>
                                    <td>{task}</td>
                                    <td>{qty}</td>
                                    <td>
                                        <button
                                            className="btn btn-danger me-2"
                                            onClick={() => handleDelete(id)}
                                        >
                                            del
                                        </button>
                                        <button
                                            className="btn btn-primary"
                                            onClick={() => handleEdit(id)}
                                        >
                                            edit
                                        </button>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </section>
        </>
    );
}

export default ToDo;
