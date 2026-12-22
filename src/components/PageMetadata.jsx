import { useLocation } from 'react-router';

export default function PageMetadata({ title, description, structuredData }) {
  const location = useLocation();
  const canonical = window.location.origin + location.pathname;
  return <>
    <title>{title} | Techorion</title>
    <meta name="description" content={description} />
    <meta property="og:title" content={title + ' | Techorion'} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <link rel="canonical" href={canonical} />
    {structuredData && <script type="application/ld+json">{JSON.stringify(structuredData)}</script>}
  </>;
}
