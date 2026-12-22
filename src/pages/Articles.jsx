import { Link, useParams } from 'react-router';
import { useCatalog } from '../hooks/useCatalog';

export function Articles() {
  const { data, loading, error } = useCatalog('/articles');
  return <div className="container page">
    <div className="page-heading"><span className="eyebrow">TECHORION JOURNAL</span><h1>Articles</h1></div>
    {loading ? <p className="notice">Loading articles…</p> : error ? <p className="notice">{error}</p>
      : !data?.length ? <p className="notice">No articles have been published yet.</p>
      : <div className="article-grid">{data.map(article => <article className="article-card" key={article.slug}><h2><Link to={'/articles/' + article.slug}>{article.title}</Link></h2><p>{article.summary}</p><Link className="text-link" to={'/articles/' + article.slug}>Read article →</Link></article>)}</div>}
  </div>;
}
export function ArticleDetail() {
  const { slug } = useParams();
  const { data, loading, error } = useCatalog('/articles/' + encodeURIComponent(slug));
  return <div className="container page">
    {loading ? <p className="notice">Loading article…</p> : error || !data ? <p className="notice">{error || 'Article not found.'}</p>
      : <article className="article-body"><span className="eyebrow">TECHORION</span><h1>{data.title}</h1><p>{data.summary}</p><div>{data.body}</div></article>}
  </div>;
}
