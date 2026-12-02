import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero.jsx';

export default function NotFoundPage() {
  return (
    <PageHero eyebrow="Error 404" title="This page doesn't exist." text="The page you're looking for may have moved. Head back home and keep exploring.">
      <Link to="/" className="btn-primary mt-8">Back to Home</Link>
    </PageHero>
  );
}
