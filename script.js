'use strict';

let player1 = document.querySelector('.player1');
let player2 = document.querySelector('.player2');

// left-container right-container
let left_container = document.querySelector('.left-container');
let right_container = document.querySelector('.right-container');

//  player1-score score player2-score
let player1_score = document.querySelector('.player1-score');
let player2_score = document.querySelector('.player2-score');

// bank-score player1-bank-score player2-bank-score
let player1_bank_score = document.querySelector('.player1-bank-score');
let player2_bank_score = document.querySelector('.player2-bank-score');

// dice
let dice = document.querySelector('.dice');

// new-game
let new_game = document.querySelector('.new-game');

// roll-dice
let roll_dice = document.querySelector('.roll-dice');

// hold
let hold = document.querySelector('.hold');

//scores
let current_score1 = 0;
let current_score2 = 0;
let score1 = 0;
let score2 = 0;
let turn = 1;
let game = 0;

const switch_fun = function (t) {
  turn = t;
  if (t === 1) {
    left_container.classList.add('show');
    right_container.classList.remove('show');
  } else {
    left_container.classList.remove('show');
    right_container.classList.add('show');
  }
};

const reset = function () {
  player1.textContent = 'Player 1';
  player2.textContent = 'Player 2';
  player1_score.textContent = 0;
  player1_bank_score.textContent = 0;
  player2_score.textContent = 0;
  player2_bank_score.textContent = 0;
  current_score1 = 0;
  current_score2 = 0;
  score1 = 0;
  score2 = 0;
  game = 0;
  switch_fun(1);
};

reset();

const roll = function () {
  if (!game) {
    let value = Math.trunc(Math.random() * 6) + 1;
    console.log(value);
    dice.src = `dice-${value}.png`;
    if (turn === 1) {
      if (value === 1) {
        current_score1 = 0;
        switch_fun(2);
      } else {
        current_score1 += value;
      }
      player1_bank_score.textContent = current_score1;
    } else {
      if (value === 1) {
        current_score2 = 0;
        switch_fun(1);
      } else {
        current_score2 += value;
      }
      player2_bank_score.textContent = current_score2;
    }
  }
};

const bank = function () {
  if (!game) {
    if (turn === 1) {
      score1 += current_score1;
      switch_fun(2);
      player1_score.textContent = score1;
      if (score1 >= 100) {
        player1.textContent = 'Player 1 Win!';
        game = 1;
      }
    } else {
      score2 += current_score2;
      switch_fun(1);
      player2_score.textContent = score2;
      if (score2 >= 100) {
        player2.textContent = 'Player 2 Win!';
        game = 1;
      }
    }
    current_score1 = 0;
    current_score2 = 0;
    player1_bank_score.textContent = 0;
    player2_bank_score.textContent = 0;
  }
};

new_game.addEventListener('click', reset);
roll_dice.addEventListener('click', roll);
hold.addEventListener('click', bank);
