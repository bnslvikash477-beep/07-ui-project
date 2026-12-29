import React from 'react'

const RightCardContent = (props) => {
  return (
    <div className="absolute p-3 flex flex-col justify-between top-0 left-0 h-full w-full">
        <h2 className=" flex bg-white text-xl font-semibold rounded-full h-10 w-10 justify-center items-center">{props.id+1}</h2>
        <div className=" mt-auto flex flex-col ">
          <p className="text-lg leading-normal text-white mb-4 ">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            sint aspernatur.
          </p>
          </div>
        <div className="flex justify-between">
          <button style ={{backgroundColor:props.color}} className=" text-white font-medium px-8 py-2 rounded-full ">{props.tag}</button>
          <button className=" text-white font-medium px-4 py-2 rounded-full ">
            <i className=" ri-arrow-right-line"></i>
          </button>
          </div>
      </div>
  )
}

export default RightCardContent
