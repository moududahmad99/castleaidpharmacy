import React from 'react';
import Hero from './Hero';
import Stats from './Stats';
import Features from './Features';

const Home = ({ setView }) => {
  return (
    <>
      <Hero setView={setView} />
      <Stats />
      <Features />
    </>
  );
};

export default Home;
