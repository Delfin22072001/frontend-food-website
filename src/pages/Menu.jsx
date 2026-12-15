import { useState } from "react"
import MenuDishes from "../components/MenuDishes"

export default function Menu({ menu }) {

  const [category, setCategory] = useState("All")
  const [activeId, setActiveId] = useState(1)
  const items = category === "All" ? menu : menu.filter(item => category === item.category)

  const buttons = [
    { id: 1, label: 'All', itemcategory: "All" },
    { id: 2, label: 'Starters', itemcategory: "starters" },
    { id: 3, label: 'Main Course', itemcategory: "mainCourse" },
    { id: 4, label: 'Rice and Breads', itemcategory: "riceAndBreads" },
    { id: 5, label: 'Desserts and Drinks', itemcategory: "dessertsAndDrinks" },
  ];

  return (
    <>
      <section className="container">
        <h2 className="text-center">Explore Our Menu</h2>
        <div className="buttons d-flex justify-content-center my-5 gap-1">
          {
            buttons.map((btn) => (
              <button key={btn.id}
                onClick={() => {setActiveId(btn.id), setCategory(btn.itemcategory)}}
                style={{
                  backgroundColor: activeId === btn.id ? "#d62828" : "#00000000",
                }}>
                {btn.label}
              </button>
            ))
          }
        </div>

        <div className="dishes-container d-flex justify-content-center flex-wrap gap-4 my-5">
          {
            items.map((dishes) => (
              <MenuDishes key={dishes.id} {...dishes} />
            ))
          }
        </div>
      </section >
    </>
  )
}
