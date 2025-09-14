"use client";

import { Typography } from "antd";

export default function AdminPage() {
  return (
    <div>
      <Typography.Title level={2}>Admin Panel</Typography.Title>
      <p>Only admins can see this page.</p>
    </div>
  );
}
