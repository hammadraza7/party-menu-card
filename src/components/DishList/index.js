import DishCard from "../DishCard";

const DishList = (props) => {
  const {
    filteredDishes,
    onAddDishselection,
    selectedDish,
    onViewIngredients,
  } = props;
  return (
    <ul className="dish-list-container">
      {filteredDishes.map((dish) => (
        <DishCard
          key={dish.id}
          eachDishDetail={dish}
          onAddDishselection={onAddDishselection}
          selectedDish={selectedDish}
          onViewIngredients={onViewIngredients}
        />
      ))}
    </ul>
  );
};
export default DishList;
