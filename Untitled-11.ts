// src/pages/Dashboard.jsx
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

export default function Dashboard() {
  const [bootcamps, setBootcamps] = useState([]);

  useEffect(() => {
    const fetchBootcamps = async () => {
      const snapshot = await getDocs(collection(db, "bootcamps"));
      setBootcamps(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
    };
    fetchBootcamps();
  }, []);

  return (
    <div>
      <h1>Bootcamps disponibles</h1>
      <ul>
        {bootcamps.map(bootcamp => (
          <li key={bootcamp.id}>
            {bootcamp.name} - {bootcamp.description}
          </li>
        ))}
      </ul>
    </div>
  );
}
