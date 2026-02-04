import React from "react";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { Contact } from "./components/Contact";

function App() {
  return (
    <div className="min-h-screen flex flex-col">

      <Header />

      <main className="flex-grow p-6">
        <Contact />
      </main>

      <Footer />

    </div>
  );
}

export default App;

