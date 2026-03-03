
import React, { useState } from "react";
import "./style.css";

const Svet = () => {
    const [light, setLight] = useState("");
    
    const [obj, setObj] =useState({color: "", text: ""});

  return (
    <div className="main_block">
      <div className="left_block">
        <button onClick={() => setObj({color: "red", text: "stop"})} className="btn_1">red</button>
        <button onClick={() => setObj({color: "yellow", text: "wait"})} className="btn_2">yellow</button>
        <button onClick={() => setObj({color: "green", text: "go"})} className="btn_3">green</button>
        
      </div>
      <div className="info_block" style={{background: obj.color}}>
        <p>{obj.text}</p>
      </div>
    </div>
  );
};

export default Svet;