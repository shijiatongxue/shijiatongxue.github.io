import { useEffect, useState } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';

import { LanguageProvider } from '../common/i18n';
import { ThemeProvider } from '../common/useTheme';
import CommandPalette from '../components/commandPalette';
import Footer from './footer';
import Header from './header';
import Main from './main';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function Layout() {
  const [commandOpen, setCommandOpen] = useState(false);

  return (
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Header onOpenCommand={() => setCommandOpen(true)} />
          <Main />
          <Footer />
          <CommandPalette open={commandOpen} onOpenChange={setCommandOpen} />
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  );
}
