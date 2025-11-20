import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Home = () => {
  return (
    <>
      <Header />
      <div className="container home-content">
        <h1>Hello World!</h1>
      </div>
      <Footer />
    </>
  );
};

export default Home;