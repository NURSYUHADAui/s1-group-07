import { collection, doc, getDocs, setDoc } from "firebase/firestore";

import { db } from "../../firebase.js";

// Get allergen information for all menu items in a shop.
export async function getAllergenInfo(shopId) {
  const menuRef = collection(db, "vendors", shopId, "menu");
  const snapshot = await getDocs(menuRef);

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...document.data(),
  }));
}

// Save allergen and halal information for one menu item.
export async function saveAllergenInfo(shopId, itemId, allergens, halal) {
  const itemRef = doc(db, "vendors", shopId, "menu", itemId);

  await setDoc(itemRef, {
    allergens,
    halal,
  });
}
