import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h2>Вітаємо у путівнику по країнах</h2>
      <p>Оберіть країну зі списку, щоб дізнатися більше.</p>
      <p>
        <Link to="/countries">Перейти до списку країн</Link>
      </p>
    </div>
  );
}
