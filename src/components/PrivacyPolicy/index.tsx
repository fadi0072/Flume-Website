"use client"
import React from 'react';
import "../TermsAndConditions/style.css";
import { useAppContext } from '@/context/AppContext';

const PrivacyPolicy = () => {
  const { legalDocumentData, loading } = useAppContext();

  // Combined content for all legal documents (excluding Terms and Conditions)
  const privacyContent = legalDocumentData?.privacyPolicy  || `<h1>No data</h1>`

  return (
    <div className="custome-container text-white container mx-auto">
      {loading ? <div className='flex flex-col gap-4'>
        <h1>Data Loading</h1>
        {Array(30).fill(30).map?.((_i, i2) => (
        <div key={i2} className='animate-pulse h-3 bg-gray-500 rounded-md w-full'></div>
      ))}
      </div> : <div 
        dangerouslySetInnerHTML={{ __html: privacyContent }} 
        className="legal-content"
      />}
    </div>
  );
};

export default PrivacyPolicy;