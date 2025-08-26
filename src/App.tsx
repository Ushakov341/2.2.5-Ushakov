import './App.css';
import { useLocalStorage } from './hooks/useLocalStorage';

function App() {
  const [value, setValue] = useLocalStorage<string>('inputValue', '');

  return (
    <>
      <p>
        <label style={{ marginRight: '10px' }}>Сохраненное значение:</label>
        {value}
      </p>
      <p>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
      </p>
    </>
  );
}

export default App;