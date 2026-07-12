import React from 'react';
import DashboardCard from '../components/dashboard/DashboardCard';
import DashboardCharts from '../components/dashboard/DashboardCharts';
import DashboardLayout from '../layouts/DashboardLayout';

const Dashboard = () => (
  <DashboardLayout>
    <h2>Dashboard</h2>
    <DashboardCard title="Vehicles" value="24" />
    <DashboardCard title="Drivers" value="8" />
    <DashboardCharts />
  </DashboardLayout>
);

export default Dashboard;
