import React from 'react';

const Card = ({ title, children }) => (
  <section style={{ padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', background: '#fff' }}>
    {title && <h3>{title}</h3>}
    {children}
  </section>
);

export default Card;
