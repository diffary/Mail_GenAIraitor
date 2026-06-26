import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // CTA на лендинге ведут на /signup — каноническая страница регистрации /register.
      { source: "/signup", destination: "/register", permanent: false },
    ];
  },
};

export default nextConfig;
