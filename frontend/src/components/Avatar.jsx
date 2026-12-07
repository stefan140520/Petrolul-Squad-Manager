import styles from "./Avatar.module.css";

// "Sergiu Hanca" -> "SH", "Zima" -> "ZI"
function initiale(nume = "") {
  const parti = nume.replace(/['’]/g, "").trim().split(/\s+/).filter(Boolean);
  if (parti.length === 0) return "?";
  if (parti.length === 1) return parti[0].slice(0, 2).toUpperCase();
  return (parti[0][0] + parti[parti.length - 1][0]).toUpperCase();
}

// Cerc cu inițiale, colorat după postul jucătorului (sau galben, fără post)
export default function Avatar({ nume, post, size = "md" }) {
  const culoare = post ? styles[post] : styles.neutru;
  return (
    <span className={`${styles.avatar} ${styles[size]} ${culoare}`} aria-hidden="true">
      {initiale(nume)}
    </span>
  );
}
