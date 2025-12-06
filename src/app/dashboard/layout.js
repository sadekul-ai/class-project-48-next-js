import React from "react";
import Dashboard from "./page";

const layout = ({ children }) => {
  return (
    <div className="flex">
      <div className="w-1/3 bg-red-500"> Sidebar </div>
      <div className="w-2/3 bg-purple-500">{children}</div>
    </div>
  );
};

export default layout;
