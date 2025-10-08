import React from "react";
import Slider from "react-slick";
import "./Slider.css";
import slide1 from "../images/slide1.jpg";
import slide2 from "../images/slide2.jpg";
import slide3 from "../images/slide3.jpg";

const HeroSlider = () => {
  const settings = {
    dots: true,
    infinite: true,
    autoplay: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
  };

  return (
    <div className="slider-container">
      <Slider {...settings}>
        <div><img src={slide1} alt="Slide 1" /></div>
        <div><img src={slide2} alt="Slide 2" /></div>
        <div><img src={slide3} alt="Slide 3" /></div>
      </Slider>
    </div>
  );
};

export default HeroSlider;