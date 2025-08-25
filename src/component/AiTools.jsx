import React from "react";
import { AiToolsData } from "../assets/assets.js";
import { useNavigate } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";

function AiTools() {
  const navigate = useNavigate();
  const user = useUser();

  return (
    <div className=" px-4 py-4  sm:px-24  xl:px-60  ">
      <div className="  text-center ">
        <h1 className="font-semibold text-slate-700 text-[42px]">
          Powerful AI Tools
        </h1>
        <p className=" text-slate-500 max-w-lg mx-auto">
          Everything you need to create, enhance, and optimize your content with
          cutting-edge AI technology.
        </p>
      </div>

      <div className="px-4  flex flex-wrap items-center mt-10">
        {AiToolsData.map((tool, index) => (
          <div
            key={index}
            className="p-8 m-4 max-w-xs rounded-lg bg-[#FDFDFE] shadow-lg border border-gray-100 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            onClick={() => {
              user && navigate(tool.path);
            }}
          >
            <tool.Icon
              className="w-12 h-12 p-3 text-white rounded-xl"
              style={{
                background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`,
              }}
            />

            <h3 className="mt-6 mb-3 text-lg font-semibold">{tool.title}</h3>
            <p className="text-gray-400 text-sm max-w-[95%]">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default AiTools;
