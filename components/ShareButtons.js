'use client'
import{
    FacebookShareButton,
    TwitterShareButton,
    LinkedinShareButton,
    WhatsappShareButton,
    EmailShareButton,
    FacebookIcon,
    TwitterIcon,
    LinkedinIcon,
    WhatsappIcon,
    EmailIcon
} from 'react-share';

const ShareButtons = ({property}) => {
    const shareUrl = `${process.env.NEXT_PUBLIC_DOMAIN}/property/${property._id}`;
    return ( 
        <div className="flex gap-2">
            <FacebookShareButton url={shareUrl}>
                <FacebookIcon size={40} round />
            </FacebookShareButton>
            <TwitterShareButton url={shareUrl}>
                <TwitterIcon size={40} round />
            </TwitterShareButton>
            <LinkedinShareButton url={shareUrl}>
                <LinkedinIcon size={40} round />
            </LinkedinShareButton>
            <WhatsappShareButton url={shareUrl}>
                <WhatsappIcon size={40} round />
            </WhatsappShareButton>
            <EmailShareButton url={shareUrl}>
                <EmailIcon size={40} round />
            </EmailShareButton>
        </div>
     );
}
 
export default ShareButtons;