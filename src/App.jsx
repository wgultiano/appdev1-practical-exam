import MainHeader from "./components/layout/Header";
import ItemList from "./components/layout/items/ItemList";
import Footer from "./components/layout/Footer";

function App() {
  return (
    <div className="page-layout">
      <MainHeader />
      <ItemList />
      <Footer />
    </div>
  );
}

export default App;