export function filterMenuItems(items, allergenInfo, selectedAllergens) {
  return items.filter((item) => {
    const info = allergenInfo.find((record) => record.id === item.id);

    if (selectedAllergens.length === 0) {
      return true;
    }

    if (!info) {
      return false;
    }

    const itemAllergens = info.allergens || [];

    return !selectedAllergens.some((allergen) =>
      itemAllergens.includes(allergen),
    );
  });
}
