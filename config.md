+++
author = "Aidin Attar"
mintoclevel = 2

ignore = [
  "node_modules/",
  "content/",
  "scripts/",
  "Project.toml",
  "Manifest.toml",
  ".gitignore",
  "google4083dfcedcc5d554.html",
  # Kept in the repository but no longer used by any page: not published.
  "_assets/home/profile_old.jpg",
  # The Italian CV is out of date: hidden until it is rewritten. To bring it back, remove this line
  # and the one in .gitignore, and link it from cv.md.
  "_assets/pdf/Aidin_Attar_CV_IT.pdf",
  "_assets/projects/",
  "_assets/brand/favicon-monogram.svg",
  "_assets/brand/favicon-seal.svg",
  "_assets/brand/favicon-signal.svg",
  "_assets/notes/fast-slow-adaptation/elife-61277-fig1.jpg",
  "_assets/notes/fast-slow-adaptation/elife-61277-fig2.jpg",
  "_assets/notes/fast-slow-adaptation/elife-61277-fig4.jpg",
  "_assets/notes/fast-slow-adaptation/fast-slow-toy-plot.png",
]

# build_content.py writes an ignore list for unpublished notes. Note files remain
# under notes/ because Franklin and Pages CMS both read them directly.
if isfile("_layout/generated/unpublished-notes.txt")
  for path in eachline("_layout/generated/unpublished-notes.txt")
    isempty(path) || push!(ignore, path)
  end
end

generate_rss = false
website_title = "Aidin Attar"
website_descr = "Research website of Aidin Attar, PhD student in Information Engineering at the University of Padova."
website_url = "https://aidinattar.github.io/"
+++
