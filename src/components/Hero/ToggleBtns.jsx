import React from 'react';
import Container from '../Container/Container';


const ToggleBtns = ({ toggleStatus, setToggleStatus }) => {

  const btns = ['All', 'Pending', 'Submitted', 'Reviewed'];

  return (
    <Container>
      <section className='text-right mb-12'>
      {
        btns.map((btn, index) => {
          // console.log(btn);
          return (
            <button
              key={index}
                className={`toggle-btn ${
                  toggleStatus === btn && '!bg-purple-500 !text-white'
                }`}
                onClick={() => setToggleStatus(btn)}
              >
                {btn}
              </button>
          );
        })}
        </section>
      </Container>

      
  );
};

export default ToggleBtns;

{
  /* <section className="text-right mb-12">
        <button
          className={`toggle-btn ${
            toggleStatus === 'All' && '!bg-purple-500 !text-white'
          }`}
          onClick={() => setToggleStatus('All')}
        >
          All
        </button>
        <button
          className={`toggle-btn ${
            toggleStatus === 'Pending' && '!bg-purple-500 !text-white'
          }`}
          onClick={() => setToggleStatus('Pending')}
        >
          Pending
        </button>
        <button
          className={`toggle-btn ${
            toggleStatus === 'Submitted' && '!bg-purple-500 !text-white'
          }`}
          onClick={() => setToggleStatus('Submitted')}
        >
          Submitted
        </button>
        <button
          className={`toggle-btn ${
            toggleStatus === 'Reviewed' && '!bg-purple-500 !text-white'
          }`}
          onClick={() => setToggleStatus('Reviewed')}
        >
          Reviewed
        </button>
      </section> */
}