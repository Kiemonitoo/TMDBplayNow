(function() {
  const path = window.location.pathname;
  const movieId = path.split("/movie/")[1];
  if (!movieId) return;

  const iframe = document.createElement("iframe");
  iframe.src = `https://www.vidking.net/embed/movie/${movieId}`;
  iframe.width = "100%";
  iframe.height = "600";
  iframe.style.marginTop = "20px";
  iframe.style.border = "none";
  iframe.allowFullscreen = true;

  // czekaj aż sekcja się pojawi
  function waitForHeader() {
    const target = document.querySelector("section#original_header.images.inner");
    if (target) {
      target.appendChild(iframe);
    } else {
      // próbuj co pół sekundy aż się załaduje (bo TMDB często ładuje AJAX-em)
      setTimeout(waitForHeader, 500);
    }
  }

  waitForHeader();
})();
