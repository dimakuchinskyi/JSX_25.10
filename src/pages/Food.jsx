import React from 'react';
import { useParams } from 'react-router-dom';
import countries from '../data';

export default function Food() {
  const { id } = useParams();
  const country = countries.find((c) => c.id === id);

  if (!country) return <p>Інформація про страви недоступна.</p>;

  return (
    <div className="info-column">
      <h3>Страви</h3>
      <ul>
        {country.food.map((dish, i) => (
          <li key={i}>{dish}</li>
        ))}
      </ul>
    </div>
  );
}
