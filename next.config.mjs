/** @type {import('next').NextConfig} */
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [ // এখানে 'remotePatterns' কী-টি মিসিং ছিল
      {
        protocol: "https", // Pixabay সাধারণত https ব্যবহার করে
        hostname: "cdn.pixabay.com",
      },
    ],
  },
};

export default nextConfig;

