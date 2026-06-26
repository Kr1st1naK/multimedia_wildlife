(function () {
    "use strict";
  
    const video     = document.getElementById("wildlifeVideo");
    const toggleBtn = document.getElementById("toggleBtn");
    const btnIcon   = toggleBtn.querySelector(".btn-icon");
    const btnText   = toggleBtn.querySelector(".btn-text");
  
    /**
     * Update the button label and aria-pressed to reflect
     * the current video state.
     */
    function syncButtonState() {
      const isHidden  = video.classList.contains("is-hidden");
      const isPlaying = !video.paused && !video.ended;
  
      if (isHidden) {
        // Video is hidden — button offers to play
        btnIcon.textContent    = "▶";
        btnText.textContent    = "Play Video";
        toggleBtn.setAttribute("aria-pressed", "false");
      } else if (isPlaying) {
        // Video is visible and playing — button offers to hide
        btnIcon.textContent    = "⏹";
        btnText.textContent    = "Hide Video";
        toggleBtn.setAttribute("aria-pressed", "true");
      } else {
        // Video is visible but paused — button offers to play
        btnIcon.textContent    = "▶";
        btnText.textContent    = "Play Video";
        toggleBtn.setAttribute("aria-pressed", "false");
      }
    }
  
    /**
     * Main toggle handler.
     *
     * Behaviour matrix:
     *   - Video hidden               → show + play
     *   - Video visible, playing     → pause + hide
     *   - Video visible, not playing → play
     */
    function handleToggle() {
      const isHidden  = video.classList.contains("is-hidden");
      const isPlaying = !video.paused && !video.ended;
  
      if (isHidden) {
        // Reveal and play
        video.classList.remove("is-hidden");
        video.play().catch(function (err) {
          // Autoplay may be blocked by the browser; the user can press
          // the native controls instead. We still show the video.
          console.warn("Autoplay blocked:", err);
        });
      } else if (isPlaying) {
        // Pause and hide
        video.pause();
        video.classList.add("is-hidden");
      } else {
        // Already visible but paused — just play
        video.play().catch(function (err) {
          console.warn("Playback error:", err);
        });
      }
  
      syncButtonState();
    }
  
    // Keep button in sync when the video ends naturally
    video.addEventListener("ended",  syncButtonState);
    video.addEventListener("pause",  syncButtonState);
    video.addEventListener("play",   syncButtonState);
  
    // Wire up the toggle button
    toggleBtn.addEventListener("click", handleToggle);
  
    // Keyboard accessibility: also respond to Space / Enter
    // (buttons already do this natively, but this makes intent explicit)
    toggleBtn.addEventListener("keydown", function (e) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        handleToggle();
      }
    });
  
    // Initial state sync
    syncButtonState();
  })();