import { MdOutlineMenu } from 'react-icons/md';
import Container from '../Container/Container';

const Navbar = () => {
  return (
    <div className=" bg-purple-100 shadow-md border-b-[0.5px] border-gray-300">
      <Container>
        <nav className=" py-4 flex justify-between items-center">
          <h1 className="md:text-xl text-black text-sm font-bold">
            PH University
          </h1>
          <div className="md:flex hidden items-center gap-6">
            <a href="#" className="text-gray-600 hover:underline">
              Home
            </a>
            <a href="#" className="text-gray-600 hover:underline">
              Faculty
            </a>
            <a href="#" className="text-gray-600 hover:underline">
              Students
            </a>

            <a href="#" className="text-gray-600 hover:underline">
              Contact
            </a>
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:cursor-pointer">
              + New Assignment
            </button>
          </div>
          <div className="block md:hidden">
            <MdOutlineMenu />
          </div>
        </nav>
      </Container>
    </div>
  );
};

export default Navbar;
