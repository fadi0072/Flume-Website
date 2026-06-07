import React from 'react';

interface BlurredDiamondBackgroundProps {
  width?: number | string;
}

const BlurredDiamondBackground: React.FC<BlurredDiamondBackgroundProps> = ({ width = 400 }) => {
  // Calculate height based on the aspect ratio (original was 400x267)
  const aspectRatio = 267 / 400;
  const height = typeof width === 'number' ? width * aspectRatio : 'auto';
  
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={width} 
      height={height} 
      viewBox="0 0 457 267" 
      fill="none"
      preserveAspectRatio="xMidYMid meet"
    >
      {/* First Diamond Group */}
      <foreignObject x="-29.9014" y="46.7461" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_0_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M210.092 138.275L105.579 197L1.10352 137.532L105.577 77.3232L210.092 138.275Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint0_linear_5260_31133)"
      />
      
      <foreignObject x="-29.9014" y="42.9512" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_1_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M210.092 134.48L105.579 193.205L1.10352 133.737L105.577 73.5283L210.092 134.48Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint1_linear_5260_31133)"
      />
      
      <foreignObject x="75.5791" y="104.49" width="165.52" height="123.461">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_2_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M211.098 138.621V134.49L105.579 193.781V197.952L211.098 138.621Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      <foreignObject x="-29.9014" y="103.741" width="165.48" height="124.21">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_3_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M0.0986328 133.741V137.872L105.579 197.951V193.781L0.0986328 133.741Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      {/* Second Diamond Group */}
      <foreignObject x="90.0986" y="115.746" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_4_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M330.092 207.275L225.579 266L121.104 206.532L225.577 146.323L330.092 207.275Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint2_linear_5260_31133)"
      />
      
      <foreignObject x="90.0986" y="111.951" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_5_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M330.092 203.48L225.579 262.205L121.104 202.737L225.577 142.528L330.092 203.48Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint3_linear_5260_31133)"
      />
      
      <foreignObject x="195.579" y="173.49" width="165.52" height="123.461">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_6_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M331.098 207.621V203.49L225.579 262.781V266.952L331.098 207.621Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      <foreignObject x="90.0986" y="172.741" width="165.48" height="124.21">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_7_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M120.099 202.741V206.872L225.579 266.951V262.781L120.099 202.741Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      {/* Third Diamond Group */}
      <foreignObject x="94.0986" y="-26.2051" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_8_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M334.092 65.3242L229.579 124.049L125.104 64.5811L229.577 4.37207L334.092 65.3242Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint4_linear_5260_31133)"
      />
      
      <foreignObject x="94.0986" y="-30" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_9_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M334.092 61.5293L229.579 120.254L125.104 60.7861L229.577 0.577148L334.092 61.5293Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint5_linear_5260_31133)"
      />
      
      <foreignObject x="199.579" y="31.5391" width="165.52" height="123.461">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_10_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M335.098 65.6702V61.5391L229.579 120.83V125L335.098 65.6702Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      <foreignObject x="94.0986" y="30.79" width="165.48" height="124.21">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_11_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M124.099 60.79V64.9208L229.579 125V120.83L124.099 60.79Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      {/* Fourth Diamond Group */}
      <foreignObject x="215.099" y="42.7949" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_12_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M455.092 134.324L350.579 193.049L246.104 133.581L350.577 73.3721L455.092 134.324Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint6_linear_5260_31133)"
      />
      
      <foreignObject x="215.099" y="39" width="270.999" height="180.829">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_13_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M455.092 130.529L350.579 189.254L246.104 129.786L350.577 69.5771L455.092 130.529Z" 
        fill="#2A72DD" 
        fillOpacity="0.2" 
        stroke="url(#paint7_linear_5260_31133)"
      />
      
      <foreignObject x="320.579" y="100.539" width="165.52" height="123.461">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_14_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M456.098 134.67V130.539L350.579 189.83V194L456.098 134.67Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      <foreignObject x="215.099" y="99.79" width="165.48" height="124.21">
        <div style={{
          backdropFilter: 'blur(15px)',
          clipPath: 'url(#bgblur_15_5260_31133_clip_path)',
          height: '100%',
          width: '100%'
        }}></div>
      </foreignObject>
      <path 
        data-figma-bg-blur-radius="30" 
        d="M245.099 129.79V133.921L350.579 194V189.83L245.099 129.79Z" 
        fill="#2A72DD" 
        fillOpacity="0.2"
      />
      
      <defs>
        {/* Clip paths */}
        {[...Array(16).keys()].map(i => (
          <clipPath key={i} id={`bgblur_${i}_5260_31133_clip_path`} transform={`translate(${[
            '29.9014 -46.7461',
            '29.9014 -42.9512',
            '-75.5791 -104.49',
            '29.9014 -103.741',
            '-90.0986 -115.746',
            '-90.0986 -111.951',
            '-195.579 -173.49',
            '-90.0986 -172.741',
            '-94.0986 26.2051',
            '-94.0986 30',
            '-199.579 -31.5391',
            '-94.0986 -30.79',
            '-215.099 -42.7949',
            '-215.099 -39',
            '-320.579 -100.539',
            '-215.099 -99.79'
          ][i]})`}>
            <path d={[
              'M210.092 138.275L105.579 197L1.10352 137.532L105.577 77.3232L210.092 138.275Z',
              'M210.092 134.48L105.579 193.205L1.10352 133.737L105.577 73.5283L210.092 134.48Z',
              'M211.098 138.621V134.49L105.579 193.781V197.952L211.098 138.621Z',
              'M0.0986328 133.741V137.872L105.579 197.951V193.781L0.0986328 133.741Z',
              'M330.092 207.275L225.579 266L121.104 206.532L225.577 146.323L330.092 207.275Z',
              'M330.092 203.48L225.579 262.205L121.104 202.737L225.577 142.528L330.092 203.48Z',
              'M331.098 207.621V203.49L225.579 262.781V266.952L331.098 207.621Z',
              'M120.099 202.741V206.872L225.579 266.951V262.781L120.099 202.741Z',
              'M334.092 65.3242L229.579 124.049L125.104 64.5811L229.577 4.37207L334.092 65.3242Z',
              'M334.092 61.5293L229.579 120.254L125.104 60.7861L229.577 0.577148L334.092 61.5293Z',
              'M335.098 65.6702V61.5391L229.579 120.83V125L335.098 65.6702Z',
              'M124.099 60.79V64.9208L229.579 125V120.83L124.099 60.79Z',
              'M455.092 134.324L350.579 193.049L246.104 133.581L350.577 73.3721L455.092 134.324Z',
              'M455.092 130.529L350.579 189.254L246.104 129.786L350.577 69.5771L455.092 130.529Z',
              'M456.098 134.67V130.539L350.579 189.83V194L456.098 134.67Z',
              'M245.099 129.79V133.921L350.579 194V189.83L245.099 129.79Z'
            ][i]}/>
          </clipPath>
        ))}
        
        {/* Gradients */}
        <linearGradient id="paint0_linear_5260_31133" x1="188.546" y1="120.615" x2="169.661" y2="169.405" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint1_linear_5260_31133" x1="38.0983" y1="193.78" x2="17.2879" y2="111.709" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint2_linear_5260_31133" x1="308.546" y1="189.615" x2="289.661" y2="238.405" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint3_linear_5260_31133" x1="158.098" y1="262.78" x2="137.288" y2="180.709" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint4_linear_5260_31133" x1="312.546" y1="47.6633" x2="293.661" y2="96.4541" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint5_linear_5260_31133" x1="162.098" y1="120.829" x2="141.288" y2="38.7581" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint6_linear_5260_31133" x1="433.546" y1="116.663" x2="414.661" y2="165.454" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
        <linearGradient id="paint7_linear_5260_31133" x1="283.098" y1="189.829" x2="262.288" y2="107.758" gradientUnits="userSpaceOnUse">
          <stop stopColor="#3D8BFF" stopOpacity="0.4"/>
          <stop offset="1" stopColor="white" stopOpacity="0"/>
        </linearGradient>
      </defs>
    </svg>
  );
};

export default BlurredDiamondBackground;