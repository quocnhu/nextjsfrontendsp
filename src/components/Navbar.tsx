"use client";

import { Menu } from "antd";
import Link from "next/link";
import { useSession, signOut } from "next-auth/react";
import toast from "react-hot-toast";

export default function Navbar() {
  const { data: session } = useSession();
  const role = session?.user?.role;

  const handleLogout = () => {
    toast.success("Logged out!");
    // Force redirect immediately so UI doesn't hang
    signOut({ callbackUrl: "/login", redirect: true });
  };

  return (
    <Menu mode="horizontal">
      <Menu.Item key="home">
        <Link href="/">Home</Link>
      </Menu.Item>

      {session && (
        <Menu.Item key="dashboard">
          <Link href="/dashboard">Dashboard</Link>
        </Menu.Item>
      )}

      {role === "admin" && (
        <Menu.Item key="admin">
          <Link href="/admin">Admin</Link>
        </Menu.Item>
      )}

      {!session ? (
        <Menu.Item key="login">
          <Link href="/login">Login</Link>
        </Menu.Item>
      ) : (
        <Menu.Item key="logout" onClick={handleLogout}>
          Logout
        </Menu.Item>
      )}
    </Menu>
  );
}

// "use client";

// import { Menu, Spin } from "antd";
// import Link from "next/link";
// import { useSession, signOut } from "next-auth/react";
// import toast from "react-hot-toast";

// export default function Navbar() {
//   const { data: session, status } = useSession();
//   const role = session?.user?.role;

//   const handleLogout = () => {
//     toast.success("Logged out!");
//     signOut({ callbackUrl: "/login", redirect: true });
//   };

//   // ✅ prevent flicker
//   if (status === "loading") {
//     return (
//       <div className="flex justify-center items-center h-12">
//         <Spin size="small" />
//       </div>
//     );
//   }

//   return (
//     <Menu mode="horizontal">
//       <Menu.Item key="home">
//         <Link href="/">Home</Link>
//       </Menu.Item>

//       {session && (
//         <Menu.Item key="dashboard">
//           <Link href="/dashboard">Dashboard</Link>
//         </Menu.Item>
//       )}

//       {role === "admin" && (
//         <Menu.Item key="admin">
//           <Link href="/admin">Admin</Link>
//         </Menu.Item>
//       )}

//       {!session ? (
//         <Menu.Item key="login">
//           <Link href="/login">Login</Link>
//         </Menu.Item>
//       ) : (
//         <Menu.Item key="logout" onClick={handleLogout}>
//           Logout
//         </Menu.Item>
//       )}
//     </Menu>
//   );
// }
