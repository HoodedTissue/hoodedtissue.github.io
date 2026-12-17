import type { Metadata } from "next";
import PageTitle from "../components/pagetitle";

export const metadata: Metadata = { title: "code" };

interface Project {
  description: string;
  repos: { name: string; href: string }[];
}

// Keeping projects as data means adding one is a one-line change.
const projects: Project[] = [
  {
    description:
      "various scripts and tools to unpack undocumented game archive and scenario file formats",
    repos: [
      { name: "DePAK", href: "https://github.com/HoodedTissue/dePAK" },
      { name: "P2T_Operator", href: "https://github.com/HoodedTissue/p2t_operator" },
      { name: "SNManager", href: "https://github.com/HoodedTissue/SNManager" },
      { name: "DeARC", href: "https://github.com/HoodedTissue/deARC" },
      { name: "KiriKiriSCNJSONParser", href: "https://github.com/HoodedTissue/KiriKiriSCNJSONParser" },
    ],
  },
  {
    description:
      "text extractor for steins;gate to assist in language learning. fork of original project to include support for simplified chinese version",
    repos: [
      { name: "SteinsGate_Textractor", href: "https://github.com/HoodedTissue/steinsgate_textractor" },
    ],
  },
  {
    description: "better startpage for web browser",
    repos: [{ name: "Startpage", href: "https://github.com/HoodedTissue/startpage" }],
  },
];

export default function Code() {
  return (
    <>
      <PageTitle>Code</PageTitle>
      <ul className="space-y-6">
        {projects.map((project) => (
          <li key={project.repos[0].href}>
            <p>
              {project.repos.map((repo, i) => (
                <span key={repo.href}>
                  {i > 0 && ", "}
                  <a href={repo.href}>{repo.name}</a>
                </span>
              ))}
            </p>
            <p className="text-muted">{project.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
