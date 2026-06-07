import {
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  Download,
  ExternalLink,
  GraduationCap,
  Layers3,
  Mail,
  MapPin,
  Network,
  ServerCog,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const skills = [
  "C# / .NET",
  "JavaScript",
  "TypeScript",
  "PHP",
  "Java",
  "Python",
  "SQL",
  "Docker",
  "Kubernetes",
  "Proxmox VE",
  "Azure / AWS",
  "Git",
];

const projects = [
  {
    title: "SmartKibbitz",
    description:
      "Assistant intelligent pour le bridge, pense pour accompagner l'analyse et la prise de decision en jeu.",
    icon: Sparkles,
    tags: ["IA", "Application", "Cartes"],
  },
  {
    title: "Application Trello",
    description:
      "Developpement d'une application de gestion de taches inspiree de Trello, avec logique projet et interface web.",
    icon: Layers3,
    tags: ["Web", "Produit", "Agile"],
  },
  {
    title: "Homelab Proxmox",
    description:
      "Mise en place d'un environnement de virtualisation personnel pour apprendre, tester et deployer des services.",
    icon: ServerCog,
    tags: ["DevOps", "Proxmox", "Serveurs"],
  },
  {
    title: "Plugin Minecraft",
    description:
      "Creation d'un plugin Minecraft en Java, avec logique serveur et comportement personnalise en jeu.",
    icon: Code2,
    tags: ["Java", "Backend", "Plugin"],
  },
];

const experiences = [
  {
    role: "Developpeur backend .NET C#",
    place: "CITEO",
    period: "Avril 2025 - Juin 2025 puis Janvier 2026 - Mai 2026",
    points: [
      "Developpement backend en environnement professionnel.",
      "Contribution a des APIs et a des fonctionnalites applicatives.",
      "Travail avec des pratiques de projet et de qualite logicielle.",
    ],
  },
  {
    role: "Projets informatiques BUT",
    place: "IUT d'Orsay",
    period: "Septembre 2022 - Juillet 2023",
    points: [
      "Creation de bases de donnees SQL et recueil de besoin.",
      "Developpement web HTML/CSS et projets C++ en terminal.",
      "Mise en place d'un serveur Apache et installation reseau.",
    ],
  },
];

const strengths = [
  {
    title: "Backend & APIs",
    text: "A l'aise avec C#, SQL, la conception applicative et les integrations cote serveur.",
    icon: Terminal,
  },
  {
    title: "DevOps",
    text: "Curieux des environnements Docker, Kubernetes, cloud et virtualisation Proxmox.",
    icon: ServerCog,
  },
  {
    title: "Reseaux",
    text: "Bases solides en routage, TCP/UDP, IP et installation d'environnements connectes.",
    icon: Network,
  },
  {
    title: "Fiabilite",
    text: "Organise, adaptable et motive par les projets concrets qui demandent de l'autonomie.",
    icon: ShieldCheck,
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f5ef] text-slate-950">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-950/10 bg-[#f7f5ef]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="flex items-center gap-3">
            <Avatar className="size-9 border border-slate-950/10">
              <AvatarFallback className="bg-slate-950 text-sm font-semibold text-white">
                YH
              </AvatarFallback>
            </Avatar>
            <span className="text-sm font-semibold uppercase tracking-wide">
              Yanis HADJAB
            </span>
          </a>
          <div className="hidden items-center gap-6 text-sm font-medium text-slate-700 md:flex">
            <a href="#experience" className="transition hover:text-slate-950">
              Experience
            </a>
            <a href="#projets" className="transition hover:text-slate-950">
              Projets
            </a>
            <a href="#competences" className="transition hover:text-slate-950">
              Competences
            </a>
            <a href="#contact" className="transition hover:text-slate-950">
              Contact
            </a>
          </div>
          <a
            href="mailto:yanishadjab@gmail.com"
            className={buttonVariants({
              size: "sm",
              className: "rounded-md",
            })}
          >
            <Mail className="size-4" />
            Me contacter
          </a>
        </nav>
      </header>

      <section id="top" className="mx-auto grid max-w-6xl gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.15fr_0.85fr] md:pb-24 md:pt-36">
        <div className="flex flex-col justify-center">
          <Badge className="mb-6 w-fit rounded-md bg-emerald-100 text-emerald-950 hover:bg-emerald-100">
            Recherche alternance - rentree 2026
          </Badge>
          <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-slate-950 md:text-7xl">
            Developpeur backend oriente applications, DevOps et securite.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-700">
            Jeune developpeur polyvalent en BUT Informatique a l&apos;IUT d&apos;Orsay,
            passionne par la programmation, les APIs, la virtualisation et les
            projets techniques qui deviennent utiles.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="cv-yanis-hadjab.pdf"
              download
              className={buttonVariants({
                size: "lg",
                className: "rounded-md",
              })}
            >
              <Download className="size-4" />
              Telecharger le CV
            </a>
            <a
              href="#projets"
              className={buttonVariants({
                size: "lg",
                variant: "outline",
                className: "rounded-md border-slate-950/20 bg-white/60",
              })}
            >
              Voir les projets
              <ArrowUpRight className="size-4" />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-4 text-sm text-slate-600">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 text-teal-700" />
              Guyancourt, France
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap className="size-4 text-rose-700" />
              BUT Informatique - developpement d&apos;applications
            </span>
          </div>
        </div>

        <aside className="border-y border-slate-950/10 py-6 md:border-x md:px-6">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-slate-600">Profil</span>
            <Badge variant="outline" className="rounded-md border-slate-950/15">
              Disponible 2026
            </Badge>
          </div>
          <div className="mt-8 grid gap-4">
            {strengths.map((item) => (
              <div key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-4">
                <div className="flex size-10 items-center justify-center rounded-md bg-white text-slate-950 shadow-sm ring-1 ring-slate-950/10">
                  <item.icon className="size-5" />
                </div>
                <div>
                  <h2 className="font-semibold">{item.title}</h2>
                  <p className="mt-1 text-sm leading-6 text-slate-600">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section id="experience" className="border-y border-slate-950/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <div className="mb-8 flex items-end justify-between gap-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
                Parcours
              </p>
              <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
                Experience et formation
              </h2>
            </div>
            <BriefcaseBusiness className="hidden size-10 text-slate-300 md:block" />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {experiences.map((experience) => (
              <Card key={experience.role} className="rounded-md border-slate-950/10 shadow-none">
                <CardHeader>
                  <CardTitle>{experience.role}</CardTitle>
                  <CardDescription>
                    {experience.place} - {experience.period}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3 text-sm leading-6 text-slate-700">
                    {experience.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-700" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <Card className="rounded-md border-slate-950/10 bg-[#f7f5ef] shadow-none">
              <CardHeader>
                <CardTitle>BUT Informatique</CardTitle>
                <CardDescription>
                  IUT d&apos;Orsay - Septembre 2022 a Juillet 2026
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-slate-700">
                Specialite developpement d&apos;applications, avec une pratique en
                programmation, bases de donnees, web, reseaux et methodes agiles.
              </CardContent>
            </Card>
            <Card className="rounded-md border-slate-950/10 bg-[#f7f5ef] shadow-none">
              <CardHeader>
                <CardTitle>Baccalaureat STI2D</CardTitle>
                <CardDescription>
                  Lycee de Villaroy - Architecture et Construction
                </CardDescription>
              </CardHeader>
              <CardContent className="text-sm leading-6 text-slate-700">
                Formation technologique orientee projet, analyse et conception,
                completee par une certification PIX.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="projets" className="mx-auto max-w-6xl px-5 py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-wide text-rose-700">
            Realisations
          </p>
          <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
            Projets qui montrent la pratique
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2">
          {projects.map((project) => (
            <Card key={project.title} className="rounded-md border-slate-950/10 bg-white shadow-none">
              <CardHeader>
                <div className="mb-4 flex size-11 items-center justify-center rounded-md bg-slate-950 text-white">
                  <project.icon className="size-5" />
                </div>
                <CardTitle>{project.title}</CardTitle>
                <CardDescription className="leading-6">
                  {project.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="rounded-md">
                    {tag}
                  </Badge>
                ))}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="competences" className="bg-slate-950 text-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-emerald-300">
              Stack
            </p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
              Competences techniques
            </h2>
            <p className="mt-4 leading-7 text-slate-300">
              Une base large, orientee backend, systemes, reseaux et outils de
              production modernes.
            </p>
          </div>
          <div className="grid gap-4">
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <Badge
                  key={skill}
                  className="rounded-md bg-white/10 px-3 py-1.5 text-white hover:bg-white/10"
                >
                  {skill}
                </Badge>
              ))}
            </div>
            <Separator className="bg-white/10" />
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <Database className="mb-3 size-5 text-emerald-300" />
                <h3 className="font-semibold">Donnees</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  SQL, modelisation, Access et exploitation de donnees.
                </p>
              </div>
              <div>
                <Code2 className="mb-3 size-5 text-rose-300" />
                <h3 className="font-semibold">Applications</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Web, desktop Java Swing, POO, projets C/C++/C#.
                </p>
              </div>
              <div>
                <ServerCog className="mb-3 size-5 text-amber-300" />
                <h3 className="font-semibold">Infrastructure</h3>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  Linux, Windows, Apache, Docker, cloud et homelab.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-6xl px-5 py-16">
        <div className="grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-semibold md:text-4xl">
              Parlons alternance, backend ou DevOps.
            </h2>
            <p className="mt-4 max-w-2xl leading-7 text-slate-700">
              Je recherche une alternance pour la rentree 2026 et je suis
              interesse par les environnements ou l&apos;on construit des
              applications robustes, maintenables et bien deployees.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
            <a
              href="mailto:yanishadjab@gmail.com"
              className={buttonVariants({
                className: "rounded-md",
              })}
            >
              <Mail className="size-4" />
              yanishadjab@gmail.com
            </a>
            <a
              href="https://github.com/Zellox"
              target="_blank"
              rel="noreferrer"
              className={buttonVariants({
                variant: "outline",
                className: "rounded-md border-slate-950/20 bg-white/60",
              })}
            >
              <ExternalLink className="size-4" />
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
