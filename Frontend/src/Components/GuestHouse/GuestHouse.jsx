import useFetch from "../../../CustomHooks/useFetch";
import Loading from "../Loading/Loading";
import GHAll from "./GHAll";
import "./GuestHouse.css";

function GuestHouse() {
  const { data, loading, error } = useFetch(
    "http://localhost:8080/api/hotels?featured=true&limit=4"
  );

  return (
    <div className="MainContainer">
      {loading ? (
        <Loading />
      ) : (
        <>
          {data.map((item) => (
            <div key={item}>
              <GHAll
                url={item.photos[0]}
                name={item.name}
                city={item.city}
                price={item.cheapestPrice}
                rating={8.5}
                fdback="Excelence"
              />
            </div>
          ))}
        </>
      )}

 
        <GHAll
          url="https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=400"
          name="Hotel ITC Royal Bengal"
          city="Kolkata"
          price="Staring with Rs-8000/"
          rating={8.5}
          fdback="Excelence"
        />
        <GHAll
          url="https://images.pexels.com/photos/189296/pexels-photo-189296.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          name="Hotel TAJ Bengal"
          city="Kolkata"
          price="Staring with Rs-9000 Only"
          rating={8.5}
          fdback="Excelence"
        />
           <GHAll
          url="http://localhost:5173/Image/pic3.jpeg"
          name="Yellora Hotel"
          city="Cooche Behar"
          price="Staring with Rs-1900/"
          rating={8.5}
          fdback="Excelence"
        />
    </div>
  );
}

export default GuestHouse;
