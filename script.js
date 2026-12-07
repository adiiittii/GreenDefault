const baseSubtotal = 360;
const prices = {
  cutlery: 5,
  sachets: 10,
  packaging: 15
};

const cutleryCheckbox = document.getElementById("opt-cutlery");
const sachetsCheckbox = document.getElementById("opt-sachets");
const packagingCheckbox = document.getElementById("opt-packaging");

function goToStep(stepIndex) {
  document.querySelectorAll(".stage").forEach((el, idx) => {
    el.classList.toggle("active", idx === stepIndex);
  });

  document.querySelectorAll(".step-btn").forEach((btn, idx) => {
    btn.classList.toggle("active", idx === stepIndex);
    btn.classList.toggle("done", idx < stepIndex);
  });

  if (stepIndex === 3) {
    renderReview();
  }
}

function updateBadge(id, isOn) {
  const el = document.getElementById(id);
  el.textContent = isOn ? "ON" : "OFF";
  el.classList.toggle("on", isOn);
}

function getSelectedExtras() {
  const selected = [];
  let extrasTotal = 0;

  const cutleryOn = cutleryCheckbox.checked;
  const sachetsOn = sachetsCheckbox.checked;
  const packagingOn = packagingCheckbox.checked;

  updateBadge("label-cutlery", cutleryOn);
  updateBadge("label-sachets", sachetsOn);
  updateBadge("label-packaging", packagingOn);

  if (cutleryOn) {
    selected.push("Disposable Cutlery");
    extrasTotal += prices.cutlery;
  }
  if (sachetsOn) {
    selected.push("Extra Sauce Sachets");
    extrasTotal += prices.sachets;
  }
  if (packagingOn) {
    selected.push("Additional Packaging");
    extrasTotal += prices.packaging;
  }

  return { selected, extrasTotal };
}

function updateSummary() {
  const { selected, extrasTotal } = getSelectedExtras();
  document.getElementById("extras-cost").textContent = `₹${extrasTotal}`;
  document.getElementById("total-cost").textContent = `₹${baseSubtotal + extrasTotal}`;

  const textEl = document.getElementById("selected-extras-text");
  textEl.textContent =
    selected.length > 0
      ? `Selected extras: ${selected.join(", ")}`
      : "Selected extras: None (Low-waste default active)";
}

function renderReview() {
  const { selected, extrasTotal } = getSelectedExtras();
  const reviewEl = document.getElementById("review-details");
  reviewEl.innerHTML = `
    <p><strong>Essential Items:</strong> Paneer Tikka Bowl, Cold Coffee</p>
    <p><strong>Optional Extras:</strong> ${
      selected.length ? selected.join(", ") : "None (All optional switches OFF)"
    }</p>
    <p><strong>Final Total:</strong> ₹${baseSubtotal + extrasTotal}</p>
  `;
}

function confirmOrder() {
  const { selected, extrasTotal } = getSelectedExtras();
  const box = document.getElementById("confirmation-box");
  box.innerHTML = `
    <strong>Order Simulated Successfully!</strong>
    <p>Total charged: <strong>₹${baseSubtotal + extrasTotal}</strong>.
    Optional items included: <strong>${selected.length ? selected.join(", ") : "None"}</strong>.</p>
  `;
  goToStep(4);
}

function resetDemo() {
  cutleryCheckbox.checked = false;
  sachetsCheckbox.checked = false;
  packagingCheckbox.checked = false;
  updateSummary();
  goToStep(0);
}

// Event Listeners
document.querySelectorAll(".step-btn").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(Number(btn.dataset.step)));
});

document.querySelectorAll("[data-next]").forEach((btn) => {
  btn.addEventListener("click", () => goToStep(Number(btn.dataset.next)));
});

[cutleryCheckbox, sachetsCheckbox, packagingCheckbox].forEach((checkbox) => {
  checkbox.addEventListener("change", updateSummary);
});

document.getElementById("confirm-btn").addEventListener("click", confirmOrder);
document.getElementById("reset-btn").addEventListener("click", resetDemo);

// Initial render
updateSummary();