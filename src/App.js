import { useState } from "react";
import mockDishes from "./data/mockDishes";
import Filters from "./components/Filters";
import DishList from "./components/DishList";
import IngredientModal from "./components/IngredientModal";
import "./App.css";

const categoryTabList = [
  { tabId: "STARTER", displayText: "Starter" },
  {
    tabId: "MAIN COURSE",
    displayText: "Main Course",
  },
  { tabId: "DESERT", displayText: "Desert" },
  { tabId: "SIDES", displayText: "Sides" },
];

const App = () => {
  const [selectedCategory, setSelectedCategory] = useState(
    categoryTabList[0].tabId
  );
  const [searchTerm, setSearchTerm] = useState("");
  const [vegOnly, setVegOnly] = useState(false);
  const [selectedDish, setSelectedDish] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentDish, setCurrentDish] = useState("");

  const onClickTabItem = (mealTypeId) => {
    setSelectedCategory(mealTypeId);
  };

  const onSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const onVegOnlyChange = (event) => {
    setVegOnly(event.target.checked);
  };

  const onAddDishselection = (dishId) => {
    setSelectedDish((prevState) =>
      prevState.includes(dishId)
        ? prevState.filter((eachDishId) => eachDishId !== dishId)
        : [...prevState, dishId]
    );
  };

  const filteredDishes = mockDishes.filter(
    (eachItem) =>
      eachItem.mealType === selectedCategory &&
      eachItem.name.toLowerCase().includes(searchTerm.toLocaleLowerCase()) &&
      (vegOnly ? eachItem.type === "VEG" : true)
  );

  const onViewIngredients = (dish) => {
    setIsModalOpen(true);
    setCurrentDish(dish);
    console.log(currentDish);
  };

  const onClickCloseIngredients = () => {
    setCurrentDish("");
    setIsModalOpen(false);
  };

  return (
    <div className="party-menu-container">
      <Filters
        onSearchChange={onSearchChange}
        onClickTabItem={onClickTabItem}
        onVegOnlyChange={onVegOnlyChange}
        searchTerm={searchTerm}
        vegOnly={vegOnly}
        selectedCategory={selectedCategory}
        categoryTabList={categoryTabList}
        selectedDish={selectedDish}
      />
      <div className="menu-card-container">
        <DishList
          filteredDishes={filteredDishes}
          onAddDishselection={onAddDishselection}
          selectedDish={selectedDish}
          onViewIngredients={onViewIngredients}
        />
      </div>
      {isModalOpen && (
        <IngredientModal
          currentDish={currentDish}
          onClickCloseIngredients={onClickCloseIngredients}
        />
      )}
    </div>
  );
};

export default App;
