import { Button } from "react-bootstrap";
import "./App.css";
import { toast } from "react-toastify";

function App() {
  const notify = () => {
    toast.success("nice one");
  };
  return (
    <>
      <section id="center">
        <h1>Comming soon</h1>
        <Button variant="primary" onClick={notify}>
          Primary
        </Button>
      </section>
    </>
  );
}

export default App;
