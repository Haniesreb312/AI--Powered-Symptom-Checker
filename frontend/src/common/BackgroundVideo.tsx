import medicalVideo from '../assets/medical-bg.mp4';

function BackgroundVideo() {
   return (
      <video autoPlay loop muted playsInline className="background-video">
         <source src={medicalVideo} type="video/mp4" />
         Your browser does not support the video tag.
      </video>
   );
}

export default BackgroundVideo;
