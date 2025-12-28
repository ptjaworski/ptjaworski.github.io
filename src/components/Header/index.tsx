import React, { useState, useEffect, useRef } from 'react';
import style from './style.module.scss';
import { Link } from "next-transition-router";
import clsx from 'clsx';

const Header = () => {
  const [menuState, setMenuState] = useState<'CLOSED' | 'CLOSING' | 'OPEN'>('CLOSED');
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const ANIMATION_DURATION = 200;
  
  // clean up any pending timers when component unmounts
  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);
  
  const toggleMenu = () => {
    if (menuState === 'OPEN') {
      // 1 Start closing animation
      setMenuState('CLOSING');
      
      // 2 Clear any existing timer
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
      
      // 3 set timer to completely remove menu after animation completes
      timerRef.current = setTimeout(() => {
        setMenuState('CLOSED');
        timerRef.current = null;
      }, ANIMATION_DURATION);
    } else {
      // 1 Open menu immediately
      setMenuState('OPEN');
      
      // 2 Clear any existing timer
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    }
  };

  
  const isMenuBtnActive = menuState == 'OPEN';
  
  const getHeaderClasses = () => clsx(
    style.header, 
    (menuState === 'OPEN' || menuState === 'CLOSING') && style.headerFixZIndex
  );
  
  const getMobileMenuClasses = () => clsx(
    style.mobile_nav__content,
      (menuState === 'OPEN' || menuState === 'CLOSING') && style.isOpened,
      menuState === 'OPEN' && style.animateIn,
      menuState === 'CLOSING' && style.animateOut
  );

  return (
    <>
      <div className={style.fix_gap} />
      <div className={getHeaderClasses()}>
        <div className={clsx(style.header_content, "content_wrapper")}>
          <Link href="/" className={style.logo}>
            <p className={style.copyright}>©</p>
            <div className={style.name}>
              <p className={style.codeBy}>Code by</p>
              <p className={style.patryk}>Patryk</p>
              <p className={style.jaworski}>Jaworski</p>
            </div>
          </Link>

          <nav className={style.desktop_nav}>
            <a href="https://github.com/ptjaworski" target="_blank">Github</a>
            <Link href="/contact">Contact</Link>
            <a href="https://www.linkedin.com/in/p-jaworski/" target="_blank">LinkedIn</a>
          </nav>

          <div className={style.mobile_nav}>
            <button
              className={clsx(style.mobile_nav__button, "mobile_menu_btn", isMenuBtnActive && "opened")}
              onClick={toggleMenu}
              aria-expanded={isMenuBtnActive}
              aria-label="Main Menu"
            >
              <svg width="45" height="45" viewBox="0 0 100 100">
                <path
                  className="line line1"
                  d="M 20,29.000046 H 80.000231 C 80.000231,29.000046 94.498839,28.817352 94.532987,66.711331 94.543142,77.980673 90.966081,81.670246 85.259173,81.668997 79.552261,81.667751 75.000211,74.999942 75.000211,74.999942 L 25.000021,25.000058"
                />
                <path className="line line2" d="M 20,50 H 80" />
                <path
                  className="line line3"
                  d="M 20,70.999954 H 80.000231 C 80.000231,70.999954 94.498839,71.182648 94.532987,33.288669 94.543142,22.019327 90.966081,18.329754 85.259173,18.331003 79.552261,18.332249 75.000211,25.000058 75.000211,25.000058 L 25.000021,74.999942"
                />
              </svg>
            </button>
            {/* Only render mobile menu when it's not in 'CLOSED' state */}
            {menuState !== 'CLOSED' && (
              <div className={getMobileMenuClasses()}>
                <nav className={style.mobile_nav__menu} onClick={toggleMenu}>
                  <Link href="/">Main Page</Link>
                  <a href="https://github.com/ptjaworski" target="_blank">Github</a>
                  <Link href="/contact">Contact</Link>
                  <a href="https://www.linkedin.com/in/p-jaworski/" target="_blank">LinkedIn</a>
                </nav>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default Header;