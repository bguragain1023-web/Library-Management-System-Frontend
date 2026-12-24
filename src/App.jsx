import { Button } from "react-bootstrap";
import "./App.css";
import { toast } from "react-toastify";
import { SiUfc } from "react-icons/si";

function App() {
  const notify = () => {
    toast.error("nice one");
  };
  return (
    <>
      <section id="center">
        <h1>Comming soon</h1>
        <Button variant="primary" onClick={notify}>
          fight
        </Button>
        <div className="ufc">
          <SiUfc />
        </div>
        <SiUfc />
      </section>
    </>
  );
}

export default App;
