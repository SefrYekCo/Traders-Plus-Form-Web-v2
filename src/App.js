
import './App.css';
import Form from './components/form/form';
import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {Route ,Routes ,BrowserRouter ,Navigate } from "react-router-dom";
import Result from './components/result/result';

function App() {


  return (
    <div className="App">
      <BrowserRouter >
        <Routes>
          <Route exact path='/' element={<Form />} />
          <Route exact path='/result' element={<Result />} />
          <Route path='/*' element={<Navigate replace to={"/"} />} />
        </Routes>
      </BrowserRouter>
      <ToastContainer rtl={true} />
    </div>
  );
}

export default App;
