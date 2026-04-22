import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuaryFromCategory } from "../redux/slices/categorySlice";
import { MdLaptop, MdPhoneAndroid, MdSchool } from "react-icons/md";
import { BsLaptop } from "react-icons/bs";
import {
  MdOutlineComputer,
  MdOutlinePhoneAndroid,
  MdOutlineSchool,
} from "react-icons/md";
import { FaCar } from "react-icons/fa";
import { BsFlower1, BsBuildings, BsAirplane } from "react-icons/bs";
import { TbDeviceLaptop, TbBowlChopsticks } from "react-icons/tb";
import { PiLeafLight } from "react-icons/pi";
const categories = [
  { name: "Technology", icon: <TbDeviceLaptop /> },
  { name: "Cars", icon: <FaCar /> },
  { name: "Computer", icon: <MdOutlineComputer /> },
  { name: "Mobile", icon: <MdOutlinePhoneAndroid /> },
  { name: "School", icon: <MdOutlineSchool /> },
  { name: "Flowers", icon: <BsFlower1 /> },
  { name: "Architecture", icon: <BsBuildings /> },
  { name: "Nature", icon: <PiLeafLight /> },
  { name: "Travel", icon: <BsAirplane /> },
  { name: "Food", icon: <TbBowlChopsticks /> },
];

function Category() {
  const dispatch = useDispatch();
  const [active, setActive] = useState(null);

  function handleCategory(name) {
    setActive(name);
    dispatch(setQuaryFromCategory(name));
  }

  return (
    <div className="px-4 sm:px-6 py-6 max-w-7xl mx-auto">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-5 bg-gradient-to-b from-brand-500 to-purple-500 rounded-full" />
        <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-widest">
          Browse by Category
        </h3>
      </div>

      <div className="flex flex-wrap gap-2.5">
        {categories.map((cat) => (
          <button
            key={cat.name}
            onClick={() => handleCategory(cat.name)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 border ${
              active === cat.name
                ? "bg-brand-600 text-white border-brand-500 shadow-glow"
                : "bg-dark-700 text-slate-400 border-white/8 hover:border-brand-500/50 hover:text-slate-200 hover:bg-dark-600"
            }`}
          >
            <span className="text-base leading-none">{cat.icon}</span>
            {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Category;
