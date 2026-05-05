export default function HomeView() {
  return (
    <div className = "home">
      {/* TODO: Replace with your own landing-page copy. Tell a first-time
          visitor what this app does and why they'd use it. */}
      <h1 className = "home-title">B o o k T r a c k</h1>
      <p className = "home-text">
        Welcome to your personal space to track, organize, and remember everything you read
      </p>
        
      <p className="home-text">
        Keep track of books you're <strong>reading</strong>, want to read, or have already <strong>finished</strong>.
      </p>
      <p className="home-text">
        Add details like the title, author, genre,
        rating, and even a short highlight so you
      </p>
      <p className="home-text">
        <strong>never forget what stood out</strong>.
      </p>

      <div className="book-gallery">
        <img src="https://images.unsplash.com/photo-1532012197267-da84d127e765" alt="book 1" />
        <img src="https://images.unsplash.com/photo-1541963463532-d68292c34b19" alt="book 2" />
        <img src="https://images.unsplash.com/photo-1531988042231-d39a9cc12a9a" alt="book 3" />
        <img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" alt="book 4" />
      </div>

      <p style={{ color: 'var(--muted)' }}>
        This is an assignment for IT431 course.
      </p>
    </div>
    
  );
}
