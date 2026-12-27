const $ = id => document.getElementById(id);
const cart = {};

document.querySelectorAll(".add").forEach(button => button.onclick = () => {
  const name = button.closest("article").querySelector("h3").textContent;
  cart[name] = cart[name] || { qty: 0, price: Number(button.dataset.price) };
  cart[name].qty++;
  button.textContent = "Added";
  setTimeout(() => button.textContent = "Add to cart", 900);
  const items = Object.entries(cart);
  const count = items.reduce((sum, [, item]) => sum + item.qty, 0);
  const total = items.reduce((sum, [, item]) => sum + item.qty * item.price, 0);
  $("count").textContent = count;
  $("summary").textContent = items.map(([n, item]) => `${n} x ${item.qty}`).join(", ") + `. Total: Rs. ${total.toLocaleString()}`;
});

document.querySelector("form").onsubmit = event => {
  event.preventDefault();
  if (!Object.keys(cart).length) { $("result").textContent = "Add a product to your cart first."; return; }
  event.target.reset();
  $("result").textContent = "Demo store: no order was sent.";
};

// Simple piano keys made with the Web Audio API
let audio, stop;
const notes = { Sa: 261.6, Re: 293.7, Ga: 329.6, Ma: 349.2, Pa: 392, Dha: 440, Ni: 493.9 };
Object.entries(notes).forEach(([label, frequency]) => {
  const key = document.createElement("button");
  key.textContent = label;
  key.onclick = () => {
    audio = audio || new AudioContext();
    const tone = audio.createOscillator(), volume = audio.createGain();
    tone.type = "triangle";
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(0.25, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 1);
    tone.connect(volume).connect(audio.destination);
    tone.start();
    tone.stop(audio.currentTime + 1);
    $("vinyl").classList.add("playing");
    clearTimeout(stop);
    stop = setTimeout(() => $("vinyl").classList.remove("playing"), 1200);
  };
  $("keys").appendChild(key);
});

document.documentElement.classList.add("js");
const watcher = new IntersectionObserver(entries => entries.forEach(e => e.isIntersecting && e.target.classList.add("seen")));
document.querySelectorAll(".reveal").forEach(element => watcher.observe(element));
