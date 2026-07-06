import axios from 'axios';
import { useEffect, useState } from 'react';

import { useParams, useNavigate } from 'react-router-dom';

function MealDetails() {

  const { id } = useParams();

  const navigate = useNavigate();

  const [meal, setMeal] = useState({});

  useEffect(() => {

    getMealDetails();

  }, []);

  const getMealDetails = async () => {

    const res = await axios.get(
      `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
    );

    setMeal(res.data.meals[0]);

  };

  return (

    <div>

      <button onClick={() => navigate(-1)}>
        Back
      </button>

      <h2>{meal.strMeal}</h2>

      <img
        src={meal.strMealThumb}
        alt={meal.strMeal}
        width="300"
      />

      <p>
        <b>Category:</b> {meal.strCategory}
      </p>

      <p>
        <b>Area:</b> {meal.strArea}
      </p>

      <p>
        <b>Instructions:</b>
      </p>

      <p>{meal.strInstructions}</p>

    </div>
  );
}

export default MealDetails;