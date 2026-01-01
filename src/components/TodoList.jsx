import { useState } from 'react';
import TodoItem from './TodoItem';

const initList = [
  {
    title: 'Learn react',
    isCompleted: true,
  },
  {
    title: 'Do the dishes',
    isCompleted: false,
  },
  {
    title: 'Buy groceries',
    isCompleted: true,
  },
];

export default function TodoList() {
  const [tasks, setTasks] = useState(initList);

  const updateCompletedIndex = (index, isCompleted) => {
    const newArray = tasks.map((task, i) =>
      i === index ? { ...task, isCompleted } : task
    );
    setTasks(newArray);
  };

  return (
    <div className='todo-list-container border-padding'>
      <h2>Todos</h2>
      {tasks.map((task, i) => (
        <TodoItem
          {...task}
          index={i}
          updateCompleted={() => {
            updateCompletedIndex(i, !task.isCompleted);
          }}
        />
      ))}
    </div>
  );
}
