import React from 'react';

function Footer() {
   return (
      <footer className={'footer'}>
         <p className="copyright">
            © {new Date().getFullYear()} HealthAI Medical Assistant - For Educational Purposes
         </p>
      </footer>
   );
}
export default Footer;
