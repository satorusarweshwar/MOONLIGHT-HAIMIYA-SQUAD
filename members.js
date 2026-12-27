
import { supabase } from "./supabase-config.js";

const container = document.getElementById("mhs-members-grid");
const countElement = document.getElementById("mhs-member-count");

async function loadMembers() {
  if (!container) return;

  container.replaceChildren();

  const loading = document.createElement("p");
  loading.textContent = "Loading squad members...";
  container.appendChild(loading);

  const { data, error } = await supabase
    .from("mhs_members")
    .select("id, username, display_name, bio, avatar_url, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    container.textContent = "Unable to load members. Please try again.";
    console.error(error);
    return;
  }

  if (countElement) {
    countElement.textContent = data.length.toLocaleString();
  }

  container.replaceChildren();

  if (data.length === 0) {
    container.textContent = "No members yet. Be the first to join!";
    return;
  }

  data.forEach((member) => {
    const card = document.createElement("article");
    card.className = "mhs-member-card";

    const avatar = document.createElement("img");
    avatar.className = "mhs-member-avatar";
    avatar.alt = "";
    avatar.loading = "lazy";
    avatar.src = member.avatar_url || "assets/mhs-logo.svg";

    const name = document.createElement("h3");
    name.textContent = member.display_name;

    const username = document.createElement("p");
    username.className = "mhs-member-username";
    username.textContent = "@" + member.username;

    const bio = document.createElement("p");
    bio.className = "mhs-member-bio";
    bio.textContent = member.bio || "A member of Moonlight Haimiya Squad.";

    card.append(avatar, name, username, bio);
    container.appendChild(card);
  });
}

loadMembers();
