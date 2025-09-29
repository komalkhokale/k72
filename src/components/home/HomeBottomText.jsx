import React from "react";
import { Link } from "react-router-dom";

const HomeBottomText = () => {
  return (
    <div className="font-[font2] flex items-center justify-center gap-2">
      <div className="text-[6.5vw] hover:border-[#D3FD50] hover:text-[#D3FD50]  px-13 pt-2 leading-[6vw] mb-2 border-3 border-white rounded-full uppercase">
        <Link to="/projects">Projects</Link>
      </div>
      <div className="text-[6.5vw]  hover:border-[#D3FD50] hover:text-[#D3FD50] px-13 pt-2 leading-[6vw] mb-2 border-3 border-white rounded-full uppercase">
        <Link to="/agency">Agence</Link>
      </div>
    </div>
  );
};

export default HomeBottomText;
