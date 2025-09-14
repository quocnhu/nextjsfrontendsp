"use client";

import { useSession } from "next-auth/react";
import { Typography } from "antd";

export default function DashboardPage() {
  const { data: session } = useSession();

  return (
    <div>
      <Typography.Title level={2}>Dashboard</Typography.Title>
      <p>Welcome, {session?.user?.name}</p>
      <p>Role: {session?.user?.role}</p>
    </div>
  );
}
