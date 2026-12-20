/* Header logo: on hover it makes the same move as the big gear on the home page, once.
   The orange teeth turn while the ring's opening stays in place, and the blue gear turns the other way.
   UNIMO and (R) never move. The move always finishes, even if the mouse leaves early. */
(() => {
  const MOVE_MS = 900;    // time for the move: smaller = faster
  const RING_TURN = 135;  // degrees, in steps of 45 (one tooth) so it stops looking exactly like the logo
  const GEAR_TURN = -180; // same for the blue gear; 0 keeps it still

  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const turn = (layer, degrees) => layer.animate(
    [{ transform: 'rotate(0deg)' }, { transform: `rotate(${degrees}deg)` }],
    { duration: MOVE_MS, easing: 'cubic-bezier(.35,0,.2,1)' }
  );

  document.querySelectorAll('.logo-spin').forEach(logo => {
    const ring = logo.querySelector('.logo-ring'), gear = logo.querySelector('.logo-gear');
    let move = null;
    (logo.closest('a') || logo).addEventListener('mouseenter', () => {
      if (reduce.matches || (move && move.playState === 'running')) return;
      move = turn(ring, RING_TURN);
      turn(gear, GEAR_TURN);
    });
  });
})();
