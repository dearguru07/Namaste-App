const Header = () => {
  return (
    <div className="header">
      <img
        alt="logo-img"
        className="logo-img"
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvOtiqJMHN25PbLtyfntvii4fXPCE5NlQl6A&s"
      ></img>
      <div className="nav-item">
        <ol>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Order</li>
        </ol>
      </div>
    </div>
  );
};
export default Header;
