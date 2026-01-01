import TodoForm from './components/TodoForm';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <div>
      <h1>Todo app</h1>
      <div className='app'>
        <TodoForm />
        <TodoList />
      </div>
    </div>
  );
}

export default App;
