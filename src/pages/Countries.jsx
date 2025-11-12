import React from 'react';
import { Link } from 'react-router-dom';
import countries from '../data';

export default function Countries() {
  return (
    <div>
      <h2>Список країн</h2>
      <div className="country-list">
        {countries.map((c) => (
          <Link key={c.id} to={`/countries/${c.id}`} className="country-pill">
            {c.name}
          </Link>
        ))}
      </div>
    </div>
  );
}
