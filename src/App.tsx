import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { ScrollToTop } from './components/ScrollToTop';
import { siteConfig } from './data/siteConfig';
import { MainLayout } from './layouts/MainLayout';

const Home = lazy(() => import('./pages/Home'));
const Research = lazy(() => import('./pages/Research'));
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetails = lazy(() => import('./pages/ProjectDetails'));
const Experience = lazy(() => import('./pages/Experience'));
const Credentials = lazy(() => import('./pages/Credentials'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const NotFound = lazy(() => import('./pages/NotFound'));

function PageLoader() {
  return (
    <div className="editorial">
      <div className="wrap" style={{ paddingBlock: '48px' }}>
        <p className="mono">Loading...</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <MainLayout>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route
                path="/research"
                element={siteConfig.tabs.research ? <Research /> : <NotFound />}
              />
              <Route
                path="/projects"
                element={siteConfig.tabs.projects ? <Projects /> : <NotFound />}
              />
              <Route
                path="/projects/:slug"
                element={
                  siteConfig.tabs.projects ? <ProjectDetails /> : <NotFound />
                }
              />
              <Route
                path="/experience"
                element={
                  siteConfig.tabs.experience ? <Experience /> : <NotFound />
                }
              />
              <Route
                path="/credentials"
                element={
                  siteConfig.tabs.credentials ? <Credentials /> : <NotFound />
                }
              />
              <Route
                path="/about"
                element={siteConfig.tabs.about ? <About /> : <NotFound />}
              />
              <Route
                path="/contact"
                element={siteConfig.tabs.contact ? <Contact /> : <NotFound />}
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </MainLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}
