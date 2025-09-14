"use client";

import { useSession } from "next-auth/react";
import { Spin } from "antd";

export function SessionGuard({ children }: { children: React.ReactNode }) {
  const { status } = useSession();

  if (status === "loading") {
    return (
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          height: "100vh", // full viewport height
          width: "100vw",  // full viewport width
        }}
      >
        <Spin size="large" />
      </div>
    );
  }

  return <>{children}</>;
}
