import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

const DashboardPage = () => {
  const { user, logout } = useContext(AuthContext);

  return (
    <div>
      <h1>კეთილი იყოს თქვენი მობრძანება, {user?.username}!</h1>
      <button onClick={logout}>გასვლა</button>
    </div>
  );
};

export default DashboardPage;
