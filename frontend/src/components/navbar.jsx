import { Link } from "react-router-dom";
import image from '../images/udyam.webp'

const Nav = () => {
  return (
    <div className="sticky top-0 flex px-[170px] flex-col sm:flex-row sticky top-0 z-50 bg-[#4b45c8] shadow-md items-center justify-between text-gray-300 w-full font-bold py-4">
      <div>
<img src={image} className="h-13 w-auto max-w-[600px]" alt="" />
      </div>
      <div className="flex gap-6">
        <Link to="/"  className="text-gray-300 text-white underline decoration-2 underline-offset-8">Home</Link>
        <Link to="/"  className="text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">NIC Code</Link>
        <Link to="/" className="text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
          Useful Documents {"\u25BD"}
        </Link>
        <Link to="/"  className="text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
          Print/Verify {"\u25BD"}
        </Link>
        <Link to="/"  className="text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
          Update Details {"\u25BD"}
        </Link>
        <Link to="/"  className="text-gray-300 hover:text-white hover:underline decoration-2 underline-offset-8">
          Login {"\u25BD"}
        </Link>
      </div>
    </div>
  );
}

export default Nav;
