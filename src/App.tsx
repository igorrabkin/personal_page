import Header from "./components/Header";
import Hero from "./components/Hero";
import { Contact, Sections } from "./components/Sections";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Sections />
      </main>
      <Contact />
    </>
  );
}
