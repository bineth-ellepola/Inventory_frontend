import { useEffect, useState } from "react";
import ItemTable from "../../components/ItemTable";

const StoreLabels = () => {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const res = await fetch("https://backend-nance.vercel.app/api/packingmaterials/pending");
    setItems(await res.json());
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const processItem = async (id) => {
    await fetch(`https://backend-nance.vercel.app/api/packingmaterials/process/${id}`, {
      method: "PATCH"
    });
    fetchItems();
  };

   // --------------------------
  // 🔥 UPDATE BUTTON HANDLER
  // --------------------------
  const handleUpdate = async (id) => {
    const quantity = prompt("Enter amount to ADD:");

    if (!quantity || isNaN(quantity) || quantity <= 0) return;

    await fetch(`https://backend-nance.vercel.app/api/packingmaterials/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: Number(quantity) }),
    });

    fetchItems();
  };

  // --------------------------
  // 🔥 REDUCE BUTTON HANDLER
  // --------------------------
  const handleReduce = async (id) => {
    const quantity = prompt("Enter amount to REDUCE:");

    if (!quantity || isNaN(quantity) || quantity <= 0) return;

    await fetch(`https://backend-nance.vercel.app/api/packingmaterials/reduce/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: Number(quantity) }),
    });

    fetchItems();
  };
  return (
    <>
    <h1>Packing Materials Dashboard</h1>
      <ItemTable
        items={items}
        showProcess={true}
        onProcess={processItem}
        onUpdate={handleUpdate}    // Pass update function
        onReduce={handleReduce}  
      />
    </>
  );
};

export default StoreLabels;
