import React from 'react';
import Container from '../Container/Container';

const Box = ({ data }) => {
  // console.log(data);

  const pendingData = data.filter(element => element.status == 'Pending');
  const submittedData = data.filter(element => element.status == 'Submitted');
  const reviewedData = data.filter(element => element.status == 'Reviewed');

  // console.log({pendingData, submittedData, reviewedData});

  return (
    <Container>
      <section className="grid grid-cols-3 gap-5 my-12">
        <div className="box bg-gray-600">
          <h1 className="font-bold text-4xl">Pending</h1>
          <p className="font-semibold text-3xl">{pendingData.length}</p>
        </div>
        <div className="box bg-purple-400">
          <h1 className="font-bold text-4xl">Submitted</h1>
          <p className="font-semibold text-3xl">{ submittedData.length}</p>
        </div>
        <div className="box bg-teal-400">
          <h1 className="font-bold text-4xl">Reviewed</h1>
          <p className="font-semibold text-3xl">{ reviewedData.length}</p>
        </div>
      </section>
    </Container>
  );
};

export default Box;
