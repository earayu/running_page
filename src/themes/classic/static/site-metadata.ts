interface ISiteMetadataResult {
  siteTitle: string;
  siteUrl: string;
  description: string;
  logo: string;
  navLinks: {
    name: string;
    url: string;
  }[];
}

const getBasePath = () => {
  const baseUrl = import.meta.env.BASE_URL;
  return baseUrl === '/' ? '' : baseUrl;
};

const data: ISiteMetadataResult = {
  siteTitle: 'earayu Running',
  siteUrl: 'https://earayu.github.io/running_page',
  logo: 'https://avatars.githubusercontent.com/u/13747699?v=4',
  description: 'earayu personal running page',
  navLinks: [
    {
      name: 'Summary',
      url: `${getBasePath()}/summary`,
    },
    {
      name: 'Blog',
      url: 'https://earayu.github.io/about',
    },
    {
      name: 'GitHub',
      url: 'https://github.com/earayu/running_page',
    },
  ],
};

export default data;
