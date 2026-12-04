import {checkboxes} from './data/checkboxesArray.js';


// checkboxes rendering:
checkboxes.forEach((checkbox) => {
    let template = `
    <label>
        <input type="checkbox" id="${checkbox.name}" name="${checkbox.name}" value="${checkbox.value}">
        ${checkbox.text}
    </label>
    `
    document.querySelector('.checkboxes-container').innerHTML += template;
});

// checkbox tick checking:
let apples, bakingPowder, bananas, butter, cocoaPowder, eggs, flour, grapes, honey, milk, oil, peanutButter, sugar;
const applesElement = document.querySelector('#apples');
const bakingPowderElement = document.querySelector('#baking-powder');
const bananasElement = document.querySelector('#bananas');
const butterElement = document.querySelector('#butter');
const cocoaPowderElement = document.querySelector('#cocoa-powder');
const eggsElement = document.querySelector('#eggs');
const flourElement = document.querySelector('#flour');
const grapesElement = document.querySelector('#grapes');
const honeyElement = document.querySelector('#honey');
const milkElement = document.querySelector('#milk');
const oilElement = document.querySelector('#oil');
const peanutButterElement = document.querySelector('#peanut-butter');
const sugarElement = document.querySelector('#sugar');

applesElement.addEventListener('click', () => {
    if (applesElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

bakingPowderElement.addEventListener('click', () => {
    if (bakingPowderElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

bananasElement.addEventListener('click', () => {
    if (bananasElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

butterElement.addEventListener('click', () => {
    if (butterElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

cocoaPowderElement.addEventListener('click', () => {
    if (cocoaPowderElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

eggsElement.addEventListener('click', () => {
    if (eggsElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

flourElement.addEventListener('click', () => {
    if (flourElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

grapesElement.addEventListener('click', () => {
    if (grapesElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

honeyElement.addEventListener('click', () => {
    if (honeyElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

milkElement.addEventListener('click', () => {
    if (milkElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

oilElement.addEventListener('click', () => {
    if (oilElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

peanutButterElement.addEventListener('click', () => {
    if (peanutButterElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

sugarElement.addEventListener('click', () => {
    if (sugarElement.checked) {
        console.log('checked!');
    } else {
        console.log('not checked..');
    }
})

