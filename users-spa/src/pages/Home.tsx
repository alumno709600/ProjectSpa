function Home() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Users SPA</h1>
      <p>This is a Single Page Application built with React and React Router.</p>
      <p>Navigate to the Users page to see all users from the API.</p>
      <ul>
        <li>Uses React Router v7 for navigation</li>
        <li>Consumes a Python REST API</li>
        <li>Implements services and custom hooks</li>
        <li>Features authentication and protected routes</li>
      </ul>
    </div>
  );
}

export default Home;
