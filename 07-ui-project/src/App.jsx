import React from "react";
import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2";
const App = () => {
  const users = [{ 
    img: "https://plus.unsplash.com/premium_photo-1661630621969-6d9faac03f9f?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

     intro: "",

     color:"blue",

      tag: "Satisfied" },


       {
        img: "https://images.unsplash.com/photo-1773332598414-44a45e364d85?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

     intro: "",

     color:"lightseagreen",
     
      tag: "Underserved" 
       }, 
       
       
       
       {
        img: "https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",

     intro: "",

     color:"pink",
     
      tag: "Underbanked" 
       },
      
      {
        img:"https://plus.unsplash.com/premium_photo-1661288427124-0404be82ff7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
        intro:"",
        color:"black",
        tag:"Suspicious"
      }];

       

  return (
    <div>
      <Section1  users={users} />
      <Section2 />
    </div>
  );
};

export default App;
