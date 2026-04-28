import { useState } from "react"
import AccordionItem from "./AccordionItem";

export default function AccordionList({items}){
  const [isActive, setIsActive] = useState(null)

  function toggleAccordion(id) {
    console.log(id);
    if (isActive === id) {
      return setIsActive(null)
    }
    setIsActive(id)
  }

  return (
    <div className="items">
      {items.map(item => (
        <AccordionItem item={item} isActive={isActive} onToggle={() => toggleAccordion(item.id)} key={item.id}>

        </AccordionItem>
      ))}
    </div>
  )
}