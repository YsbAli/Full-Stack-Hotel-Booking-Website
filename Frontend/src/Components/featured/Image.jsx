import "./Images.css";

function Image({ url, title, number }) {
  return (
    <div className="container">
      <div className="image-container">
        <img className="hotel-images" src={url} alt="hotel-img" />
        <div className="img-titles">
          <h1>{title}</h1>
          <h2>{number} Properties</h2>
        </div>
      </div>
    </div>
  );
}

export default Image;
