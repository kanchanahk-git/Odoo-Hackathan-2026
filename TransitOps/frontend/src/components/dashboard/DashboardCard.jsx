import React from 'react';
import Card from '../common/Card';

const DashboardCard = ({ title, value }) => (
  <Card title={title}>
    <p>{value}</p>
  </Card>
);

export default DashboardCard;
