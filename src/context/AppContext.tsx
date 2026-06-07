'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { client } from '@/sanity/client';

type MainPageData = {
  pageTitle: string;
  pageDescription: string;
  heroBanner: any[];
  featureCards: any[];
  aiPowered: any[];
  processBuild: any[];
  whatWeBuild: any[];
  letsBuild: any[];
};

type AboutUsData = {
  _id: string;
  pageTitle: string;
  pageSubTitle: string;
  pageDescription: string;
  pageAnimation: {
    asset: {
      _id: string;
      url: string;
    };
  };
  ourDifferenceTitle: string;
  ourDifference: any[];
  aboutUsProcessTitle: string;
  aboutUsProcess: any[];
  engineeringLeverage: any[];
};

type SolutionsData = {
  _id: string;
  pageTitle: string;
  pageSubTitle: string;
  pageDescription: string;
  heroBanner: any[];
  readyTitle: string;
  primaryButton: {
    text: string;
    link: string;
  };
};

type ContactUsData = {
  _id: string;
  pageTitle: string;
  pageSubTitle: string;
  pageDescription: string;
  emailText: string;
  email: string;
  bookingButton: {
    text: string;
    link: string;
  };
  submitButton: {
    text: string;
    link: string;
  };
  submitDescription: string;
};

type FooterData = {
  _id: string;
  footerTitle: string;
  footerSubTitle: string;
  footerTaglines: string[];
  conversionButton: {
    text: string;
    link: string;
  };
  seeWorkButton: {
    text: string;
    link: string;
  };
  logo: {
    asset: {
      _id: string;
      url: string;
    };
  };
  facebookButton: {
    text: string;
    link: string;
  };
  instagramButton: {
    text: string;
    link: string;
  };
  linkedinButton: {
    text: string;
    link: string;
  };
  privacyPolicy: {
    text: string;
    link: string;
  };
  termOfUse: {
    text: string;
    link: string;
  };
};

type HeaderData = {
  _id: string;
  logo: {
    asset: {
      _id: string;
      url: string;
    };
  };
  aboutUsButton: {
    text: string;
    link: string;
  };
  solutionButton: {
    text: string;
    link: string;
  };
  letTalkButton: {
    text: string;
    link: string;
  };
};

type AppContextType = {
  mainPageData: MainPageData | null;
  aboutUsData: AboutUsData | null;
  solutionsData: SolutionsData | null;
  contactUsData: ContactUsData | null;
  footerData: FooterData | null;
  headerData: HeaderData | null;
  loading: boolean;
  legalDocumentData?: any;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [mainPageData, setMainPageData] = useState<MainPageData | null>(null);
  const [aboutUsData, setAboutUsData] = useState<AboutUsData | null>(null);
  const [solutionsData, setSolutionsData] = useState<SolutionsData | null>(
    null
  );
  const [contactUsData, setContactUsData] = useState<ContactUsData | null>(
    null
  );
  const [footerData, setFooterData] = useState<FooterData | null>(null);
  const [headerData, setHeaderData] = useState<HeaderData | null>(null);
  const [legalDocumentData, setLegalDocumentData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // Fetch all data with async/await
  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);

        // Fetch main page data
        const mainPagePromise = client.fetch(
          `*[_type == "mainPage"][0]{
            _id,
            _type,
            _createdAt,
            _updatedAt,
            pageTitle,
            pageDescription,
            
            // AI Powered Section - Complete data
            aiPowered[]->{
              _id,
              _type,
              title,
              subtitle,
              descriptions,
              animations[]{
                _key,
                name,
                "url": file.asset->url
              },
              order
            },
            
            // Hero Banner Section - Complete data
            heroBanner[]->{
              _id,
              _type,
              title,
              subtitle,
              description,
              primaryButton{
                text,
                link
              },
              secondaryButton{
                text,
                link
              }
            },
            
            // System Capability Section - Complete data
            systemCapability[]->{
              _id,
              _type,
              title,
              subtitle,
              description,
              primaryButton{
                text,
                link
              },
              order
            },
            
            // Feature Cards Section - Complete data
            featureCards[]->{
              _id,
              _type,
              title,
              description,
              icon {
                asset->{
                  _id,
                  url
                }
              },
              lottieAnimation {
                asset-> {
                  _id,
                  url
                }
              },
              order
            },
            
            // Process Build Section - Complete data
            processBuild[]->{
              _id,
              _type,
              title,
              subtitle,
              description,
              primaryButton{
                text,
                link
              },
              processSteps[]{
                _key,
                stepNumber,
                title,
                description,
                animations[]{
                  _key,
                  name,
                  "url": file.asset->url
                }
              },
              order
            },
            
            // What We Build Section - Complete data
            whatWeBuild[]->{
              _id,
              _type,
              title,
              subtitle,
              description,
              buildCategories[]->{
                _key,
                forGrid,
                x,
                y,
                degree,
                depth,
                borderColorRight,
                borderColorLeft,
                cardBG,
                content,
                icon {
                  asset->{
                    _id,
                    url
                  }
                },
                order
              },
              order
            },
            
            // Let's Build Section - Complete data
            letsBuild[]->{
              _id,
              _type,
              title,
              subtitle,
              order
            },
            
            // CTA Section - Complete data
            cta[]->{
              _id,
              _type,
              title,
              highlightedText,
              description,
              primaryButton{
                text,
                link
              },
              secondaryButton{
                text,
                link
                },
                backgroundColor,
                order
              },
              
              seoSettings{
                metaTitle,
                metaDescription,
                keywords,
                ogImage {
                  asset->{
                    _id,
                    url
                  }
                }
              },
              
              // Page Settings - Complete data
              pageSettings{
                isActive,
                lastModified
              }
            }`
        );

        // Fetch about us data
        const aboutUsPromise = client.fetch(
          `*[_type == "aboutUsPage"][0]{
            _id,
            pageTitle,
            pageSubTitle,
            pageDescription,
            pageAnimation {
              asset->{
                _id,
                url
              }
            },
            ourDifferenceTitle,
            ourDifference[]->{
              forGrid,
              x,
              y,
              degree,
              depth,
              borderColorRight,
              borderColorLeft,
              cardBG,
              content,
              icon {
                asset->{
                  _id,
                  url
                }
              },
              order
            },
            aboutUsProcessTitle,
            aboutUsProcess[]->{
              _id,
              title,
              description,
              icon {
                asset->{
                  _id,
                  url
                }
              }
            },
            engineeringLeverage[]->{
              _id,
              title,
              primaryButton{
                text,
                link
              },
              order,
              pageAnimation {
                asset->{
                  _id,
                  url
                }
              },
            }
          }`
        );

        // Fetch solutions data
        const solutionsPromise = client.fetch(
          `*[_type == "solutionsPage"][0]{
            _id,
            pageTitle,
            pageSubTitle,
            pageDescription,
            heroBanner[]->{
              forGrid,
              x,
              y,
              degree,
              depth,
              borderColorRight,
              borderColorLeft,
              cardBG,
              content,
              icon {
                asset->{
                  _id,
                  url
                }
              },
              order
            },
            readyTitle,
            primaryButton{
              text,
              link
            }
          }`
        );

        // Fetch contact us data
        const contactUsPromise = client.fetch(
          `*[_type == "contactUsPage"][0]{
            _id,
            pageTitle,
            pageSubTitle,
            pageDescription,
            emailText,
            email,
            bookingButton{
              text,
              link
            },
            submitButton{
              text,
              link
            },
            submitDescription
          }`
        );

        // Fetch footer data
        const footerPromise = client.fetch(
          `*[_type == "footer"][0]{
            _id,
            footerTitle,
            footerSubTitle,
            footerTaglines[],
            conversionButton{
              text,
              link
            },
            seeWorkButton{
              text,
              link
            },
            logo {
              asset->{
                _id,
                url
              }
            },
            facebookButton{
              text,
              link
            },
            instagramButton{
              text,
              link
            },
            linkedinButton{
              text,
              link
            },
            privacyPolicy{
              text,
              link
            },
            termOfUse{
              text,
              link
            }
          }`
        );

        // Fetch header data
        const headerPromise = client.fetch(
          `*[_type == "header"][0]{
            _id,
            logo {
              asset->{
                _id,
                url
              }
            },
            aboutUsButton{
              text,
              link
            },
            solutionButton{
              text,
              link
            },
            letTalkButton{
              text,
              link
            }
          }`
        );
        const getLegalDocumentPromise = client
        .fetch(
          `*[_type == "legalDocuments"][0]{
          _id,
            privacyPolicy,
            termConditions
          }`
        )

        // Wait for all promises to resolve
        const [
          mainPageData,
          aboutUsData,
          solutionsData,
          contactUsData,
          footerData,
          headerData,
          legalDocumentData
        ] = await Promise.all([
          mainPagePromise,
          aboutUsPromise,
          solutionsPromise,
          contactUsPromise,
          footerPromise,
          headerPromise,
          getLegalDocumentPromise
        ]);

        // console.log("✅ Sanity main page response:", mainPageData);
        // console.log("✅ Sanity about us response:", aboutUsData);
        // console.log("✅ Sanity solutions response:", solutionsData);
        // console.log("✅ Sanity contact us response:", contactUsData);
        // console.log("✅ Sanity footer response:", footerData);
        // console.log("✅ Sanity header response:", headerData);

        setMainPageData(mainPageData);
        setAboutUsData(aboutUsData);
        setSolutionsData(solutionsData);
        setContactUsData(contactUsData);
        setFooterData(footerData);
        setHeaderData(headerData);
        setLegalDocumentData(legalDocumentData)
        setLoading(false);
      } catch (error) {
        console.error('❌ Sanity fetch failed:', error);
        setLoading(false);
      }
    };

    fetchAllData();
  }, []);

  return (
    <AppContext.Provider
      value={{
        mainPageData,
        aboutUsData,
        solutionsData,
        contactUsData,
        footerData,
        headerData,
        legalDocumentData,
        loading,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useAppContext must be used within AppProvider');
  return ctx;
};
