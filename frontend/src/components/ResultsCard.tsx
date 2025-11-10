import React from 'react';

export interface ResultsCardProps {
   answer: string;
}

const ResultsCard = ({ answer }: ResultsCardProps) => {
   return (
      <aside className="results-card">
         <h3>AI Diagnosis</h3>

         <div className="ai-answer">{answer ? <p>{answer}</p> : <p>No result available.</p>}</div>
      </aside>
   );
};

export default ResultsCard;
