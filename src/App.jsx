import { useState } from "react";
import Desktop from "./screens/Desktop";
import Login from "./screens/Login";

function App() {
  const [auth, setAuth] = useState(() => {
    return localStorage.getItem("authenticated") === "true";
  });

  return <>{auth ? <Desktop /> : <Login auth={auth} setAuth={setAuth} />}</>;
}

export default App;
