import React from "react";

const Hero = ({ title, imageUrl }) => {
  return (
    <>
      <div className="hero container">
        <div className="banner">
          <h1>{title}</h1>
          <p>
            
CareWell  Management System (HMS) provides a convenient and user-friendly platform for booking medical appointments. With this online system, you can schedule, manage, and cancel appointments directly from your device at any time, making it easy to access healthcare services without the need for phone calls or long wait times. This system is designed to provide flexibility, allowing you to book appointments whenever it’s convenient, even outside of hospital hours.

Booking an appointment online offers numerous benefits. You’ll save time by avoiding queues, and with the flexibility to reschedule or cancel, you’ll have more control over your healthcare needs. To book an appointment, simply choose the department or type of service required, select an available doctor, and pick a time slot that fits your schedule. After you confirm, a notification will be sent via email or SMS with all necessary appointment details.

Our system supports both in-person consultations and virtual consultations. In-person consultations allow you to visit the hospital for a face-to-face session, ideal for general and specialized medical needs. For added convenience, we also offer virtual consultations, enabling you to meet with your doctor from the comfort of your home.

Our online appointment system is here to provide a seamless experience, ensuring easy access to healthcare services when you need them most. Thank you for choosing our hospital, and we look forward to providing you with quality care.
          </p>
        </div>
        <div className="banner">
          <img src={"https://t3.ftcdn.net/jpg/09/18/60/02/360_F_918600242_dW92xIsGUVIEBq7ORp6oUChAQN6ph1Ws.jpg" }/>
          <span>
            <img src="/Vector.png" alt="vector" />
          </span>
        </div>
      </div>
    </>
  );
};

export default Hero;