import React from 'react';

interface BlurredDiamondBackground2Props {
  width?: number | string;
  height?: number | string;
}

const BlurredDiamondBackground2: React.FC<BlurredDiamondBackground2Props> = ({ 
  width = 400,
  height = undefined 
}) => {
  // Calculate height based on the aspect ratio if not provided
  const aspectRatio = 267 / 400;
  const calculatedHeight = height || (typeof width === 'number' ? width * aspectRatio : 'auto');
  
  // Blur settings - slightly reduced for iOS
  const blurAmount = 4 
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={width} 
      height={calculatedHeight} 
      viewBox="0 0 457 267" 
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* First Diamond Group */}
      <g filter={`url(#blurFilter${blurAmount})`}>
        <path 
          d="M210.092 138.275L105.579 197L1.10352 137.532L105.577 77.3232L210.092 138.275Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint0_linear)"
        />
        <path 
          d="M210.092 134.48L105.579 193.205L1.10352 133.737L105.577 73.5283L210.092 134.48Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint1_linear)"
        />
        <path 
          d="M211.098 138.621V134.49L105.579 193.781V197.952L211.098 138.621Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
        <path 
          d="M0.0986328 133.741V137.872L105.579 197.951V193.781L0.0986328 133.741Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
      </g>
      
      {/* Second Diamond Group */}
      <g filter={`url(#blurFilter${blurAmount})`}>
        <path 
          d="M330.092 207.275L225.579 266L121.104 206.532L225.577 146.323L330.092 207.275Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint2_linear)"
        />
        <path 
          d="M330.092 203.48L225.579 262.205L121.104 202.737L225.577 142.528L330.092 203.48Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint3_linear)"
        />
        <path 
          d="M331.098 207.621V203.49L225.579 262.781V266.952L331.098 207.621Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
        <path 
          d="M120.099 202.741V206.872L225.579 266.951V262.781L120.099 202.741Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
      </g>
      
      {/* Third Diamond Group */}
      <g filter={`url(#blurFilter${blurAmount})`}>
        <path 
          d="M334.092 65.3242L229.579 124.049L125.104 64.5811L229.577 4.37207L334.092 65.3242Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint4_linear)"
        />
        <path 
          d="M334.092 61.5293L229.579 120.254L125.104 60.7861L229.577 0.577148L334.092 61.5293Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint5_linear)"
        />
        <path 
          d="M335.098 65.6702V61.5391L229.579 120.83V125L335.098 65.6702Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
        <path 
          d="M124.099 60.79V64.9208L229.579 125V120.83L124.099 60.79Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
      </g>
      
      {/* Fourth Diamond Group */}
      <g filter={`url(#blurFilter${blurAmount})`}>
        <path 
          d="M455.092 134.324L350.579 193.049L246.104 133.581L350.577 73.3721L455.092 134.324Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint6_linear)"
        />
        <path 
          d="M455.092 130.529L350.579 189.254L246.104 129.786L350.577 69.5771L455.092 130.529Z" 
          fill="#2A72DD" 
          fillOpacity="0.2" 
          stroke="url(#paint7_linear)"
        />
        <path 
          d="M456.098 134.67V130.539L350.579 189.83V194L456.098 134.67Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
        <path 
          d="M245.099 129.79V133.921L350.579 194V189.83L245.099 129.79Z" 
          fill="#2A72DD" 
          fillOpacity="0.2"
        />
      </g>
      
      <defs>
        {/* Blur Filters */}
        <filter id="blurFilter4" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="4" />
        </filter>
        <filter id="blurFilter6" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur in="SourceGraphic" stdDeviation="6" />
        </filter>
        
        {/* Gradients */}
        <linearGradient id="paint0_linear" x1="188.546" y1="120.615" x2="169.661" y2="169.405" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint1_linear" x1="38.0983" y1="193.78" x2="17.2879" y2="111.709" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint2_linear" x1="308.546" y1="189.615" x2="289.661" y2="238.405" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint3_linear" x1="158.098" y1="262.78" x2="137.288" y2="180.709" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint4_linear" x1="312.546" y1="47.6633" x2="293.661" y2="96.4541" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint5_linear" x1="162.098" y1="120.829" x2="141.288" y2="38.7581" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint6_linear" x1="433.546" y1="116.663" x2="414.661" y2="165.454" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint7_linear" x1="283.098" y1="189.829" x2="262.288" y2="107.758" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  );
};

export default BlurredDiamondBackground2;