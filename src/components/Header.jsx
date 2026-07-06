import { Link } from 'react-router-dom';

function Header() {
  return (
    <div className="header">

      <h1>MealDB App</h1>

      <nav>

        <Link to="/">Home</Link>

        <Link to="/meals">Meals</Link>

        <Link to="/about">About</Link>

      </nav>

    </div>
  );
}

export default Header;