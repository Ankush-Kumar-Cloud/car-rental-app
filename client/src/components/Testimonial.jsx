import Title from "./Title.jsx";

import {assets} from "../assets/assets";
const Testimonial = () => {
  const testimonials = [
    {
      name: "Rahul Sharma",
      location: "Delhi, India",
      image: assets.testimonial_image_1,
      testimonial:
        "Booking with StayVenture was super smooth. The car was clean, well-maintained, and delivered on time. Perfect experience for my family trip.",
    },
    {
      name: "Sahil Patel",
      location: "Mumbai, India",
      image: assets.testimonial_image_2,
      testimonial:
        "StayVenture made my travel completely stress-free. Excellent service, polite staff, and transparent pricing. Highly recommended!",
    },
    {
      name: "Agaj Aalam",
      location: "Ahmedabad, India",
      image: assets.testimonial_image_1,
      testimonial:
        "I’ve tried many rental services, but StayVenture stands out. Comfortable ride, great customer support, and no hidden charges.",
    },
    {
      name: "Prity Reddy",
      location: "Hyderabad, India",
      image: assets.testimonial_image_2,
      testimonial:
        "Amazing experience! The booking process was easy, and the vehicle quality exceeded expectations. Will definitely book again.",
    },
  ];

  return (
    <div className="py-28 px-6 md:px-16 lg:px-24 xl:px-44">
      <Title
        title="What Travelers Across India Say"
        subTitle="From pahadon se samundar tak, discover why Indians trust StayVenture for luxury and comfortable stays."
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mt-18">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg hover:translate-y-1 transition-all duration-500"
          >
            <div className="flex items-center gap-3">
              <img
                className="w-12 h-12 rounded-full"
                src={testimonial.image}
                alt={testimonial.name}
              />
              <div>
                <p className="text-xl">{testimonial.name}</p>
                <p className="text-gray-500">{testimonial.address}</p>
              </div>
            </div>
            <div className="flex items-center gap-1 mt-4">
              {Array(5)
                .fill(0)
                .map((_, index) => (
                  <img key={index} src={assets.star_icon} alt="star-icon" />
                ))}
            </div>
            <p className="text-gray-500 max-w-90 mt-4 font-light">
              "{testimonial.testimonial}"
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonial;
