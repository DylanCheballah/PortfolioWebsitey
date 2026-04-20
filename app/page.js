import Nav            from '@/components/Nav';
import GrainOverlay   from '@/components/GrainOverlay';
import ScrollProgress from '@/components/ScrollProgress';
import PortfolioPage  from '@/components/PortfolioPage';

export default function Page() {
  return (
    <>
      <GrainOverlay />
      <ScrollProgress />
      <Nav />
      <main>
        <PortfolioPage />
      </main>
    </>
  );
}
