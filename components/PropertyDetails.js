import { FaBed, FaBath, FaRulerCombined, FaLocationDot, FaXmark, FaCheck } from "react-icons/fa6";
import PropertyMap from '@/components/PropertyMap';

const PropetyDetails = ({property}) => {
    return ( 
        <main>
            <div className="bg-white p-6 rounded-lg shadow-md text-center md:text-left">
              <div className="text-gray-700 mb-4">{property.type}</div>
              <h1 className="text-3xl font-bold mb-4 text-gray-700">{property.name}</h1>
              <div className="text-gray-800 mb-4 flex align-middle justify-center md:justify-start">
                <FaLocationDot className="fa-solid fa-location-dot text-lg text-orange-700 mr-2"/>
                <p className="text-orange-700">
                    {property.location.street}, {property.location.city}, {' '} {property.location.state}, {property.location.zip}
                </p>
              </div>

              <h3 className="text-lg font-bold my-6 bg-gray-800 text-white p-2">
                Rates & Options
              </h3>
              <div className="flex flex-col md:flex-row justify-around">
                <div className="flex items-center justify-center mb-4 border-b border-gray-200 md:border-b-0 pb-4 md:pb-0">
                  <div className="text-gray-700 mr-2 font-bold">Nightly</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {property.rates.nightly ? (
                        `$${property.rates.nightly.toLocaleString("en-US")} /night`
                    ) : (
                    <FaXmark className="fa fa-xmark text-red-700" />
                    )}
                    
                  </div>
                </div>
                <div className="flex items-center justify-center mb-4 border-b border-gray-200 md:border-b-0 pb-4 md:pb-0">
                  <div className="text-gray-700 mr-2 font-bold">Weekly</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {property.rates.weekly ? (
                        `$${property.rates.weekly.toLocaleString("en-US")} /wk`
                    ) : (
                    <FaXmark className="fa fa-xmark text-red-700"/>
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-center mb-4 pb-4 md:pb-0">
                  <div className="text-gray-800 mr-2 font-bold">Monthly</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {property.rates.monthly ? (
                        `$${property.rates.monthly.toLocaleString("en-US")} /mo`
                    ) : (
                    <FaXmark className="fa fa-xmark text-red-700"/>
                    )}
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md mt-6">
              <h3 className="text-lg font-bold mb-6 text-gray-700">Description & Details</h3>
              <div className="flex justify-center gap-4 text-blue-500 mb-4 text-xl space-x-9">
                <p>
                  <FaBed className="fa-solid fa-bed" /> {property.beds}{' '}
                  <span className="hidden sm:inline">Beds</span>
                </p>
                <p>
                  <FaBath className="fa-solid fa-bath"/> {property.baths}{' '}
                  <span className="hidden sm:inline">Baths</span>
                </p>
                <p>
                  <FaRulerCombined className="fa-solid fa-ruler-combined"/>
                  {property.square_feet}<span className="hidden sm:inline">sqft</span>
                </p>
              </div>
              <p className="text-gray-800 mb-4">
                {property.description}
              </p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md mt-6">
              <h3 className="text-lg font-bold mb-6 text-gray-700">Amenities</h3>

              <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 list-none space-y-2 text-gray-800 font-medium">
                {property.amenities.map((amenity, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <FaCheck className="fas fa-check text-green-600 mt-1" />
                    <span>{amenity}</span>
                  </li>
                ))}
                
              </ul>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md mt-6">
              <div id="map"></div>
              <PropertyMap property={property} />
            </div>
          </main>
     );
}
 
export default PropetyDetails;
