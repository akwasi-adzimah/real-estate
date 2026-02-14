'use client';
import ClipLoader from 'react-spinners/ClipLoader';

const override = {
    display: 'block',
    margin: '0 auto',
    borderColor: 'blue',
}
const LoadingPage = () => {
    return ( 
        <ClipLoader
        color={'#2563EB'}
        loading={true}
        cssOverride={override}
        size={150}
        aria-label="Loading Spinner"
        data-testid="loader"
      />    
     );
}
 
export default LoadingPage;