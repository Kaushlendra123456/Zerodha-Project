import React from "react";

const topics = [
  {
    title: "Account Opening",
    links: ["Online account opening", "Resident individual", "Minor", "Non Resident Indian (NRI)", "Company, Partnership, HUF and LLP", "Glossary"],
  },
  {
    title: "Your Account",
    links: ["Your profile", "Account modification", "Login and password", "Nomination", "Security settings", "Closing your account"],
  },
  {
    title: "Trading Dashboard",
    links: ["Trading FAQs", "Placing buy and sell orders", "Charts and orders", "Holdings and positions", "Alerts", "General"],
  },
  {
    title: "Funds",
    links: ["Funds", "Add money", "Withdraw money", "Funds statement"],
  },
  {
    title: "Reports",
    links: ["Portfolio", "Profit and loss", "Order history", "Reports", "Profile", "Segments"],
  },
  {
    title: "Investments",
    links: ["Mutual funds", "Stocks and IPOs", "Bonds", "Features", "Payments and orders", "General"],
  },
];

function CreateTicket() {
  return (
    <div className="container">
      <div className="row p-5 mt-5 mb-5">
        <h1 className="fs-2">To create a ticket, select a relevant topic</h1>

        {topics.map((topic) => (
          <div className="col-12 col-md-4 p-5 mt-2 mb-2" key={topic.title}>
            <h4>
              <i className="fa fa-plus-circle me-2" aria-hidden="true"></i>
              {topic.title}
            </h4>
            {topic.links.map((link) => (
              <React.Fragment key={link}>
                <a href="#" style={{ textDecoration: "none", lineHeight: "2.5" }}>
                  {link}
                </a>
                <br />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default CreateTicket;