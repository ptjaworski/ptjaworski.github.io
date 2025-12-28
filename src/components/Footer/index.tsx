import React, { useState, useEffect } from 'react';
import style from './style.module.scss';
import clsx from 'clsx';

const Index = () => {
  const [selectedYear, setSelectedYear] = useState<string>("2025");

  useEffect(() => {
    setSelectedYear("2025");
  }, []);

  const handleYearChange = (event: React.ChangeEvent<HTMLSelectElement>): void => {
    const year = event.target.value;

    const urlMap: Record<string, string> = {
      "2021": "https://v1.pjaworskidev.com",
      "2023": "https://v2.pjaworskidev.com"
    };

    if (urlMap[year]) {
      window.location.href = urlMap[year];
    }
  };

  return (
    <div className={clsx(style.content_wrapper, "content_wrapper")}>
      <footer className={clsx(style.footer)}>
        <span className={style.cred}>
          <span className={style.copy}>©</span> 
          <select 
            onChange={handleYearChange} 
            value={selectedYear} // Two-way binding
            className={style.select}
          >
            <option value="2021">MMXXI</option>
            <option value="2023">MMXXIII</option>
            <option value="2025">MMXXV</option>
          </select>
          Patryk Jaworski
        </span>
        <nav className={style.nav}>
          <a href="https://github.com/ptjaworski" target="_blank" rel="noopener noreferrer">Github</a>
          <a href="https://www.linkedin.com/in/p-jaworski/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </nav>
      </footer>
    </div>
  );
};

export default Index;
