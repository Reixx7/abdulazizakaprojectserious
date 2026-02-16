import { Routes, Route } from "react-router-dom";

import Konsignation from "./Pages/Konsignation";
import Konserj from "./Pages/Konserj";
import HistoryOfBrand from "./Pages/HistoryOfBrand";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HistoryOfBrand />} />
      <Route path="/konserj" element={<Konserj />} />
      <Route path="/konsignation" element={<Konsignation />} />
    </Routes>
  );
};

export default App;