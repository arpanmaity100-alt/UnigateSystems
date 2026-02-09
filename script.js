// Select the logo image once
const logoImg = document.querySelector('.logo img');

/**
 * Change logo color
 * @param {string} color - Hex (#ff0000) or color name (red)
 */
function changeLogoColor(color){
  logoImg.style.filter = `drop-shadow(0 0 0 ${color}) saturate(300%)`;
}

/**
 * Reset logo to original color
 */
function resetLogoColor(){
  logoImg.style.filter = 'none';
}
