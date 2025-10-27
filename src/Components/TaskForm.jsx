export default function TaskForm() {
    return (
        <form>
            <div>
                <input type="text" placeholder="Enter new task" />
                <button type="submit">Add Task</button>
            </div>
            <div>
                <select >
                    <option value="low">Low Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="high">High Priority</option>
                </select>

                <select >
                    <option value="work">Work</option>
                    <option value="personal">Personal</option>
                    <option value="others">Others</option>
                </select>

            </div>
        </form>
    );
}
