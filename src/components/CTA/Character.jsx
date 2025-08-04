"use client"
import { motion, useScroll, useTransform } from 'framer-motion'
import React, { useEffect, useRef, useState } from 'react'
import style from './style.module.scss';

const Character = ({ value }) => {
  const element = useRef(null);

  const [height, setHeight] = useState(0);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const handleResize = () => {
      setHeight(window?.innerHeight);
      setWidth(window?.innerWidth);
    }
    handleResize();
    window?.addEventListener('resize', handleResize);
    return () => window?.removeEventListener('resize', handleResize);
  }, []);


  const offset =
    width > 1000
      ? (height || 1280) * (width>2000 ? 0.10 : 0.16)
      : (height || 1080) * 0.21;


  const { scrollYProgress } = useScroll({
    target: element,
    offset: ["start 1", `-${offset}px 0`],
  });

  const textContent = React.Children.toArray(value).reduce((acc, node) => {
    if (typeof node === "string") {
      return acc + node;
    }
    return acc + (node.props.children ? node.props.children.toString() : "");
  }, "");

  let charIndex = 0;

  const processNode = (node) => {
    if (typeof node === "string") {
      return node.split(/(\s+)/).map((part, i) => {
        if (part.trim()) {
          const component = <Wrd key={charIndex} progress={scrollYProgress} startIndex={charIndex} textContent={textContent}>{part}</Wrd>;
          charIndex += part.length;
          return component;
        }
        return part;
      });
    }
    if (React.isValidElement(node)) {
      return React.cloneElement(node, {
        children: React.Children.map(node.props.children, processNode)
      });
    }
    return node;
  };

  return (
    <p className={style.paragraph} ref={element}>
      {React.Children.map(value, processNode)}
    </p>
  );
};

const Wrd = ({ children, progress, startIndex, textContent }) => {
  const totalLength = textContent.replace(/\s+/g, "").length;
  return (
    <span className={style.word}>
      {children.split('').map((char, i) => {
        const start = (startIndex + i) / totalLength;
        const end = (startIndex + i + 1) / totalLength;
        return <Char key={i} range={[start, end]} progress={progress}>{char}</Char>;
      })}
    </span>
  );
};

const Char = ({ children, range, progress }) => {
  const opacity = useTransform(progress, range, [0, 1]);
  return (
    <span className={style.char}>
      <span className={style.shadow}>{children}</span>
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
};

export default Character;
