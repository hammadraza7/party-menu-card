import "./index.css";

const DishCard = (props) => {
  const {
    onAddDishselection,
    eachDishDetail,
    selectedDish,
    onViewIngredients,
  } = props;
  const { id, name, description, image } = eachDishDetail;

  const onClickDishIngredients = () => {
    onViewIngredients(eachDishDetail);
  };

  const onClickAddRemove = () => {
    onAddDishselection(id);
  };

  const isSelectedDish = selectedDish.includes(id);

  return (
    <li className="dish-item">
      <div>
        <h1 className="dish-name">{name}</h1>
        <p className="dish-desc">{description}</p>
        <p className="ingredient-heading" onClick={onClickDishIngredients}>
          Ingredient
        </p>
      </div>
      <div className="btn-and-image">
        <img src={image} alt={name} className="dish-image" />
        <button
          type="button"
          onClick={onClickAddRemove}
          className={`btn-img ${isSelectedDish ? "remove-btn" : "add-btn"}`}
        >
          {isSelectedDish ? "Remove" : "Add"}
        </button>
      </div>
    </li>
  );
};

export default DishCard;
