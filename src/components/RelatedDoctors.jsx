import React, { useContext, useEffect, useState } from "react";
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";

const RelatedDoctors = ({ speciality, docId }) => {

  const { doctors } = useContext(AppContext);
  const navigate = useNavigate()

  const [relDoc, setRelDoc] = useState([]);

  useEffect(() => {
    if (doctors.length > 0 && speciality) {
      const doctorsData = doctors.filter(
        (doc) => doc.speciality === speciality && doc._id !== docId
      );
      setRelDoc(doctorsData);
    }
  }, [doctors, speciality, docId]);


  return (
    <div className="p-4">
      <h1 className="flex items-center justify-center text-2xl font-bold mb-2">
        Related Doctors
      </h1>
      <p className="flex items-center justify-center text-gray-600 mb-4">
        Simply browse through our extensive list of trusted doctors.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {
         relDoc.slice(0, 4).map((item) => (
          <div onClick={() => {navigate(`/appointment/${item._id}`); scrollTo(0,0)}} key={item._id} className="border rounded-lg shadow p-4 hover:translate-y-[-10px] transition-all duration-500">
            <img src={item.image} alt="" className="w-full h-110 rounded object-cover" />
            <div className="mt-2">
              <div className="flex items-center text-sm text-green-600 font-semibold">
                <p className="w-2 h-2 bg-green-500 rounded-full mr-2"></p>
                <p>Available</p>
              </div>
              <p className="text-lg font-bold mt-1">{item.name}</p>
              <p className="text-sm text-gray-500">{item.speciality}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 text-center">
        <button onClick={() => {navigate("/doctors");scrollTo(0, 0);}} className=" bg-blue-500 text-white px-12 py-3 rounded-full mt-10 ">more</button>
      </div>
    </div>
  );
};

export default RelatedDoctors;
