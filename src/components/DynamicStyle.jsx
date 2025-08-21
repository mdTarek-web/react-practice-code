import React, { useEffect, useState } from 'react'

const DynamicStyle = () => {
  // const error = true;
  const [name, setName] = useState("");
  const [validInput, setValidInput] = useState(false);

  useEffect(() => {
      if (name.length < 3){
      setValidInput(false);
    } else {
      setValidInput(true);
    }
  }, [name]);

   const handleChange = (e) => {
    setName(e.target.value);

   };

  return (
    <div>
        {/* <h1 style={{color: error ? "red" : "green",
          backgroundColor: error ? "black" : "yellow"
        }}>DynamicStyle</h1> */}
        <input type="text" value={name} onChange={handleChange}
        className={`${validInput && "valid" }`} />
    </div>
  )
}

export default DynamicStyle

//47