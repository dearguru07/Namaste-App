import { useEffect, useState } from "react";

const Card = (props) => {
  const URL =
    "https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/";
  return (
    <div className="food-card">
      <img className="food-img" src={URL + props.data.info.cloudinaryImageId} alt="food-img"></img>
      <h3>{props.data.info.name}</h3>
    </div>
  );
};

const CardBody = () => {
  const [resData, setResData] = useState([]);
  const FetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=13.0445612&lng=77.57268839999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const json = await data.json();
    console.log(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
    setResData(
      json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants
    );
  };
  useEffect(() => {
    FetchData();
  }, []);
  return (
    <div className="card-flex">
      {resData.map((res) => {
        return <Card data={res} key={res.info.id}/>;
      })}
    </div>
  );
};
export default CardBody;
