import React, { useState } from 'react';
import Footer from '../common/Footer';
import Navbar from '../common/Navbar';
import ResultsCard from '../components/ResultsCard';
import SymptomForm from '../components/SymptomForm';

export const Home = (): React.ReactElement => {
   const [isResultShown, setIsResultShown] = useState<boolean>(false);
   const [answer, setAnswer] = useState<string>('');

   return (
      <div className="app">
         <Navbar />
         <main className="content" role="main">
            <div className="left-panel">
               <SymptomForm setIsResultShown={setIsResultShown} setAnswer={setAnswer} />
               {isResultShown && (
                  <div className="results-container">
                     <ResultsCard answer={answer} />
                  </div>
               )}
            </div>
         </main>
         <Footer />
      </div>
   );
};
