/**
 *
 * This component is the skeleton around the actual pages, and should only
 * contain code that should be seen on all pages. (e.g. navigation bar)
 *
 */

import React from "react";
import { Routes, Route } from "react-router-dom";
import { Page } from "@strapi/strapi/admin";
import SettingsPage from "../SettingsPage";

const SettingsApp = () => {
  return (
    <div>
      <Routes>
        <Route index element={<SettingsPage />} />
        <Route path="*" element={<Page.Error />} />
      </Routes>
    </div>
  );
};

export default SettingsApp;
