import React from 'react';
import { useParams } from 'react-router-dom';
import countries from '../data';

export default function Info() {
  const { id } = useParams();
  const country = countries.find((c) => c.id === id);

  if (!country) return <p>Інформація недоступна.</p>;

  return (
    <div className="info-column">
      <h3>Цікаві факти</h3>
      <ul>
        {country.facts.map((f, i) => (
          <li key={i}>{f}</li>
        ))}
      </ul>
    </div>
  );
}
