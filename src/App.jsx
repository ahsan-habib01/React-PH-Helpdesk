import './App.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import { Suspense } from 'react';

const fetchIssues = async () => {
  const result = await fetch('/data.json');
  return result.json();
};

function App() {
  const fetchPromise = fetchIssues();
  // console.log(fetchPromise);

  return (
    <div>
      <Navbar></Navbar>

      <Suspense fallback={<h1 className='text-center font-bold text-4xl py-16'>Data is Loading</h1> }>
        <Hero fetchPromise={fetchPromise}></Hero>
      </Suspense>

      <Footer></Footer>
    </div>
  );
}

export default App;
