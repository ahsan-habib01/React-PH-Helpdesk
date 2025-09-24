import React, { use, useState } from 'react';
import Box from './Box';
import ToggleBtns from './ToggleBtns';
import Container from '../Container/Container';
import Card from './Card';

const Hero = ({ fetchPromise }) => {
  const [toggleStatus, setToggleStatus] = useState('All');
  const initialData = use(fetchPromise);
  const [data, setData] = useState(initialData);

  // console.log({ data, toggleStatus });
  const filteredData =
    toggleStatus == 'All'
      ? data
      : data.filter(element => element.status == toggleStatus);

  // console.log(toggleStatus, filteredData);

  return (
    <div>
      {/*Count Boxes */}
      <Box data={data}></Box>

      {/* Toggle Buttons */}
      <ToggleBtns
        toggleStatus={toggleStatus}
        setToggleStatus={setToggleStatus}
      ></ToggleBtns>

      {/* Cards */}
      <Container>
        {filteredData.length == 0 ? (
          <h2 className="font-bold text-4xl text-center mb-9 text-purple-500 text-shadow-2xs">
            No Data
          </h2>
        ) : (
          <section className="grid grid-cols-2 gap-5 my-15">
            {filteredData.map((issue, index) => {
              // console.log(issue);
              return (
                <Card
                  key={index}
                  issue={issue}
                  data={data}
                  setData={setData}
                ></Card>
              );
            })}
          </section>
        )}
      </Container>
    </div>
  );
};

export default Hero;
