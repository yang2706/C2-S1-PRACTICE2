import Card from "./components/Card.jsx";
import { user } from "./data.js";
function App() {
  return <>
    {/* Your code  here */}
    <div className="container">
      <div className="header">
        My Card
      </div>
      <div className="card2">
      {
        user.map((item) => (
          <Card key={item.id} props={item} />
        ))
      }
    </div>
    </div>
    

  </>;

}

export default App;
