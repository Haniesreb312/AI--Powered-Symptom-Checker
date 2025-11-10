import React, { useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import { useQueryMedicalMutation } from '../store/medicalSlice';

export interface SymptomFormProps {
   setIsResultShown: (shown: boolean) => void;
   setAnswer: (answer: string) => void;
   category?: string;
}

export default function SymptomForm({
   setIsResultShown,
   setAnswer,
   category = 'general',
}: SymptomFormProps): React.ReactElement {
   const [input, setInput] = useState('');
   const [querySymptoms, { isLoading }] = useQueryMedicalMutation();

   const handleFormSubmit = async (e: any) => {
      e.preventDefault();
      if (!input.trim()) return;
      setIsResultShown(false);

      try {
         const response = await querySymptoms({
            question: input,
            category,
            topK: 10,
            threshold: 0.5,
         }).unwrap();
         setAnswer(response.message || response.toString());
         setIsResultShown(true);
         setInput('');
      } catch (err) {
         console.error('Error querying AI:', err);
         setAnswer('Failed to get an answer. Please try again.');
         setIsResultShown(true);
      }
   };

   return (
      <section className="symptom-section">
         <h2 className="title">AI Symptom Checker</h2>
         <p className="subtitle">Describe Your Symptoms</p>

         <form onSubmit={handleFormSubmit}>
            <div className="input-wrapper">
               <input
                  type="text"
                  placeholder="e.g. I have a sore throat and mild fever"
                  className="symptom-input"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  disabled={isLoading}
               />
               {isLoading && <CircularProgress className="input-spinner" size={24} />}
            </div>
         </form>
      </section>
   );
}
