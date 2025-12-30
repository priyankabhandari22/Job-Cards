import React from "react";

import Card from "./Component/Card";

export const App = () => {
  const jobOpenings = [
    {
      brandLogo:
        "https://static.vecteezy.com/system/resources/previews/022/613/027/non_2x/google-icon-logo-symbol-free-png.png",
      companyName: "Google",
      datePosted: "5 days ago",
      post: "UI/UX Designer",
      tag1: "Full-time",
      tag2: "Senior level",
      pay: "$120/hr",
      location: "Mumbai, India",
    },
    {
      brandLogo:
        "https://imgs.search.brave.com/aPzoX-jXF8_flE920gIqc4EX24JjbTHWWO-j6bWcHCo/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG40/Lmljb25maW5kZXIu/Y29tL2RhdGEvaWNv/bnMvc29jaWFsLW1l/ZGlhLTIxNDYvNTEy/LzMxX3NvY2lhbC0x/MjgucG5n",
      companyName: "Amazon",
      datePosted: "2 weeks ago",
      post: "Frontend Developer",
      tag1: "Full-time",
      tag2: "Mid level",
      pay: "$95-110k/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://png.pngtree.com/png-clipart/20190613/original/pngtree-microsoft-logo-icon-png-image_3588810.jpg",
      companyName: "Microsoft",
      datePosted: "10 days ago",
      post: "Software Engineer",
      tag1: "Full-time",
      tag2: "Junior level",
      pay: "$80/hr",
      location: "Hyderabad, India",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCUX5Row2QfumC7m_1dDV0zsjMPHhkkVPfYg&s",
      companyName: "Apple",
      datePosted: "3 weeks ago",
      post: "Product Designer",
      tag1: "Full-time",
      tag2: "Senior level",
      pay: "$130-120k/hr",
      location: "San Francisco, USA",
    },
    {
      brandLogo:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ8L4TJCwpM1LysUC7BI5fnhugUHvUcmlr9A&s",
      companyName: "Meta",
      datePosted: "1 week ago",
      post: "UI Engineer",
      tag1: "Remote",
      tag2: "Senior level",
      pay: "$110/hr",
      location: "Remote",
    },
    {
      brandLogo:
        "https://i.pinimg.com/1200x/9e/a0/1d/9ea01d1a050f773d5f43c0d9362def36.jpg",
      companyName: "Netflix",
      datePosted: "4 days ago",
      post: "Frontend Engineer",
      tag1: "Full-time",
      tag2: "Senior level",
      pay: "$140-150k/hr",
      location: "Los Angeles, USA",
    },
    {
      brandLogo:
        "https://www.theriver.asia/wp-content/uploads/2020/01/pngkey.com-airbnb-logo-png-605967.png",
      companyName: "Airbnb",
      datePosted: "6 days ago",
      post: "UX Researcher",
      tag1: "Contract",
      tag2: "Mid level",
      pay: "$100/hr",
      location: "Remote",
    },
    {
      brandLogo:
        "https://cdn.dribbble.com/userupload/30846413/file/still-2ebad96f3bcdf511e1a66a295ebd0ea9.png?resize=400x0",
      companyName: "Uber",
      datePosted: "2 months ago",
      post: "Frontend Developer",
      tag1: "Full-time",
      tag2: "Mid level",
      pay: "$90/hr",
      location: "Pune, India",
    },
    {
      brandLogo:
        "https://i0.wp.com/openvisualfx.com/wp-content/uploads/2019/10/linkedin-icon-logo-png-transparent.png?resize=1024%2C1024&ssl=1",
      companyName: "LinkedIn",
      datePosted: "1 month ago",
      post: "UI Developer",
      tag1: "Full-time",
      tag2: "Senior level",
      pay: "$200-250k/hr",
      location: "Bangalore, India",
    },
    {
      brandLogo:
        "https://logos-world.net/wp-content/uploads/2020/10/IBM-Logo-1962.png",
      companyName: "IBM",
      datePosted: "8 days ago",
      post: "Web Developer",
      tag1: "Full-time",
      tag2: "Junior level",
      pay: "$75/hr",
      location: "Jaipur, India",
    },
  ];
  console.log(jobOpenings);
  return (
    <>
      <div className="parent">
        {jobOpenings.map((elem) => {
          return (
            <Card
              Company={elem.companyName}
              post={elem.post}
              brandLogo={elem.brandLogo}
              datePosted={elem.datePosted}
              location={elem.location}
              pay={elem.pay}
              tag1={elem.tag1}
              tag2={elem.tag2}
            />
          );
        })}
      </div>
    </>
  );
};
export default App;
