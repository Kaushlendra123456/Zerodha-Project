import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center mt-5">About the Developer</h1>
      </div>

      <div
        className="row p-3 mt-5 mb-5 text-muted"
        style={{ lineHeight: "1.6", fontSize: "1.2em" }}
      >
        <div className="col-12 col-md-6 text-center mb-4">
          <img
            src="/media/my_photo.jpeg"
            alt="Kaushlendra Pandey"
            style={{
              borderRadius: "100%",
              width: "60%",
              maxWidth: "320px",
              aspectRatio: "1 / 1",
              objectFit: "cover",
            }}
          />
          <h4 className="mt-4">Kaushlendra Pandey</h4>
          <h6>Full-Stack Developer | Creator of Pandey Stock Trading Platform</h6>
        </div>

        <div className="col-12 col-md-6">
          <p>
            Hi, I'm Kaushlendra Pandey, a full-stack web developer who enjoys
            building complete products, from the database and APIs to the user
            interface.
          </p>
          <p>
            I built this platform with the MERN stack to learn how real-world
            applications handle authentication, data, and deployment. It
            includes JWT-based login, user-specific portfolios, and order
            management backed by MongoDB Atlas.
          </p>
          <p>
            Beyond this project, I build under the Pandey Universe brand,
            creating web and software projects. I'm always learning, always
            building, and open to new opportunities.
          </p>
          <p>
            <strong>Tech stack:</strong> React.js, Node.js, Express.js, MongoDB
            Atlas, JWT, REST APIs
          </p>
          <p>
            Connect on{" "}
            <a
              href="https://www.linkedin.com/in/kaushlendra-pandey-730520322/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              LinkedIn
            </a>{" "}
            /{" "}
            <a
              href="https://github.com/Kaushlendra123456"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: "none" }}
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;