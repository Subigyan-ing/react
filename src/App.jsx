import "./App.css";
import ProfessionalCard from "./components/ProfessionalCard";
import ProfessionalForm from "./components/ProfessionalForm";
import { useState } from "react";

const SEED_PROFESSIONALS = [
  {
    id: "p1",
    name: "John Doe",
    title: "Software Engineer",
    email: "john.doe@example.com",
    description:
      "John is a highly skilled software engineer with over 10 years of experience in developing web applications. He specializes in React and Node.js and has a passion for creating user-friendly interfaces.",
  },
  {
    id: "p2",
    name: "Ram",
    title: "Doctor",
    email: "ram@example.com",
    description:
      "Ram is a dedicated doctor with over 15 years of experience in providing quality healthcare. He specializes in internal medicine and is known for his compassionate approach to patient care.",
  },
  {
    id: "p3",
    name: "Jane Smith",
    title: "Graphic Designer",
    email: "jane.smith@example.com",
    description:
      "Jane is a creative graphic designer with a keen eye for detail. She has worked on numerous branding projects and is skilled in Adobe Creative Suite, including Photoshop and Illustrator.",
  },
];

function App() {
  const [professionals, setProfessionals] = useState(SEED_PROFESSIONALS);
  const [searchTerm, setSearchTerm] = useState("");
  const [editingId, setEditingId] = useState(null);
  const editingProfessional =
    professionals.find((professional) => professional.id === editingId) ?? null;

  function handleDeleteProfessional(id) {
    if (id === editingId) {
      setEditingId(null);
    }
    setProfessionals((prevProfessionals) =>
      prevProfessionals.filter((professional) => professional.id !== id)
    );
  }

  function handleAddProfessional(newProfessional) {
    setProfessionals((prevProfessionals) => [
      ...prevProfessionals,
      newProfessional,
    ]);
  }

  function handleUpdateProfessional(updatedProfessional) {
    setProfessionals((prevProfessionals) =>
      prevProfessionals.map((professional) =>
        professional.id === updatedProfessional.id
          ? updatedProfessional
          : professional
      )
    );
  }

  function handleStartEdit(professional) {
    setEditingId(professional.id);
  }

  function handleCancelEdit() {
    setEditingId(null);
  }

  const filteredProfessionals = professionals.filter((professional) =>
    professional.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="main-page">
      <h1 className="page-title">Search Professionals</h1>

      <div className="page-body">
        <input
          className="search-input"
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search by name…"
          aria-label="Search professionals by name"
        />

        <ProfessionalForm
          onAdd={handleAddProfessional}
          onSave={handleUpdateProfessional}
          editingProfessional={editingProfessional}
          onCancel={handleCancelEdit}
        />

        <div className="professional-cards-container">
          {filteredProfessionals.map((professional) => (
            <ProfessionalCard
              key={professional.id}
              professional={professional}
              onDelete={handleDeleteProfessional}
              onEdit={handleStartEdit}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;