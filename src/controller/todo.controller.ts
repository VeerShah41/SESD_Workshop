import { todoservice } from '../service/todo.service';
import { Router, Request, Response } from 'express';

const router = Router();

// Get all todos
router.get('/todos', async (req: Request, res: Response) => {
    try {
        const todos = await todoservice.getTodos();
        res.status(200).json({ success: true, data: todos });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching todos', error });
    }
});

// Get a single todo by ID
router.get('/todos/:id', async (req: Request, res: Response) => {
    try {
        const todo = await todoservice.getTodoById(req.params.id as string);
        if (!todo) {
            return res.status(404).json({ success: false, message: 'Todo not found' });
        }
        res.status(200).json({ success: true, data: todo });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error fetching todo', error });
    }
});

// Create a new todo
router.post('/todos', async (req: Request, res: Response) => {
    try {
        const { title, description, completed } = req.body;

        if (!title || !description) {
            return res.status(400).json({
                success: false,
                message: 'Title and description are required'
            });
        }

        const newTodo = await todoservice.createTodo({ title, description, completed });
        res.status(201).json({ success: true, data: newTodo });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error creating todo', error });
    }
});

// Update a todo
router.put('/todos/:id', async (req: Request, res: Response) => {
    try {
        const { title, description, completed } = req.body;
        const updatedTodo = await todoservice.updateTodo(req.params.id as string, {
            title,
            description,
            completed
        });

        if (!updatedTodo) {
            return res.status(404).json({ success: false, message: 'Todo not found' });
        }

        res.status(200).json({ success: true, data: updatedTodo });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error updating todo', error });
    }
});

// Delete a todo
router.delete('/todos/:id', async (req: Request, res: Response) => {
    try {
        const deletedTodo = await todoservice.deleteTodo(req.params.id as string);

        if (!deletedTodo) {
            return res.status(404).json({ success: false, message: 'Todo not found' });
        }

        res.status(200).json({ success: true, message: 'Todo deleted successfully' });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Error deleting todo', error });
    }
});

export default router;