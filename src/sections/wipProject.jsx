import { wipProjects } from '../data/wipProject.js'
import { GithubIcon } from '../components/ui/SocialIcons.jsx'
import { Download } from 'lucide-react'

function WipProject() {
  return (
    <div className="w-full flex flex-col items-center justify-center gap-16 p-8">
      <div className="w-full max-w-5xl">
        <h1 className="text-2xl font-extrabold dark:text-white mb-2">Featured Project</h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">A highlight of what I've been building lately.</p>

        <div className="flex flex-col gap-6">
          {wipProjects.map((wipProj, i) => (
            <div
              key={i}
              className="relative flex flex-col md:flex-row w-full rounded-2xl border border-gray-200 dark:border-gray-800 overflow-hidden bg-white dark:bg-gray-900 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl dark:hover:shadow-black/40"
            >
              {/* Image */}
              <div className="p-3 md:w-2/5 shrink-0">
                <div className="h-48 md:h-full w-full overflow-hidden rounded-xl bg-white">
                  <img
                    src={wipProj.image}
                    alt={wipProj.title}
                    className="w-full h-full object-contain p-4"
                  />
                </div>
              </div>

              {/* Context */}
              <div className="flex flex-col flex-1 p-5 md:p-8">
                <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-2">
                  {wipProj.title}
                </h3>

                {/* Highlight badges */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {wipProj.highlight.map((wipHL, k) => (
                    <span key={k} className="text-xs font-semibold px-2.5 py-1 rounded-full border border-dashed text-gray-700 dark:text-gray-300">
                      {wipHL}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {wipProj.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                  {wipProj.stack.map((wipTech, j) => (
                    <span key={j} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300">
                      {wipTech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-3 mt-auto">
                  <a href={wipProj.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 border border-gray-300 dark:border-gray-700 hover:border-gray-500 dark:hover:border-gray-500 transition-colors rounded-md px-4 py-2 text-sm font-semibold text-gray-800 dark:text-gray-200">
                    <GithubIcon className="w-4 h-4" />
                    Github Repo
                  </a>

                  {wipProj.demo && (
                    <a href={wipProj.demo} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-blue-800 hover:bg-blue-900 transition-colors rounded-md px-4 py-2 text-sm font-semibold text-white">
                      <Download size={16} />
                      APK Release
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default WipProject