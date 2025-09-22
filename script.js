const btn = document.getElementById('show-more-btn');
    const moreProjects = document.querySelector('.more-projects');

    btn.addEventListener('click', () => {
      if (moreProjects.style.display === "none") {
        moreProjects.style.display = "block";
        btn.textContent = "Show Less";
      } else {
        moreProjects.style.display = "none";
        btn.textContent = "More Projects";
      }
    });