import "./PropertyList.css";

function PropertyItems({ url, name, number }) {
  return (
    <div className="propertylist-items">
      <img className="property-images" src={url} alt="" />
      <div className="propertly-List-titles">
        <h1>{name}</h1>
        <h2>{number}</h2>
      </div>
    </div>
  );
}

export default PropertyItems;
