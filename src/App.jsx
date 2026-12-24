// App.js
import { useEffect, useRef } from "react";
import { BrowserRouter, useLocation } from 'react-router-dom';
import AppRoutes from './routes/index';
import { AuthProvider } from './context/AuthContext';
import { ErrorProvider } from './context/ErrorContext';
import { ThemeProvider } from './context/ThemeContext';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    const preserveList = ["/dashboard", "/notifications", "/"];

    // Save scroll live, so we always have the latest position
    const save = () => {
      if (preserveList.includes(pathname)) return sessionStorage.setItem(`scroll-${pathname}`, String(window.scrollY));
      else if (pathname === "/transactions") return null;
      else return null;
    }

    window.addEventListener("scroll", save);
    return () => window.removeEventListener("scroll", save);
  }, [pathname]);

  useEffect(() => {
    // Pages where we WANT to restore
    const preserveList = ["/transactions", "/dashboard", "/notifications", "/"];

    if (!preserveList.includes(pathname)) {
      window.scrollTo(0, 0);
      return;
    }

    const saved = Number(sessionStorage.getItem(`scroll-${pathname}`) || 0);
    if (!saved) return;

    // Retry: the list might not be loaded yet
    let attempts = 0;
    const timer = setInterval(() => {
      attempts++;
      window.scrollTo(0, saved);

      // Stop when we actually got there, or after ~1s
      if (window.scrollY === saved || attempts > 20) {
        clearInterval(timer);
      }
    }, 50);

    return () => clearInterval(timer);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <ThemeProvider>
        <AuthProvider>
          <ErrorProvider>
            <AppRoutes />
          </ErrorProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}

export default App;
