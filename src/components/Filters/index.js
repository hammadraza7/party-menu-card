import mockDishes from "../../data/mockDishes";
import "./index.css";

const Filters = (props) => {
  const {
    onSearchChange,
    searchTerm,
    onClickTabItem,
    categoryTabList,
    selectedCategory,
    vegOnly,
    onVegOnlyChange,
    selectedDish,
  } = props;

  const selectedCategoryObj = categoryTabList.find(
    (category) => category.tabId === selectedCategory
  );

  const selectedCategoryText = selectedCategoryObj
    ? selectedCategoryObj.displayText
    : "";

  const selectedCountInCategory = selectedDish.filter((dishId) => {
    const dish = mockDishes.find((dish) => dish.id === dishId);
    return dish && dish.mealType === selectedCategory;
  }).length;

  return (
    <div className="filter-container">
      <div className="input-container">
        <input
          className="input"
          onChange={onSearchChange}
          value={searchTerm}
          placeholder="Search dish for your party..."
        />
      </div>
      <ul className="category-tab-list">
        {categoryTabList.map((eachTab) => (
          <li key={eachTab.tabId} className="tab-item">
            <button
              type="button"
              onClick={() => onClickTabItem(eachTab.tabId)}
              className={`tab-btn ${
                selectedCategory === eachTab.tabId ? "active-tab" : ""
              }`}
            >
              {eachTab.displayText}
            </button>
          </li>
        ))}
      </ul>

      <div className="meal-and-checkbox-container">
        <p className="dish-item-count">
          {selectedCategoryText} selected ({selectedCountInCategory})
        </p>
        <div>
          <input
            type="checkbox"
            onChange={onVegOnlyChange}
            className="checkbox"
            checked={vegOnly}
            id="veg"
          />
          <label htmlFor="veg" className="label-checkbox">
            Veg
          </label>
        </div>
      </div>
    </div>
  );
};

export default Filters;
