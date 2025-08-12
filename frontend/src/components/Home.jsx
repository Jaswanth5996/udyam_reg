import Nav from './navbar'
import Footer from './footer';
import { useState } from 'react';

const Home = () => {
      const [aadhaar, setAadhaar] = useState("");
      const [name, setName] = useState("");
    return (
        <div className="w-full bg-white shadow-md rounded-none">
            <Nav />
            <div className="text-2xl text-center  text-[#241B63] p-6 bg-[#f1f7f8]">
                <h2>UDYAM REGISTRATION FORM - For New Enterprise who are not Registered yet as MSME</h2>
            </div>
             <div className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-md">
      <div className="bg-blue-500 text-white w-full font-semibold text-lg px-4 py-2 rounded-t-md">
        Aadhaar Verification With OTP
      </div>
      <div className="p-6 space-y-4">
        <div className="grid text-left grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">
              1. Aadhaar Number / आधार संख्या
            </label>
            <input
              type="text"
              placeholder="Your Aadhaar No"
              value={aadhaar}
              onChange={(e) => setAadhaar(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
            />
          </div>
          <div>
            <label className="block text-left font-semibold mb-1">
              2. Name of Entrepreneur / उद्यमी का नाम
            </label>
            <input
              type="text"
              placeholder="Name as per Aadhaar"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring focus:border-blue-400"
            />
          </div>
        </div>
        <ul className="list-disc list-inside text-sm text-left pl-6 text-gray-700 space-y-1">
          <li>Aadhaar number shall be required for Udyam Registration.</li>
          <li>
            The Aadhaar number shall be of the proprietor in the case of a
            proprietorship firm, of the managing partner in the case of a
            partnership firm and of a karta in the case of a Hindu Undivided
            Family (HUF).
          </li>
          <li>
            In case of a Company or a Limited Liability Partnership or a
            Cooperative Society or a Society or a Trust, the organisation or its
            authorised signatory shall provide its GSTIN (As per applicability of
            CGST Act 2017 and as notified by the ministry of MSME) and PAN along
            with its Aadhaar number.
          </li>
        </ul>
        <div className="flex items-start text-left space-x-2 text-sm text-gray-700">
          <input type="checkbox" className="mt-1" />
          <p>
            I, the holder of the above Aadhaar, hereby give my consent to
            Ministry of MSME, Government of India, for using my Aadhaar number as
            alloted by UIDAI for Udyam Registration. NIC / Ministry of MSME,
            Government of India, have informed me that my aadhaar data will not
            be stored/shared. / मैं, आधार धारक, इस प्रकार उद्यम पंजीकरण के लिए
            सूक्ष्म/030 मंत्रालय, भारत सरकार को अपनी सहमति देता हूं। एनआईसी /
            सूक्ष्म030 मंत्रालय, भारत सरकार ने मुझे सूचित किया है कि मेरा आधार
            डेटा संग्रहीत / साझा नहीं किया जाएगा।
          </p>
        </div>
        <button className="bg-blue-500 self-end-safe text-white px-4 py-2 rounded hover:bg-blue-600">
          Validate & Generate OTP
        </button>
      </div>
    </div>
          <div className="pt-5 text-blue-500 font-extrabold pb-9">
            <marquee behavior="" direction="">
Activities (NIC codes) not covered under MSMED Act, 2006 for Udyam Registration</marquee>
        </div>
        <Footer />
        </div>
    )
}

export default Home;