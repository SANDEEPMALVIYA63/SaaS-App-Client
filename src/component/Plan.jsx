import React from "react";
import { PricingTable } from "@clerk/clerk-react";
function Plan() {
  return (
    <div className=" max-w-2xl mx-auto z-20 my-30">
      <div className="text-center">
        <h1 className="font-semibold text-slate-700 text-[42px]">
          Choice your plan{" "}
        </h1>
        <p className=" text-slate-500 max-w-lg mx-auto">
          Start for free and scale up as you grow. Find the perfect plan for
          your content creation needs.
        </p>
      </div>

      <div className="mt-14 max-sm:mx-8">
        <PricingTable />
      </div>
    </div>
  );
}

export default Plan;
