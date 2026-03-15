import "./App.css";
import { person } from "./person";
import UserProfile from "./UserProfile";

function App() {
  return (
    <>
      <UserProfile user={person} />
    </>
  );
}

export default App;
