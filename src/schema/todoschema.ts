import {Schema,Document,model} from 'mongoose';
interface t_interface extends Document {
    title: string;
    description: string;
    completed: boolean;
}
const todoSchema: Schema = new Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    completed: { type: Boolean, default: false }
});
const TodoModel = model('Todo', todoSchema);
export default TodoModel;