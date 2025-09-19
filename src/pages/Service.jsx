import React from "react";

function Services() {
  return (
    <div className="container my-5">
      <div className="row align-items-center">
        <div className="col-md-6 mb-4 mb-md-0">
          <img
            src="img/122.png"
            alt="Our Services"
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-6">
          <h2 className="mb-3">Our Services</h2>
          <p className="text-muted">
            At <strong>WanderLuxe</strong>, we are passionate about making your
            travel experience not only seamless but also deeply rewarding.
            Whether you’re embarking on your first adventure or you’re a seasoned
            traveler seeking something new, we’ve designed our services to suit
            all types of wanderers. Here’s an overview of the exceptional
            services we offer to help turn your travel dreams into reality:
          </p>
          <p className="text-muted">
            Our team of experts specializes in building modern, secure, and
            user-friendly applications that help businesses stay ahead in the
            digital era.
          </p>
          <button className="btn btn-success mt-3">Explore More</button>
        </div>
      </div>

      {/* Services Cards */}
      <div className="row mt-5">
        <div className="col-md-4 text-center mb-4">
          <img
            src="img/123.png"
            alt="Personalized Travel Planning"
            className="img-fluid mb-3"
          />
          <h4>Personalized Travel Planning</h4>
          <p className="text-muted">
            We craft bespoke itineraries tailored to your preferences, ensuring
            every detail of your trip reflects your interests. From adventure
            escapes to relaxing getaways, our planners design journeys that
            match your style, budget, and schedule.
          </p>
        </div>

        <div className="col-md-4 text-center mb-4">
          <img
            src="img/124.png"
            alt="Unique Experiences & Activities"
            className="img-fluid mb-3"
          />
          <h4>Unique Experiences & Activities</h4>
          <p className="text-muted">
            Discover one-of-a-kind experiences that go beyond typical
            sightseeing. From local cooking classes to private tours, we offer
            authentic activities that immerse you in each destination.
          </p>
        </div>

        <div className="col-md-4 text-center mb-4">
          <img
            src="img/125.png"
            alt="Sustainable Travel Initiatives"
            className="img-fluid mb-3"
          />
          <h4>Sustainable Travel Initiatives</h4>
          <p className="text-muted">
            We promote responsible travel by offering eco-friendly options and
            supporting local conservation efforts. Travel with a conscience,
            knowing your choices help preserve the planet and empower
            communities.
          </p>
        </div>
      </div>

      <div className="row mt-4">
        <div className="col-md-4 text-center mb-4">
          <img
            src="img/129.png"
            alt="Group & Family Travel Packages"
            className="img-fluid mb-3"
          />
          <h4>Group & Family Travel Packages</h4>
          <p className="text-muted">
            Tailored itineraries for families and groups ensure everyone has a
            memorable experience. From group tours to family-friendly stays, we
            handle all details so you can focus on making memories.
          </p>
        </div>

        <div className="col-md-4 text-center mb-4">
          <img
            src="img/127.png"
            alt="Guided & Self-Guided Tours"
            className="img-fluid mb-3"
          />
          <h4>Guided & Self-Guided Tours</h4>
          <p className="text-muted">
            Explore destinations with expert guides or at your own pace. Whether
            you prefer insights or freedom, we provide the perfect experience to
            match your travel style.
          </p>
        </div>

        <div className="col-md-4 text-center mb-4">
          <img
            src="img/128.png"
            alt="Wellness Retreats & Rejuvenation"
            className="img-fluid mb-3"
          />
          <h4>Wellness Retreats & Rejuvenation</h4>
          <p className="text-muted">
            Escape the hustle and reconnect through curated wellness retreats.
            From yoga and meditation to spa treatments, refresh your body, mind,
            and soul.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services;
