"use client";

import { SessionProvider } from "next-auth/react";
import { ConfigProvider } from "antd";
import { AntdRegistry } from "@/lib/antd-registry";
import { Toaster } from "react-hot-toast";

export default function Authprovider({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <AntdRegistry>
        <ConfigProvider>
          <Toaster position="top-right" />
          {children}
        </ConfigProvider>
      </AntdRegistry>
    </SessionProvider>
  );
}
