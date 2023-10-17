import "./PropertyList.css";

function PropertyItems({ url, type, number }) {
  return (
    <div className="propertylist-items">
      <img className="property-images" src={url} alt="ewrgtwsdf" />
      <div className="propertly-List-titles">
        <h1>{type}</h1>
        <h2>
          {number} 
        </h2>
      </div>
    </div>
  );
}

export default PropertyItems;
