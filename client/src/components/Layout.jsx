import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Outlet } from 'react-router-dom';

export default function Layout() {
  const currentUser = useSelector((state) => state.user.currentUser);

  // If user is logged in, render child routes; otherwise, redirect to sign-in
  return currentUser ? <Outlet /> : <Navigate to="/sign-in" />;
}
