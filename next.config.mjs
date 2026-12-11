/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        has: [{ type: "header", key: "user-agent", value: "(curl|Wget)/.*" }],
        destination:
          "https://raw.githubusercontent.com/adambraimbridge/dotfiles/master/aptdate-install.sh",
        permanent: false,
      },
      {
        source: "/aptdate",
        destination:
          "https://raw.githubusercontent.com/adambraimbridge/dotfiles/master/aptdate-install.sh",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
