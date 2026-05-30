import { useState } from "react";

export default function Admin() {
  const [name, setName] = useState(
    localStorage.getItem("name") || "Niraj Bhatta"
  );

  const save = () => {
    localStorage.setItem("name", name);
    alert("Saved");
  };

  return (
    <div className="p-10">
      <h1 className="text-4xl mb-6">
        Admin Panel
      </h1>

      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-3 text-black"
      />

      <button
        onClick={save}
        className="ml-4 px-5 py-3 bg-blue-500"
      >
        Save
      </button>
    </div>
  );
}