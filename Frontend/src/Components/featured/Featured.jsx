import useFetch from "../../../CustomHooks/useFetch";
import Image from "./Image";

function Featured() {
  const { data, loading, error } = useFetch(
    "/hotels/ByCity?cities=Kolkata,INDIA"
  );
  console.log("Data...", data);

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
