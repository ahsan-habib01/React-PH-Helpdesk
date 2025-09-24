import './App.css';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Hero from './components/Hero/Hero';
import { Suspense } from 'react';
import Loading from './components/Hero/Loading';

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

      <Suspense fallback={<Loading></Loading>} >
        <Hero fetchPromise={fetchPromise}></Hero>
      </Suspense>

      <Footer></Footer>
    </div>
  );
}

export default App;
