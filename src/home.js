import React from 'react';

const Home = () => {
  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Welcome to Home Page</h1>
      </header>
      {/* <main style={styles.main}>
        <p>This is the home page of my awesome website built with React!</p>
      </main> */}
    </div>
  );
};

const styles = {
  container: {
    textAlign: 'center',
  },
  header: {
    backgroundColor: 'rgb(247 247 247)',
    minHeight: '79vh',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '30px',
    color: 'white',
  },
  main: {
    padding: '20px',
  },
};

export default Home;
