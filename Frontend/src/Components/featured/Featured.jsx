import useFetch from "../../../CustomHooks/useFetch";
import Image from "./Image";
import "./Featured.css";
import Loading from "../Loading/Loading";

function Featured() {
  // it's for proxy but not working

  // const { data, loading, error } = useFetch("hotels/ByCity?cities=INDIA,Kolkata,Cooch Behar");
  // console.log(data)

  // ------------------------------------------------

  // this is working fine
  const { data, loading, error } = useFetch(
    "http://localhost:8080/api/hotels/ByCity?cities=INDIA,Kolkata,Cooch Behar"
  );

  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <div className="container">
          <Image
            url="../../../Image/pic8.jpeg"
            title="Cooch Behar"
            number={data[0]}
          />
          <Image
            url="../../../Image/pic2.webp"
            title="Kolkata"
            number={data[1]}
          />
          <Image
            url="../../../Image/pic3.jpeg"
            title="INDIA"
            number={data[2]}
          />
        </div>
      )}
    </>
  );
}

export default Featured;
