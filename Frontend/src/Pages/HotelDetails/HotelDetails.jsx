import "./HotelDetails.css";
import Navbar from "../../Components/Navbar/Navbar";
import Header from "../../Components/Header/Header";
import { FaLocationDot } from "react-icons/fa6";
import {
  AiOutlineArrowLeft,
  AiOutlineArrowRight,
  AiOutlineFullscreenExit,
} from "react-icons/ai";

import FooterMail from "../../Components/FooterMailCom/FooterMail";
import Footer from "../../Components/Footer/Footer";
import { useContext, useState } from "react";

import useFetch from "../../../CustomHooks/useFetch";
import { useLocation, useNavigate } from "react-router-dom";

import Loading from "../../Components/Loading/Loading";
import { SearchContext } from "../../context/SearchContext";
import { AuthContext } from "../../context/AuthContext";
import Reserve from "../Reserve/reserve";

function HotelDetails() {
  const [slideIndex, setSlideIndex] = useState(0);
  const [openSlider, setOpenSlider] = useState(false);

  const [openModel, setOpenModel] = useState();

  const location = useLocation();
  // console.log(location);
  const id = location.pathname.split("/")[2]; //hotel id is present in the second element

  const { data, error, ReFetch, loading } = useFetch(
    `http://localhost:8080/api/hotels/find/${id}`
  );
  // console.log(data);

  const { date, bookingDetails } = useContext(SearchContext);

  // console.log("Date", date);
  // console.log("Options", bookingDetails);

  // we will find here the difference between those two days which will be booking
  const MS_PER_DAY = 1000 * 60 * 60 * 24;

  const DayDifference = (date1, date2) => {
    const TimeDiff = Math.abs(date2.getTime() - date1.getTime());
    const DiffDays = Math.ceil(TimeDiff / MS_PER_DAY);
    return DiffDays;
  };

  // console.log(DayDifference(date[0].endDate, date[0].startDate));

  const Days = DayDifference(date[0].endDate, date[0].startDate);

  // const Hotelimages = [
  //   {
  //     src: "https://cf.bstatic.com/xdata/images/hotel/square600/477277806.webp?k=61a4697e0e52544cb03b732db7ed9425b4e07eaad025add25274f6bc913a50c0&o=",
  //     alt: "hotel_img",
  //   },
  //   {
  //     src: "https://cf.bstatic.com/xdata/images/hotel/square600/401624011.webp?k=a9578ef746108bd9a6522362da316c8f766237ef41fb26784225d9e0d7b3f8fe&o=",
  //     alt: "hotel_img",
  //   },
  //   {
  //     src: "https://cf.bstatic.com/xdata/images/hotel/square600/398909405.webp?k=722a629618bd116e2a8a3dc08d91aa50abec82654a0a69cfcc7e72c3fdd397ce&o=",
  //     alt: "hotel_img",
  //   },

  //   {
  //     src: "https://cf.bstatic.com/xdata/images/hotel/square600/478464906.webp?k=9e4e4ffb33ecdaad05cf6481784eba67e08559d3968fb6e7d832cb5cb0439a9e&o=",
  //     alt: "hotel_img",
  //   },
  //   {
  //     src: "https://cf.bstatic.com/xdata/images/hotel/square600/477277806.webp?k=61a4697e0e52544cb03b732db7ed9425b4e07eaad025add25274f6bc913a50c0&o=",
  //     alt: "hotel_img",
  //   },
  //   {
  //     src: "https://cf.bstatic.com/xdata/images/hotel/square600/401624011.webp?k=a9578ef746108bd9a6522362da316c8f766237ef41fb26784225d9e0d7b3f8fe&o=",
  //     alt: "hotel_img",
  //   },
  // ];

  const HandleOpenSlide = (i) => {
    setSlideIndex(i);
    setOpenSlider(true);
  };

  const HandleMoveSlider = (direction) => {
    let newSlideIndex;
    if (direction === "left") {
      newSlideIndex = slideIndex === 0 ? 5 : slideIndex - 1;
    }
    newSlideIndex = slideIndex === 5 ? 0 : slideIndex + 1;
    setSlideIndex(newSlideIndex);
  };

  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const HandleReserved = () => {
    if (user) {
      setOpenModel(true);
    } else {
      navigate("/login");
    }
  };

  return (
    <>
      <div>
        <Navbar />
        <Header type="showlist" />

        {loading ? (
          <Loading />
        ) : (
          <div className="hotelContainer">
            {/* Slider  */}

            {openSlider && (
              <div className="ImageSlider">
                <AiOutlineFullscreenExit
                  className="close"
                  onClick={() => setOpenSlider(false)}
                />

                <div className="sliderWrapper">
                  <AiOutlineArrowLeft
                    className="arrow"
                    onClick={() => HandleMoveSlider("left")}
                  />
                  <img
                    className="sliderImg"
                    src={data.photos[slideIndex]}
                    alt=""
                  />
                  <AiOutlineArrowRight
                    className="arrow"
                    onClick={() => HandleMoveSlider("right")}
                  />
                </div>
              </div>
            )}

            {/* Imaegs Wrapper*/}
            <div className="hotelWrapper">
              <button onClick={HandleReserved} className="bookNow">
                Reserve or Book Now!
              </button>
              <h1 className="hotelTitle">{data.name} </h1>
              <div className="hotelAddress">
                <FaLocationDot />
                <span className="h-location">{data.address}</span>
              </div>
              <span className="hotelDistance">
                Excellence location - {data.distance} from Sealdah
              </span>
              <span className="PriceHighlight">
                Book a stay over Rs{data.cheapestPrice} at this property and get
                a free complementary
              </span>
              {/* <div className="hotelImages">
                {Hotelimages.map((item, i) => (
                  <div key={i} className="hotelImageWrapper">
                    <img
                      onClick={() => HandleOpenSlide(i)}
                      src={item.src}
                      alt={item.alt}
                      className="h-img"
                    />
                  </div>
                ))}
              </div> */}

              <div className="hotelImages">
                {data.photos?.map((item, i) => (
                  <div key={i} className="hotelImageWrapper">
                    <img
                      onClick={() => HandleOpenSlide(i)}
                      // src={item.src}
                      src={item}
                      alt={item}
                      className="h-img"
                    />
                  </div>
                ))}
              </div>

              <div className="h-details">
                <div className="h-detailstext">
                  <span className="h-title">{data.title}</span>
                  {/* <p className="h-desc">
                    Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                    Commodi quo laudantium sunt dolore, eaque quos, doloribus
                    eos cumque voluptatibus iste accusamus rerum iusto minus!
                    Minima inventore nesciunt ipsum distinctio qui! Lorem ipsum,
                    dolor sit amet consectetur adipisicing elit. Commodi quo
                    laudantium sunt dolore, eaque quos, doloribus eos cumque
                    voluptatibus iste accusamus rerum iusto minus! Minima
                    inventore nesciunt ipsum distinctio qui! sit amet
                    consectetur adipisicing elit. Commodi quo laudantium sunt
                    dolore, eaque quos, doloribus eos cumque voluptatibus iste
                    accusamus rerum iusto minus! Minima inventore nesciunt ipsum
                    distinctio qui! sit amet consectetur adipisicing elit.
                    Commodi quo laudantium sunt dolore, eaque quos, doloribus
                    eos cumque voluptatibus iste accusamus rerum iusto minus!
                    Minima inventore nesciunt ipsum distinctio qui!
                  </p> */}
                  <p>{data.desc}</p>
                </div>
                <div className="rightSideDetails">
                  <h1>Perfect for {Days} Night Stay</h1>
                  <span>
                    Location is best for staying in the best city the best
                    vertion of the hotel
                  </span>
                  <h2>
                    <b>Rs {Days * data.cheapestPrice * bookingDetails.room} </b>
                    ({Days} Night)
                  </h2>
                  <button onClick={HandleReserved}>Reserve or Book Now!</button>
                </div>
              </div>
            </div>
            <FooterMail />
            <Footer />
          </div>
        )}
        {openModel && <Reserve setOpen={setOpenModel} hotelId={id} />}
      </div>
    </>
  );
}

export default HotelDetails;
