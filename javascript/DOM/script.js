const name = prompt("What is your name?");

const message = 'Hello' + 'World' + name;

const show = document.createElement('p')
show.innerHTML = message

document.body.append(show)



