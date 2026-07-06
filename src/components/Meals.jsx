import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Meals() {

  const [meals, setMeals] = useState([]);

  const [search, setSearch] = useState("a");

  const [category, setCategory] = useState("");

  const [area, setArea] = useState("");

  // FIRST LOAD
  useEffect(() => {
    getMeals();
  }, []);

  // FIRST LETTER SEARCH
  const getMeals = async () => {

    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/search.php?f=${search}`
    );

    setMeals(res.data.meals);

  };

  // CATEGORY + AREA FILTER
  const filterMeals = async (selectedCategory, selectedArea) => {

    // CATEGORY API
    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/filter.php?c=${selectedCategory}`
    );

    const categoryMeals = res.data.meals;

    // FULL DETAILS FETCH
    const fullMeals = await Promise.all(

      categoryMeals.map(async (meal) => {

        const mealDetails = await axios.get(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`
        );

        return mealDetails.data.meals[0];

      })

    );

    // AREA FILTER
    const filteredMeals = fullMeals.filter(
      (meal) => meal.strArea === selectedArea
    );

    setMeals(filteredMeals);

  };

  return (

    <div>

      <h1>Meals Page</h1>

      {/* SEARCH */}

      <input
        type="text"
        placeholder="Search by first letter"
        maxLength="1"
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={getMeals}>
        Search
      </button>

      <br /><br />

      {/* CATEGORY */}

      <select
        value={category}
        onChange={(e) => {

          const selectedCategory = e.target.value;

          setCategory(selectedCategory);

          if (selectedCategory && area) {
            filterMeals(selectedCategory, area);
          }

        }}
      >

        <option value="">Select Category</option>

        <option value="Chicken">Chicken</option>

        <option value="Seafood">Seafood</option>

        <option value="Vegetarian">Vegetarian</option>

        <option value="Dessert">Dessert</option>

      </select>

      <br /><br />

      {/* AREA */}

      <select
        value={area}
        onChange={(e) => {

          const selectedArea = e.target.value;

          setArea(selectedArea);

          if (category && selectedArea) {
            filterMeals(category, selectedArea);
          }

        }}
      >

        <option value="">Select Area</option>

        <option value="Indian">Indian</option>

        <option value="Italian">Italian</option>

        <option value="American">American</option>

        <option value="Canadian">Canadian</option>

      </select>

      <br /><br />

      {/* MEALS DISPLAY */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >

        {
          meals?.map((meal) => (

            <div
              key={meal.idMeal}
              style={{
                border: "1px solid gray",
                width: "220px",
                padding: "10px",
                textAlign: "center"
              }}
            >

              <Link to={`/meal/${meal.idMeal}`}>

                <img
                  src={meal.strMealThumb}
                  alt={meal.strMeal}
                  width="200"
                />

              </Link>

              <h3>{meal.strMeal}</h3>

              <p>{meal.strCategory}</p>

              <p>{meal.strArea}</p>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default Meals;