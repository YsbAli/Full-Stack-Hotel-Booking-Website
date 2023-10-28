// This is our custom hook for calling the api

// import { useEffect, useState } from "react";
// import axios from "axios";

// const useFetch = (apiUrl) => {
//   const [data, setData] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState(false);

//   useEffect(() => {
//     const FetchData = async () => {
//       setLoading(true);
//       try {
//         const result = await axios.get(apiUrl);
//         setData(result.data);
//       } catch (err) {
//         setError(err);
//       }
//       setLoading(false);
//     };
//     FetchData();
//   }, [apiUrl]);

//   //for refatching the data, if needed to refetch data then we will use this function
//   const ReFetchData = async () => {
//     setLoading(true);
//     try {
//       const result = await axios.get(apiUrl);
//       setData(result.data);
//     } catch (err) {
//       setError(err);
//     }
//     setLoading(false);
//   };

//   return { data, loading, error, ReFetchData };
// };

// export default useFetch;





import { useEffect, useState } from "react";

import axios from "axios";

const useFetch = (url) => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    const FetchData = async () => {
      setLoading(true);
      try {
        const result = await axios.get(url);
        setData(result.data);
      } catch (err) {
        setError(err);
      }
      setLoading(false);
    };

    FetchData();
  }, [url]);

  const ReFetch = async () => {
    setLoading(true);
    try {
      const result = await axios.get(url);
      setData(result.data);
    } catch (err) {
      setError(err);
    }

    setLoading(false);
  };

  return { data, loading, error, ReFetch };
};

export default useFetch;
