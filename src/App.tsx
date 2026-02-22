import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import PostList from './components/PostList';
import PostDetail from './components/PostDetail';

function App() {
  const [selectedPostId, setSelectedPostId] = useState<string | null>(null);

  const handleSelectPost = (id: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSelectedPostId(id);
  };

  const handleBack = () => {
    setSelectedPostId(null);
  };

  return (
    <>
      <Header />
      <main className="main-layout fade-in" key={selectedPostId ?? 'list'}>
        {selectedPostId ? (
          <PostDetail id={selectedPostId} onBack={handleBack} />
        ) : (
          <PostList onSelectPost={handleSelectPost} />
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
