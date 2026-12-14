export function ServiceArtwork({ type, size = 64 }) {
  const commonProps = {
    width: size,
    height: size,
    viewBox: "0 0 88 88",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": "true",
    style: { flexShrink: 0 },
  };

  if (type === "alimentos") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#F4F9E6" />
        <path
          d="M26 42H62L58 64C57.5 66.5 55.3 68 52.8 68H35.2C32.7 68 30.5 66.5 30 64L26 42Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M23 42H65"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle
          cx="38"
          cy="31"
          r="6"
          fill="#C8E963"
          stroke="#111827"
          strokeWidth="2"
        />
        <circle
          cx="51"
          cy="33"
          r="5"
          fill="#4F7DF3"
          fillOpacity="0.25"
          stroke="#111827"
          strokeWidth="2"
        />
      </svg>
    );
  }

  if (type === "roupas") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#EEF3FF" />
        <path
          d="M32 26L44 20L56 26L66 36L59 44L54 39V66H34V39L29 44L22 36L32 26Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M39 23C39 26 41.2 28 44 28C46.8 28 49 26 49 23"
          stroke="#4F7DF3"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <rect
          x="39"
          y="45"
          width="10"
          height="10"
          rx="3"
          fill="#C8E963"
          stroke="#111827"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  if (type === "higiene") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#EEF3FF" />
        <rect
          x="31"
          y="30"
          width="26"
          height="36"
          rx="8"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
        />
        <path
          d="M44 30V22H54"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect
          x="36"
          y="42"
          width="16"
          height="12"
          rx="4"
          fill="#C8E963"
          stroke="#111827"
          strokeWidth="1.8"
        />
        <circle cx="61" cy="28" r="4" fill="#4F7DF3" />
      </svg>
    );
  }

  if (type === "moveis") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#F4F9E6" />
        <path
          d="M24 46C24 42.7 26.7 40 30 40H58C61.3 40 64 42.7 64 46V56H24V46Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M28 40V32C28 29.8 29.8 28 32 28H56C58.2 28 60 29.8 60 32V40"
          fill="#EEF3FF"
          stroke="#111827"
          strokeWidth="2.2"
        />
        <path
          d="M28 56V64M60 56V64"
          stroke="#111827"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="44" cy="48" r="3" fill="#C8E963" />
      </svg>
    );
  }

  if (type === "doacoes" || type === "outros") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#EEF3FF" />
        <path
          d="M24 38L44 28L64 38V62L44 72L24 62V38Z"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M24 38L44 48L64 38"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path d="M44 48V72" stroke="#111827" strokeWidth="2.2" />
        <rect
          x="53"
          y="16"
          width="16"
          height="16"
          rx="5"
          fill="#C8E963"
          stroke="#111827"
          strokeWidth="2"
        />
        <path
          d="M61 20V28M57 24H65"
          stroke="#111827"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "beneficiarios") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#F4F9E6" />
        <circle
          cx="37"
          cy="34"
          r="8"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
        />
        <path
          d="M23 62C23 53.5 29.3 48 37 48C44.7 48 51 53.5 51 62"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle
          cx="55"
          cy="38"
          r="6.5"
          fill="#C8E963"
          stroke="#111827"
          strokeWidth="2"
        />
        <path
          d="M47 62C48 55.5 52 51.5 56.5 51.5C61.5 51.5 65 55.5 65 62"
          fill="#EEF3FF"
          stroke="#111827"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  if (type === "instituicoes") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#EEF3FF" />
        <rect
          x="25"
          y="26"
          width="38"
          height="38"
          rx="6"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2.2"
        />
        <rect
          x="33"
          y="34"
          width="8"
          height="8"
          rx="2"
          fill="#C8E963"
          stroke="#111827"
          strokeWidth="1.8"
        />
        <rect
          x="47"
          y="34"
          width="8"
          height="8"
          rx="2"
          fill="#4F7DF3"
          fillOpacity="0.22"
          stroke="#111827"
          strokeWidth="1.8"
        />
        <path
          d="M39 64V52H49V64"
          fill="#EEF3FF"
          stroke="#111827"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (type === "campanhas") {
    return (
      <svg {...commonProps}>
        <circle cx="44" cy="44" r="38" fill="#F4F9E6" />
        <path
          d="M25 43L52 30V58L25 47V43Z"
          fill="#C8E963"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M31 49.5L35 61H42L38 51"
          fill="#FFFFFF"
          stroke="#111827"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M59 35C62.5 38 62.5 46 59 49"
          stroke="#4F7DF3"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M64 30C69 35.5 69 48.5 64 54"
          stroke="#111827"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <circle cx="44" cy="44" r="38" fill="#EEF3FF" />
      <rect
        x="27"
        y="22"
        width="34"
        height="44"
        rx="6"
        fill="#FFFFFF"
        stroke="#111827"
        strokeWidth="2.2"
      />
      <rect
        x="36"
        y="18"
        width="16"
        height="8"
        rx="4"
        fill="#C8E963"
        stroke="#111827"
        strokeWidth="2"
      />
      <path
        d="M35 39H53M35 48H47"
        stroke="#111827"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="53" cy="56" r="7" fill="#4F7DF3" />
      <path
        d="M50.5 56L52.3 57.8L56 54"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}