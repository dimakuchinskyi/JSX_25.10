import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div>
      <h2>404 — Сторінку не знайдено</h2>
      <p>Шлях не відповідає жодній сторінці.</p>
      <p>
        <Link to="/">Повернутись на головну</Link>
      </p>
    </div>
  );
}
