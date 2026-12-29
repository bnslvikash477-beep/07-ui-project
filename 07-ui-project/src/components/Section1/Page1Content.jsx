import React from "react";
import LeftContent from "./LeftContent";
import RightContent from "./RightContent";

const Page1Content = (props) => {
  return (
    <div className="pb-10  flex h-[85vh] items-stretch gap-10px px-16">
      <LeftContent />
      <RightContent  users={props.users}/>
    </div>
  );
};

export default Page1Content;
