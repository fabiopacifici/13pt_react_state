
import items from './data/accordion-list'
import faqs from './data/faqs'
import AccordionList from "./components/AccordionList";
function App() {



  return (
    <>
      <h1>Accordion</h1>

      <AccordionList items={items} />

      <hr />


      <h2>FAQS</h2>
      <AccordionList items={faqs} />



    </>
  )
}

export default App
