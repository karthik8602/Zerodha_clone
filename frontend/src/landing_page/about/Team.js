import React from "react";

function Team() {
  return (
    <div className="container">
      <div className="row p-3 mt-5 border-top">
        <h1 className="text-center">People</h1>
      </div>
      <div
        className="row p-3 text-muted"
        style={{ lineHeight: "1.8", fontSize: "1.2em" }}
      >
        <div className="col-6 p-5 text-center img-wrapper">
          <img
            src="media\images\Karthik.jpeg"
            style={{ borderRadius: "100%", width: "50%" }}
          />
          <h4 className="mt-5">Karthik N</h4>
          <h6>Full stack dev</h6>
          <p>
            Connect with me on
            <br />
            <a href="https://x.com/KarthikNoo55603">
              <i class="fa-brands fa-x-twitter"></i>
            </a>
            &nbsp;&nbsp;
            <a href="https://www.linkedin.com/in/karthik-noolvi-4b247a355/">
              <i class="fa-brands fa-linkedin"></i>
            </a>
            &nbsp;&nbsp;
            <a href="https://github.com/karthik8602">
              <i class="fa-brands fa-github"></i>
            </a>
            &nbsp;&nbsp;
            <a href="https://www.instagram.com/karthik_noolvi/">
              <i class="fa-brands fa-instagram"></i>
            </a>
          </p>
        </div>
        <div className="col-6 p-3">
          <p>
            Karthik is a computer science engineering student and aspiring
            full-stack developer who began his coding journey by building small
            web projects and gradually moved into modern JavaScript frameworks
            like React.
          </p>
          <p>
            He focuses on creating clean, responsive, and user-friendly web
            applications while continuously improving his problem-solving and
            development skills.
          </p>
          <p>
            Currently, he is working on real-world clone projects and
            strengthening his frontend and backend fundamentals to become a
            professional software engineer.
          </p>
          <p>
            Outside coding, he enjoys exploring new technologies, sharing his
            learning publicly, and improving his technical communication skills.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Team;
