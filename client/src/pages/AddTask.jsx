import React, { useState } from 'react';
import axios from 'axios';

const AddTask = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        assignTo: '',
        priority: 'medium',
        status: 'pending',
        dueDate: ''
    });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.title) newErrors.title = 'Title is required.';
        if (!formData.description) newErrors.description = 'Description is required.';
        if (!formData.assignTo) newErrors.assignTo = 'Assignee is required.';
        if (!formData.dueDate) {
            newErrors.dueDate = 'Due date is required.';
        } else {
            const today = new Date();
            const selectedDate = new Date(formData.dueDate);
            today.setHours(0, 0, 0, 0); // Compare dates without time
            if (selectedDate < today) {
                newErrors.dueDate = 'Due date cannot be in the past.';
            }
        }
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setError('');
        setErrors({});

        const formErrors = validateForm();
        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        try {
            const response = await axios.post('http://localhost:3000/api/tasks/addtask', formData);
            setMessage('Task added successfully!');
            // Reset form
            setFormData({
                title: '',
                description: '',
                assignTo: '',
                priority: 'medium',
                status: 'pending',
                dueDate: ''
            });
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to add task. Please try again.');
        }
    };

    return (
        <div className="bg-orange-50 min-h-screen flex items-center justify-center py-12 px-4">
            <div className="max-w-2xl w-full mx-auto p-8 shadow-lg rounded-xl bg-white">
                <h1 className="text-center text-3xl font-bold text-orange-600 mb-8">Add New Task</h1>
                <form onSubmit={handleSubmit} noValidate>
                    <div className="mb-5">
                        <label htmlFor="title" className="block mb-2 font-bold text-gray-600">Title</label>
                        <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.title ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
                    </div>
                    <div className="mb-5">
                        <label htmlFor="description" className="block mb-2 font-bold text-gray-600">Description</label>
                        <textarea id="description" name="description" value={formData.description} onChange={handleChange} className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.description ? 'border-red-500' : 'border-gray-300'}`} rows="4"></textarea>
                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
                    </div>
                    <div className="mb-5">
                        <label htmlFor="assignTo" className="block mb-2 font-bold text-gray-600">Assign To</label>
                        <input type="text" id="assignTo" name="assignTo" value={formData.assignTo} onChange={handleChange} className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.assignTo ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.assignTo && <p className="text-red-500 text-sm mt-1">{errors.assignTo}</p>}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
                        <div>
                            <label htmlFor="priority" className="block mb-2 font-bold text-gray-600">Priority</label>
                            <select id="priority" name="priority" value={formData.priority} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                        </div>
                        <div>
                            <label htmlFor="status" className="block mb-2 font-bold text-gray-600">Status</label>
                            <select id="status" name="status" value={formData.status} onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                                <option value="pending">Pending</option>
                                <option value="in progress">In Progress</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>
                    </div>
                    <div className="mb-6">
                        <label htmlFor="dueDate" className="block mb-2 font-bold text-gray-600">Due Date</label>
                        <input type="date" id="dueDate" name="dueDate" value={formData.dueDate} onChange={handleChange} className={`w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 ${errors.dueDate ? 'border-red-500' : 'border-gray-300'}`} />
                        {errors.dueDate && <p className="text-red-500 text-sm mt-1">{errors.dueDate}</p>}
                    </div>
                    <button type="submit" className="w-full p-3 border-none rounded-lg bg-orange-500 text-white font-bold text-lg cursor-pointer hover:bg-orange-600 transition duration-300">Add Task</button>
                </form>
                {message && <div className="p-4 mt-6 rounded-lg text-white bg-green-500 text-center">{message}</div>}
                {error && <div className="p-4 mt-6 rounded-lg text-white bg-red-500 text-center">{error}</div>}
            </div>
        </div>
    );
};

export default AddTask;
