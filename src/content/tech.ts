// Maps technology names to brand icons from simple-icons (CC0).
// Names without an entry render with a neutral marker instead of a logo.
import {
  siArduino,
  siC,
  siCplusplus,
  siCss,
  siEspressif,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGooglecolab,
  siHtml5,
  siJetpackcompose,
  siKotlin,
  siNodedotjs,
  siOpenjdk,
  siPhp,
  siPostgresql,
  siPython,
  siReact,
  siSupabase,
  siUnity,
  siUnrealengine,
  type SimpleIcon,
} from "simple-icons";

const icons: Record<string, SimpleIcon> = {
  Unity: siUnity,
  "Unreal Engine": siUnrealengine,
  Python: siPython,
  Java: siOpenjdk,
  C: siC,
  "C++": siCplusplus,
  HTML: siHtml5,
  CSS: siCss,
  PHP: siPhp,
  Kotlin: siKotlin,
  "Jetpack Compose": siJetpackcompose,
  "Google Colab": siGooglecolab,
  Arduino: siArduino,
  ESP32: siEspressif,
  Figma: siFigma,
  Git: siGit,
  GitHub: siGithub,
  Supabase: siSupabase,
  "Node.js": siNodedotjs,
  React: siReact,
  Express: siExpress,
  pgvector: siPostgresql,
};

export function getTechIcon(name: string): SimpleIcon | undefined {
  return icons[name];
}
