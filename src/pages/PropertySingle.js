// pages/PropertySingle.js
import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "../components/Header";
import { tns } from "tiny-slider/src/tiny-slider";
import "tiny-slider/dist/tiny-slider.css";

// Fake dữ liệu property (có thể sau này fetch API)
const properties = [
  {
    id: 1,
    title: "5232 California Ave. 21BC",
    location: "California, United States",
    price: "$1,291,000",
    images: ["/assets/images/img_1.jpg", "/assets/images/img_2.jpg", "/assets/images/img_3.jpg"],
    agent: {
      name: "Alicia Huston",
      role: "Real Estate",
      img: "/assets/images/person_2-min.jpg",
    },
  },
  {
    id: 2,
    title: "1923 New York Lane",
    location: "New York, United States",
    price: "$850,000",
    images: ["/assets/images/img_4.jpg", "/assets/images/img_5.jpg"],
    agent: {
      name: "John Smith",
      role: "Senior Agent",
      img: "/assets/images/person_3-min.jpg",
    },
  },
];

function PropertySingle() {
  const { id } = useParams();
  const property = properties.find((p) => p.id === parseInt(id));

  useEffect(() => {
    if (property) {
      const slider = tns({
        container: ".img-property-slide",
        items: 1,
        slideBy: "page",
        autoplay: true,
        controls: false,
        nav: true,
        autoplayButtonOutput: false,
      });
      return () => slider.destroy();
    }
  }, [property]);

  if (!property) {
    return (
      <Header title="Property Not Found" background="/assets/images/hero_bg_2.jpg" />
    );
  }

  return (
    <>
      {/* Header Section */}
      <Header title={property.title} background={property.images[0]} />

      {/* Property Detail Section */}
      <div className="section">
        <div className="container">
          <div className="row justify-content-between">
            {/* Gallery */}
            <div className="col-lg-7">
              <div className="img-property-slide-wrap">
                <div className="img-property-slide">
                  {property.images.map((img, i) => (
                    <img key={i} src={img} alt={property.title} className="img-fluid" />
                  ))}
                </div>
              </div>
            </div>

            {/* Info */}
            <div className="col-lg-4">
              <h2 className="heading text-primary">{property.title}</h2>
              <p className="meta">{property.location}</p>
              <p className="price text-success h5 mb-4">{property.price}</p>

              <p className="text-black-50">
                Lorem ipsum dolor sit amet consectetur, adipisicing elit. Ratione
                laborum quo quos omnis sed magnam id, ducimus saepe, debitis error
                earum.
              </p>
              <p className="text-black-50">
                Perferendis eligendi reprehenderit, assumenda molestias nisi eius
                iste reiciendis porro tenetur in, repudiandae amet libero.
              </p>

              {/* Agent Box */}
              <div className="d-block agent-box p-5 mt-4">
                <div className="img mb-4">
                  <img src={property.agent.img} alt={property.agent.name} className="img-fluid" />
                </div>
                <div className="text">
                  <h3 className="mb-0">{property.agent.name}</h3>
                  <div className="meta mb-3">{property.agent.role}</div>
                  <p>
                    Lorem ipsum dolor sit amet consectetur adipisicing elit.
                    Ratione laborum quo quos omnis sed magnam id ducimus saepe
                  </p>
                  <ul className="list-unstyled social dark-hover d-flex">
                    <li className="me-1">
                      <a href="#"><span className="icon-instagram"></span></a>
                    </li>
                    <li className="me-1">
                      <a href="#"><span className="icon-twitter"></span></a>
                    </li>
                    <li className="me-1">
                      <a href="#"><span className="icon-facebook"></span></a>
                    </li>
                    <li className="me-1">
                      <a href="#"><span className="icon-linkedin"></span></a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
}

export default PropertySingle;
