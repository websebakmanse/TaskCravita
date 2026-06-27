import React, { useState, useEffect } from 'react';
import axios from 'axios';

const ViewTask = () => {
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingTask, setEditingTask] = useState(null); // State for the task being edited
    const [isModalOpen, setIsModalOpen] = useState(false); // State for modal visibility
    const [modalError, setModalError] = useState(''); // State for errors within the modal
    const [successMessage, setSuccessMessage] = useState(''); // State for success messages


    useEffect(() => {
        const fetchTasks = async () => {
            try {
                const response = await axios.get('http://localhost:3000/api/tasks/gettask');
                setTasks(response.data);
            } catch (err) {
                setTasks([]); // Ensure tasks is an array on error
                setError('Failed to fetch tasks. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, []);

    const displaySuccessMessage = (message) => {
        setSuccessMessage(message);
        setTimeout(() => {
            setSuccessMessage('');
        }, 3000); // Hide message after 3 seconds
    };

    const handleDelete = async (taskId) => {
        if (window.confirm('Are you sure you want to delete this task?')) {
            try {
                await axios.delete(`http://localhost:3000/api/tasks/deletetask/${taskId}`);
                setTasks(tasks.filter(task => task._id !== taskId));
                displaySuccessMessage('Task deleted successfully!');
            } catch (err) {
                // This top-level error is for issues outside the modal
                setError('Failed to delete the task. Please try again.');
            }
        }
    };

    const handleEditClick = (task) => {
        setEditingTask({ ...task, dueDate: new Date(task.dueDate).toISOString().split('T')[0] });
        setModalError(''); // Clear previous modal errors
        setIsModalOpen(true);
    };

    const validateUpdateForm = () => {
        const newErrors = {};
        if (!editingTask.title) newErrors.title = 'Title is required.';
        if (!editingTask.description) newErrors.description = 'Description is required.';
        if (!editingTask.dueDate) {
            newErrors.dueDate = 'Due date is required.';
        } else {
            const today = new Date();
            const selectedDate = new Date(editingTask.dueDate);
            today.setHours(0, 0, 0, 0);
            if (selectedDate < today) {
                newErrors.dueDate = 'Due date cannot be in the past.';
            }
        }
        return newErrors;
    };

    const handleUpdateTask = async (e) => {
        e.preventDefault();
        if (!editingTask) return;

        const formErrors = validateUpdateForm();
        if (Object.keys(formErrors).length > 0) {
            // For simplicity, showing the first error. A more complex UI could show all.
            setModalError(Object.values(formErrors)[0]);
            return;
        }

        try {
            const response = await axios.put(`http://localhost:3000/api/tasks/updatetask/${editingTask._id}`, editingTask);
            setTasks(tasks.map(task => (task._id === editingTask._id ? response.data : task)));
            setIsModalOpen(false);
            setEditingTask(null);
            displaySuccessMessage('Task updated successfully!');
        } catch (err) {
            setModalError(err.response?.data?.message || 'Failed to update task.');
        }
    };

    const handleModalChange = (e) => {
        const { name, value } = e.target;
        setEditingTask(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const closeModal = () => {
        setIsModalOpen(false);
        setEditingTask(null);
    };


    const getPriorityClass = (priority) => {
        switch (priority) {
            case 'high': return 'bg-red-500';
            case 'medium': return 'bg-orange-500';
            case 'low': return 'bg-yellow-500';
            default: return 'bg-gray-400';
        }
    };

    const getStatusClass = (status) => {
        switch (status) {
            case 'completed': return 'bg-green-500';
            case 'in progress': return 'bg-blue-500';
            case 'pending': return 'bg-gray-500';
            default: return 'bg-gray-400';
        }
    };

    if (loading) {
        return <div className="text-center mt-10 text-xl font-semibold">Loading tasks...</div>;
    }

    if (error) {
        return <div className="text-center mt-10 text-red-600 bg-red-100 p-4 rounded-lg max-w-md mx-auto">{error}</div>;
    }

    return (
        <>
        <div className="bg-orange-50 min-h-screen p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                {successMessage && (
                    <div className="bg-green-500 text-white text-center p-3 rounded-lg mb-4">{successMessage}</div>
                )}
                <h1 className="text-3xl font-bold text-orange-600 mb-8 text-center">All Tasks</h1>
                <div className="shadow-lg rounded-xl overflow-x-auto bg-white">
                    <table className="w-full text-sm text-left text-gray-600">
                        <thead className="text-xs text-white uppercase bg-orange-500">
                            <tr>
                                <th scope="col" className="px-6 py-3">Title</th>
                                <th scope="col" className="px-6 py-3">Priority</th>
                                <th scope="col" className="px-6 py-3">Status</th>
                                <th scope="col" className="px-6 py-3">Assignee</th>
                                <th scope="col" className="px-6 py-3">Due Date</th>
                                <th scope="col" className="px-6 py-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {tasks.length > 0 ? tasks.map((task, index) => (
                                <tr key={task._id} className={`${index % 2 === 0 ? 'bg-white' : 'bg-orange-50'} border-b hover:bg-orange-100 transition-colors duration-200`}>
                                    <td className="px-6 py-4 font-medium text-gray-900">{task.title}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${getPriorityClass(task.priority)}`}>
                                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-3 py-1 text-xs font-semibold text-white rounded-full ${getStatusClass(task.status)}`}>
                                            {task.status.charAt(0).toUpperCase() + task.status.slice(1)}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">{task.assignTo}</td>
                                    <td className="px-6 py-4">{new Date(task.dueDate).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 flex items-center gap-3">
                                        <button onClick={() => handleEditClick(task)} className="bg-blue-500 hover:bg-blue-600 text-white font-semibold py-1 px-3 rounded-full text-xs transition-colors duration-200">
                                            Edit
                                        </button>
                                        <button onClick={() => handleDelete(task._id)} className="bg-red-500 hover:bg-red-600 text-white font-semibold py-1 px-3 rounded-full text-xs transition-colors duration-200">
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan="6" className="text-center py-10 text-gray-500">No tasks found.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        {isModalOpen && editingTask && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
                <div className="bg-white p-8 rounded-lg shadow-xl max-w-lg w-full">
                    <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Task</h2>
                    <form onSubmit={handleUpdateTask}>
                        {modalError && (
                            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4">{modalError}</div>
                        )}
                        {/* Form fields similar to AddTask */}
                        <div className="mb-4">
                            <label htmlFor="title" className="block mb-2 font-bold text-gray-600">Title</label>
                            <input type="text" name="title" value={editingTask.title} onChange={handleModalChange} className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                        </div>
                        <div className="mb-4">
                            <label htmlFor="description" className="block mb-2 font-bold text-gray-600">Description</label>
                            <textarea name="description" value={editingTask.description} onChange={handleModalChange} className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" rows="3"></textarea>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                            <div>
                                <label htmlFor="priority" className="block mb-2 font-bold text-gray-600">Priority</label>
                                <select name="priority" value={editingTask.priority} onChange={handleModalChange} className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="status" className="block mb-2 font-bold text-gray-600">Status</label>
                                <select name="status" value={editingTask.status} onChange={handleModalChange} className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                                    <option value="pending">Pending</option>
                                    <option value="in progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>
                            </div>
                        </div>
                        <div className="mb-6">
                            <label htmlFor="dueDate" className="block mb-2 font-bold text-gray-600">Due Date</label>
                            <input type="date" name="dueDate" value={editingTask.dueDate} onChange={handleModalChange} className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" />
                        </div>
                        <div className="flex justify-end gap-4">
                            <button type="button" onClick={closeModal} className="py-2 px-4 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition duration-300">
                                Cancel
                            </button>
                            <button type="submit" className="py-2 px-4 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition duration-300">
                                Update Task
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        )}
        </>
    );
};

export default ViewTask;
