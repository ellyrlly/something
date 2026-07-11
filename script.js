const img = document.getElementById('myImage');

// Asset assignments
const img1 = 'cakelit.gif';
const img2 = 'cakeblown.gif';
const img3 = 'preview.png';

const btn1 = document.getElementById('swapBtn1');
const btn2 = document.getElementById('swapBtn2');
const overlayContainer = document.getElementById('overlayContainer');

// Audio Element Selectors
const bgMusic = document.getElementById('bgMusic');
const blowSound = document.getElementById('blowSound');
const paperSound = document.getElementById('paperSound');

// Set volume levels (0.0 to 1.0)
bgMusic.volume = 0.4;    // Background music stays soft
blowSound.volume = 0.8;  // Sound effects a bit louder
paperSound.volume = 0.8;

// --- BUTTON 1 CLICK LOGIC ---
btn1.addEventListener('click', () => {
  // 1. Play background music (safely authorized by user action)
  bgMusic.play().catch(error => console.log("Audio playback waiting for interaction setup"));
  
  // 2. Play the candle blowing sound effect
  blowSound.play();

  // 3. Instantly swap to cakeblown.gif and toggle buttons
  img.src = img2;
  btn1.classList.add('hidden');
  btn2.classList.remove('hidden');

  // 4. Start fading out cakeblown.gif at 0.5 seconds
  setTimeout(() => {
    img.classList.add('faded');
  }, 500);

  // 5. At exactly 1.0 second, switch to preview.png and fade back in
  setTimeout(() => {
    img.src = img3;
    img.classList.remove('faded');
  }, 1000);
});

// --- BUTTON 2 CLICK LOGIC ---
btn2.addEventListener('click', () => {
  // Play paper opening sound effect
  paperSound.play();

  // Reveal the letter overlay
  overlayContainer.classList.remove('hidden');
});

// Click anywhere on the overlay screen to close the letter
overlayContainer.addEventListener('click', () => {
  overlayContainer.classList.add('hidden');
});
