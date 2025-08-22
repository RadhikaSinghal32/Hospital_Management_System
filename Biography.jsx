import React from "react";

const Biography = ({imageUrl}) => {
  return (
    <>
      <div className="container biography">
        <div className="banner">
          <img src={"https://docpulse.com/wp-content/uploads/2024/02/slider-small-1.jpg"} alt="whoweare" />
        </div>
        <div className="banner">
          <p>Biography</p>
          <h3>Who We Are</h3>
          <p>
          CareWell Hospital Management System (HMS) is a comprehensive software platform designed to empower healthcare facilities by streamlining operations, enhancing patient care, and driving operational efficiency. Established with the mission of simplifying healthcare management, ZeeCare combines cutting-edge technology with intuitive design to address the diverse needs of hospitals, clinics, and medical centers. Our system automates key administrative, clinical, and financial tasks—such as patient management, appointment scheduling, billing, and electronic health records—enabling healthcare providers to focus on delivering exceptional patient care.
          </p>
          <p>
          At CareWell, we are dedicated to improving healthcare workflows. Our robust platform also offers inventory management, pharmacy tracking, and laboratory and radiology coordination to ensure seamless operations. Staff management, data analytics, and regulatory compliance are core components of our system, helping healthcare providers make informed, data-driven decisions while safeguarding patient information. With a focus on flexibility and integration, ZeeCare HMS adapts to healthcare providers' needs, delivering secure, efficient, and high-quality management solutions.
          </p>
        </div>
      </div>
    </>
  );
};

export default Biography;