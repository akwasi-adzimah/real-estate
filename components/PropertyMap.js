'use client'

import { useEffect, useState } from 'react';
import Image from 'next/image';
const Spinner = () => (
  <div className="flex items-center justify-center h-40">
    <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
  </div>
);


const PropertyMap = ({ property }) => {
    const [lat, setLat] = useState(null);
    const[lng, setLng] = useState(null);
    const [loading, setLoading] = useState(true);
    const [geocodeError, setGeocodeError] = useState(false);

    useEffect(() => {
        const token = process.env.NEXT_PUBLIC_MAPBOX_TOKEN;
        if (!token) {
            setGeocodeError(true);
            setLoading(false);
            return;
        }
        const fetchCoords = async () => {
            
            try {
                const query = `${property.location.street}, ${property.location.city}, ${property.location.state}, ${property.location.zipcode || property.location.zip || ""}`;
                const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json?access_token=${token}&limit=1`;
                const res = await fetch(url);
                const data = await res.json();
                if (!data.features || data.features.length === 0){
                    setGeocodeError(true);
                    setLoading(false);
                    return;
                }

                const [foundLng, foundLat] = data.features[0].center;
                setLat(foundLat);
                setLng(foundLng);
                setLoading(false);
            } catch (error) {
                setGeocodeError(true);
                setLoading(false);

            }
        }
        fetchCoords();
    }, []);

    if (loading) {
        return <Spinner />;
    }

    if (geocodeError) {
        return <h1 className='text-red-500 text-2xl'>No location data found</h1>
    }
    const staticMapUrl = `https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/pin-l+ff0000(${lng},${lat})/${lng},${lat},14/800x500@2x?access_token=${process.env.NEXT_PUBLIC_MAPBOX_TOKEN}`;

    return (
      !loading && (
        <div className="w-full">
          <Image
            src={staticMapUrl}
            alt="Property location map"
            width={800}
            height={500}
            className="w-full h-auto rounded-lg"
            priority
          />
        </div>
      )
    );
    
}

export default PropertyMap
