import { useState, useContext } from "react";
import { HoroscopeContext } from "../context/HoroscopeContext";

const Match = () => {
  const [match, setMatch] = useState(false);

  const { sign, setSign } = useContext(HoroscopeContext);
  console.log(sign);

  return (
    <>
      <button onClick={() => setMatch(!match)}>Show Matches</button>
      {match === true && <div>{sign.match}</div>}
    </>
  );
};

export default Match;
