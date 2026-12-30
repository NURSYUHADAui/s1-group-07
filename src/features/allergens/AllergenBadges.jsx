function AllergenBadges({ allergens = [], halal, hasInfo }) {
  return (
    <div className="allergen-badges">
      {!hasInfo && (
        <span className="badge badge-unknown">
          Allergen information unavailable
        </span>
      )}

      {halal === true && <span className="badge badge-halal">Halal</span>}

      {halal === false && (
        <span className="badge badge-non-halal">Not Halal</span>
      )}

      {allergens.map((allergen) => (
        <span className="badge badge-allergen" key={allergen}>
          {allergen}
        </span>
      ))}
    </div>
  );
}

export default AllergenBadges;
