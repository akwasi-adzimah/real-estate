import {ToastContainer} from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import AuthProvider from "@/components/authProvider";
import {GlobalProvider} from "@/contexts/GlobalContext";
import 'photoswipe/dist/photoswipe.css';

export const metadata = {
  title: "Property Pulse",
  description: "Real Estate Listing Platform",
  Keywords: "Real Estate, Property, Listings, Buy, Sell, Rent",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const MainLayout = ({children}) =>{
  return(
  <AuthProvider>
    <GlobalProvider>
      <html lang="en">
      <body className={`${poppins.variable} ${geistMono.variable}`}>
        <Navbar />
        <main>{children}</main>
        <ToastContainer />
        <Footer />
      </body>
    </html>
    </GlobalProvider>
  </AuthProvider>
  );
}

export default MainLayout;
