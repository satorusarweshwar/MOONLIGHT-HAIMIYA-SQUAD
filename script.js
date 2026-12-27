
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");
const memberSearch = document.getElementById("memberSearch");
const membersGrid = document.getElementById("membersGrid");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  navigation.classList.toggle("open");
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("open");
  });
});

// Member search
memberSearch.addEventListener("input", () => {
  const search = memberSearch.value.trim().toLowerCase();
  const cards = membersGrid.querySelectorAll(".member-card");

  cards.forEach(card => {
    const name = card.querySelector("h3").textContent.toLowerCase();
    card.style.display = name.includes(search) ? "" : "none";
  });
});
