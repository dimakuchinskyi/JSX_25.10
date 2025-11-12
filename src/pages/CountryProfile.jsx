import React from 'react';
import { useParams, Link, Outlet, useNavigate } from 'react-router-dom';
import countries from '../data';

export default function CountryProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const country = countries.find((c) => c.id === id);

  if (!country) {
    return (
      <div>
        <h2>Країна не знайдена</h2>
        <p>Можливо, вона була видалена або URL неправильний.</p>
        <p>
          <Link to="/countries">Повернутися до списку країн</Link>
        </p>
      </div>
    );
  }

  return (
    <div className="profile-root">
      <div className="profile-head">
        <div>
          <h2>{country.name}</h2>
          <p className="muted">{country.description}</p>
        </div>

        <div className="profile-actions">
          <nav>
            <Link to="info">Інфо</Link> | <Link to="food">Їжа</Link>
          </nav>
          <button onClick={() => navigate(-1)}>Назад</button>
        </div>
      </div>

      <section className="profile-content">
        <Outlet />
      </section>
    </div>
  );
}
