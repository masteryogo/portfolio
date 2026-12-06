import React from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { LanguageProvider } from './context/LanguageContext';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { CvPage } from './pages/CvPage';
import { HomePage } from './pages/HomePage';
import { NotePage } from './pages/NotePage';

export const App: React.FC = () => {
  return (
    <LanguageProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/cases/:slug" element={<CaseStudyPage />} />
            <Route path="/notes/:slug" element={<NotePage />} />
            <Route path="/cv" element={<CvPage />} />
            <Route path="*" element={<CaseStudyPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
};
