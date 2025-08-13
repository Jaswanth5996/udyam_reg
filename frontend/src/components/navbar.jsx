import { Link } from "react-router-dom";
import image from '../images/udyam.webp';

const Nav = () => {
  return (
    <div className="sticky top-0 flex px-[170px] flex-col sm:flex-row z-50 bg-[#4b45c8] shadow-md items-center justify-between text-gray-300 w-full py-4">
      <div>
        <img src={image} className="h-13 w-auto max-w-[600px]" alt="" />
      </div>
      <div className="flex gap-6 relative">
        <Link to="/" className="text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">Home</Link>
        <Link to="/" className="text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">NIC Code</Link>

        <div className="relative group">
          <span className="cursor-pointer text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
            Useful Documents {"\u25BD"}
          </span>
          <div className="absolute bg-white text-black mt-2 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200">
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">Document 1</Link>
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">Document 2</Link>
          </div>
        </div>

        <div className="relative group">
          <span className="cursor-pointer text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
            Print/Verify {"\u25BD"}
          </span>
          <div className="absolute bg-white text-black mt-2 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200">
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">Print</Link>
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">Verify</Link>
          </div>
        </div>

        <div className="relative group">
          <span className="cursor-pointer text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
            Update Details {"\u25BD"}
          </span>
          <div className="absolute bg-white text-black mt-2 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200">
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">Update 1</Link>
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">Update 2</Link>
          </div>
        </div>

        <div className="relative group">
          <span className="cursor-pointer text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
            Login {"\u25BD"}
          </span>
          <div className="absolute bg-white text-black mt-2 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-opacity duration-200">
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">Admin</Link>
            <Link to="/" className="block px-4 py-2 hover:bg-gray-100">User</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Nav;
