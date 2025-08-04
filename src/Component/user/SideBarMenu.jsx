import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

function SideBarMenu({menuItem}) {
  

  const location = useLocation();
  const [activeMenuItem, setActiveMenuItem] = useState(location.pathname);

  useEffect(() => {
    setActiveMenuItem(location.pathname); // Update on location change
  }, [location]);

  const handleMenuItemClick = (itemUrl) => {
    setActiveMenuItem(itemUrl);
  };

  return (
    <div className="list-group mt-5 ps-4">
      {menuItem.map((item, index) => (
        <Link
          to={item.url}
          key={index}
          onClick={() => handleMenuItemClick(item.url)}
          className={`fw-bold list-group-item list-group-item-action ${activeMenuItem === item.url ? "active" : ""}`}
          aria-current={activeMenuItem === item.url ? "true" : undefined}
        >
          <i className={`${item.icon} fa-fw pe-2`}></i> {item.name}
        </Link>
      ))}
    </div>
  );
}

export default SideBarMenu;
