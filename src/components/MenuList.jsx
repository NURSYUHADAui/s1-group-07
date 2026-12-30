import MenuItemCard from "./MenuItemCard.jsx";
import { useCart } from "../hooks/useCart.js";
import { getAllergenInfo } from "../features/allergens/allergenService.js";
import { useEffect, useState } from "react";
import { filterMenuItems } from "../features/allergens/allergenFilter.js";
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

// MenuList gets addToCart from context instead of an onAdd prop.
function MenuList({ items, shopId }) {
  const { addToCart } = useCart();
  const [allergenInfo, setAllergenInfo] = useState([]);
  const [selectedAllergens, setSelectedAllergens] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAllergenInfo() {
      try {
        setLoading(true);
        setError("");

        const records = await getAllergenInfo(shopId);
        setAllergenInfo(records);
      } catch (err) {
        console.error("Allergen loading error:", err);
        setError("Unable to load allergen information.");
      } finally {
        setLoading(false);
      }
    }

    loadAllergenInfo();
  }, [shopId]);

  function toggleAllergen(allergen) {
    setSelectedAllergens((current) =>
      current.includes(allergen)
        ? current.filter((value) => value !== allergen)
        : [...current, allergen],
    );
  }

  const filteredItems = filterMenuItems(items, allergenInfo, selectedAllergens);

  if (items.length === 0) {
    return <p className="muted">No items on this menu yet.</p>;
  }

  return (
    <div>
      <section className="allergen-filter">
        <h3>Filter allergens</h3>
        <p>Select allergens you want to avoid:</p>

        {ALLERGENS.map((allergen) => (
          <label key={allergen}>
            <input
              type="checkbox"
              checked={selectedAllergens.includes(allergen)}
              onChange={() => toggleAllergen(allergen)}
              disabled={loading || Boolean(error)}
            />
            {allergen}
          </label>
        ))}

        {selectedAllergens.length > 0 && (
          <button
            type="button"
            className="btn"
            onClick={() => setSelectedAllergens([])}
          >
            Clear filters
          </button>
        )}
      </section>

      {loading && <p className="muted">Loading allergen information...</p>}
      {error && <p role="alert">{error}</p>}

      {!loading && !error && filteredItems.length === 0 ? (
        <p className="muted">
          No menu items match your selected allergen filters.
        </p>
      ) : (
        <div className="grid">
          {filteredItems.map((item) => (
            <MenuItemCard
              key={item.id}
              item={item}
              onAdd={addToCart}
              allergenInfo={allergenInfo.find(
                (record) => record.id === item.id,
              )}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MenuList;
