const gmailInput = document.querySelector('#gmail_input');
const gmailButton = document.querySelector('#gmail_button');
const gmailResult = document.querySelector('#gmail_result');

// const parentBlock = document.querySelector('.parent_block');
// const childBlock = document.querySelector('.child_block');



// 1 домашка
// const regExp = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

// gmailButton.addEventListener('click', () => {
//     if (regExp.test(gmailInput.value)) {
//         gmailResult.textContent = 'VALID GMAIL';
//         gmailResult.style.color = 'green';
//     } else {
//         gmailResult.textContent = 'INVALID GMAIL';
//         gmailResult.style.color = 'red';
//     }
// });




//   let position = 0;

// const moveBlock = () => {
//     const maxPosition = parentBlock.clientWidth - childBlock.clientWidth;

//     position++;

//     childBlock.style.left = `${position}px`;

//     if (position <= maxPosition) {
//         requestAnimationFrame(moveBlock); 
//     }
// };

// moveBlock();



// 2 домашка
// const parentBlock = document.querySelector('.parent_block');
// const childBlock = document.querySelector('.child_block');

// let positionX = 0;
// let positionY = 0;

// const maxRight = parentBlock.clientWidth - childBlock.clientWidth;
// const maxBottom = parentBlock.clientHeight - childBlock.clientHeight;

// const moveBlock = () => {
//     childBlock.style.left = `${positionX}px`;
//     childBlock.style.top = `${positionY}px`;

//     positionX < maxRight && positionY === 0
//         ? positionX += 2
//         : positionX >= maxRight && positionY < maxBottom
//         ? positionY += 2
//         : positionY >= maxBottom && positionX > 0
//         ? positionX -= 2
//         : positionX <= 0 && positionY > 0
//         ? positionY -= 2
//         : null;

//     requestAnimationFrame(moveBlock);
// };

// moveBlock();


// счетчик

// const seconds = document.querySelector('#seconds');
// const startBtn = document.querySelector('#start');
// const stopBtn = document.querySelector('#stop');
// const resetBtn = document.querySelector('#reset');

// let count = 0;
// let interval = null;

// startBtn.addEventListener('click', () => {
//     if (interval) return;

//     interval = setInterval(() => {
//         count++;
//         seconds.textContent = count;
//     }, 1000);
// });


// stopBtn.addEventListener('click', () => {
//     clearInterval(interval);
//     interval = null;
// });


// resetBtn.addEventListener('click', () => {
//     clearInterval(interval);
//     interval = null;

//     count = 0;
//     seconds.textContent = count;
// });


// промис 

new Promise((resolve, reject) => {
    reject();
})
.then(
    () => {
        console.log("промис исполнился");
    },
    () => {
        console.log("промис провалился");
    }
)
.then(
    () => {
        console.log("второй промис исполнился");
    },
    () => {
        console.log("второй промис провалился");
    }
); 
