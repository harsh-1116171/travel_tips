// Filter posts by category
function filterPosts(category, event) {
  const allPosts = document.querySelectorAll('.blog-card');
  const categoryBtns = document.querySelectorAll('.category-btn');
  // Update active button
  categoryBtns.forEach(btn => {
    btn.classList.remove('category-active');
    btn.classList.add('bg-white', 'bg-opacity-20', 'text-white');
  });
  event.target.classList.add('category-active');
  event.target.classList.remove('bg-white', 'bg-opacity-20', 'text-white');
  // Show/hide posts
  allPosts.forEach(post => {
    if (category === 'all' || post.classList.contains(`category-${category}`)) {
      post.style.display = 'block';
      post.classList.add('fade-in');
    } else {
      post.style.display = 'none';
    }
  });
}
