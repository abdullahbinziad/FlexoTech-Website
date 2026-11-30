// Old service URLs from before the service pages were reorganised.
const movedServices = {
  'web-design-development': '/services/website-development/',
  'ui-ux-design': '/services/website-development/',
  'product-design-development': '/services/custom-software-development/',
  'software-development-outsourcing': '/hire/',
};

const nextConfig = {
  trailingSlash: true,
  async redirects() {
    return Object.entries(movedServices).flatMap(([slug, destination]) => [
      { source: '/services/' + slug + '/', destination, permanent: true },
      { source: '/bn/services/' + slug + '/', destination: '/bn' + destination, permanent: true },
    ]);
  },
};

export default nextConfig;
