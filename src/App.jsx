import React, { useState } from "react";
import Main01 from "./components/Main01.jsx";
import Main02 from "./components/Main02.jsx";
import Main03 from "./components/Main03.jsx";

const App = () => {
  const [page, setPage] = useState(1);

  const goToPage = (num) => {
    setPage(num);
  };

  return (
    <div className="App">
      {page === 1 && <Main01 onNavigate={goToPage} />}
      {page === 2 && <Main02 onNavigate={goToPage} />}
      {page === 3 && <Main03 onNavigate={goToPage} />}
    </div>
  );
};

export default App;