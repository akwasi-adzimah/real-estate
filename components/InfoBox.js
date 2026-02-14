const InfoBox = ({
    heading,
    backgroundColor= 'bg-gray-100',
    textColor= 'text-gray-800',
    buttonInfo,
    children,
}) => {
    return (
        <div className={`${backgroundColor} ${textColor} p-6 rounded-lg shadow-md`}>
            <h2 className="text-2xl font-bold mb-4">{heading}</h2>
            <p className={`${textColor} mb-4`}>{children}</p>
            <a href={buttonInfo.link} className={`inline-block ${buttonInfo.backgroundColor} ${buttonInfo.textColor} 
            px-4 py-2 rounded hover:opacity-80`}>{buttonInfo.text}</a>
            
        </div>
    );
}

export default InfoBox;