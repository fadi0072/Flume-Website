/* eslint-disable @typescript-eslint/no-explicit-any */

import React from 'react';
import CardsContainer from '../cards/CardsContainer';
import { useAppContext } from '@/context/AppContext';

interface IProps {
  setIsSection5Or6InView?: any;
  setIsSection7OrFinalInView?: any;
}

const FeaturesCards: React.FC<IProps> = ({
  setIsSection5Or6InView,
  setIsSection7OrFinalInView,
}) => {
  // const [features, setFeatures] = useState([{}]);
  const { mainPageData } = useAppContext();

  // useEffect(() => {
  //   client
  //     .fetch(
  //       `*[_type == "featureCard"]{
  //         _id, title, description, order,
  //         icon { asset->{_id,url} },
  //         lottieAnimation { asset->{_id,url} }
  //       }`
  //     )
  //     .then((data) => setFeatures(data));
  // }, []);
  if (!mainPageData) return null;
  return (
    <section className='container mx-auto '>
      <CardsContainer
        cards={mainPageData?.featureCards}
        setIsSection5Or6InView={setIsSection5Or6InView}
        setIsSection7OrFinalInView={setIsSection7OrFinalInView}
      />
    </section>
  );
};

export default FeaturesCards;
