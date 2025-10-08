import React, { useEffect } from "react";
import Slider from "react-slick";
import AOS from "aos";
import "aos/dist/aos.css";
import "./Testimonials.css";

const testimonials = [
  {
    id: 1,
    name: "Chukwuemeka Nnaemezie",
    role: "Product Designer",
    image: "./chukwuemeka.jpg",
    text: "I had an amazing experience, learning from the scratch for someone that has no tech background. Kodex with their seasoned instructors calmly made me feel comfortable to aid my learning. I built a long-lasting family at Kodex."
  },
  {
    id: 2,
    name: "Gilbert Ozioma",
    role: "Backend Developer",
    image: "./gilbert.jpg",
    text: "My journey at Kodex Africa was truly transformative. The comprehensive FullStack web development training was engaging and enlightening, thanks to the dedicated instructors and competent management. Kodex Africa provided me with the skills and confidence to kickstart my web development career. Highly recommended for anyone aspiring to excel in this field."
  },
  {
    id: 3,
    name: "Chinedu Asogwa",
    role: "Full Stack Web Dev.",
    image: "./oscar.jpg",
    text: "It's quite recommendable and they deserve my accolades for ensuring a perfect environment and resources needed."
  },
  {
    id: 4,
    name: "Cyril Ugwuodo I.",
    role: "Full Stack Web Dev.",
    image: "./izu.jpg",
    text: "My experience at this company has been great so far, learning a lot in a fast paced environment. Great environment to work for and lots of challenge. I feel glad with my Journey so far in Kodex, I have learn a lot. Good work & life balance along with excellent opportunities to learn."
  },
  {
    id: 5,
    name: "Michael Nwachukwu",
    role: "Full Stack Web Dev.",
    image: "./mike.jpg",
    text: "My experience was great, Kodex being a conducive learning environment with experienced tutors, facilitated to a great extent my learning process."
  },
  {
    id: 6,
    name: "Kenechukwu Nweke",
    role: "Full Stack Web Dev.",
    image: "./kenet.jpg",
    text: "It was an experience worth having and the opportunity that they gave me to work with an international organization really stood out for me."
  },
  {
    id: 7,
    name: "Onyedika Umeh",
    role: "Full Stack Web Dev.",
    image: "./onyedika.jpg",
    text: "It was 😎 cool and I still have a great relationship with the community. I mean, they recommend me for jobs 😊"
  }
];

const Testimonials = () => {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 700,
    slidesToShow: 2,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }
    ],
    arrows: false
  };

  return (
    <section className="testimonials">
      <Slider {...settings}>
        {testimonials.map(t => (
          <div key={t.id} className="testimonial-card" data-aos="fade-up">
            <p className="testimonial-text">“{t.text}”</p>
            <hr  className='ruler'/>
            <div className="profile">
              <img src={t.image} alt={t.name} className="testimonial-img" />
              <div className="profile-name">
                <h4 className="testimonial-name">{t.name}</h4>
            <span className="testimonial-role">{t.role}</span>
              </div>
            
            </div>
            
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default Testimonials;