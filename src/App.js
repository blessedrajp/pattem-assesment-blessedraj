import logo from './logo.svg';
import './App.css';
import { BrowserRouter, RouterProvider } from 'react-router-dom';
import { ApplicationRouter } from './routes/router';
import { ApplicationProvider } from './context/application-context';


function App() {
  return (
    <ApplicationProvider>


      <RouterProvider router={ApplicationRouter} />

    </ApplicationProvider>
     
  );
}

export default App;
