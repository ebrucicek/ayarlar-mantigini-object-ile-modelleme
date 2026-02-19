let theme = prompt("Tema Dark/Light olsun.");
let notification = confirm("Bildirimlerim açık/kapalı olsun.");
let language = prompt("Dil seçeneği...");


let settings = {
  tema: theme,
  bildirim: notification,
  dil: language
};
console.log(settings);