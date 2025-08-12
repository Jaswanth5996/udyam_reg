const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-[#07224a] to-[#222859] text-white py-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-lg font-bold mb-2">UDYAM REGISTRATION</h2>
          <p>Ministry of MSME</p>
          <p>Udyog Bhawan – New Delhi</p>
          <p className="mt-4">Email: champions@gov.in</p>
          <button className="mt-4 text-white pt-2 rounded font-semibold hover:bg-gray-200">
            Contact Us
          </button>
          <div className="mt-2">
            <button className=" text-white pb-2 rounded font-semibold hover:bg-gray-200">
              For Grievances / Problems
            </button>
          </div>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-4">Our Services</h2>
          <ul className="space-y-2 text-sm text-gray-300">
            <li>&gt; CHAMPIONS</li>
            <li>&gt; MSME Samadhaan</li>
            <li>&gt; MSME Sambandh</li>
            <li>&gt; MSME Dashboard</li>
            <li>&gt; Entrepreneurship Skill Development Programme (ESDP)</li>
          </ul>
        </div>
        <div>
          <h2 className="text-lg font-bold mb-4">Video</h2>
          <div className="bg-black rounded overflow-hidden w-72 h-40 flex items-center justify-center">
            <span className="text-gray-300">Video Here</span>
          </div>
        </div>

      </div>
      <div className="border-t border-gray-500 mt-8 pt-4 text-sm text-gray-300 text-center">
        <p>
          © Copyright <span className="font-semibold text-white">Udyam Registration</span>.
          All Rights Reserved, Website Content Managed by Ministry of Micro Small and Medium Enterprises, GoI
        </p>
        <p>
          Website hosted & managed by National Informatics Centre, Ministry of Communications and IT, Government of India
        </p>
      </div>
    </footer>
  );
};

export default Footer;
