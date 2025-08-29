document.addEventListener("DOMContentLoaded", function () {
  const timer = document.getElementById("countdown-timer");
  if (!timer) return;

  const endDateStr = timer.dataset.saleEnd;
  const endDate = new Date(endDateStr).getTime();
  if (isNaN(endDate)) {
    timer.textContent = "Sale date unavailable";
    return;
  }

  function updateCountdown() {
    const now = Date.now();
    const distance = endDate - now;

    if (distance <= 0) {
      timer.textContent = "Sale Ended";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor(
      (distance % (1000 * 60 * 60)) / (1000 * 60)
    );
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    timer.innerHTML = `
      <div class="countdown-box" aria-label="Time left for sale">
        <span>${days}d</span> :
        <span>${hours}h</span> :
        <span>${minutes}m</span> :
        <span>${seconds}s</span>
      </div>
    `;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
});
