import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link as RouterLink, useLocation } from 'react-router-dom';
import { Box } from '@chakra-ui/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Loader from './components/Loader';
import AnimatedBackground from './components/AnimatedBackground';
import AnimatedCursor from './components/AnimatedCursor';
import CommandPalette from './components/CommandPalette';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Testimonials from './pages/Testimonials';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import CodeSnippets from './pages/CodeSnippets';
import { AnimatePresence, motion } from 'framer-motion';
import { Helmet } from 'react-helmet';

function AnimatedRoutes({ accent, setAccent }) {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -30 }}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
        style={{ minHeight: '100vh' }}
      >
        <Routes location={location}>
          <Route path="/" element={<Home accent={accent} />} />
          <Route path="/about" element={<About setAccent={setAccent} />} />
          <Route path="/skills" element={<Skills accent={accent} />} />
          <Route path="/projects" element={<Projects accent={accent} />} />
          <Route path="/services" element={<Services accent={accent} />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/testimonials" element={<Testimonials accent={accent} />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/snippets" element={<CodeSnippets />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const [loading, setLoading] = useState(true);
  const [accent, setAccent] = useState('purple');
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) return <Loader />;

  return (
    <>
      <Helmet>
        <title>Pranav Birhade | Web Developer Portfolio</title>
        <meta name="description" content="Portfolio of Pranav Birhade - Modern, performant, and beautiful web applications using React, Chakra UI, and the latest web technologies." />
        <meta property="og:title" content="Pranav Birhade | Web Developer Portfolio" />
        <meta property="og:description" content="Portfolio of Pranav Birhade - Modern, performant, and beautiful web applications using React, Chakra UI, and the latest web technologies." />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourdomain.com/" />
        <meta property="og:image" content="/profile.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Pranav Birhade | Web Developer Portfolio" />
        <meta name="twitter:description" content="Portfolio of Pranav Birhade - Modern, performant, and beautiful web applications using React, Chakra UI, and the latest web technologies." />
        <meta name="twitter:image" content="/profile.jpg" />
      </Helmet>
      <Box minH="100vh" bgGradient="linear(to-b, gray.900, gray.800)" color="white" transition="background 0.3s" position="relative">
        <AnimatedBackground />
        <AnimatedCursor accent={accent} />
        <Router>
          <CommandPalette />
          <Navbar />
          <AnimatedRoutes accent={accent} setAccent={setAccent} />
          <Footer />
        </Router>
      </Box>
    </>
  );
}

export default App;
