import "./index.css";

const IngredientModal = (props) => {
  const { currentDish, onClickCloseIngredients } = props;
  const { ingredients } = currentDish;
  return (
    <div className="ingredients-container">
      <ul className="ingrdedients-list">
        {ingredients.map((eachItem, index) => (
          <li key={index} className="ingredients-item">
            {eachItem.name} - {eachItem.quantity}
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="close-btn"
        onClick={onClickCloseIngredients}
      >
        Close
      </button>
    </div>
  );
};

export default IngredientModal;
