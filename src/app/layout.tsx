import "antd/dist/reset.css";
import Authprovider from "./Authprovider";
import Navbar from "@/components/Navbar";
import { SessionGuard } from "@/components/SessionGuard";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Authprovider>
          <SessionGuard>
            <Navbar />
            <main style={{ padding: "20px" }}>{children}</main>
          </SessionGuard>
        </Authprovider>
      </body>
    </html>
  );
}
