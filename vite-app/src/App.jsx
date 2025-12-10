import '../bootstrap-5.3.8-dist/css/bootstrap.min.css';
import HeroApp from './component/heroapp/HeroApp';
import HeroList from './component/heroapp/HeroList';
import Navbar from './component/Navbar';
// import Products from './component/Products';
import Todolist from './component/todolist/Todolist';

function App() {
  return (
    <>
      {/* <Navbar></Navbar>
      <HeroApp/> */}
      <Todolist></Todolist>
    </>
  );
}

export default App;
