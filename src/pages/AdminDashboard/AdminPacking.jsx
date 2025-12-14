import { useEffect, useState } from "react";
import ItemTable from "../../components/ItemTable";
import AddItemModal from "../../components/AddItemModal";

const AdminLabels = () => {
  const [items, setItems] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  // Fetch processed label items
  const fetchItems = async () => {
    try {
      const res = await fetch("https://backend-nance.vercel.app/api/packingmaterials/processed");
      const data = await res.json();
      setItems(data);
    } catch (error) {
      console.error("Error fetching packing materials:", error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Add new label
  const addItem = async (e) => {
    e.preventDefault();
    const form = new FormData(e.target);

    await fetch("https://backend-nance.vercel.app/api/packingmaterials/add", {
      method: "POST",
      body: JSON.stringify({
        name: form.get("name"),
        type: form.get("type"),
        quantity: Number(form.get("quantity")),
      }),
      headers: { "Content-Type": "application/json" },
    });

    setOpenModal(false);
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
  // 🔍 FILTER LOGIC
  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase()) ||
    item.type.toLowerCase().includes(search.toLowerCase()) ||
    item.status.toLowerCase().includes(search.toLowerCase())
  );
  return (
    <>
    {/* TOP BAR */}
    <h1>Packing Materials Dashboard</h1>
      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        
        <button onClick={() => setOpenModal(true)}>Add Packing Material</button>

        <input
          type="text"
          placeholder="Search by name / type / status"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ padding: "6px", width: "250px" }}
        />
      </div>
      

      <AddItemModal
        isOpen={openModal}
        onClose={() => setOpenModal(false)}
        onSubmit={addItem}
      />

      <ItemTable
        items={filteredItems}
        showProcess={false}        // Admin sees processed items only
        onUpdate={handleUpdate}    // Pass update function
        onReduce={handleReduce}    // Pass reduce function
      />
    </>
  );
};

export default AdminLabels;
