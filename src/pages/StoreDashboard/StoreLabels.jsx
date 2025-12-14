import { useEffect, useState } from "react";
import ItemTable from "../../components/ItemTable";

const StoreLabels = () => {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const res = await fetch("https://backend-nance.vercel.app/api/labels/pending");
    setItems(await res.json());
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const processItem = async (id) => {
    await fetch(`https://backend-nance.vercel.app/api/labels/process/${id}`, {
      method: "PATCH"
    });
    fetchItems();
  };

  // Update
  const handleUpdate = async (id) => {
    const quantity = prompt("Enter amount to ADD:");
    if (!quantity || isNaN(quantity) || quantity <= 0) return;

    await fetch(`https://backend-nance.vercel.app/api/labels/update/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: Number(quantity) }),
    });

    fetchItems();
  };

  // Reduce
  const handleReduce = async (id) => {
    const quantity = prompt("Enter amount to REDUCE:");
    if (!quantity || isNaN(quantity) || quantity <= 0) return;

    await fetch(`https://backend-nance.vercel.app/api/labels/reduce/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity: Number(quantity) }),
    });

    fetchItems();
  };
  return (
    <>
    <h1> Labels Dashboard</h1>
      <ItemTable
        items={items}
        showProcess={true}
        onProcess={processItem}
        onUpdate={handleUpdate}
        onReduce={handleReduce}
      />
    </>
  );
};

export default StoreLabels;
