import AnimalCard from "./AnimalCard";
import AddAnimalForm from "./AddAnimalForm";
import { useEffect, useState } from "react";

export default function AnimalList() {
  const [animals, setAnimals] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/animals")
      .then((res) => res.json())
      .then((data) => setAnimals(data));
  }, []);

  function handleAdd(newAnimal) {
    setAnimals([...animalns, newAnimal]);
  }

  function handleDelete(id) {
    fetch(`http://localhost:3000/animals/${id}`, {
      method: "DELETE",
    }).then(() => {
      setAnimals(animals.filter((animal) => animal.id !== id));
    });
  }

  return (
    <div>
      <h2>Animal Gallery</h2>
      <AddAnimalForm onAdd={handleAdd} />
      <div style={{ display: "flex", flexWrap: "wrap" }}>
        {animals.map((animal) => (
          <AnimalCard key={animal.id} animal={animal} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}
