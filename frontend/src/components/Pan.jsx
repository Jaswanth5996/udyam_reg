import { useState } from "react";

const PanVerification = () => {
  const [orgType, setOrgType] = useState("");
  const [pan, setPan] = useState("");
  const [panHolderName, setPanHolderName] = useState("");
  const [dob, setDob] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Validating PAN...");
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-md ">
      <div className="bg-green-600 text-white w-full font-semibold text-lg px-4 py-2">
        PAN Verification
      </div>
      <form onSubmit={handleSubmit} className="p-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">
              3. Type of Organisation / संगठन के प्रकार
            </label>
            <select
              value={orgType}
              onChange={(e) => setOrgType(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
            >
              <option value="">Type of Organisation</option>
              <option value="proprietorship">Proprietorship</option>
              <option value="partnership">Partnership</option>
              <option value="company">Company</option>
              <option value="llp">LLP</option>
            </select>
          </div>
          <div>
            <label className="block font-semibold mb-1">4.1 PAN / पैन</label>
            <input
              type="text"
              placeholder="ENTER PAN NUMBER"
              value={pan}
              onChange={(e) => setPan(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
            />
          </div>
        </div>

        {/* Name & DOB */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold mb-1">
              4.1.1 Name of PAN Holder / पैन धारक का नाम
            </label>
            <input
              type="text"
              placeholder="Name as per PAN"
              value={panHolderName}
              onChange={(e) => setPanHolderName(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
            />
          </div>
          <div>
            <label className="block font-semibold mb-1">
              4.1.2 DOB or DOI as per PAN / पैन के अनुसार जन्म तिथि या निर्माण तिथि
            </label>
            <input
              type="date"
              value={dob}
              onChange={(e) => setDob(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none"
            />
          </div>
        </div>

        {/* Consent */}
        <div className="flex items-start space-x-2 text-sm text-gray-700">
          <input type="checkbox" className="mt-1" />
          <p>
            I, the holder of the above PAN, hereby give my consent to Ministry of MSME,
            Government of India, for using my data/information available in the Income Tax
            Returns filed by me, and also the same available in the GST Returns and also from
            other Government organizations, for MSME classification and other official
            purposes, in pursuance of the MSMED Act, 2006.
          </p>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          PAN Validate
        </button>
      </form>
    </div>
  );
};

export default PanVerification;
