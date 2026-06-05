import { Link } from 'react-router-dom';
import { PageWrapper } from '@/components/layout/PageWrapper';
import { Button } from '@/components/ui/Button';
import { FiArrowLeft } from 'react-icons/fi';

const NotFound = () => (
  <PageWrapper>
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center gap-6">
      <h1 className="font-display text-7xl md:text-9xl tracking-tight">404</h1>
      <p className="text-text-secondary max-w-md">
        The page you're looking for drifted off into the void. Let's get you back.
      </p>
      <Link to="/">
        <Button variant="glass" leftIcon={<FiArrowLeft size={14} />}>
          Back to home
        </Button>
      </Link>
    </div>
  </PageWrapper>
);

export default NotFound;
