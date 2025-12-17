import React from 'react'
import styled from 'styled-components'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/effect-cards";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation, Autoplay, EffectCards } from "swiper";
import Arrow from '../assets/Arrow.svg'
import Image1 from '../assets/examples/example-1.gif';
import Image2 from '../assets/examples/example-2.gif';
import Image3 from '../assets/examples/example-3.gif';
import Image4 from '../assets/examples/example-4.gif';
import Image5 from '../assets/examples/example-5.gif';
import Image6 from '../assets/examples/example-6.gif';
import Image7 from '../assets/examples/example-7.gif';
import Image8 from '../assets/examples/example-8.gif';
import Image9 from '../assets/examples/example-9.gif';


const Container = styled.div`
  width: 25vw;
  height: 70vh;

  @media (max-width: 70em) {
    height: 60vh;
  }
  @media (max-width: 64em) {
    height: 45vh;
    width: 30vw;
  }
  @media (max-width: 48em) {
    height: 40vh;
    width: 40vw;
  }
  @media (max-width: 30em) {
    height: 40vh;
    width: 60vw;
  }

.swiper {
  width: 100%;
  height: 100%;
}

.swiper-slide {
  background-color: ${props => props.theme.carouselColor};
  border-radius: 20px;
  display: flex;
  justify-content: center;
  align-items: center;

  img {
    width: 100%;
    height: auto;
  }
}

.swiper-button-next {
  color: ${props => props.theme.text};
  right: 0;
  top: 60%;
  width: 4rem;

  background-image: url(${Arrow});
  background-position: center;
  background-size: cover;

  &::after {
    display: none;
  }

  @media (max-width: 64em) {
    width: 3rem;
  }
  @media (max-width: 30em) {
    width: 2rem;
  }
}

.swiper-button-prev {
  color: ${props => props.theme.text};
  left: 0;
  top: 60%;
  width: 4rem;
  transform: rotate(180deg);

  background-image: url(${Arrow});
  background-position: center;
  background-size: cover;

  &::after {
    display: none;
  }
  @media (max-width: 64em) {
    width: 3rem;
  }
  @media (max-width: 30em) {
    width: 2rem;
  }
}

`

const Carousel = () => {
  return (
    <Container>
      <Swiper
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
        pagination={{
          type: "fraction",
        }}
        scrollbar={{ draggable: true }}
        navigation={true}
        effect={"cards"}
        grabCursor={true}
        modules={[Pagination, Navigation, Autoplay, EffectCards]}
        className="mySwiper"
      >
        <SwiperSlide><img src={Image1} alt="Dissertation" /></SwiperSlide>
        <SwiperSlide><img src={Image2} alt="DevelopmentVersions" /></SwiperSlide>
        <SwiperSlide><img src={Image3} alt="WorldSoilDay" /></SwiperSlide>
        <SwiperSlide><img src={Image4} alt="SoilScoutGolf" /></SwiperSlide>
        <SwiperSlide><img src={Image5} alt="Program" /></SwiperSlide>
        <SwiperSlide><img src={Image6} alt="GIS" /></SwiperSlide>
        <SwiperSlide><img src={Image7} alt="Components" /></SwiperSlide>
        <SwiperSlide><img src={Image8} alt="Packaging" /></SwiperSlide>
        <SwiperSlide><img src={Image9} alt="PitchingComp" /></SwiperSlide>
      </Swiper>
    </Container>
  )
}

export default Carousel