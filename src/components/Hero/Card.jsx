import React from 'react';

const Card = ({ issue, data, setData }) => {
  const handleClick = () => {
    console.log('Card clicked');

    const currentData = data.find(elem => elem.ticketId == issue.ticketId);

    if (currentData.status == 'Pending') {
      currentData.status = 'Submitted';
    } else if (currentData.status == 'Submitted') {
      currentData.status = 'Reviewed';
    }

    const restData = data.filter(elem => elem.ticketId != issue.ticketId);

    // console.log({ currentData, restData });
    setData([currentData, ...restData]);
  };

  return (
    <div
      key={issue.requestedBy}
      className="shadow-md rounded-md cursor-pointer bg-slate-100 p-5"
      onClick={handleClick}
    >
      <div className="my-2.5 p-3">
        <img
          src={issue.userImg}
          alt={issue.requestedBy}
          title={issue.requestedBy}
          className="w-20 h-20 rounded-full object-cover"
        />
        <h2 className="font-semibold text-lg">{issue.requestedBy}</h2>

        <div className="flex justify-between items-center my-4">
          <h2 className="font-bold text-2xl">{issue.subject}</h2>
          <div className="flex ">
            <span
              className={`font-semibold px-2 py-1 shadow rounded mr-5 ${
                issue.priority == 'High'
                  ? 'text-red-500 bg-red-100'
                  : issue.priority == 'Medium'
                  ? 'text-yellow-500 bg-yellow-100'
                  : 'text-green-500 bg-green-100'
              }`}
            >
              {issue.priority}
            </span>
            <span
              className={`font-semibold px-2 py-1 shadow rounded ${
                issue.status == 'Pending'
                  ? 'text-red-500 bg-red-100'
                  : issue.status == 'Submitted'
                  ? 'text-yellow-500 bg-yellow-100'
                  : 'text-green-500 bg-green-100'
              }`}
            >
              {issue.status}
            </span>
          </div>
        </div>
        <h2 className="text-slate-600 italic">{issue.description}</h2>
      </div>
    </div>
  );
};

export default Card;
