import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/cv/Shadhujan_CV_2026_Apr.pdf",
        destination: "/cv/Shadhujan_Jeyachandran_CV.pdf",
        permanent: false,
      },
      {
        source: "/cv/Shadhujan_CV_2026_Apr_v2.docx",
        destination: "/cv/Shadhujan_Jeyachandran_CV.pdf",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
