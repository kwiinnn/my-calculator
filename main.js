function generateButtons (){
  const buttonEl = document.querySelector('.buttons');
  let buttonsHTML = '';

  for (let i = 1; i <= 9; i++) {
    buttonsHTML += `<button class="buttonNum" id="button${i}">${i}</button>`
  }
  buttonEl.innerHTML = buttonsHTML;

  console.log(buttonsHTML)
}

generateButtons();