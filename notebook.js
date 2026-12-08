const sketches = {
  tcp: {
    unit: "byte stream",
    description: "TCP delivers an ordered byte stream. My receiver needs a frame length to find where one video frame ends and the next begins."
  },
  udp: {
    unit: "datagrams",
    description: "UDP preserves datagram boundaries. If one frame spans several datagrams, my receiver needs their sequence numbers to reassemble it."
  }
};

const buttons = document.querySelectorAll("[data-mode]");
for (const button of buttons) {
  button.addEventListener("click", () => {
    const choice = sketches[button.dataset.mode];
    document.querySelector("#unit").textContent = choice.unit;
    document.querySelector("#explanation").textContent = choice.description;
    for (const item of buttons) {
      item.setAttribute("aria-pressed", String(item === button));
    }
  });
}
