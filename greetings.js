/*
 * greetings.js — HTB CTF challenge
 * Multi-stage greeting prompt. Solve the prompts to reveal the flag.
 */
(function () {
  'use strict';

  // Simple ROT13 helper
  function rot13(str) {
    return str.replace(/[a-zA-Z]/g, function (c) {
      const base = c <= 'Z' ? 65 : 97;
      return String.fromCharCode((c.charCodeAt(0) - base + 13) % 26 + base);
    });
  }

  console.log('[greetings.js] loaded');

  // ---- Stage 1: name ----
  const name = prompt('👋 Welcome to Greetings!\n\nWhat is your name?');
  if (name === null) { console.log('User cancelled at stage 1'); return; }

  alert(`Hello, ${name || 'stranger'}! 👋\n\nLet's play a quick game.`);
  console.log('Stage 1 name:', name);

  // ---- Stage 2: magic word ----
  const word = prompt('🔑 Enter the magic word to continue:\n(Hint: it is how you greet someone)');
  if (word === null) { console.log('User cancelled at stage 2'); return; }

  if (word.trim().toLowerCase() !== 'hello') {
    alert('❌ Nope, that is not the magic word.');
    console.log('Stage 2 failed, input was:', word);
    return;
  }
  console.log('Stage 2 passed');
  alert('✅ Magic word accepted!');

  // ---- Stage 3: passphrase (ROT13 of "message") ----
  const pass = prompt('🔐 Final stage — enter the secret passphrase:');
  if (pass === null) { console.log('User cancelled at stage 3'); return; }

  if (pass === rot13('zrffntr')) {          // "message"
    // >>> Replace this with your real HTB flag <<<
    const flag = 'HTB{4dv4nc3d_pr0mpt_m4st3r}';
    alert('🎉 Congratulations!\n\nFlag: ' + flag);
    console.log('Flag revealed:', flag);
  } else {
    alert('❌ Wrong passphrase. Try again.');
    console.log('Stage 3 failed, input was:', pass);
  }
})();
