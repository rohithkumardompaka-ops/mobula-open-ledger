import React from 'react';
import { Helmet } from 'react-helmet-async';

interface SEOProps {
  title: string;
  description: string;
  url?: string;
}

const SEO: React.FC<SEOProps> = ({ title, description, url = 'https://mobula.org' }) => (
  <Helmet>
    <title>{title} | Mobula Open Ledger</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={`${title} | Mobula`} />
    <meta property="og:description" content={description} />
    <meta property="og:type" content="website" />
    <meta property="og:url" content={url} />
    <meta name="twitter:card" content="summary_large_image" />
  </Helmet>
);

export default SEO;
