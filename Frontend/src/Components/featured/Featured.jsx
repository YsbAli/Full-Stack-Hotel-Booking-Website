// import "./Featured.css";
import useFetch from "../../../CustomHooks/useFetch";
// import { useEffect, useState } from "react";
import Image from "./Image";
// import axios from "axios";

function Featured() {
  const { data, loading, error } = useFetch(
    "/hotels/ByCity?cities=Kolkata,INDIA"
  );
  console.log("Data...", data);

  // const [data, setData] = useState([]);
  // const [loading, setLoading] = useState(false);
  // const [error, setError] = useState(false);

  // useEffect(() => {
  //   const FetchData = async () => {
  //     setLoading(true);
  //     const Data = await axios.get("http://localhost:8080/api/hotels");
  //     console.log(Data.data)
  //     setData(Data);
  //     setLoading(false);
  //   };
  //   FetchData();
  // }, []);

  return (
    <>
      {loading ? (
        "Loading "
      ) : (
        <div className="container">
          <Image
            url="../../../Image/pic8.jpeg"
            title="Cooch Behar"
            // number={data[0]}
            // number="2323 aosaksd"
          />
          <Image
            url="../../../Image/pic2.webp"
            title="Kolkata"
            number="2323 aosaksd"
            // number={data[1]}
          />
          <Image
            url="../../../Image/pic3.jpeg"
            title="INDIA"
            number="2323 aosaksd"
            // number={data[2]}
          />
        </div>
      )}
    </>
  );
}

export default Featured;
