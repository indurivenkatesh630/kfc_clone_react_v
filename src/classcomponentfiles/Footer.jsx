import React from "react";

export default class Footer extends React.Component {
  render() {
    return (
      <>
        {/* TOP FOOTER */}
        <div
          style={{
            width: "100%",
            height: "400px",
            display: "flex",
            alignItems: "flex-start",
            gap: "40px",
            backgroundColor: "gray",
           padding: "50px 180px",

            color: "white"
          }}
        >
          {/* Brand */}
          <img
            src={this.props.brand.img}
            alt={this.props.brand.name}
            id="kfc-img-foot"
            style={{ width: "80px" }}
          />

          {/* Footer Columns */}
          {this.props.columns.map((data, index) => (
            <ul style={{listStyle:"none", marginBottom:"20px"}} > <li style={{fontWeight:"bold",fontFamily:"Arial, Helvetica, sans-serif"}}>{data.heading}</li>
              
              {data.links.map((link, i) => (
                <li key={i} style={{marginBottom:"10px", marginTop:"10px"}}>
                  <a href="#" style={{ color: "white", textDecoration: "none",listStyle:"none"  }}>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          ))}

          {/* Find Store */}
          <a href="#" style={{ color: "white", textDecoration: "none" }}>
            <i className={this.props.extra.findStore.icon}></i>{" "}
            {this.props.extra.findStore.text}
          </a>

          {/* App Links */}
          <div>
            {this.props.extra.appLinks.map((data, index) => (
              <a
                key={index}
                href={data.url}
                style={{
                  display: "block",
                  color: "white",
                  textDecoration: "none",
                  marginBottom: "8px",
                }}
              >
                <i className={data.icon}></i> {data.name}
              </a>
            ))}
          </div>
        </div>

        {/* BOTTOM FOOTER */}
        <div
          style={{
            backgroundColor: "gray",
            color: "white",
            padding: "10px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <p style={{paddingLeft:"400px"}}>{this.props.copyRight}</p>

          {/* Social Icons */}
          <ol
            style={{
              display: "flex",
              gap: "20px",
              listStyle: "none",
              margin: 0,
              paddingRight: "100px",
              fontSize: "22px",
            }}
          >
            {this.props.socialLinks.map((data, index) => (
              <li key={index}>
                <a href={data.url} style={{ color: "white" }}>
                  <i className={data.icon}></i>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </>
    );
  }
}
