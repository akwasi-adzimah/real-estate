import InfoBox from './InfoBox';

const InfoBoxes = () => {
    return (
        <section>
            <div className = 'container-xl lg:container m-auto'>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 rounded-lg">
                <InfoBox
                heading='For Renters'
                backgroundColor='bg-gray-100'
                buttonInfo = {{
                    text: 'Browse Rentals',
                    link: '/properties',
                    backgroundColor: 'bg-blue-500',
                    }}
                    >
                    Find your dream rental property. Bookmark properties and contact owners.
                </InfoBox>
                
                <InfoBox
                heading = 'For Property Owners'
                backgroundColor='bg-blue-700'
                buttonInfo = {{
                    text: 'Add Your Property',
                    link: '/properties/add',
                    backgroundColor: 'bg-white',
                    textColor: 'text-blue-700',
                    }}
                    >
                    List your properties and reach potential tenants. Rent as a Airbnb or long term.
                </InfoBox>
    
                        
                    
                      
                </div>
            </div>
        </section>
    )
    }

export default InfoBoxes;