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

// new Promise((resolve, reject) => {
//     reject();
// })
// .then(
//     () => {
//         console.log("промис исполнился");
//     },
//     () => {
//         console.log("промис провалился");
//     }
// )
// .then(
//     () => {
//         console.log("второй промис исполнился");
//     },
//     () => {
//         console.log("второй промис провалился");
//     }
// ); 




// 20.07.26 дз 
// 1)

// function delay(value, ms, shouldFail = false) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       shouldFail
//         ? reject(new Error(`Ошибка при обработке: ${value}`))
//         : resolve(value);
//     }, ms);
//   });
// }

// delay(1, 500)
//   .then((value) => {
//     console.log('Первый delay', value);
//     return delay(value + 1, 500, true); 
//   })
//   .then((value) => {
//     console.log('Второй шаг не выполнится', value);
//     return delay(value + 1, 500);
//   })
//   .then((value) => {
//     console.log('Третий delay', value);
//   })
//   .catch((error) => {
//     console.error('Ошибка перехвачена', error.message);
//   })
//   .finally(() => {
//     console.log('Цепочка завершена');
//   });


//   2)

// function delay(value, ms, shouldFail = false) {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       if (shouldFail) {
//         reject(new Error(`Ошибка при обработке: ${value}`));
//       } else {
//         resolve(value);
//       }
//     }, ms);
//   });
// }

// async function runDelays() {
//   try {
//     const firstValue = await delay(1, 500);
//     console.log('Первый delay:', firstValue);

//     const secondValue = await delay(firstValue + 1, 500, true);
//     console.log('Второй delay:', secondValue);

//     const thirdValue = await delay(secondValue + 1, 500);
//     console.log('Третий delay:', thirdValue);
//   } catch (error) {
//     console.log('Ошибка:', error.message);
//   } finally {
//     console.log('Цепочка завершена');
//   }
// }

// runDelays();



// async function secondTask() {
//   let values = [1, 2, 3, 4];
//   let result = [];

//   for (let i = 0; i < values.length; i++) {
//     let currentValue = values[i];

//     try {
//       let randomError = Math.random() > 0.7;

//       let processedValue = await delay(currentValue, 500, randomError);

//       result.push({
//         value: processedValue,
//         error: null
//       });

//       console.log('Успешно обработали:', processedValue);
//     } catch (error) {
//       result.push({
//         value: currentValue,
//         error: error.message
//       });

//       console.log('Ошибка для значения', currentValue, ':', error.message);
//     }
//   }

//   console.log('Итоговый массив:', result);

//   return result;
// }

// secondTask();



// 3)

// 1
// async function promiseAllExample() {
//   try {
//     let result = await Promise.all([
//       delay('Первый', 1000),
//       delay('Второй', 500),
//       delay('Третий', 1500, true), 
//       delay('Четвёртый', 2000)
//     ]);

//     console.log(result);
//   } catch (error) {
//     console.log('Ошибка Promise.all:', error.message);
//   }
// }

// promiseAllExample();


// 2
// async function allSettledExample() {
//   let result = await Promise.allSettled([
//     delay('Первый', 1000),
//     delay('Второй', 500),
//     delay('Третий', 1500, true), // ошибка
//     delay('Четвёртый', 2000)
//   ]);

//   let succeeded = [];
//   let failed = [];

//   for (let i = 0; i < result.length; i++) {
//     if (result[i].status === 'fulfilled') {
//       succeeded.push(result[i].value);
//     } else {
//       failed.push(result[i].reason.message);
//     }
//   }

//   console.log('Успешные:', succeeded);
//   console.log('Ошибки:', failed);
// }

// allSettledExample();


// 3 
// async function raceExample() {
//   try {
//     let result = await Promise.race([
//       delay('Полезный результат', 2000),
//       delay('Таймаут', 500, true)
//     ]);

//     console.log(result);
//   } catch (error) {
//     console.log('Ошибка Promise.race:', error.message);
//   }
// }

// raceExample();





// 23.07.26
// Карточки персонажей

// const charactersList = document.querySelector(".characters-list");

// async function getCharacters() {
//     const response = await fetch("../data/characters.json");
//     const characters = await response.json();

//     characters.forEach((person) => {
//         charactersList.innerHTML += `
//             <div class="character-card">
//                 <img src="${person.person_photo}" alt="${person.name}">
//                 <h2>${person.name}</h2>
//                 <p>Возраст: ${person.age}</p>
//             </div>
//         `;
//     });
// }

// getCharacters();



// Fetch запрос bio.json

// async function getBio() {
//     try {
//         const response = await fetch("../data/bio.json");
//         const bio = await response.json();

//         console.log(bio);
//     } catch (error) {
//         console.error("Ошибка:", error);
//     }
// }

// getBio();

// 27.07.26

// 1)
// async function sendData() {
//     const consentCheckbox = document.querySelector('#consent');
//     if (!consentCheckbox.checked) {
//         alert('Пожалуйста, согласитесь на обработку данных.');
//         return;
//     }
//  const formData = {
//     name: document.querySelector('#name').value,
//     email: document.querySelector('#email').value,
//     password: document.querySelector('#password').value,
//     age: document.querySelector('#age').value,
//     bio: document.querySelector('#bio').value,
//     gender: document.querySelector('#gender').value
// };
//  try {
//   const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
//    method: 'POST',
//     headers: {
//    'Content-Type': 'application/json'
//      },
//      body: JSON.stringify(formData)
//         });

//         if (!response.ok) {
//             throw new Error('Ошибка при отправке данных');
//         }
//  const result = await response.json();
//      console.log('Данные успешно отправлены:', result);
//     } catch (error) {
//     console.error('Ошибка:', error);
//     }
// }

// const submitButton = document.querySelector('#submit');
// submitButton.addEventListener('click', (event) => {
//     event.preventDefault();
//     sendData(); 
// });
// 2)
async function sendFormData() {
const consent = document.querySelector("#consent");
if (!consent.checked) {
        alert("Поставьте галочку.");
        return;
    }
 const form = document.querySelector(".homework_form");
const formData = new FormData(form);
try {
 const response = await fetch("https://jsonplaceholder.typicode.com/posts", {
   method: "POST",
   body: formData
        });
     if (!response.ok) {
            throw new Error("Ошибка сервера");
        }

 const data = await response.json();
 console.log("Успех");
 console.log(data);
   } catch (error) {
console.log("Произошла ошибка");
console.log(error);
}
}
submit.addEventListener("click", function (event) {
    event.preventDefault();
    sendFormData();
});

