import Nav from './navbar';
import Footer from './footer';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as Yup from 'yup';
import { useState } from 'react';
import PanVerification from './Pan';

const correctAadhaar = "123456789012";
const correctName = "John Doe";
const correctOtp = "1234";

const schema = Yup.object({
  aadhaar: Yup.string().required("required"),
  name: Yup.string().required("required"),
});

const Home = () => {
  const [aadhaarBlockError, setAadhaarBlockError] = useState("");
  const [nameError, setNameError] = useState("");
  const [otpError, setOtpError] = useState("");
  const [otpStep, setOtpStep] = useState(false); // true when Aadhaar & name correct
  const [showPanForm, setShowPanForm] = useState(false);
  const [savedData, setSavedData] = useState({ aadhaar: "", name: "" });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onValidateAadhaar = (data) => {
    setAadhaarBlockError("");
    setNameError("");

    if (data.aadhaar !== correctAadhaar) {
      setAadhaarBlockError("Error Code: 998");
      return;
    }
    if (data.name !== correctName) {
      setNameError(
        "Error Code: Pi (basic) attributes of demographic data did not match. 100"
      );
      return;
    }

    setSavedData({ aadhaar: data.aadhaar, name: data.name });
    setOtpStep(true); // Show OTP input instead of Validate button
  };

  const onVerifyOtp = (e) => {
    e.preventDefault();
    const enteredOtp = e.target.otp.value;

    if (enteredOtp !== correctOtp) {
      setOtpError("Invalid OTP. Please try again.");
      return;
    }

    setOtpError("");
    setShowPanForm(true); // Show PAN form below Aadhaar section
  };

  return (
    <div className="w-full bg-white shadow-md rounded-none">
      <Nav />
      <div className="text-2xl text-center text-[#241B63] p-6 bg-[#f1f7f8]">
        <h2>
          UDYAM REGISTRATION FORM - For New Enterprise who are not Registered yet as MSME
        </h2>
      </div>

      <form
        onSubmit={handleSubmit(onValidateAadhaar)}
        className="max-w-5xl mx-auto mt-10 bg-white shadow-md rounded-md"
      >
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
                {...register("aadhaar")}
                defaultValue={savedData.aadhaar}
                readOnly={otpStep || showPanForm}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-left font-semibold mb-1">
                2. Name of Entrepreneur / उद्यमी का नाम
              </label>
              <input
                type="text"
                placeholder="Name as per Aadhaar"
                {...register("name")}
                defaultValue={savedData.name}
                readOnly={otpStep || showPanForm}
                className="w-full border border-gray-300 rounded px-3 py-2"
              />
            </div>
          </div>

          <ul className="list-disc list-inside text-sm text-left pl-6 text-gray-700 space-y-1">
            <li>Aadhaar number shall be required for Udyam Registration.</li>
            <li>The Aadhaar number shall be of the proprietor in the case of proprietorship...</li>
            <li>For companies, LLPs, societies, trusts — provide GSTIN & PAN along with Aadhaar.</li>
          </ul>

          <div className="flex items-start text-left space-x-2 text-sm text-gray-700">
            <input type="checkbox" className="mt-1" />
            <p>
              I, the holder of the above Aadhaar, hereby give my consent to Ministry of MSME...
            </p>
          </div>

          <div>
            {/* Show Validate button OR OTP form */}
            {!otpStep && !showPanForm && (
              <button
                type="submit"
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              >
                Validate & Generate OTP
              </button>
            )}

            {otpStep && !showPanForm && (
              <form onSubmit={onVerifyOtp} className="flex space-x-2 mt-3">
                <input
                  type="text"
                  name="otp"
                  placeholder="Enter OTP"
                  className="border px-3 py-2 rounded"
                />
                <button
                  type="submit"
                  className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
                >
                  Verify OTP
                </button>
              </form>
            )}

            {(aadhaarBlockError || nameError) && (
              <div className="text-red-500 text-sm mt-3">
                <p>1) There is error in Aadhaar Validation/Authentication.</p>
                <p>{aadhaarBlockError ? aadhaarBlockError : nameError}</p>
                <p>2) Your Aadhaar has not been validated hence you cannot register Udyam.</p>
                <p>3) Please Visit Your Nearest Aadhaar Enrolment Centre.</p>
              </div>
            )}
            {otpError && <p className="text-red-500 text-sm mt-2">{otpError}</p>}
          </div>
        </div>
      </form>

      {/* Show PAN form below Aadhaar verification when OTP verified */}
      {showPanForm && <PanVerification />}

      <div className="pt-5 text-blue-500 font-extrabold pb-9">
        <marquee>
          Activities (NIC codes) not covered under MSMED Act, 2006 for Udyam Registration
        </marquee>
      </div>
      <Footer />
    </div>
  );
};

export default Home;
