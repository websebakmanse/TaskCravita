const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required']
    },
    description: {
        type: String,
        required: [true, 'Description is required']
    },
    assignTo: {
        type: String,
        required: [true, 'Assignee is required']
    },
    priority: {
        type: String,
        enum: ['high', 'medium', 'low'],
        required: [true, 'Priority is required']
    },
    status:{
        type: String,
        enum: ['pending', 'in progress', 'completed'],
        required: [true, 'Status is required']
    },
    dueDate: {
        type: Date,
        required: [true, 'Due date is required'],
        validate: {
            validator: function(value) {
                // This ensures the due date is not in the past.
                // We compare against the start of today.
                const today = new Date();
                today.setHours(0, 0, 0, 0);
                return value >= today;
            },
            message: 'Due date cannot be in the past'
        }
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

const Task = mongoose.model('Task', taskSchema);

module.exports = Task;