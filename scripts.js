import { aircrafts } from './aircrafts.js';
console.log(aircrafts);

const cards = document.querySelector('#cards');

aircrafts.forEach(aircrafts =>{
  const theCard = document.createElement('div')
  theCard.className ="card1"

  const theimg = document.createElement('img')
theimg.src = aircrafts.image

const thetitle = document.createElement('h2')
thetitle.innerText = aircrafts.name

const thesize = document.createElement('div')
thesize.innerText = aircrafts.size
thesize.className = "mysize"

const thedesc = document.createElement('p')
thedesc.innerText = aircrafts.description
thedesc.className = "mydesc"
const thecost= document.createElement('div')
thecost.innerHTML =`<strong>Cost:</strong>${aircrafts.cost}`
thecost.className = "mycost"

const thebuttons = document.createElement('div')
thebuttons.innerHTML = '<a href="#" class="btn1">Learn More</a> <a href="#" class="btn2">Book Now</a>'
thebuttons.className = "mybuttons"

theCard.appendChild(theimg)
theCard.appendChild(thetitle)
theCard.appendChild(thesize)
theCard.appendChild(thedesc)
theCard.appendChild(thecost)
theCard.appendChild(thebuttons)
cards.appendChild(theCard)



})