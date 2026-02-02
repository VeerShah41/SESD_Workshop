import TodoModel from "../schema/todoschema";
import { Request, Response } from "express";

interface TodoInput {
    title: string;
    description: string;
    completed?: boolean;
}

class TodoService {
    async createTodo(todoData: TodoInput) {
        try {
            const todo = new TodoModel(todoData);
            await todo.save();
            return todo;
        } catch (error) {
            throw error;
        }
    }

    async getTodos() {
        try {
            const tasks = await TodoModel.find();
            return tasks;
        } catch (error) {
            throw error;
        }
    }

    async getTodoById(id: string) {
        try {
            const task = await TodoModel.findById(id);
            return task;
        } catch (error) {
            throw error;
        }
    }

    async updateTodo(id: string, todoData: Partial<TodoInput>) {
        try {
            const updatedTodo = await TodoModel.findByIdAndUpdate(
                id,
                todoData,
                { new: true, runValidators: true }
            );
            return updatedTodo;
        } catch (error) {
            throw error;
        }
    }

    async deleteTodo(id: string) {
        try {
            const deletedTodo = await TodoModel.findByIdAndDelete(id);
            return deletedTodo;
        } catch (error) {
            throw error;
        }
    }
}

export const todoservice = new TodoService();