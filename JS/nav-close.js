// Close the mobile menu after a link is tapped
document.querySelectorAll('#toggler-link .nav-link').forEach(link =>
  link.addEventListener('click', () => {
    if (document.querySelector('#toggler-link').classList.contains('show'))
      document.querySelector('.navbar-toggler').click();
  }));
