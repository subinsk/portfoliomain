import React from 'react';
import NextHead from 'next/head';
import { useRouter } from 'next/router';

interface HeadProps {
  title?: string;
  description?: string;
  image?: string;
}

const defaultTitle = 'Subin S K';
const defaultDescription =
  'Subin S K is a software engineer who specializes in building exceptional digital experiences.';
const siteUrl = 'https://subinsk.com';
const twitterUsername = '@subinsk';

const Head: React.FC<HeadProps> = ({ title, description, image }) => {
  const router = useRouter();

  const seo = {
    title: title ? `${title} | ${defaultTitle}` : defaultTitle,
    description: description || defaultDescription,
    image: `${siteUrl}${image || '/og.png'}`,
    url: `${siteUrl}${router.asPath}`,
  };

  return (
    <NextHead>
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="image" content={seo.image} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:type" content="website" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:creator" content={twitterUsername} />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
    </NextHead>
  );
};

export default Head;
