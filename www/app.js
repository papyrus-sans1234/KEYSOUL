
const bindings = {
    up: "ArrowUp",
    down: "ArrowDown",
    left: "ArrowLeft",
    right: "ArrowRight",
    confirm: "z",
    cancel: "x",
    menu: "c"
};

const keyDisplay = document.getElementById("keyDisplay");
const status = document.getElementById("status");

const buttons = document.querySelectorAll("[data-action]");

function displayKey(action, key) {
    const button = document.querySelector(
        `[data-action="${action}"]`
    );

    if (button) {
        button.textContent = key;
    }
}

function formatKey(key) {
    const names = {
        ArrowUp: "↑",
        ArrowDown: "↓",
        ArrowLeft: "←",
        ArrowRight: "→",
        " ": "SPACE"
    };

    return names[key] || key.toUpperCase();
}

buttons.forEach(button => {
    const action = button.dataset.action;

    displayKey(action, formatKey(bindings[action]));

    button.addEventListener("click", () => {
        const newKey = prompt(
            "Enter a key for " + action
        );

        if (!newKey || newKey.length !== 1) {
            return;
        }

        bindings[action] = newKey.toLowerCase();

        displayKey(action, formatKey(bindings[action]));

        status.textContent = "Binding updated: " + action;
    });
});

document.addEventListener("keydown", event => {
    const key = event.key;

    const action = Object.keys(bindings).find(
        name => bindings[name].toLowerCase() === key.toLowerCase()
    );

    if (!action) return;

    event.preventDefault();

    keyDisplay.textContent = formatKey(key);
    status.textContent = "Detected: " + action;
});

document.addEventListener("keyup", event => {
    const key = event.key;

    const action = Object.keys(bindings).find(
        name => bindings[name].toLowerCase() === key.toLowerCase()
    );

    if (action) {
        status.textContent = "Ready";
    }
});
