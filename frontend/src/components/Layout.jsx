import Header from './Header';

const Layout = ({ children }) => {
  return (
    <div className="app-layout">
      <Header />
      <main className="container main-content">
        {children}
      </main>
      <style>{`
        .app-layout {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        
        .main-content {
          flex: 1;
          padding-top: var(--spacing-xl);
          padding-bottom: var(--spacing-xl);
        }
      `}</style>
    </div>
  );
};

export default Layout;
