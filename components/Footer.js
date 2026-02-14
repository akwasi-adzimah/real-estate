import Image from "next/image";
import logo from "../assets/images/logo-white.png";


const Footer = () => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-blue-700 text-white py-6 mt-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0 flex items-center">
                    <Image src={logo} alt="PropertyPulse" width={120} height={32} className="h-8 w-auto mr-2" />
                    
                </div>
                <div className = 'flex flex-wrap justify-center md:justify-start mb-4 md:mb-0'>
                    <ul className = 'flex space-x-6'>
                        <li>
                            <a href="/properties" className="hover:underline">Properties</a>
                        </li>
                        <li>
                            <a href="/terms" className="hover:underline">Terms of Service</a>
                        </li>
                        <li>
                            <a href="/privacy" className="hover:underline">Privacy Policy</a>
                        </li>
                    </ul>
                </div>
                <div>
                    <p className="text-sm">&copy; {currentYear} PropertyPulse. All rights reserved.</p>
                </div>
                
            </div>
        </footer>
    );
}
export default Footer;
