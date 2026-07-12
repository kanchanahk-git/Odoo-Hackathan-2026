import React from 'react';

const Sidebar = () => (
  <aside style={{ width: '220px', minHeight: '100vh', background: '#1f2937', color: '#fff', padding: '1rem' }}>
    <h3>Menu</h3>
    <ul>
      <li>Dashboard</li>
      <li>Vehicles</li>
      <li>Drivers</li>
      <li>Trips</li>
      <li>Maintenance</li>
      <li>Fuel</li>
      <li>Reports</li>
    </ul>
  </aside>
);

export default Sidebar;
