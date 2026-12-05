import logo from './logo.svg';
import './App.css';
import Todo from './components/todo/Todo';
import { BrowserRouter as Router, Route, Routes ,Navigate  } from 'react-router-dom'; 
import Layout from './components/layout/Layout';


function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout/>}>
          <Route index element={<Navigate to="/todo" replace />} />
          <Route path='/todo' element={<Todo/>}/>
          <Route path="*" element={<h1>Page introuvable</h1>} />
        </Route>
      </Routes>
    </Router>
      
   
  );
}

export default App;
