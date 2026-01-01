function TodoItem({ title, index, isCompleted, updateCompleted }) {
  return (
    <div className='todo-item'>
      <p>
        Task {index + 1}: {title}
      </p>
      <p>Completed: {isCompleted ? '✅' : '❌'}</p>
      <button onClick={updateCompleted}>
        make {isCompleted ? 'not completed' : 'completed'}
      </button>
    </div>
  );
}

export default TodoItem;
