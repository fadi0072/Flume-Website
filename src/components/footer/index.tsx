import { useAppContext } from "@/context/AppContext";
import Socials from "@/utils/enums/socials";
import Link from "next/link";

const WebFooter: React.FC = () => {
  const { footerData, loading } = useAppContext();

  const fallbackData = {
    logo: {
      asset: {
        url: "./logo.svg",
      },
    },
    facebookButton: {
      text: "Facebook",
      link: "#",
    },
    instagramButton: {
      text: "Instagram",
      link: "#",
    },
    linkedinButton: {
      text: "LinkedIn",
      link: "#",
    },
    privacyPolicy: {
      text: "Privacy Policy",
      link: "/privacy-policy",
    },
    termOfUse: {
      text: "Term of Use",
      link: "/terms-and-conditions",
    },
  };

  // Use Sanity data or fallback
  const data = footerData || fallbackData;

  if (loading) {
    return (
      <footer className="relative mt-[-5px] z-150 bg-[#0B0E13]">
        <div className="container mx-auto px-4 pb-6 z-10 relative">
          <div className="flex w-full items-center justify-center">
            <div className="text-white">Loading footer...</div>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="relative mt-[-5px] z-150 bg-[#0B0E13]">
      <div className="container mx-auto px-4 pb-6 z-10 relative">
        <div className="flex w-full items-center justify-center gap-5 md:gap-0 md:justify-between flex-wrap">
          <div className="logo">
            <Link href="/">
              <img
                src={data.logo?.asset?.url || "./logo.svg"}
                alt="Company Logo"
                className="h-8 w-auto md:h-10" // Added responsive sizing
                onError={(e) => {
                  // Fallback if image fails to load
                  e.currentTarget.src = "./logo.svg";
                }}
              />
            </Link>
          </div>
          <div className="flex flex-col items-center md:items-end space-y-4">
            <div className="flex space-x-3">
              {/* Facebook Button */}
              <div
                className="p-[1px] rounded-[100px] inline-flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(90deg, #0B0E13 0%, #59729B 100%)",
                }}
              >
                <div className="px-3 py-2 rounded-[100px] inline-flex items-center gap-4 bg-[#1E2634]">
                  <a
                    href={Socials.FACEBOOK}
                    target="_blank"
                    className="text-white text-sm font-normal leading-snug text-center"
                  >
                    {data.facebookButton?.text || "Facebook"}
                  </a>
                </div>
              </div>

              {/* Instagram Button */}
              <div
                className="p-[1px] rounded-[100px] inline-flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(90deg, #0B0E13 0%, #59729B 100%)",
                }}
              >
                <div className="px-3 py-2 rounded-[100px] inline-flex items-center gap-4 bg-[#1E2634]">
                  <a
                    href={Socials.INSTAGRAM}
                    target="_blank"
                    className="text-white text-sm font-normal leading-snug text-center"
                  >
                    {data.instagramButton?.text || "Instagram"}
                  </a>
                </div>
              </div>

              {/* LinkedIn Button */}
              <div
                className="p-[1px] rounded-[100px] inline-flex items-center justify-center"
                style={{
                  background:
                    "linear-gradient(90deg, #0B0E13 0%, #59729B 100%)",
                }}
              >
                <div className="px-3 py-2 rounded-[100px] inline-flex items-center gap-4 bg-[#1E2634]">
                  <a
                    href={Socials.LINKEDIN}
                    target="_blank"
                    className="text-white text-sm font-normal leading-snug text-center"
                  >
                    {data.linkedinButton?.text || "LinkedIn"}
                  </a>
                </div>
              </div>
            </div>
            <div className="flex space-x-6 text-[#59729B] text-[16px]">
              <Link
                href={"privacy-policy"}
                className="hover:underline"
              >
                {data.privacyPolicy?.text || "Privacy Policy"}
              </Link>
              <Link
                href={"/terms-and-conditions"}
                className="hover:underline"
              >
                {data.termOfUse?.text || "Term of Use"}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default WebFooter;
