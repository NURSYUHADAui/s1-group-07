import { useEffect, useState } from "react";
import { getAllergenInfo, saveAllergenInfo } from "./allergenService.js";

const ALLERGENS = [
  "Peanuts",
  "Tree nuts",
  "Milk",
  "Eggs",
  "Soy",
  "Wheat / Gluten",
  "Fish",
  "Shellfish",
  "Sesame",
];

function AllergenEditor({ shopId, item }) {
  const [allergens, setAllergens] = useState([]);
  const [halal, setHalal] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    async function loadInfo() {
      try {
        const records = await getAllergenInfo(shopId);
        const existing = records.find((record) => record.id === item.id);

        if (existing) {
          setAllergens(existing.allergens || []);
          setHalal(existing.halal);
        }
      } catch (error) {
        setMessage("Unable to load allergen information.");
      } finally {
        setLoading(false);
      }
    }

    loadInfo();
  }, [shopId, item.id]);

  function toggleAllergen(allergen) {
    setAllergens((current) =>
      current.includes(allergen)
        ? current.filter((value) => value !== allergen)
        : [...current, allergen],
    );
  }

  async function handleSave() {
    if (halal === "") {
      setMessage("Please select a halal status.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      await saveAllergenInfo(shopId, item.id, allergens, halal);
      setMessage("Information saved successfully.");
    } catch (error) {
      setMessage("Unable to save. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (loading) return <p>Loading allergen information...</p>;

  return (
    <section className="allergen-editor">
      <h3>{item.name}</h3>

      <p>Select allergens present in this food:</p>

      {ALLERGENS.map((allergen) => (
        <label key={allergen}>
          <input
            type="checkbox"
            checked={allergens.includes(allergen)}
            onChange={() => toggleAllergen(allergen)}
          />
          {allergen}
        </label>
      ))}

      <p>Halal status:</p>

      <label>
        <input
          type="radio"
          name={`halal-${item.id}`}
          checked={halal === true}
          onChange={() => setHalal(true)}
        />
        Halal
      </label>

      <label>
        <input
          type="radio"
          name={`halal-${item.id}`}
          checked={halal === false}
          onChange={() => setHalal(false)}
        />
        Not halal
      </label>

      <button
        type="button"
        className="btn"
        onClick={handleSave}
        disabled={saving}
      >
        {saving ? "Saving..." : "Save information"}
      </button>

      {message && <p role="status">{message}</p>}
    </section>
  );
}

export default AllergenEditor;
