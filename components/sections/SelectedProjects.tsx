import Image from "next/image";
import { SectionShell } from "@/components/SectionShell";
import type { SectionProps } from "@/components/types";
import {
  getProjectLiveUrl,
  isFilled,
  site,
} from "@/config/site";

const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

export function SelectedProjects({ locale, dict }: SectionProps) {
  return (
    <div className="w-full max-w-full min-w-0 border-t border-border bg-page-bg">
      <SectionShell
        id="selected-projects"
        aria-labelledby="selected-projects-heading"
      >
        <header className="min-w-0 max-w-3xl">
          <h2
            id="selected-projects-heading"
            className="text-3xl font-bold tracking-tight text-text"
          >
            {dict.selectedProjects.heading}
          </h2>
          <p className="mt-3 max-w-2xl text-text-muted">
            {dict.selectedProjects.intro}
          </p>
        </header>

        <ul className="mt-10 grid gap-6">
          {site.selectedProjects.map((project) => {
            const liveUrl = getProjectLiveUrl(project, locale);
            const liveLabel =
              project.liveCta === "tryDemo"
                ? dict.selectedProjects.tryDemo
                : dict.selectedProjects.visitLive;
            const details = [
              {
                label: dict.selectedProjects.problem,
                value: project.problem[locale],
              },
              {
                label: dict.selectedProjects.role,
                value: project.role[locale],
              },
              {
                label: dict.selectedProjects.stack,
                value: project.stackTags.join(", "),
              },
              {
                label: dict.selectedProjects.result,
                value: project.result[locale],
              },
            ];

            return (
              <li key={project.id}>
                <article className="overflow-hidden rounded-[16px] border border-border bg-card-bg">
                  <Image
                    src={project.image.src}
                    alt={project.image.alt[locale]}
                    width={project.image.width}
                    height={project.image.height}
                    loading="lazy"
                    className="h-auto w-full max-w-full border-b border-border"
                  />
                  <div className="p-5 sm:p-6">
                    <p className="text-sm font-semibold uppercase tracking-wide text-accent">
                      {project.kind[locale]}
                    </p>
                    <h3 className="mt-2 max-w-full break-words text-xl font-bold tracking-tight text-text sm:text-2xl">
                      {project.name[locale]}
                    </h3>
                    <dl className="mt-4 grid gap-3">
                      {details.map((item) => (
                        <div key={item.label} className="min-w-0">
                          <dt className="text-sm font-semibold text-text">
                            {item.label}
                          </dt>
                          <dd className="mt-1 max-w-3xl text-sm leading-relaxed text-text-muted sm:text-base">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                    <ul className="mt-4 flex flex-wrap gap-2">
                      {project.stackTags.map((tag) => (
                        <li key={tag}>
                          <span className="inline-block rounded-[8px] bg-tag-bg px-2.5 py-1 font-mono text-xs text-text-muted">
                            {tag}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="mt-6 flex w-full min-w-0 flex-col gap-3 sm:flex-row sm:flex-wrap">
                      <a
                        href={liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex min-h-11 w-full items-center justify-center rounded-[8px] bg-accent px-5 text-sm font-semibold text-white hover:bg-[#2548c7] sm:w-auto ${focusRing}`}
                      >
                        {liveLabel}
                        <span className="ms-2 rtl:rotate-180" aria-hidden="true">
                          →
                        </span>
                      </a>
                      {isFilled(project.githubUrl) ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex min-h-11 w-full items-center justify-center rounded-[8px] border border-border bg-page-bg px-5 text-sm font-semibold text-text hover:border-accent hover:text-accent sm:w-auto ${focusRing}`}
                        >
                          {dict.selectedProjects.viewSource}
                        </a>
                      ) : null}
                    </div>
                    {"loginNote" in project ? (
                      <p className="mt-4 text-sm text-text-muted">
                        {project.loginNote[locale]}
                      </p>
                    ) : null}
                    {project.sourcePrivate ? (
                      <p className="mt-4 text-sm text-text-muted">
                        {dict.selectedProjects.sourcePrivate}
                      </p>
                    ) : null}
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </SectionShell>
    </div>
  );
}
