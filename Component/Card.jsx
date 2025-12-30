import React from "react";
import { Bookmark } from "lucide-react";

const Card = (props) => {
  return (
    <div>

        <div className="card">
          <div className="top">
            <img
              src={props.brandLogo}
              alt=""
            />
            <button>
              Save <Bookmark size={18} />
            </button>
          </div>

          <div className="center">
            <h3>
              {props.Company}<span>{props.datePosted}</span>
            </h3>
            <h2>{props.post}</h2>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>

          <div className="bottom">
            <div className="price">
              <div className="amount">{props.pay}</div>
              <div className="location">{props.location}</div>
            </div>

            <button className="apply">Apply now</button>
          </div>
        </div>
      </div>

  );
};

export default Card;
