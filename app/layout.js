import { Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";

export const metadata = {
  title: "Property Pulse",
  description: "Real Estate Listing Platform",
  Keywords: "Real Estate, Property, Listings, Buy, Sell, Rent",
  viewport: {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
  },
};

const MainLayout = ({children}) =>{
  return(
    <html lang="en">
      <body>
        <main>{children}</main>
      </body>
    </html>)
}

export default MainLayout;