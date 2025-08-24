import { useState } from "react";
import "./App.css";
import Weather from "./component/Weather";
import Footer from "./component/Footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Main Content */}
      <main className="flex-grow">
        <h1 className="text-2xl font-bold text-center mt-10">Weather Report</h1>
        <Weather />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
