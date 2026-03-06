import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5">
      <div className="row">
        <h1 className="mt-5 ">404 Page Not Found</h1>
        <p className="p-3">
          Sorry, the page you are looking for does not exist.
          <br />
          <Link
            class="nav-link active m-0"
            style={{ color: "blue" }}
            aria-current="page"
            to="/"
          >
            Go home
          </Link>
        </p>
      </div>
    </div>
  );
}

export default NotFound;
