import FragmentLayout from "./task1/FragmentLayout";
import Combined from "./task1/Combined";
import Section from "./task2/Section";
import ProductList from "./task2/ProductList";

function App() {
  return (
    <>
      <h1>Lab 02</h1>

      <FragmentLayout />
      <Combined />

      <Section title="Products">
        <ProductList />
      </Section>
    </>
  );
}

export default App;
