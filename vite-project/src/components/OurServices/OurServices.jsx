import React, { useEffect, useRef, useState } from "react";
import styles from "./OurServices.module.css";

import service1 from "../../assets/images/photo1.webp";
import service2 from "../../assets/images/photo2.webp";
import service3 from "../../assets/images/photo3.webp";
import service4 from "../../assets/images/photo4.webp";
import service5 from "../../assets/images/photo5.webp";
import service6 from "../../assets/images/main.webp";

import icon1 from "../../assets/images/image.jpg";
import icon2 from "../../assets/images/image2.jpg";
import icon3 from "../../assets/images/image3.jpg";
import icon4 from "../../assets/images/image4.jpg";
import icon5 from "../../assets/images/image5.jpg";
import icon6 from "../../assets/images/image6.jpg";



const services = [
  {
    id: "01",
    icon: icon1,
    title: "specialized cleaning services",
    description:
      "Jan-Pro KSA provides hospital cleaning services with global standards, using advanced techniques and approved products to ensure a safe and healthy environment for patients, staff, and visitors.",
    image: service1,
  },
  {
    id: "02",
    icon: icon2,
    title: "Facade Cleaning",
    description:
      "We provide professional facade cleaning services using advanced techniques to remove dust, dirt, and weather-related stains, enhancing the appearance and longevity of your building exterior.",
    image: service2,
  },
  {
    id: "03",
    icon: icon3,
    title: "sanitization and disinfection",
    description:
      "We deliver advanced sanitization and disinfection solutions to reduce risks and maintain a consistently hygienic environment across facilities.",
    image: service3,
  },
  {
    id: "04",
    icon: icon4,
    title: "Pest Control",
    description:
      "We offer effective and eco-friendly pest control solutions to eliminate insects and rodents while ensuring the safety of people and property using modern, non-toxic methods.",
    image: service4,
  },
  {
    id: "05",
    icon: icon5,
    title: "Facility Maintenance",
    description:
      "Our comprehensive facility maintenance services cover electrical, plumbing, HVAC, and more—ensuring your buildings operate efficiently and remain in excellent condition.",
    image: service5,
  },
  {
    id: "06",
    icon: icon6,
    title: "Manpower Supply",
    description:
      "We provide skilled and well-trained manpower across various fields to meet the temporary or permanent staffing needs of businesses and institutions.",
    image: service6,
  },
];

export default function OurServices() {
  const itemRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      let currentIndex = 0;

      itemRefs.current.forEach((item, index) => {
        if (!item) return;

        const rect = item.getBoundingClientRect();
        const triggerPoint = window.innerHeight * 0.6;

        if (rect.top <= triggerPoint) {
          currentIndex = index;
        }
      });

      setActiveIndex(currentIndex);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section id="our-services" className={styles.servicesSection}>
      <div className="container">
        <div className={styles.topArea}>
          <div>
            <div className={styles.badge}>✦ Our services</div>

            <h2 className={styles.mainTitle}>
              Comprehensive solutions for
              <br />
              safe and hygienic facilities.
            </h2>

            <p className={styles.mainDesc}>
              We offer a wide range of services designed to ensure hygiene,
              safety, and comfort in various sectors.
            </p>
          </div>

          <button className={styles.viewBtn}>View all services</button>
        </div>

        <div className="row">
          <div className="col-12 col-lg-8">
            <div className={styles.itemsWrapper}>
              {services.map((service, index) => (
                <div
                  key={service.id}
                  ref={(el) => (itemRefs.current[index] = el)}
                  className={styles.serviceItem}
                >
                  <div className="row align-items-center g-4">
                    <div className="col-12 col-md-4">
                      <div className={styles.imageWrapper}>
                        <img
                          src={service.image}
                          alt={service.title}
                          className={styles.serviceImage}
                        />
                      </div>
                    </div>

                    <div className="col-12 col-md-8">
                      
                      <div className={styles.textWrapper}>
                      <div className={styles.smallIcon}>
                   <img src={icon1} alt="icon" />
                   </div>                   
      <h3 className={styles.serviceTitle}>{service.title}</h3>
                        <p className={styles.serviceDesc}>{service.description}</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="col-12 col-lg-4">
            <div className={styles.numberSticky}>
              <div className={styles.numberBox}>{services[activeIndex].id}</div>
            </div>
          </div>
        </div>
      </div>

    </section>




  );
}