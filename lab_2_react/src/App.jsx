import { useEffect, useState } from 'react';
import Header from './components/Header';
import Contacts from './components/Contacts';
import Experience from './components/Experience';
import Education from './components/Education';
import Reviews from './components/Reviews';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

// 07:00–21:00 — світла тема, в інший час — темна
function getThemeByTime() {
  const hour = new Date().getHours();
  return hour >= 7 && hour < 21 ? 'light' : 'dark';
}

function App() {
  const [theme, setTheme] = useState(getThemeByTime);

  // автоматичний вибір теми при першому завантаженні
  useEffect(() => {
    setTheme(getThemeByTime());
  }, []);

  // застосування CSS-класу до <body>
  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'));

  return (
    <div className="min-h-screen bg-slate-200 px-3 py-4 text-ink sm:px-4 sm:py-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main className="grid items-start gap-6 md:grid-cols-[280px_1fr]">
          <Contacts />
          <Experience />
          <Education />
          <div className="rounded-md bg-white p-6 shadow md:col-start-2">
            <Reviews />
          </div>
        </main>

        <Footer />
      </div>
      <ContactForm />
    </div>
  );
}

export default App;
