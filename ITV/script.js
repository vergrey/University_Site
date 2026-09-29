const body = document.body;

function wait(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

async function startDemo() {

    // =====================================
    // ЭТАП 1
    // Показываем HTML
    // =====================================

    body.classList.add("stage-html");

    await wait(1500);


    // =====================================
    // ЭТАП 2
    // Применяем CSS к заголовку
    // =====================================

    body.classList.add("stage-title-style");

    await wait(1500);


    // =====================================
    // ЭТАП 3
    // Показываем описание
    // =====================================

    body.classList.add("stage-description");

    await wait(1500);


    // =====================================
    // ЭТАП 4
    // Применяем CSS к описанию
    // =====================================

    body.classList.add("stage-description-style");

    await wait(1500);


    // =====================================
    // ЭТАП 5
    // Показываем кнопку
    // =====================================

    body.classList.add("stage-button");

    await wait(1500);


    // =====================================
    // ЭТАП 6
    // Применяем CSS к кнопке
    // =====================================

    body.classList.add("stage-button-style");

    await wait(1500);


    // =====================================
    // ЭТАП 7
    // Показываем картинку
    // =====================================

    body.classList.add("stage-image");

    await wait(1500);


    // =====================================
    // ЭТАП 8
    // Применяем CSS картинки
    // =====================================

    body.classList.add("stage-image-style");

}

startDemo();