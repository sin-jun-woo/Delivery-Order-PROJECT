import logo from "./logo.svg";
import "./App.css";
import Header from "./components/UI/Header";
import Card from "./components/UI/Card";
import MainLayout from "./components/UI/MainLayout";
import ItemList from "./components/list/ItemList";

function App() {
  return (
    <>
      <MainLayout>
        <ItemList />
      </MainLayout>
    </>
  );
}

export default App;
