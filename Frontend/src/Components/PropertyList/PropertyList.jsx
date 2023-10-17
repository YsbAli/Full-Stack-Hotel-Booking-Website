// // import Image from "../featured/Image";
// import PropertyItems from "./PropertyItems";
// import "./PropertyList.css";
// import useFetch from "../../../CustomHooks/useFetch";

// function PropertyList() {
//   const { data, loading, error } = useFetch(
//     "http://localhost:8080/api/hotels/ByType"
//   );
//   console.log(data);

//   const Images = [
//     "https://q-xx.bstatic.com/xdata/images/xphoto/263x210/57584488.jpeg?k=d8d4706fc72ee789d870eb6b05c0e546fd4ad85d72a3af3e30fb80ca72f0ba57&o=",
//     "https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
//     "https://q-xx.bstatic.com/xdata/images/xphoto/263x210/57584488.jpeg?k=d8d4706fc72ee789d870eb6b05c0e546fd4ad85d72a3af3e30fb80ca72f0ba57&o=",
//     "https://q-xx.bstatic.com/xdata/images/xphoto/263x210/57584488.jpeg?k=d8d4706fc72ee789d870eb6b05c0e546fd4ad85d72a3af3e30fb80ca72f0ba57&o=",
//     "https://q-xx.bstatic.com/xdata/images/xphoto/263x210/57584488.jpeg?k=d8d4706fc72ee789d870eb6b05c0e546fd4ad85d72a3af3e30fb80ca72f0ba57&o=",
//   ];

//   return (
//     <>
//       {loading ? (
//         "Data is Loading!"
//       ) : (
//         <div className="propertyList">
//           {data &&
//             Images.map((img, i) => {
//               <div className="propertylist-items">
//                 {/* <PropertyItems
//                   url={img}
//                   type={data[i].type}
//                   count={data[i].count}
//                 />
//                 ; */}
//               </div>;
//             })}

//           {/* <PropertyItems
//             url="https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
//             type="New Delhi"
//             count="2,252 properties"
//           />
//           <PropertyItems
//             url="https://images.pexels.com/photos/279805/pexels-photo-279805.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
//             type="Mumbai"
//             count="5,252 properties"
//           />
// <PropertyItems
//   url="https://images.pexels.com/photos/3701434/pexels-photo-3701434.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
//   type="Mumbai"
//   count="5,252 properties"
// />
//           <PropertyItems
//             url="https://images.pexels.com/photos/2062431/pexels-photo-2062431.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load"
//             type="Mumbai"
//             count="5,252 properties"
//           /> */}
//         </div>
//       )}
//     </>
//   );
// }

// export default PropertyList;

// import Image from "../featured/Image";
import PropertyItems from "./PropertyItems";
import "./PropertyList.css";
import useFetch from "../../../CustomHooks/useFetch";
import Loading from "../Loading/Loading";

function PropertyList() {
  const { data, loading, error } = useFetch(
    "http://localhost:8080/api/hotels/ByType"
  );

  // console.log("Data", data);

  // const Data = [
  //   {
  //     type: "Hotel",
  //     count: 2,
  //   },
  //   {
  //     type: "Apartment",
  //     count: 8,
  //   },
  //   {
  //     type: "Resorts",
  //     count: 8,
  //   },
  //   {
  //     type: "Villa",
  //     count: 7,
  //   },
  //   {
  //     type: "GuestHouse",
  //     count: 6,
  //   },
  // ];

  const Images = [
    "https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
    "https://q-xx.bstatic.com/xdata/images/xphoto/263x210/57584488.jpeg?k=d8d4706fc72ee789d870eb6b05c0e546fd4ad85d72a3af3e30fb80ca72f0ba57&o=",
    "https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
    "https://q-xx.bstatic.com/xdata/images/xphoto/263x210/57584488.jpeg?k=d8d4706fc72ee789d870eb6b05c0e546fd4ad85d72a3af3e30fb80ca72f0ba57&o=",
    "https://images.pexels.com/photos/2440471/pexels-photo-2440471.jpeg?auto=compress&cs=tinysrgb&w=600&lazy=load",
  ];

  return (
    <div className="propertyList">
      {loading ? (
        <Loading />
      ) : (
        <>
          {/* This is not working */}

          {/* {data &&
            Images.map((img, i) => (
              <PropertyItems
                key={i}
                url={img}
                // type={data[i].type}
                // number={data[i].count}
              />
            ))} */}

          {data.map((img, i) => (
            <PropertyItems
              key={i}
              url={Images[i]}
              type={data[i].type}
              number={
                <>
                  {data[i].count} {data[i].type}
                </>
              }
            />
          ))}
        </>
      )}
    </div>
  );
}

export default PropertyList;
