import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";

const Layout = ({ children }: { children: ReactNode }) => {
  return (
    <>
      <Header />
      <main className="max-w-[1280px] mx-auto px-4">{children}</main>
      <Footer />
    </>
  );
};

export default Layout;
