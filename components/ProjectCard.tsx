'use client'

import { ExternalLink, Github, Star } from 'lucide-react'
import type { Project } from '@/data/projects'

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group border border-neutral-800 rounded-lg overflow-hidden hover:border-neutral-700 transition-all duration-300 bg-neutral-950/50 hover:bg-neutral-900/50">
      <div className="p-6">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h3 className="text-xl font-bold group-hover:text-neutral-50 transition-colors">
            {project.title}
          </h3>
          <div className="flex gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-neutral-50 transition-colors"
                aria-label="GitHub"
              >
                <Github size={20} />
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-neutral-400 hover:text-neutral-50 transition-colors"
                aria-label="Live Demo"
              >
                <ExternalLink size={20} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className="text-neutral-400 mb-4 text-sm">
          {project.description}
        </p>

        {/* Metrics */}
        {project.metrics && (
          <div className="mb-4 p-3 bg-neutral-900/50 rounded border border-neutral-800">
            <div className="flex flex-wrap gap-3 text-sm">
              {project.metrics.accuracy && (
                <div className="flex items-center gap-1">
                  <span className="text-neutral-500">Précision:</span>
                  <span className="font-mono text-emerald-400">{project.metrics.accuracy}</span>
                </div>
              )}
              {project.metrics.performance && (
                <div className="flex items-center gap-1">
                  <span className="text-neutral-500">Perf:</span>
                  <span className="font-mono text-blue-400">{project.metrics.performance}</span>
                </div>
              )}
              {project.metrics.stars && (
                <div className="flex items-center gap-1">
                  <Star size={14} className="text-yellow-400" />
                  <span className="font-mono">{project.metrics.stars}</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2 py-1 text-xs font-mono bg-neutral-800/50 text-neutral-300 rounded border border-neutral-700"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </article>
  )
}
