export default function AccordionItem({ item, isActive, onToggle }) {

  return (

    <div className="item" style={{ padding: "1rem", border: '1px solid gray', marginBottom: '1rem' }}>
      <h2>{item.title}</h2>
      <button onClick={onToggle}>Toggle</button>
      {
        isActive === item.id && (
          <div className="content">
            {item.content}
          </div>
        )
      }

    </div>
  )
}